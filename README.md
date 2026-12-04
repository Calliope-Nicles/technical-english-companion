<img src="assets/pitaya-icon.png" alt="像素小火龙果图标" width="80" height="80">

# 专业语言伴学 · Multilingual Terminology Companion

[中文](#中文) · [English](#english) · [Español](#español) · [日本語](#日本語) · [한국어](#한국어)

## 中文

在 Mac 上用 Codex 或 DeepSeek Harness（DSH）写代码时，你可以用熟悉的语言读解释，用另一种语言学习专业名称。默认跟随对话语言回答，用英语标注。正文和专业名称所用的语言可以分别指定。

### 试一句

> 本对话用中文回答，专业语言用日语。请解释缓存为什么能减少重复读取。

回答第一次提到缓存时可以写作「キャッシュ（临时保存可复用数据的区域）」，同一条回答再提到时只写「キャッシュ」。下一条回答会重新给出释义。也可以说「这次专业语言改用韩语」，下一轮就会恢复日语。代码、命令和原样引用保留原文。

### 安装到 Codex

1. 下载并解压 [Codex 安装包](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/technical-english-companion-4.0.1.zip)。在 Codex 的插件页面添加本地插件市场，选择含有 `.agents/plugins/marketplace.json` 的解压目录。
2. 从 **Multilingual Terminology Companion** 安装或更新 `technical-english-companion`，确认版本为 `4.0.1`。如果装过旧版，只启用一个来源。
3. 在「设置 → 钩子」审阅并信任 `UserPromptSubmit` 和 `SessionStart`。两项都运行包内的 `src/codex/settings.sh context`，分别在发送消息和压缩对话时读取语言设置。

### macOS 菜单栏语言

在装有 Python 3 和 Swift 6 工具链的 macOS 14 或更高版本上，可从解压目录构建菜单栏小工具。升级时先退出旧的小火龙果，再打开新版。

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

点菜单栏的小火龙果打开「专业语言设置」。「专业语言标注」控制开关，「正文语言」决定正文和释义的语言，「专业语言」决定专业名称用哪种语言。点面板外即可收起，设置在下次发送消息时生效。macOS 26 配合 Xcode 26 或更新的工具链时，面板使用系统液态玻璃外观。

### 安装到 DSH

下载 [DSH 安装包](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/dsh-plugin-technical-english-companion-4.0.1.tgz)，保留 `.tgz` 格式。支持 Mac 版 DSH `0.2.2-rc.1`、`0.2.2-rc.3` 和 `0.2.2-rc.5`。退出 DSH，在安装包所在目录运行以下命令，再打开应用。

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
```

在插件页面确认版本为 `4.0.1`、默认组件 `technical-english-companion` 已启用，然后新开对话试用上面的例子。需要停用时，在对应应用的插件页面关闭即可。

[下载校验清单](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/SHA256SUMS) · [MIT 许可证](https://github.com/Calliope-Nicles/technical-english-companion/blob/v4.0.1/LICENSE) · [GitHub Release · v4.0.1](https://github.com/Calliope-Nicles/technical-english-companion/releases/tag/v4.0.1)

## English

Learn software development vocabulary while working in Codex or DeepSeek Harness (DSH) on your Mac. Choose one language for explanations and another for technical names. By default, explanations follow the conversation and names appear in English.

### Try it

> For this conversation, answer in English and use Japanese for technical terms. How does a cache reduce repeated reads?

The first mention might read “キャッシュ (temporary storage for data you can reuse).” Later mentions in the same answer use “キャッシュ” alone. Each new answer gives a fresh definition. Say “For this answer only, use Korean for technical terms” to switch for one reply. Your next reply returns to Japanese. Code, commands, paths, and verbatim quotations keep their original spelling.

### Install in Codex

1. Download and extract the [Codex ZIP](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/technical-english-companion-4.0.1.zip). In the Codex plugins view, add the extracted folder containing `.agents/plugins/marketplace.json` as a local marketplace.
2. Install or update `technical-english-companion` from **Multilingual Terminology Companion**. Check that version `4.0.1` is enabled. If upgrading, keep one source for the plugin enabled.
3. In **Settings → Hooks**, review and trust `UserPromptSubmit` and `SessionStart`. Both run the bundled `src/codex/settings.sh context` to load your choices when you send a message or when Codex compacts a conversation.

### Use the Mac menu bar

On macOS 14 or later with Python 3 and Swift 6, run these commands in the extracted folder. If the previous menu helper is open, quit it before starting the new one.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

Click the dragon fruit in the menu bar. **专业语言标注** turns annotations on or off, **正文语言** selects the language of explanations and definitions, and **专业语言** selects the language of technical names. Click outside to dismiss the panel. Codex reads your choices when you send your next message.

### Install in DSH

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

[Release checksums](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/SHA256SUMS) · [MIT license](LICENSE) · [English guide to Multilingual Terminology Companion](docs/guide-en.md)

## Español

Aprende vocabulario de desarrollo de software mientras trabajas con Codex o DeepSeek Harness (DSH) en tu Mac. Puedes leer las explicaciones en un idioma y los nombres técnicos en otro. Por defecto, las explicaciones siguen el idioma de la conversación y los nombres aparecen en inglés.

### Pruébalo

> Durante esta conversación, responde en español y usa el japonés para los términos técnicos. ¿Cómo evita la caché que se repitan las lecturas?

La primera mención puede ser «キャッシュ (almacén temporal de datos reutilizables)». En el resto de esa respuesta verás «キャッシュ» sin repetir la definición. Cada respuesta nueva vuelve a explicar el nombre la primera vez que aparece. Si pides «Solo en esta respuesta, usa el coreano para los términos técnicos», la siguiente respuesta volverá al japonés. El código, los comandos, las rutas y las citas literales conservan su forma original.

### Instalar en Codex

1. Descarga y descomprime el [ZIP para Codex](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/technical-english-companion-4.0.1.zip). En la sección de complementos, añade como catálogo local la carpeta que contiene `.agents/plugins/marketplace.json`.
2. Desde **Multilingual Terminology Companion**, instala o actualiza `technical-english-companion`. Comprueba que esté activa la versión `4.0.1`. Si ya tenías el complemento, deja habilitado un solo origen.
3. En los ajustes de hooks, revisa y autoriza `UserPromptSubmit` y `SessionStart`. Ambos ejecutan `src/codex/settings.sh context` al enviar un mensaje o al compactar la conversación.

### Usar la barra de menús del Mac

En macOS 14 o posterior con Python 3 y Swift 6, ejecuta estos comandos desde la carpeta descomprimida. Si la utilidad anterior sigue abierta, ciérrala primero.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

Haz clic en la pitaya de la barra de menús. **专业语言标注** activa o desactiva las anotaciones, **正文语言** elige el idioma de las explicaciones y definiciones, y **专业语言** elige el de los nombres técnicos. Haz clic fuera para cerrar el panel. Codex aplicará los cambios al enviar el siguiente mensaje.

### Instalar en DSH

Descarga el [paquete para DSH](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/dsh-plugin-technical-english-companion-4.0.1.tgz) y conserva el archivo `.tgz` sin descomprimir. Las versiones compatibles de DSH para Mac son `0.2.2-rc.1`, `0.2.2-rc.3` y `0.2.2-rc.5`. Cierra DSH, ejecuta lo siguiente en la carpeta de la descarga y vuelve a abrir la aplicación.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
```

Comprueba que la versión sea `4.0.1` y que el componente predeterminado `technical-english-companion` esté activo. Abre una conversación con tu modelo habitual y prueba el ejemplo anterior. Puedes desactivar el complemento desde la aplicación donde lo instalaste.

<details>
<summary>Usar un perfil aislado de DSH desde el terminal</summary>

Para un perfil de terminal independiente, sigue estos pasos.

1. Guarda `dsh-plugin-technical-english-companion-4.0.1.tgz` sin descomprimir.
2. En Terminal, sustituye la ruta de `DSH_HOME` por una carpeta de prueba independiente y la ruta del archivo por la de tu descarga.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. Comprueba que la lista incluya `dsh-plugin-technical-english-companion` y la versión `4.0.1`. Instalar el paquete no activa por sí solo la entrada dedicada.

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

</details>

[Sumas de verificación](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/SHA256SUMS) · [Licencia MIT](LICENSE) · [Guía en español de Multilingual Terminology Companion](docs/guide-es.md)

## 日本語

Mac の Codex や DeepSeek Harness（DSH）で開発を進めながら、ソフトウェアの専門用語を学べます。説明を読む言語と、用語を表記する言語は別々に選べます。初期設定では説明に会話の言語を使い、用語を英語で表記します。

### 会話で試す

> この会話では日本語で答え、専門用語はスペイン語で書いてください。キャッシュを使うと同じデータを何度も読み込まずに済むのはなぜですか。

最初は「caché（再利用するデータを一時的に保存する仕組み）」のように表示され、同じ回答の中では以後「caché」とだけ書かれます。次の回答では初出時に改めて説明が付きます。「今回だけ専門用語を韓国語で」と頼むと、その回答だけ韓国語になり、次はスペイン語に戻ります。コード、コマンド、パス、原文の引用はそのまま使えます。

### Codex にインストールする

1. [Codex 用 ZIP](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/technical-english-companion-4.0.1.zip) をダウンロードして展開します。Codex のプラグイン画面で、`.agents/plugins/marketplace.json` が入ったフォルダーをローカルのマーケットプレイスとして追加します。
2. **Multilingual Terminology Companion** から `technical-english-companion` をインストールまたは更新し、`4.0.1` が有効になっていることを確認します。旧版がある場合は、有効にする配布元を一つにします。
3. 設定のフック画面で `UserPromptSubmit` と `SessionStart` の内容を確認し、信頼を許可します。どちらも同梱の `src/codex/settings.sh context` を実行し、メッセージ送信時と会話の圧縮時に設定を読み込みます。

### Mac のメニューバーで設定する

macOS 14 以降で Python 3 と Swift 6 が使える場合は、展開したフォルダーで次のコマンドを実行します。以前のメニューバーアプリが起動中なら、先に終了します。

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

メニューバーのドラゴンフルーツをクリックします。**专业语言标注** で注釈をオン・オフにし、**正文语言** で本文と説明の言語、**专业语言** で用語の言語を選びます。パネルの外をクリックすると閉じます。設定は次のメッセージを送るときに反映されます。

### DSH にインストールする

[DSH 用パッケージ](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/dsh-plugin-technical-english-companion-4.0.1.tgz)をダウンロードし、`.tgz` のまま保存します。Mac 版 DSH の対応バージョンは `0.2.2-rc.1`、`0.2.2-rc.3`、`0.2.2-rc.5` です。DSH を終了し、ダウンロードしたファイルのあるフォルダーで次のコマンドを実行してから、DSH を開き直します。

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
```

バージョンが `4.0.1` で、標準のコンポーネント `technical-english-companion` が有効になっていることを確認します。普段のモデルで新しい会話を開き、上の質問を試してください。停止するときは各アプリのプラグイン画面で無効にできます。

<details>
<summary>DSH のコマンドライン用プロファイルを分けて試す</summary>

ターミナルで独立したプロファイルを使う場合は、次の手順で設定します。

1. `dsh-plugin-technical-english-companion-4.0.1.tgz` を展開せずに保存します。
2. ターミナルで、`DSH_HOME` の値を独立したテスト用フォルダーに、アーカイブのパスを実際の保存先に置き換えて実行します。

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. 一覧に `dsh-plugin-technical-english-companion` とバージョン `4.0.1` があることを確認します。インストールだけでは、専用入口は有効になりません。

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

</details>

[チェックサム](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/SHA256SUMS) · [MIT ライセンス](LICENSE) · [Multilingual Terminology Companion 日本語ガイド](docs/guide-ja.md)

## 한국어

Mac에서 Codex나 DeepSeek Harness(DSH)로 개발하면서 다른 언어의 전문 용어를 익힐 수 있습니다. 설명을 읽을 언어와 용어를 표기할 언어를 따로 선택하세요. 기본값은 대화 언어로 설명하고 용어를 영어로 표기하는 것입니다.

### 대화에서 사용해 보기

> 이 대화에서는 한국어로 답하고 전문 용어는 일본어로 써 주세요. 캐시를 사용하면 같은 데이터를 반복해서 읽는 일이 어떻게 줄어드나요?

처음에는 ‘キャッシュ(다시 쓸 데이터를 잠시 보관하는 공간)’처럼 풀이가 붙고, 같은 답변에서 다시 나올 때는 ‘キャッシュ’만 표시됩니다. 다음 답변에서는 첫 등장에 다시 풀이가 붙습니다. ‘이번 답변에서만 전문 용어를 스페인어로 써 주세요’라고 하면 한 번만 바뀌고 다음 답변부터는 일본어로 돌아옵니다. 코드, 명령어, 경로, 원문 인용은 그대로 유지됩니다.

### Codex에 설치하기

1. [Codex용 ZIP](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/technical-english-companion-4.0.1.zip)을 내려받아 압축을 풉니다. Codex의 플러그인 화면에서 `.agents/plugins/marketplace.json`이 들어 있는 폴더를 로컬 마켓플레이스로 추가합니다.
2. **Multilingual Terminology Companion**에서 `technical-english-companion`을 설치하거나 업데이트하고 `4.0.1` 버전이 활성화되어 있는지 확인합니다. 이전 버전이 있으면 한 배포처만 활성화합니다.
3. 설정의 훅 메뉴에서 `UserPromptSubmit`과 `SessionStart`를 검토한 후 신뢰하도록 설정합니다. 두 훅은 메시지를 보내거나 대화가 압축될 때 패키지의 `src/codex/settings.sh context`를 실행해 언어 설정을 읽습니다.

### Mac 메뉴 막대에서 설정하기

macOS 14 이상에 Python 3과 Swift 6이 설치되어 있다면 압축을 푼 폴더에서 아래 명령을 실행하세요. 이전 메뉴 막대 앱이 실행 중이면 먼저 종료합니다.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

메뉴 막대의 용과 아이콘을 누릅니다. **专业语言标注**는 주석을 켜거나 끄는 스위치입니다. **正文语言**에서 본문과 풀이의 언어를, **专业语言**에서 용어 표기 언어를 고릅니다. 패널 밖을 누르면 닫히며, 다음 메시지를 보낼 때 설정이 적용됩니다.

### DSH에 설치하기

[DSH용 패키지](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/dsh-plugin-technical-english-companion-4.0.1.tgz)를 내려받아 `.tgz` 파일 그대로 둡니다. 지원하는 Mac용 DSH 버전은 `0.2.2-rc.1`, `0.2.2-rc.3`, `0.2.2-rc.5`입니다. DSH를 종료하고 파일을 내려받은 폴더에서 다음 명령을 실행한 뒤 앱을 다시 엽니다.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
```

플러그인 버전이 `4.0.1`이고 기본 구성 요소 `technical-english-companion`이 활성화되어 있는지 확인하세요. 평소 쓰던 모델로 새 대화를 열어 위 예시를 입력해 보세요. 기능을 끄려면 해당 앱의 플러그인 화면에서 비활성화하세요.

<details>
<summary>별도의 DSH 명령줄 프로필에서 사용하기</summary>

터미널에서 별도의 프로필을 사용하려면 다음 단계를 따르세요.

1. `dsh-plugin-technical-english-companion-4.0.1.tgz`를 받아 압축을 풀지 않고 저장합니다.
2. 터미널에서 `DSH_HOME` 값을 별도의 테스트 폴더로 바꾸고, 아카이브 경로를 실제 파일 경로로 바꾼 뒤 실행합니다.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.1.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. 목록의 패키지 이름이 `dsh-plugin-technical-english-companion`인지, 버전 표시가 `4.0.1`인지 확인합니다. 설치만으로는 전용 진입점이 활성화되지 않습니다.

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

</details>

[체크섬](https://github.com/Calliope-Nicles/technical-english-companion/releases/download/v4.0.1/SHA256SUMS) · [MIT 라이선스](LICENSE) · [Multilingual Terminology Companion 한국어 안내서](docs/guide-ko.md)
