# 专业语言伴学

[English](readme.md) · **中文** · [Español](readme-es.md) · [日本語](readme-ja.md) · [한국어](readme-ko.md)

在 Mac 的 Codex 或 DeepSeek Harness（DSH）里写代码时，可以用中文读解释，同时学习对应的英语术语。正文和术语各用哪种语言，由你分别选择。默认跟随对话语言回答，术语用英语。

**源码 v4.0.2** · [安装到 Codex](#安装到-codex) · [安装到 DSH](#安装到-dsh)

![三张打印任务单排队等候。右侧词卡展示英语术语 queue 首次出现时的中文释义，以及再次出现时的写法。](assets/readme/term-cards-cn.svg)

## 试一句

> 本对话用中文回答，专业术语用英语。请用打印任务解释队列的处理顺序。

**回答示例**

> 把打印任务依次放进 **queue**（先进先出的数据结构）。打印机每次从 **queue** 的头部取任务，所以先提交的先打印。

每条新回答都会在术语第一次出现时给出释义。说「这次专业术语改用韩语」，就能只换一轮，下一轮会恢复英语。代码、命令、路径和原样引用都保留原文。

## 安装到 Codex

使用拖放安装时，打开 `专业语言伴学-4.0.2.dmg`，把应用拖到「应用程序」，再从那里打开，按第 3 步授权钩子。在装有 Python 3 和 Swift 6 的 macOS 14 或更高版本上，可以从开发源码根目录运行 `python3 scripts/build_codex_installer.py` 构建磁盘映像。

1. 使用 ZIP 安装时，先解压 `technical-english-companion-4.0.2.zip`。在 Codex 的插件页面添加本地插件市场，选择含有 `.agents/plugins/marketplace.json` 的解压目录。
2. 从 **Multilingual Terminology Companion** 安装或更新 `technical-english-companion`，确认版本为 `4.0.2`。如果装过旧版，只启用一个来源。
3. 在「设置 → 钩子」审阅并信任 `UserPromptSubmit` 和 `SessionStart`。两项都运行包内的 `src/codex/settings.sh context`，分别在发送消息和压缩对话时读取语言设置。

## 安装到 DSH

保留 `dsh-plugin-technical-english-companion-4.0.2.tgz` 的压缩格式。从开发源码根目录运行 `python3 scripts/package_release.py`，可在 `dist/release-4.0.2/` 生成 Codex ZIP 和 DSH 安装包。支持 Mac 版 DSH `0.2.2-rc.1`、`0.2.2-rc.3` 和 `0.2.2-rc.5`。退出 DSH，在安装包所在目录运行以下命令，再打开应用。

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
```

在插件页面确认版本为 `4.0.2`、默认组件 `technical-english-companion` 已启用，然后新开对话试用上面的例子。需要停用时，在对应应用的插件页面关闭即可。

## 在 Mac 菜单栏设置 Codex 的语言

<img src="assets/readme/menu-settings-cn.svg" width="540" alt="打印队列示例的设置。开启专业语言标注，正文语言选简体中文，专业语言选英语。">

*上图中的选项对应打印队列示例。*

拖放安装的应用已带菜单栏小工具。通过 ZIP 安装时，可在装有 Python 3 和 Swift 6 的 macOS 14 或更高版本上，从解压目录构建小工具。升级时先退出旧的小火龙果，再打开新版。

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

点菜单栏的小火龙果打开「专业语言设置」。「专业语言标注」控制开关，「正文语言」决定正文和释义的语言，「专业语言」决定专业名称用哪种语言。点面板外即可收起，设置在下次发送消息时生效。macOS 26 配合 Xcode 26 或更新的工具链时，面板使用系统液态玻璃外观。

[已发布版本的下载和校验清单](https://github.com/Calliope-Nicles/technical-english-companion/releases) · [MIT 许可证](LICENSE)
