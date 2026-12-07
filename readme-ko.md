# Multilingual Terminology Companion

[English](readme.md) · [中文](readme-cn.md) · [Español](readme-es.md) · [日本語](readme-ja.md) · **한국어**

Mac에서 Codex나 DeepSeek Harness(DSH)로 코드를 작성하면서, 설명은 익숙한 언어로 읽고 전문 용어는 배우고 싶은 언어로 익힐 수 있습니다. 기본 설정에서는 대화 언어로 설명하고 전문 용어는 영어로 표기합니다.

**소스 버전 v4.0.2** · [Codex에 설치하기](#codex에-설치하기) · [DSH에 설치하기](#dsh에-설치하기)

![사진 주위를 도는 화살표가 반복문을 나타냅니다. 카드에서 영어 용어 loop는 처음에 한국어 풀이와 함께 나오고 다음에는 용어만 나옵니다.](assets/readme/term-cards-ko.svg)

## 대화에서 사용해 보기

> 이 대화에서는 한국어로 설명하고 전문 용어는 영어로 써 주세요. 사진 열 장의 이름을 같은 규칙으로 바꾸려면 어떻게 하나요?

**답변 예시**

> **loop**(같은 동작을 되풀이하는 구문)로 사진을 한 장씩 꺼내 이름을 바꿉니다. **loop** 안에 이름을 바꾸는 코드를 한 번만 적으면 됩니다.

새 답변에서는 용어가 처음 나올 때 다시 풀이를 붙입니다. “이번 답변에서만 전문 용어를 스페인어로 써 주세요”라고 하면 그 답변에만 적용되고, 다음 답변부터는 영어로 돌아옵니다. 코드, 명령어, 경로, 원문 인용은 그대로 유지됩니다.

## Codex에 설치하기

`专业语言伴学-4.0.2.dmg`를 열고 앱을 응용 프로그램 폴더로 드래그합니다. 복사한 앱을 열고 3단계에 따라 훅을 허용하세요. Python 3과 Swift 6이 설치된 macOS 14 이상에서는 개발 소스의 루트에서 `python3 scripts/build_codex_installer.py`를 실행해 디스크 이미지를 만들 수 있습니다.

1. ZIP으로 설치하려면 `technical-english-companion-4.0.2.zip`의 압축을 풉니다. Codex의 플러그인 화면에서 `.agents/plugins/marketplace.json`이 들어 있는 폴더를 로컬 마켓플레이스로 추가하세요.
2. **Multilingual Terminology Companion**에서 `technical-english-companion`을 설치하거나 업데이트하고 `4.0.2` 버전이 활성화되어 있는지 확인합니다. 이전 버전이 있으면 한 배포처만 활성화합니다.
3. 설정의 훅 메뉴에서 `UserPromptSubmit`과 `SessionStart`를 검토한 후 신뢰하도록 설정합니다. 두 훅은 메시지를 보내거나 대화가 압축될 때 패키지의 `src/codex/settings.sh context`를 실행해 언어 설정을 읽습니다.

## DSH에 설치하기

`dsh-plugin-technical-english-companion-4.0.2.tgz`는 압축을 풀지 않고 사용합니다. 개발 소스의 루트에서 `python3 scripts/package_release.py`를 실행하면 Codex용 ZIP과 DSH용 패키지가 `dist/release-4.0.2/`에 생성됩니다. 지원하는 Mac용 DSH 버전은 `0.2.2-rc.1`, `0.2.2-rc.3`, `0.2.2-rc.5`입니다. DSH를 종료하고 파일을 내려받은 폴더에서 다음 명령을 실행한 뒤 앱을 다시 엽니다.

```sh
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile desktop add "$PWD/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
```

플러그인 버전이 `4.0.2`이고 기본 구성 요소 `technical-english-companion`이 활성화되어 있는지 확인하세요. 평소 쓰던 모델로 새 대화를 열어 위 예시를 입력해 보세요. 기능을 끄려면 해당 앱의 플러그인 화면에서 비활성화하세요.

<details>
<summary>별도의 DSH 명령줄 프로필에서 사용하기</summary>

터미널에서 별도의 프로필을 사용하려면 다음 단계를 따르세요.

1. `dsh-plugin-technical-english-companion-4.0.2.tgz`를 받아 압축을 풀지 않고 저장합니다.
2. 터미널에서 `DSH_HOME` 값을 별도의 테스트 폴더로 바꾸고, 아카이브 경로를 실제 파일 경로로 바꾼 뒤 실행합니다.

```sh
export DSH_HOME="/absolute/path/to/isolated-dsh"
companion_dsh="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh"
"$companion_dsh" plugin --profile headless add "/absolute/path/to/dsh-plugin-technical-english-companion-4.0.2.tgz" --offline --ignore-scripts
"$companion_dsh" plugin --profile headless list --depth 0
```

3. 목록의 패키지 이름이 `dsh-plugin-technical-english-companion`인지, 버전 표시가 `4.0.2`인지 확인합니다. 설치만으로는 전용 진입점이 활성화되지 않습니다.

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

## Mac 메뉴 막대에서 Codex 언어 설정하기

<img src="assets/readme/menu-settings-ko.svg" width="540" alt="사진 이름 바꾸기 예시의 설정. 용어 풀이를 켜고 본문 언어는 한국어, 용어 언어는 영어로 선택합니다.">

*그림은 앱에 중국어로 표시되는 설정 항목을 한국어로 풀어 쓴 것입니다.*

DMG에는 메뉴 막대 앱이 포함되어 있습니다. ZIP으로 설치했다면 Python 3과 Swift 6이 설치된 macOS 14 이상에서 압축을 푼 폴더로 이동해 다음 명령을 실행하세요. 이전 메뉴 막대 앱이 실행 중이면 먼저 종료합니다.

```sh
python3 scripts/build_codex_menu_app.py --output-dir dist/codex-menu
open "dist/codex-menu/专业语言设置.app"
```

메뉴 막대의 용과 아이콘을 누릅니다. **专业语言标注**는 주석을 켜거나 끄는 스위치입니다. **正文语言**에서 본문과 풀이의 언어를, **专业语言**에서 용어 표기 언어를 고릅니다. 패널 밖을 누르면 닫히며, 다음 메시지를 보낼 때 설정이 적용됩니다.

[공개 버전 다운로드 및 체크섬](https://github.com/Calliope-Nicles/technical-english-companion/releases) · [MIT 라이선스](LICENSE)
