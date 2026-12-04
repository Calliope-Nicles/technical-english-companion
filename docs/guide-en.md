# English guide to Multilingual Terminology Companion

[中文](../README.md#中文) · [English](../README.md#english) · [Español](guide-es.md) · [日本語](guide-ja.md) · [한국어](guide-ko.md)

Learn software development vocabulary while working in Codex or DeepSeek Harness (DSH) on your Mac. Choose one language for explanations and another for technical names. By default, explanations follow the conversation and names appear in English.

## Try it

> For this conversation, answer in English and use Japanese for technical terms. How does a cache reduce repeated reads?

The first mention might read “キャッシュ (temporary storage for data you can reuse).” Later mentions in the same answer use “キャッシュ” alone. Each new answer gives a fresh definition. Say “For this answer only, use Korean for technical terms” to switch for one reply. Your next reply returns to Japanese. Code, commands, paths, and verbatim quotations keep their original spelling.

## Install in Codex

1. Download and extract the [Codex ZIP](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/technical-english-companion-4.0.1.zip). In the Codex plugins view, add the extracted folder containing `.agents/plugins/marketplace.json` as a local marketplace.
2. Install or update `technical-english-companion` from **Multilingual Terminology Companion**. Check that version `4.0.1` is enabled. If upgrading, keep one source for the plugin enabled.
3. In **Settings → Hooks**, review and trust `UserPromptSubmit` and `SessionStart`. Both run the bundled `src/codex/settings.sh context` to load your choices when you send a message or when Codex compacts a conversation.

## Use the Mac menu bar

On macOS 14 or later with Python 3 and Swift 6, run these commands in the extracted folder. If the previous menu helper is open, quit it before starting the new one.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

Click the dragon fruit in the menu bar. **专业语言标注** turns annotations on or off, **正文语言** selects the language of explanations and definitions, and **专业语言** selects the language of technical names. Click outside to dismiss the panel. Codex reads your choices when you send your next message.

## Install in DSH

Download the [DSH package](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/dsh-plugin-technical-english-companion-4.0.1.tgz) and keep the `.tgz` intact. Supported Mac versions of DSH are `0.2.2-rc.1`, `0.2.2-rc.3`, and `0.2.2-rc.5`. Quit DSH, run the following from the folder containing the download, then reopen the app.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
```

Confirm that version `4.0.1` and the default `technical-english-companion` component are enabled. Start a new chat with your usual model and try the example above. To turn the plugin off, disable it in the host application's plugins view.

<details>
<summary>Use an isolated DSH command-line profile</summary>

Choose a fresh folder for the profile and run these commands from the folder containing the download.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "$PWD/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

For the optional `technical-english-companion-responses` component, use the packaged `cordis.responses.patch.yml` and a second overlay naming an existing compatible service and saved credential reference. Pass both overlays with `--patch` before the prompt on each `headless` call. Reuse the same `--session-id` for follow-ups. To remove the package from the test profile, run `"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion`.

</details>

[Release checksums](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/SHA256SUMS) · [MIT license](../LICENSE)
