# Multilingual Terminology Companion

**English** · [中文](readme-cn.md) · [Español](readme-es.md) · [日本語](readme-ja.md) · [한국어](readme-ko.md)

Read coding explanations in one language and learn the technical terms in another. In Codex or DeepSeek Harness (DSH) on your Mac, explanations follow the conversation language by default, and terms appear in English.

**Source v4.0.2** · [Install in Codex](#install-in-codex) · [Install in DSH](#install-in-dsh)

![A file and a return arrow illustrate cache reuse. The card introduces caché with an English definition and then repeats the term on its own.](assets/readme/term-cards-en.svg)

## Try it

> For this chat, explain in English and use Spanish for technical terms. How can an app avoid reading the same file twice?

**Example reply**

> Store the first result in **caché** (temporary storage for reuse). The next time the app needs that result, it can read it from **caché**.

Each new reply defines the term again on first use. Say “For this answer only, use Korean for technical terms” to switch once. The following reply returns to Spanish. Code, commands, paths, and verbatim quotations keep their original spelling.

## Install in Codex

For a drag-and-drop installation, open `专业语言伴学-4.0.2.dmg`, drag the app to Applications, then launch the installed copy and follow step 3. To build the disk image from the development checkout, run `python3 scripts/build_codex_installer.py` on macOS 14 or later with Python 3 and Swift 6.

1. For the ZIP installation, extract `technical-english-companion-4.0.2.zip`. In the Codex plugins view, add the extracted folder containing `.agents/plugins/marketplace.json` as a local marketplace.
2. Install or update `technical-english-companion` from **Multilingual Terminology Companion**. Check that version `4.0.2` is enabled. If upgrading, keep one source for the plugin enabled.
3. In **Settings → Hooks**, review and trust `UserPromptSubmit` and `SessionStart`. Both run the bundled `src/codex/settings.sh context` to load your choices when you send a message or when Codex compacts a conversation.

## Install in DSH

Keep `dsh-plugin-technical-english-companion-4.0.2.tgz` intact. From the development checkout, `python3 scripts/package_release.py` creates both the Codex ZIP and the DSH archive in `dist/release-4.0.2/`. Supported Mac versions of DSH are `0.2.2-rc.1`, `0.2.2-rc.3`, and `0.2.2-rc.5`. Quit DSH, run the following from the folder containing the download, then reopen the app.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
```

Confirm that version `4.0.2` and the default `technical-english-companion` component are enabled. Start a new chat with your usual model and try the example above. To turn the plugin off, disable it in the host application's plugins view.

<details>
<summary>Use an isolated DSH command-line profile</summary>

Choose a fresh folder for the profile and run these commands from the folder containing the download.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "$PWD/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

For the optional `technical-english-companion-responses` component, use the packaged `cordis.responses.patch.yml` and a second overlay naming an existing compatible service and saved credential reference. Pass both overlays with `--patch` before the prompt on each `headless` call. Reuse the same `--session-id` for follow-ups. To remove the package from the test profile, run `"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion`.

</details>

## Codex settings in the Mac menu bar

<img src="assets/readme/menu-settings-en.svg" width="540" alt="Settings for the file example. Annotations are on, responses use English, and terms use Spanish.">

*The diagram translates the app’s Chinese controls for this example.*

The drag-and-drop app includes the menu bar helper. For a ZIP installation on macOS 14 or later with Python 3 and Swift 6, run these commands in the extracted folder. If the previous menu helper is open, quit it before starting the new one.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

Click the dragon fruit in the menu bar. **专业语言标注** turns annotations on or off, **正文语言** selects the language of explanations and definitions, and **专业语言** selects the language of technical names. Click outside to dismiss the panel. Codex reads your choices when you send your next message.

[Published downloads and checksums](https://github.com/Calliope-Nicles/technical-english-companion/releases) · [MIT license](LICENSE)
