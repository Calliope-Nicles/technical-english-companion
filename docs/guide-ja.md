# Multilingual Terminology Companion 日本語ガイド

[中文](../README.md) · [English](guide-en.md) · [Español](guide-es.md) · [한국어](guide-ko.md)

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

現在設定しているモデルとアカウントを使います。追加のアカウントは作成せず、プラグイン独自の会話履歴、単語記録、学習進捗も保存しません。ライセンスは [MIT](../LICENSE) です。
