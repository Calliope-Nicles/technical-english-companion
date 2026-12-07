# Multilingual Terminology Companion

[English](readme.md) · [中文](readme-cn.md) · [Español](readme-es.md) · **日本語** · [한국어](readme-ko.md)

Mac の Codex や DeepSeek Harness（DSH）でコードを書きながら、説明は読み慣れた言語で、専門用語は学びたい言語で読めます。初期設定では、説明には会話の言語を使い、専門用語は英語で表記します。

**ソース版 v4.0.2** · [Codex にインストールする](#codex-にインストールする) · [DSH にインストールする](#dsh-にインストールする)

![索引から表の該当行を指す矢印と単語カード。スペイン語の índice に初出時だけ日本語の説明が付きます。](assets/readme/term-cards-ja.svg)

## 会話で試す

> この会話では日本語で説明し、専門用語はスペイン語で書いてください。データベースに索引があると、なぜ検索が速くなるのですか。

**回答例**

> **índice**（目的の行を探すための目印）があると、表を先頭から一行ずつ調べずに済むことがあります。たとえば、利用者番号の **índice** を使うと、その番号に該当する行を絞り込めます。

新しい回答では、用語の初出時に改めて説明が付きます。「今回だけ専門用語を韓国語で」と頼むと、その回答だけ韓国語になり、次はスペイン語に戻ります。コード、コマンド、パス、原文の引用はそのまま使えます。

## Codex にインストールする

ドラッグしてインストールするには、`专业语言伴学-4.0.2.dmg` を開き、アプリを「アプリケーション」にドラッグします。コピー先から起動し、手順 3 でフックを許可します。ディスクイメージは、Python 3 と Swift 6 を備えた macOS 14 以降で、開発用ソースのルートから `python3 scripts/build_codex_installer.py` を実行して作成できます。

1. ZIP からインストールする場合は、`technical-english-companion-4.0.2.zip` を展開します。Codex のプラグイン画面で、`.agents/plugins/marketplace.json` が入ったフォルダーをローカルのマーケットプレイスとして追加します。
2. **Multilingual Terminology Companion** から `technical-english-companion` をインストールまたは更新し、`4.0.2` が有効になっていることを確認します。旧版がある場合は、有効にする配布元を一つにします。
3. 設定のフック画面で `UserPromptSubmit` と `SessionStart` の内容を確認し、信頼を許可します。どちらも同梱の `src/codex/settings.sh context` を実行し、メッセージ送信時と会話の圧縮時に設定を読み込みます。

## DSH にインストールする

`dsh-plugin-technical-english-companion-4.0.2.tgz` は展開せずに使います。開発用ソースのルートで `python3 scripts/package_release.py` を実行すると、Codex 用 ZIP と DSH 用パッケージが `dist/release-4.0.2/` に生成されます。Mac 版 DSH の対応バージョンは `0.2.2-rc.1`、`0.2.2-rc.3`、`0.2.2-rc.5` です。DSH を終了し、ダウンロードしたファイルのあるフォルダーで次のコマンドを実行してから、DSH を開き直します。

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
```

バージョンが `4.0.2` で、標準のコンポーネント `technical-english-companion` が有効になっていることを確認します。普段のモデルで新しい会話を開き、上の質問を試してください。停止するときは各アプリのプラグイン画面で無効にできます。

<details>
<summary>DSH のコマンドライン用プロファイルを分けて試す</summary>

ターミナルで独立したプロファイルを使う場合は、次の手順で設定します。

1. `dsh-plugin-technical-english-companion-4.0.2.tgz` を展開せずに保存します。
2. ターミナルで、`DSH_HOME` の値を独立したテスト用フォルダーに、アーカイブのパスを実際の保存先に置き換えて実行します。

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. 一覧に `dsh-plugin-technical-english-companion` とバージョン `4.0.2` があることを確認します。インストールだけでは、専用入口は有効になりません。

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

## Mac のメニューバーで Codex の言語を設定する

<img src="assets/readme/menu-settings-ja.svg" width="540" alt="索引の例に合わせた設定。注釈をオンにし、本文の言語に日本語、用語の言語にスペイン語を選びます。">

*図では、アプリに中国語で表示される設定項目を日本語で示しています。*

DMG にはメニューバー用のアプリが付属します。ZIP からインストールした場合は、Python 3 と Swift 6 が使える macOS 14 以降で、展開したフォルダーから次のコマンドを実行します。以前のメニューバーアプリが起動中なら、先に終了します。

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

メニューバーのドラゴンフルーツをクリックします。**专业语言标注** で注釈をオン・オフにし、**正文语言** で本文と説明の言語、**专业语言** で用語の言語を選びます。パネルの外をクリックすると閉じます。設定は次のメッセージを送るときに反映されます。

[公開版のダウンロードとチェックサム](https://github.com/Calliope-Nicles/technical-english-companion/releases) · [MIT ライセンス](LICENSE)
