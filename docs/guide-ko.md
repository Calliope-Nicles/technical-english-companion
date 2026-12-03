# Multilingual Terminology Companion 한국어 안내서

[中文](../README.md) · [English](guide-en.md) · [Español](guide-es.md) · [日本語](guide-ja.md)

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

현재 설정된 모델과 계정을 사용합니다. 추가 계정을 만들지 않으며, 플러그인 자체의 대화 기록, 단어 기록, 학습 진도도 저장하지 않습니다. 라이선스는 [MIT](../LICENSE)입니다.
