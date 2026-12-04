import AppKit

private enum Language: String, CaseIterable, Codable {
    case conversation
    case chinese = "Simplified Chinese"
    case english = "English"
    case spanish = "Spanish"
    case japanese = "Japanese"
    case korean = "Korean"

    var title: String {
        switch self {
        case .conversation: "跟随对话"
        case .chinese: "简体中文"
        case .english: "英语"
        case .spanish: "西班牙语"
        case .japanese: "日语"
        case .korean: "韩语"
        }
    }
}

private struct Preferences: Codable {
    var enabled = true
    var responseLanguage = Language.conversation
    var terminologyLanguage = Language.english

    static func read(from file: URL) throws -> Self {
        let data: Data
        // The Swift script may receive the missing-file error as a plain NSError.
        // Swift 脚本可能收到 NSError 类型的文件不存在错误。
        do {
            data = try Data(contentsOf: file)
        } catch let error as NSError where error.domain == NSCocoaErrorDomain && error.code == NSFileReadNoSuchFileError {
            return Self()
        }

        let preferences = try PropertyListDecoder().decode(Self.self, from: data)
        guard preferences.terminologyLanguage != .conversation else {
            throw CocoaError(.fileReadCorruptFile)
        }
        return preferences
    }

    func write(to file: URL) throws {
        try FileManager.default.createDirectory(at: file.deletingLastPathComponent(), withIntermediateDirectories: true)
        try PropertyListEncoder().encode(self).write(to: file, options: .atomic)
    }
}

@MainActor
private final class StandaloneSettingsPanel: NSPanel {
    // A borderless window needs to accept focus for keyboard input and click-away dismissal.
    // 无标题栏的窗口需要能获得焦点，才能接收键盘输入并在点到外部时关闭。
    override var canBecomeKey: Bool { true }
    override func cancelOperation(_ sender: Any?) { close() }
}

@MainActor
private final class SettingsWindow: NSObject, NSApplicationDelegate, NSWindowDelegate, NSPopoverDelegate {
    private let file: URL
    private let statusItem: NSStatusItem?
    private var preferences: Preferences
    private let responseLanguages = Language.allCases
    private let terminologyLanguages = Language.allCases.filter { $0 != .conversation }
    private let annotationSwitch = NSSwitch()
    private let responsePicker = NSPopUpButton()
    private let terminologyPicker = NSPopUpButton()
    private let popover = NSPopover()
    private var outsideClickMonitor: Any?
    private var standaloneWindow: NSWindow?

    init(file: URL, inMenuBar: Bool) throws {
        self.file = file
        preferences = try Preferences.read(from: file)
        statusItem = inMenuBar ? NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength) : nil
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        responsePicker.addItems(withTitles: responseLanguages.map(\.title))
        terminologyPicker.addItems(withTitles: terminologyLanguages.map(\.title))
        for picker in [responsePicker, terminologyPicker] {
            picker.widthAnchor.constraint(equalToConstant: 150).isActive = true
        }
        for control in [annotationSwitch, responsePicker, terminologyPicker] as [NSControl] {
            control.target = self
            control.action = #selector(settingChanged(_:))
        }
        showPreferences()

        let rows = [
            row("专业语言标注", annotationSwitch),
            divider(),
            row("正文语言", responsePicker),
            divider(),
            row("专业语言", terminologyPicker),
        ]
        let heading = NSTextField(labelWithString: "专业语言设置")
        heading.font = .systemFont(ofSize: NSFont.systemFontSize, weight: .semibold)
        let stack = NSStackView(views: [heading] + rows)
        stack.orientation = .vertical
        stack.alignment = .leading
        stack.spacing = 0
        stack.setCustomSpacing(4, after: heading)
        stack.edgeInsets = NSEdgeInsets(top: 14, left: 20, bottom: 14, right: 20)
        stack.widthAnchor.constraint(equalToConstant: 300).isActive = true
        for row in rows {
            row.widthAnchor.constraint(equalTo: stack.widthAnchor, constant: -40).isActive = true
        }

        let size = stack.fittingSize
        if let button = statusItem?.button {
            let controller = NSViewController()
            controller.view = stack
            popover.contentViewController = controller
            popover.contentSize = size
            popover.behavior = .transient
            popover.delegate = self
            let icon = Bundle.main.image(forResource: "pitaya-menu-template")!
            icon.size = NSSize(width: 18, height: 18)
            icon.isTemplate = true
            button.image = icon
            button.imagePosition = .imageOnly
            button.toolTip = "打开专业语言设置"
            button.setAccessibilityLabel(heading.stringValue)
            button.target = self
            button.action = #selector(menuBarButtonPressed(_:))
            button.sendAction(on: [.leftMouseUp, .rightMouseUp])
        } else {
            showStandalone(stack, size: size, title: heading.stringValue)
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { statusItem == nil }

    func popoverWillShow(_ notification: Notification) {
        // The app behind the menu bar may already be active when it receives the outside click.
        // 菜单栏后方的应用收到外部点击时，可能一直都在前台。
        let mouseDown: NSEvent.EventTypeMask = [.leftMouseDown, .rightMouseDown, .otherMouseDown]
        outsideClickMonitor = NSEvent.addGlobalMonitorForEvents(matching: mouseDown) { [weak self] event in
            guard let self else { return }
            if let button = statusItem?.button, let window = button.window {
                let anchor = window.convertToScreen(button.convert(button.bounds, to: nil))
                if anchor.contains(event.cgEvent?.unflippedLocation ?? NSEvent.mouseLocation) { return }
            }
            popover.performClose(nil)
        }
    }

    func popoverWillClose(_ notification: Notification) {
        if let outsideClickMonitor {
            NSEvent.removeMonitor(outsideClickMonitor)
            self.outsideClickMonitor = nil
        }
    }

    func windowDidResignKey(_ notification: Notification) {
        if let window = standaloneWindow, window.attachedSheet == nil {
            window.close()
        }
    }

    @objc private func menuBarButtonPressed(_ sender: NSStatusBarButton) {
        if let event = NSApp.currentEvent, event.type == .rightMouseUp {
            popover.performClose(sender)
            let menu = NSMenu()
            menu.addItem(withTitle: "退出专业语言设置", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "").target = NSApp
            NSMenu.popUpContextMenu(menu, with: event, for: sender)
            return
        }

        if popover.isShown {
            popover.performClose(sender)
            return
        }

        // The project action can update the same preferences while this window is closed.
        // 窗口关闭期间，项目操作可能更新同一份设置。
        do {
            preferences = try Preferences.read(from: file)
            showPreferences()
            NSApp.activate()
            popover.show(relativeTo: sender.bounds, of: sender, preferredEdge: .minY)
        } catch {
            let alert = NSAlert(error: error)
            alert.messageText = "无法读取专业语言设置"
            NSApp.activate()
            alert.runModal()
        }
    }

    private func showStandalone(_ stack: NSStackView, size: NSSize, title: String) {
        let window = StandaloneSettingsPanel(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false
        )
        window.title = title
        window.isReleasedWhenClosed = false
        window.hasShadow = true
        var content: NSView = stack
        #if compiler(>=6.2)
        if #available(macOS 26.0, *) {
            window.isOpaque = false
            window.backgroundColor = .clear
            let glass = NSGlassEffectView()
            glass.style = .regular
            glass.cornerRadius = 16
            glass.contentView = stack
            content = glass
        }
        #endif
        window.contentView = content
        window.delegate = self
        standaloneWindow = window
        window.center()
        window.makeKeyAndOrderFront(nil)
    }

    private func row(_ title: String, _ control: NSControl) -> NSStackView {
        control.setAccessibilityLabel(title)
        let label = NSTextField(labelWithString: title)
        let spacer = NSView()
        let view = NSStackView(views: [label, spacer, control])
        view.orientation = .horizontal
        view.alignment = .centerY
        view.heightAnchor.constraint(equalToConstant: 44).isActive = true
        return view
    }

    private func divider() -> NSBox {
        let box = NSBox()
        box.boxType = .separator
        return box
    }

    private func showPreferences() {
        annotationSwitch.state = preferences.enabled ? .on : .off
        responsePicker.selectItem(withTitle: preferences.responseLanguage.title)
        terminologyPicker.selectItem(withTitle: preferences.terminologyLanguage.title)
    }

    @objc private func settingChanged(_ sender: NSControl) {
        do {
            // Reload before changing one field so another open window can save its other choices.
            // 修改一个字段前先重新读取，保留另一个已打开窗口保存的其他选择。
            var updated = try Preferences.read(from: file)
            if sender === annotationSwitch {
                updated.enabled = annotationSwitch.state == .on
            } else if sender === responsePicker {
                updated.responseLanguage = responseLanguages[responsePicker.indexOfSelectedItem]
            } else {
                updated.terminologyLanguage = terminologyLanguages[terminologyPicker.indexOfSelectedItem]
            }
            try updated.write(to: file)
            preferences = updated
            showPreferences()
        } catch {
            showPreferences()
            let alert = NSAlert(error: error)
            alert.messageText = "无法保存专业语言设置"
            alert.beginSheetModal(for: sender.window!)
        }
    }
}

let application = NSApplication.shared
application.setActivationPolicy(.accessory)
let inMenuBar = Bundle.main.bundleURL.pathExtension == "app"
// The app bundle and the installed Codex hook use the same preferences file.
// 应用包和已安装的 Codex 钩子使用同一份设置文件。
let settingsFile = inMenuBar
    ? URL(fileURLWithPath: NSHomeDirectory()).appendingPathComponent("Library/Application Support/Multilingual Terminology Companion/codex-settings.plist")
    : URL(fileURLWithPath: CommandLine.arguments[1])
do {
    // Both the app bundle and the project script start AppKit on the main thread.
    // 应用包和项目脚本都在主线程启动 AppKit。
    try MainActor.assumeIsolated {
        let settings = try SettingsWindow(file: settingsFile, inMenuBar: inMenuBar)
        application.delegate = settings
        withExtendedLifetime(settings) { application.run() }
    }
} catch {
    let alert = NSAlert(error: error)
    alert.messageText = "无法读取专业语言设置"
    alert.runModal()
    exit(EXIT_FAILURE)
}
