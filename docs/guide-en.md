# Multilingual Terminology Companion · English guide

[中文](../README.md) · [Español](guide-es.md) · [日本語](guide-ja.md) · [한국어](guide-ko.md)

Learn software development terms while working in Codex or DeepSeek Harness (DSH). Version 4.0.0 is available for both tools on macOS.

## Choose your languages

By default, the explanation and glosses follow your conversation, and the selected technical names are in English. You can set either language independently.

> For this conversation, answer in English and use Japanese for technical terms. Explain how a cache works.

The first mention in an answer can be `キャッシュ (temporary storage for reused data)`. Further mentions use `キャッシュ`. The first mention in the next answer includes a gloss again. Code, commands, paths, and verbatim quotations retain their original text and spaces.

> For this answer only, use Spanish technical terms.

The narrative stays in English. The next ordinary answer uses Japanese terms again. A new conversation starts with the defaults.

## Install on macOS

Download the ZIP for Codex or the .tgz for DSH. [v4.0.0 downloads](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.0)

### Codex

1. Extract `technical-english-companion-4.0.0.zip`.
2. Add the extracted folder as a local marketplace in the plugins view. Install `technical-english-companion` from **Multilingual Terminology Companion**, keeping only one source for this plugin enabled.
3. Review and trust `UserPromptSubmit` and `SessionStart`. Both run `src/codex/settings.sh context` to load your preferences. Open a new conversation.

To use the macOS menu bar control, run these commands in the extracted ZIP directory on macOS 14 or later with Python 3 and Swift 6. Click **语言** to choose the two languages or turn annotations on or off.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/术语设置.app"
```

### DSH

The package allows DSH `0.2.2-rc.1` and `0.2.2-rc.3` on macOS. Keep the `.tgz` archive intact. For the desktop app, substitute the path to your download and run this command. Quit and reopen DSH.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
```

For an isolated command-line profile, use a fresh directory and substitute the path to your download.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

Use the default `technical-english-companion` component with your configured model. For the optional `technical-english-companion-responses` component, use the packaged `cordis.responses.patch.yml` and a test overlay specifying an existing compatible service and saved credential reference. Pass both overlays with `--patch` before the prompt on every `headless` call. Use the same `--session-id` for follow-ups.

## Disable or remove

Use the plugin controls in Codex. To remove the DSH package from the test profile, run the following command in the same terminal and check a new conversation.

```sh
"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion
```

License [MIT](../LICENSE).
