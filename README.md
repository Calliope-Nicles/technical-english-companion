<img src="assets/pitaya-icon.png" alt="像素小火龙果图标" width="80" height="80">

**Multilingual Terminology Companion**

[中文](#中文) · [English](#english) · [Español](#español) · [日本語](#日本語) · [한국어](#한국어)

# 中文

**多语言术语伴学 · Mac v4.0.0**

[下载 v4.0.0](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.0)

**Multilingual Terminology Companion** 帮助你在用 Codex 或 DeepSeek Harness（DSH）做项目时学习软件开发术语。v4 可以分别指定正文和术语的语言。默认用对话语言解释，以英语写术语名称。

## 使用方式

> 本对话用中文回答，专业术语用日语。请解释缓存如何减少重复读取。

第一次提到时会看到 `キャッシュ（临时保存可复用数据的区域）`，同一回答后面再提到时使用 `キャッシュ`。下一条回答会重新给出首次释义。代码、命令和要求原样引用的文字保留原文。

「仅本次用西班牙语解释」只在这条回答中切换正文和释义。「这次专业术语改用韩语」只在当次切换术语名称。下一条普通追问恢复本对话的设置，新对话使用默认设置。

## 在 Codex 中安装或升级

1. 下载并解压 `technical-english-companion-4.0.0.zip`。在 Codex 的插件页面添加本地插件市场，选择解压后包含 `.agents/plugins/marketplace.json` 的目录。
2. 从 **Multilingual Terminology Companion** 安装或更新 `technical-english-companion`，确认版本为 `4.0.0`。如果旧来源也安装了同一插件，只启用其中一份。
3. 在钩子设置中审阅并信任 `UserPromptSubmit` 和 `SessionStart`。它们运行插件内的 `src/codex/settings.sh context`，分别在发送消息和对话压缩后读取设置。新开对话后即可使用。

### Mac 菜单栏「语言」

在装有 Python 3 和 Swift 6 工具链的 macOS 14 或更新系统上，可在解压后的 Codex 目录中构建并打开小工具。

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/术语设置.app"
```

单击屏幕顶部的「语言」可启停术语标注、选择正文语言和术语语言。设置在下次发送消息时生效，对话中给出的语言要求优先。也可以从 Codex 的项目操作「语言」打开同一窗口，或在解压目录执行 `/bin/sh src/codex/settings.sh window`。

## 在 DSH 中安装或升级

下载 `dsh-plugin-technical-english-companion-4.0.0.tgz`，保留压缩包。若应用位于 `/Applications`，在终端执行以下命令，并将安装包路径换成实际下载位置。

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
```

完全退出并重开 DSH，确认插件版本为 `4.0.0`，默认组件 `technical-english-companion` 已启用。在新对话中继续用已有模型即可。安装包声明支持 macOS 的 DSH `0.2.2-rc.1` 和 `0.2.2-rc.3`。已配置专用入口的用户可继续使用 `cordis.responses.patch.yml`，每次启用一个入口。

发行附件中的 `SHA256SUMS` 给出了两个安装包的 SHA-256（用于核对下载文件的摘要）。在同一目录保存三个附件后，可执行 `shasum -a 256 -c SHA256SUMS`。

## 本版实测范围

- Codex 的语言规则基线 `4.0.0-local.1` 完整问答通过 45/45。带设置窗口的候选另以真实回答验证了西班牙语正文和日语术语，菜单栏入口经本机两次点击确认。
- Mac DSH 默认入口沿用 `4.0.0-local.28` 的运行代码。原 Flash／High 在同一对话中的英语正文、中文术语定向复测通过 2/2。上一候选 `local.27` 完整问答通过 43/45。本次发布复用已有结果，`local.28` 的完整 45 条未执行。

许可证为 MIT。


---

# English

**[Multilingual Terminology Companion · English guide](docs/guide-en.md)**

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

License [MIT](LICENSE).


---

# Español

**[Multilingual Terminology Companion · Guía en español](docs/guide-es.md)**

Esta extensión ayuda a aprender términos de desarrollo de software mientras usas Codex o DeepSeek Harness (DSH). La versión 4.0.0 está disponible para ambas herramientas en macOS.

Si vienes del identificador anterior `technical-terms-en-zh` o `dsh-plugin-technical-terms-en-zh`, desactívalo antes de activar `technical-english-companion` o `dsh-plugin-technical-english-companion`. Mantén una sola copia habilitada. Puedes conservar tu instalación habitual y seguir el procedimiento siguiente en un entorno independiente.

## Descargas para macOS

Descarga el ZIP para Codex o el archivo .tgz para DSH. [Descargas de v4.0.0](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.0)

## Cómo funciona

Por defecto, la explicación y las definiciones siguen el idioma de la conversación y los términos técnicos se escriben en inglés. Puedes elegir ambos idiomas por separado. Por ejemplo, con narración en español y términos en japonés, la primera mención puede ser `キャッシュ (almacén temporal de datos)`. El resto de las menciones de esa respuesta usan `キャッシュ`. La primera mención de la siguiente respuesta vuelve a incluir la definición.

Usa «en esta conversación» para mantener una elección y «solo en esta respuesta» para cambiar temporalmente cualquiera de los dos idiomas. Después de un cambio temporal, vuelve la elección de la conversación o el valor predeterminado. Una conversación nueva empieza con los valores predeterminados. El código, los comandos, las rutas y las citas literales se conservan tal como están.

## Instalar en Codex para Mac

1. Obtén y descomprime el ZIP común `technical-english-companion-4.0.0.zip`. El archivo `.tgz` está destinado únicamente a DSH.
2. En el apartado de complementos de Codex, añade un mercado de complementos usando la ruta absoluta de la carpeta descomprimida. Debe contener `.codex-plugin/plugin.json` y `.agents/plugins/marketplace.json`.
3. Busca el origen `Multilingual Terminology Companion` e instala `technical-english-companion`. Comprueba la versión `4.0.0` y que esté habilitado. Mantén habilitado un solo origen de este complemento.
4. En la configuración de hooks, revisa y autoriza `UserPromptSubmit` y `SessionStart`. Ambos ejecutan `src/codex/settings.sh context` para cargar tus preferencias.
5. Abre una conversación nueva para comprobar el resultado.

Para usar el menú **语言**, ejecuta estos comandos desde la carpeta descomprimida en macOS 14 o posterior con Python 3 y Swift 6. El menú permite elegir ambos idiomas y activar o desactivar las anotaciones.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/术语设置.app"
```

Documentación oficial de Codex: [empaquetado e instalación local](https://developers.openai.com/plugins/build/plugins) y [revisión de hooks](https://learn.chatgpt.com/docs/hooks).

## Instalar en DSH para Mac

El paquete admite la instalación en DSH `0.2.2-rc.1` y `0.2.2-rc.3` en macOS. Usa el archivo `.tgz` sin descomprimirlo; la instalación por enlace a una carpeta puede no resolver la interfaz del anfitrión.

Para la aplicación de escritorio, sustituye la ruta por la de tu descarga, ejecuta el comando y reinicia DSH.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
```

Para un perfil de terminal independiente, sigue estos pasos.

1. Guarda `dsh-plugin-technical-english-companion-4.0.0.tgz` sin descomprimir.
2. En Terminal, sustituye la ruta de `DSH_HOME` por una carpeta de prueba independiente y la ruta del archivo por la de tu descarga.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. Comprueba que la lista incluya `dsh-plugin-technical-english-companion` y la versión `4.0.0`. Instalar el paquete no activa por sí solo la entrada dedicada.

Para usar la entrada predeterminada, conserva el modelo que ya tengas configurado, comprueba que el componente `technical-english-companion` esté en ejecución y abre una conversación nueva. Los pasos 4–7 son para la entrada dedicada.
4. Necesitas una conexión existente compatible con Responses API (interfaz de solicitudes y respuestas estructuradas) y una Credential reference (nombre de una credencial ya guardada por DSH). El inicio de sesión de la aplicación no garantiza estos requisitos. Sin una conexión y una referencia compatibles, esta entrada no puede utilizarse; no necesitas abrir otra cuenta.
5. Crea `$DSH_HOME/companion-test.yml` con el contenido siguiente. Sustituye la ruta por la de tu almacén existente, la dirección por la de tu servicio compatible y `EXISTING_CREDENTIAL_REFERENCE` por el nombre existente. `apiKeyEnv` recibe ese nombre, nunca la clave secreta. No copies el contenido del almacén.

```yaml
- id: credentials
  disabled: false
  config:
    path: "/absolute/path/to/existing/.credentials.yaml"
- id: agent-default-model
  config:
    provider: technical-english-companion-deepseek
    model: deepseek-flash
- id: technical-english-companion-responses
  config:
    baseURL: "https://api.deepseek.com"
    apiKeyEnv: EXISTING_CREDENTIAL_REFERENCE
```

6. Desde una carpeta de trabajo de prueba, ejecuta la primera pregunta. Las solicitudes reales se facturan en la cuenta existente. Esta entrada usa Flash con nivel High; acumula la respuesta completa antes de mostrarla y no añade llamadas automáticas de corrección.

```sh
companion_pkg="$DSH_HOME/profiles/headless/node_modules/dsh-plugin-technical-english-companion"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --json "Explica para qué sirve la caché. Solo explica; no uses herramientas."
```

7. La salida contiene eventos JSON. Copia el `sessionId` del evento `"type":"session"` al valor de `companion_session` y continúa con el segundo comando. Conserva los dos argumentos `--patch` en cada turno; deben preceder a `--json`. Usar la misma carpeta sin `--session-id` crea otra conversación.

```sh
companion_session="session-REPLACE_WITH_THE_RETURNED_ID"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --session-id "$companion_session" --json "Da otro ejemplo de cuándo actualizar la caché. Solo explica; no uses herramientas."
```

La entrada dedicada es `technical-english-companion-responses`; su configuración desactiva la entrada predeterminada. Este procedimiento verifica el uso por terminal, y no equivale a una prueba completa de la interfaz de escritorio.

## Probar el uso

> En esta conversación, responde en español y usa el japonés para los términos técnicos. Explica cómo funciona la caché y cuándo se actualiza.

Comprueba que la narración y las definiciones estén en español, que los términos elegidos estén en japonés y que cada término conserve el mismo nombre en el resto de la respuesta. Puedes cambiar temporalmente el idioma de los términos:

> Solo en esta respuesta, usa términos en inglés. Da un ejemplo de cuándo actualizar la caché.

La siguiente pregunta normal vuelve a usar términos en japonés. En cada respuesta, la primera mención incluye una definición.

## Desactivar o desinstalar

En Codex, usa el interruptor o la acción de desinstalación del complemento. Para quitar el paquete del perfil de prueba de DSH, usa el siguiente comando en la misma terminal. Abre una conversación nueva para comprobar el resultado.

```sh
"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion
```

Para dejar de usar la entrada dedicada, omite ambos argumentos `--patch` en las conversaciones nuevas. Después de quitar el paquete, no vuelvas a cargar `cordis.responses.patch.yml` ni la configuración que selecciona su proveedor.

El complemento utiliza el modelo y la cuenta que ya tengas configurados. No crea una cuenta adicional ni guarda su propio historial de conversaciones, vocabulario o progreso. Licencia: [MIT](LICENSE).


---

# 日本語

**[Multilingual Terminology Companion 日本語ガイド](docs/guide-ja.md)**

このプラグインは、Codex または DeepSeek Harness（DSH）で作業を進めながら、ソフトウェア開発の専門用語を学ぶためのものです。macOS 向けのバージョンはどちらも 4.0.0 です。

旧識別子 `technical-terms-en-zh` または `dsh-plugin-technical-terms-en-zh` を使用している場合は、旧版を無効にしてから `technical-english-companion` または `dsh-plugin-technical-english-companion` を有効にします。一つだけを有効にしてください。日常の環境を保ったまま、以下の手順を独立した環境で利用できます。

## macOS 版のダウンロード

Codex 用の ZIP または DSH 用の .tgz をダウンロードします。[v4.0.0 のダウンロード](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.0)

## 動作

説明と用語の意味は会話の言語に合わせ、専門用語は既定で英語を使います。二つの言語は個別に指定できます。例えば、日本語で説明し、専門用語にスペイン語を使う場合、最初は `bucle（処理を繰り返す仕組み）` と書けます。同じ回答内では `bucle` を使い続け、次の回答では最初に意味を添え直します。

「この会話では」と指定すると、会話内で設定が続きます。「今回の回答だけ」と指定した変更は次の回答で元に戻ります。新しい会話は既定の設定から始まります。コード、コマンド、パス、原文の引用はそのまま保ちます。

## Mac 版 Codex へのインストール

1. 共通 ZIP `technical-english-companion-4.0.0.zip` を入手して展開します。`.tgz` は DSH 専用です。
2. Codex のプラグイン画面から、展開したフォルダーの絶対パスを使ってプラグインマーケットを追加します。そのフォルダーには `.codex-plugin/plugin.json` と `.agents/plugins/marketplace.json` が必要です。
3. 配布元 `Multilingual Terminology Companion` から `technical-english-companion` をインストールし、バージョンが `4.0.0` で有効になっていることを確認します。このプラグインは一つの配布元だけを有効にします。
4. フック設定で `UserPromptSubmit` と `SessionStart` の内容を確認して信頼します。どちらも `src/codex/settings.sh context` で言語設定を読み込みます。
5. 新しい会話を開いて動作を確認します。

macOS 14 以降で Python 3 と Swift 6 が使える場合は、展開したフォルダーで次のコマンドを実行します。メニューバーの「语言」から本文と用語の言語を選び、注釈の表示を切り替えられます。

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/术语设置.app"
```

Codex 公式ドキュメント：[パッケージとローカル配布](https://developers.openai.com/plugins/build/plugins)、[フックの確認と信頼](https://learn.chatgpt.com/docs/hooks)。

## Mac 版 DSH へのインストール

このパッケージは macOS の DSH `0.2.2-rc.1` と `0.2.2-rc.3` にインストールできます。ホストのインターフェースを解決できない場合があるフォルダーリンクは使わず、`.tgz` を展開せずに使います。

デスクトップアプリにインストールするには、次のパスをダウンロード先に置き換えて実行し、DSH を再起動します。

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
```

ターミナルで独立したプロファイルを使う場合は、次の手順で設定します。

1. `dsh-plugin-technical-english-companion-4.0.0.tgz` を展開せずに保存します。
2. ターミナルで、`DSH_HOME` の値を独立したテスト用フォルダーに、アーカイブのパスを実際の保存先に置き換えて実行します。

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. 一覧に `dsh-plugin-technical-english-companion` とバージョン `4.0.0` があることを確認します。インストールだけでは、専用入口は有効になりません。

既定の入口を使う場合は、設定済みのモデルを保ち、`technical-english-companion` が実行中であることを確認して新しい会話を開きます。手順 4〜7 は専用入口の設定です。
4. 既存の Responses API（構造化した要求と回答を扱うインターフェース）接続と、Credential reference（DSH に保存済みの認証情報を指す名前）が必要です。アプリへのログインだけでは、この条件を満たすとは限りません。対応する接続と名前がなければ、この入口は利用できません。追加アカウントの作成は不要です。
5. 次の内容で `$DSH_HOME/companion-test.yml` を作成します。保存先を既存の認証情報ファイルのパスに、接続先を対応するサービスのアドレスに、`EXISTING_CREDENTIAL_REFERENCE` を既存の名前に置き換えます。`apiKeyEnv` に指定するのは名前であり、秘密のキー自体ではありません。認証情報ファイルの内容はコピーしません。

```yaml
- id: credentials
  disabled: false
  config:
    path: "/absolute/path/to/existing/.credentials.yaml"
- id: agent-default-model
  config:
    provider: technical-english-companion-deepseek
    model: deepseek-flash
- id: technical-english-companion-responses
  config:
    baseURL: "https://api.deepseek.com"
    apiKeyEnv: EXISTING_CREDENTIAL_REFERENCE
```

6. テスト用の作業フォルダーで最初の質問を実行します。実際の要求は既存アカウントの課金対象です。この入口は Flash の High 設定を使い、回答全体を受け取ってから表示します。自動修正のための追加要求は行いません。

```sh
companion_pkg="$DSH_HOME/profiles/headless/node_modules/dsh-plugin-technical-english-companion"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --json "キャッシュの役割を説明してください。説明だけを行い、ツールは使わないでください。"
```

7. 出力には JSON 形式のイベントが含まれます。`"type":"session"` のイベントにある `sessionId` を `companion_session` にコピーして、次のコマンドで会話を続けます。毎回、二つの `--patch` を `--json` より前に指定します。同じフォルダーでも、`--session-id` を省くと別の会話になります。

```sh
companion_session="session-REPLACE_WITH_THE_RETURNED_ID"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --session-id "$companion_session" --json "キャッシュを更新する場面をもう一つ挙げてください。説明だけを行い、ツールは使わないでください。"
```

専用入口は `technical-english-companion-responses` で、この設定は既定の入口を無効にします。この手順はターミナルでの利用を確認するもので、デスクトップ画面全体の試験を代替しません。

## 使い方の確認

> この会話では日本語で答え、専門用語はスペイン語で書いてください。ループの仕組みを説明してください。

説明と用語の意味が日本語で、選んだ専門用語がスペイン語であることを確認します。専門用語の言語だけを一時的に変えることもできます。

> 今回の回答だけ、専門用語を英語にして、ループを使う例を挙げてください。

次の通常の回答では専門用語がスペイン語に戻ります。各回答で最初に用語が出るときに意味を添えます。

## 無効化とアンインストール

Codex ではプラグイン管理画面から無効化またはアンインストールできます。DSH のテスト用プロファイルから削除するには、同じターミナルで次のコマンドを実行します。結果は新しい会話で確認してください。

```sh
"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion
```

専用入口を使わない新しい会話では、二つの `--patch` を両方省きます。削除後は、`cordis.responses.patch.yml` と専用接続先を選ぶ設定を再び読み込まないでください。

現在設定しているモデルとアカウントを使います。追加のアカウントは作成せず、プラグイン独自の会話履歴、単語記録、学習進捗も保存しません。ライセンスは [MIT](LICENSE) です。


---

# 한국어

**[Multilingual Terminology Companion 한국어 안내서](docs/guide-ko.md)**

이 플러그인은 Codex 또는 DeepSeek Harness(DSH)로 작업하면서 소프트웨어 개발 전문 용어를 익히도록 돕습니다. 두 도구 모두 macOS용 4.0.0 버전을 제공합니다.

이전 식별자 `technical-terms-en-zh` 또는 `dsh-plugin-technical-terms-en-zh`를 사용한다면 기존 플러그인을 비활성화한 뒤 `technical-english-companion` 또는 `dsh-plugin-technical-english-companion`을 활성화하세요. 한 개만 활성화하세요. 일상 환경을 유지하면서 아래 절차를 별도 환경에서 사용할 수 있습니다.

## macOS용 다운로드

Codex용 ZIP 또는 DSH용 .tgz를 다운로드하세요. [v4.0.0 다운로드](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.0)

## 동작 방식

기본적으로 설명과 풀이에는 대화의 언어를 쓰고, 전문 용어는 영어로 표기합니다. 두 언어를 따로 지정할 수 있습니다. 예를 들어 한국어로 설명하고 용어는 스페인어로 쓰면 첫 언급은 `función(호출하면 정해진 작업을 수행하는 코드 단위)`이 될 수 있습니다. 같은 답변에서 다시 언급할 때는 `función`을 쓰고, 다음 답변의 첫 언급에는 뜻을 다시 덧붙입니다.

“이 대화에서는”으로 지정한 설정은 대화 안에서 유지되고 “이번 답변만”으로 지정한 변경은 다음 답변에서 원래 설정으로 돌아갑니다. 새 대화는 기본값에서 시작합니다. 코드, 명령어, 경로, 원문 인용은 그대로 보존합니다.

## Mac용 Codex에 설치

1. 공통 ZIP 파일 `technical-english-companion-4.0.0.zip`을 받아 압축을 풉니다. `.tgz` 파일은 DSH 전용입니다.
2. Codex의 플러그인 화면에서 압축을 푼 폴더의 절대 경로로 플러그인 마켓을 추가합니다. 폴더 안에는 `.codex-plugin/plugin.json`과 `.agents/plugins/marketplace.json`이 있어야 합니다.
3. `Multilingual Terminology Companion` 배포처에서 `technical-english-companion`을 설치합니다. 버전이 `4.0.0`이고 활성화되어 있는지 확인합니다. 이 플러그인은 한 배포처만 활성화합니다.
4. 훅 설정에서 `UserPromptSubmit`과 `SessionStart`를 검토한 뒤 신뢰하도록 설정합니다. 두 훅 모두 `src/codex/settings.sh context`로 언어 설정을 읽습니다.
5. 새 대화를 열어 확인합니다.

Codex 공식 문서: [패키지 및 로컬 배포](https://developers.openai.com/plugins/build/plugins), [훅 검토 및 신뢰](https://learn.chatgpt.com/docs/hooks).

macOS 14 이상에서 Python 3과 Swift 6을 사용할 수 있다면 압축을 푼 폴더에서 아래 명령을 실행하세요. 메뉴 막대의 **语言**을 누르면 두 언어를 선택하거나 용어 풀이를 켜고 끌 수 있습니다.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/术语设置.app"
```

## Mac용 DSH에 설치

macOS의 DSH `0.2.2-rc.1`과 `0.2.2-rc.3`에 설치할 수 있습니다. 폴더 링크는 호스트 인터페이스를 찾지 못할 수 있으므로 `.tgz`의 압축을 풀지 않고 사용하세요.

데스크톱 앱에 설치하려면 아래 경로를 실제 다운로드 경로로 바꾸어 실행한 뒤 DSH를 다시 시작하세요.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
```

터미널에서 별도의 프로필을 사용하려면 다음 단계를 따르세요.

1. `dsh-plugin-technical-english-companion-4.0.0.tgz`를 받아 압축을 풀지 않고 저장합니다.
2. 터미널에서 `DSH_HOME` 값을 별도의 테스트 폴더로 바꾸고, 아카이브 경로를 실제 파일 경로로 바꾼 뒤 실행합니다.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.0.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. 목록의 패키지 이름이 `dsh-plugin-technical-english-companion`인지, 버전 표시가 `4.0.0`인지 확인합니다. 설치만으로는 전용 진입점이 활성화되지 않습니다.

기본 진입점을 쓰려면 기존 모델 설정을 유지하고 `technical-english-companion` 구성 요소가 실행 중인지 확인한 뒤 새 대화를 여세요. 4–7단계는 전용 진입점을 설정하는 절차입니다.
4. 기존 Responses API(구조화된 요청과 답변을 처리하는 인터페이스) 연결과 Credential reference(DSH에 이미 저장된 인증 정보를 가리키는 이름)가 필요합니다. 앱 로그인만으로 이 조건이 충족되지는 않습니다. 호환되는 연결과 이름이 없다면 이 진입점을 사용할 수 없습니다. 새 계정은 필요하지 않습니다.
5. 아래 내용으로 `$DSH_HOME/companion-test.yml`을 만듭니다. 경로는 기존 인증 정보 파일의 경로로, 주소는 호환 서비스의 주소로, `EXISTING_CREDENTIAL_REFERENCE`는 기존 이름으로 바꿉니다. `apiKeyEnv`에는 비밀 키 자체가 아닌 이름을 넣습니다. 인증 정보 파일의 내용을 복사하지 마세요.

```yaml
- id: credentials
  disabled: false
  config:
    path: "/absolute/path/to/existing/.credentials.yaml"
- id: agent-default-model
  config:
    provider: technical-english-companion-deepseek
    model: deepseek-flash
- id: technical-english-companion-responses
  config:
    baseURL: "https://api.deepseek.com"
    apiKeyEnv: EXISTING_CREDENTIAL_REFERENCE
```

6. 테스트용 작업 폴더에서 첫 질문을 실행합니다. 실제 요청은 기존 계정에 과금됩니다. 이 진입점은 Flash의 High 설정을 사용하며, 전체 답변을 받은 뒤 표시합니다. 자동 수정을 위한 추가 요청은 보내지 않습니다.

```sh
companion_pkg="$DSH_HOME/profiles/headless/node_modules/dsh-plugin-technical-english-companion"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --json "캐시의 역할을 설명해 주세요. 설명만 하고 도구는 사용하지 마세요."
```

7. 출력에는 JSON 형식의 이벤트가 포함됩니다. `"type":"session"` 이벤트의 `sessionId`를 `companion_session` 값에 복사하고 다음 명령으로 대화를 이어갑니다. 매번 두 `--patch`를 `--json`보다 앞에 지정하세요. 같은 폴더를 사용해도 `--session-id`를 생략하면 새 대화가 만들어집니다.

```sh
companion_session="session-REPLACE_WITH_THE_RETURNED_ID"
"$companion_dsh" headless \
  --patch "$companion_pkg/cordis.responses.patch.yml" \
  --patch "$DSH_HOME/companion-test.yml" \
  --session-id "$companion_session" --json "캐시를 갱신하는 상황을 하나 더 예로 들어 주세요. 설명만 하고 도구는 사용하지 마세요."
```

전용 진입점은 `technical-english-companion-responses`이며 이 설정은 기본 진입점을 비활성화합니다. 이 절차는 터미널 사용을 확인하는 것이며, 전체 데스크톱 화면 시험을 대신하지 않습니다.

## 사용 확인

> 이 대화에서는 한국어로 답하고 전문 용어는 스페인어로 써 주세요. 함수가 하는 일을 설명해 주세요.

설명과 풀이가 한국어인지, 선택된 전문 용어가 스페인어인지 확인하세요. 전문 용어 언어만 잠시 바꿀 수도 있습니다.

> 이번 답변만 전문 용어를 영어로 쓰고, 함수를 쓰는 예를 하나 더 들어 주세요.

다음 일반 질문에서는 용어가 스페인어로 돌아갑니다. 각 답변에서 전문 용어를 처음 쓸 때마다 뜻을 덧붙입니다.

## 비활성화 및 제거

Codex에서는 플러그인 관리 화면에서 비활성화하거나 제거할 수 있습니다. DSH 테스트 프로필에서 패키지를 제거하려면 같은 터미널에서 다음 명령을 실행하세요. 새 대화에서 결과를 확인하세요.

```sh
"$companion_dsh" plugin --profile headless remove dsh-plugin-technical-english-companion
```

전용 진입점을 사용하지 않는 새 대화에서는 두 `--patch`를 모두 생략하세요. 패키지를 제거한 뒤에는 `cordis.responses.patch.yml`과 전용 연결을 선택하는 설정을 다시 불러오지 마세요.

현재 설정된 모델과 계정을 사용합니다. 추가 계정을 만들지 않으며, 플러그인 자체의 대화 기록, 단어 기록, 학습 진도도 저장하지 않습니다. 라이선스는 [MIT](LICENSE)입니다.
