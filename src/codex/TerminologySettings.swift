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
        do {
            data = try Data(contentsOf: file)
        } catch CocoaError.fileReadNoSuchFile {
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
private final class SettingsWindow: NSObject, NSApplicationDelegate {
    private let file: URL
    private let statusItem: NSStatusItem?
    private var preferences: Preferences
    private let responseLanguages = Language.allCases
    private let terminologyLanguages = Language.allCases.filter { $0 != .conversation }
    private let annotationSwitch = NSSwitch()
    private let responsePicker = NSPopUpButton()
    private let terminologyPicker = NSPopUpButton()
    private let window = NSWindow(
        contentRect: NSRect(x: 0, y: 0, width: 420, height: 162),
        styleMask: [.titled, .closable], backing: .buffered, defer: false
    )

    init(file: URL, inMenuBar: Bool) throws {
        self.file = file
        preferences = try Preferences.read(from: file)
        statusItem = inMenuBar ? NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength) : nil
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
            row("术语标注", annotationSwitch),
            divider(),
            row("正文语言", responsePicker),
            divider(),
            row("术语语言", terminologyPicker),
        ]
        let stack = NSStackView(views: rows)
        stack.orientation = .vertical
        stack.alignment = .leading
        stack.spacing = 0
        stack.edgeInsets = NSEdgeInsets(top: 14, left: 20, bottom: 14, right: 20)
        for row in rows {
            row.widthAnchor.constraint(equalTo: stack.widthAnchor, constant: -40).isActive = true
        }

        window.title = "术语设置"
        window.isReleasedWhenClosed = false
        window.contentView = stack
        window.center()

        if let button = statusItem?.button {
            // Show the menu window over the current app, even in its full-screen Space.
            // 让菜单窗口显示在当前应用前方，包括该应用使用的全屏空间。
            window.collectionBehavior = [.moveToActiveSpace, .fullScreenAuxiliary, .canJoinAllApplications]
            window.level = .floating
            button.title = "语言"
            button.toolTip = "打开术语设置"
            button.target = self
            button.action = #selector(menuBarButtonPressed(_:))
            button.sendAction(on: [.leftMouseUp, .rightMouseUp])
        } else {
            openWindow()
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { statusItem == nil }

    @objc private func menuBarButtonPressed(_ sender: NSStatusBarButton) {
        if let event = NSApp.currentEvent, event.type == .rightMouseUp {
            let menu = NSMenu()
            menu.addItem(withTitle: "退出术语设置", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "").target = NSApp
            NSMenu.popUpContextMenu(menu, with: event, for: sender)
            return
        }

        // The project action can update the same preferences while this window is closed.
        // 窗口关闭期间，项目操作可能更新同一份设置。
        do {
            preferences = try Preferences.read(from: file)
            showPreferences()
            // The menu bar can be clicked on a different display from the one used at launch.
            // 点击菜单栏的显示器可能不同于启动小工具时的显示器。
            let pointer = NSEvent.mouseLocation
            if let screen = NSScreen.screens.first(where: { $0.frame.contains(pointer) }) {
                let area = screen.visibleFrame
                let left = max(area.minX, min(pointer.x - window.frame.width / 2, area.maxX - window.frame.width))
                let top = min(area.maxY, screen.frame.maxY - NSStatusBar.system.thickness)
                window.setFrameTopLeftPoint(NSPoint(x: left, y: top - 6))
            }
            openWindow()
            window.orderFrontRegardless()
        } catch {
            let alert = NSAlert(error: error)
            alert.messageText = "无法读取术语设置"
            NSApp.activate()
            alert.runModal()
        }
    }

    private func openWindow() {
        NSApp.activate()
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
            alert.messageText = "无法保存术语设置"
            alert.beginSheetModal(for: window)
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
    let settings = try SettingsWindow(file: settingsFile, inMenuBar: inMenuBar)
    application.delegate = settings
    withExtendedLifetime(settings) { application.run() }
} catch {
    let alert = NSAlert(error: error)
    alert.messageText = "无法读取术语设置"
    alert.runModal()
    exit(EXIT_FAILURE)
}
