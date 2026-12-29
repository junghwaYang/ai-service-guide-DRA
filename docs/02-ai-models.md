# 2장. AI 모델 고르기

모델 이름을 외우지 말고 등급을 기억하세요. 모델은 몇 달마다 새로 나오지만, 회사마다 "최상위 / 균형 / 가벼운" 세 등급으로 나누는 구조는 거의 바뀌지 않습니다.

## 3대 회사와 대표 모델 (2026년 12월 기준)

| 회사 | 서비스 이름 | 최상위 등급 | 일상 업무용 | 이미지 생성 | 특징 |
| --- | --- | --- | --- | --- | --- |
| Anthropic | Claude | Fable 5.2 | Opus 5.5, Sonnet 5.5 | 없음 | 코딩과 긴 작업에 강함 |
| OpenAI | ChatGPT | GPT-6.2 Astra | GPT-6.2 Sol | 있음 (GPT Image 2.6) | 범용성, 사용자 수가 가장 많음 |
| Google | Gemini | Gemini 4 Carbon | Gemini 4 Neon | 있음 (Nano Banana 3) | 구글 서비스(문서, 드라이브)와 연동 |

이름이 헷갈리는 이유는 서비스 이름과 모델 이름이 다르기 때문입니다. ChatGPT는 앱 이름이고, 그 안에서 GPT-6.2라는 모델이 돌아갑니다. Claude와 Gemini도 같은 구조입니다. [출처](https://www.logicweb.com/best-ai-models-december-2026/)

## 등급별 선택 기준

| 등급 | 이런 일에 쓰기 | 단점 | 비유 |
| --- | --- | --- | --- |
| 최상위 | 앱 전체 설계, 복잡한 버그, 오래 걸리는 작업 | 느리고 비쌈 | 수석 전문가 |
| 균형 | 기능 추가, 화면 수정, 글쓰기 대부분 | 정말 어려운 문제에서 가끔 막힘 | 경력 많은 실무자 |
| 가벼운 | 짧은 질문, 요약, 번역, 반복 작업 | 깊은 판단이 필요한 일에 약함 | 빠른 신입 |

## 작업별 추천

| 하고 싶은 일 | 추천 | 이유 |
| --- | --- | --- |
| 앱이나 웹사이트를 만들기 | Claude (Claude Code) | 파일을 직접 만들고 고치는 코딩 에이전트가 가장 안정적 |
| 아이디어 정리, 자료 조사 | 아무 회사의 균형 등급 | 차이가 크지 않음, 익숙한 것을 쓰기 |
| 구글 문서, 시트 작업 | Gemini | 구글 서비스 안에서 바로 쓸 수 있음 |
| 이미지 생성 | ChatGPT(GPT Image) 또는 Gemini(Nano Banana) | Claude는 사진이나 일러스트를 생성하지 못함. 아래 절 참고 |

## 이미지 생성 도구: 회사별 유무와 강점

이미지를 만드는 모델은 글을 쓰는 대화 모델과 별개입니다. 같은 앱 안에 붙어 있어도 이미지는 이미지 전용 모델이 만듭니다.

| 회사 | 이미지 생성 | 대표 이미지 모델 | 정리 |
| --- | --- | --- | --- |
| Anthropic | 없음 | 없음 | Claude는 사진이나 일러스트를 생성하지 않습니다. 대신 HTML과 SVG 코드로 도형, 차트, 다이어그램을 그리고, 올린 이미지를 읽고 분석합니다 |
| OpenAI | 있음 | GPT Image 2.6 (2026년 11월 4일 출시) | ChatGPT 안에서 생성과 편집. 글자가 들어간 이미지에 강한 편 |
| Google | 있음 | Nano Banana 3 (2026년 12월 8일 출시) | Gemini 앱과 API에서 생성과 편집. 사진 같은 이미지, 부분 수정, 레이어 분리에 강한 편 |

용도별로 강한 모델은 아래와 같습니다.

| 만들려는 것 | 강한 쪽 | 근거와 주의 |
| --- | --- | --- |
| 글자가 들어간 이미지 (포스터, 썸네일, 배너) | GPT Image 2.6, Nano Banana 3가 접전. 글자만 중요하면 Ideogram (3대 회사 밖) | 구글 모델 카드는 자체 시험에서 Nano Banana 3의 글자 점수를 0.716, 이전 GPT 모델을 0.652로 발표했습니다. 반면 Arena 순위(2026년 12월 8일)는 텍스트로 이미지 만들기에서 GPT Image 2.6이 2위, Nano Banana 3이 7위였습니다. 제작사 자체 점수와 외부 순위가 엇갈리므로 같은 문구로 두 모델을 직접 시험해 보세요 |
| 그래픽 (로고, 아이콘, 일러스트, 벡터 파일) | 벡터가 목적이면 Recraft (3대 회사 밖). 3대 회사 안에서는 Nano Banana 3의 편집 가능한 SVG, GPT Image 2.6의 SVG 출력 | 두 모델의 SVG 기능은 출시 직후라 2차 자료 기준입니다. Claude는 단순한 도형과 다이어그램만 코드로 그릴 수 있고, 복잡한 일러스트는 어렵습니다 |
| 사진 같은 이미지, 제품 사진, 일부만 고치는 편집 | Nano Banana 3 | 오브젝트나 글자 한 줄만 골라 수정하고, 이미지를 3~6개 레이어로 나눌 수 있다고 소개됩니다 |

- Nano Banana 3의 모델 카드는 작은 글자(1K 해상도에서 흐릿함)와 긴 문단을 약점으로 적었습니다. 이미지 안의 글자는 항상 철자를 확인하세요.
- 한글 글자의 정확도는 이 조사에서 확인하지 못했습니다. 한글 포스터가 필요하면 먼저 짧은 문구로 시험해 보세요.
- 이 절의 "강한 쪽"은 제작사 발표, 순위 사이트, 블로그 리뷰를 종합한 판단이고, 모델은 몇 달마다 바뀝니다.

## 같은 AI, 다른 도구: 앱과 CLI

모델은 AI 프로그램 자체이고, 앱과 CLI는 그 모델을 쓰는 창구입니다. 같은 모델이라도 어느 창구로 쓰느냐에 따라 할 수 있는 일이 달라집니다. CLI(Command Line Interface)는 터미널에 글자로 명령을 입력해 프로그램을 쓰는 방식입니다.

가장 큰 차이는 파일을 다룰 수 있는가가 아니라, 무엇을 대상으로 일하고 어떤 기록을 남기는가입니다. 일반 대화창도 문서, 표, 발표자료 같은 결과물 파일을 만들 수 있습니다. 하지만 서비스 코드가 들어 있는 프로젝트 폴더를 Git 기록과 함께 고치는 일은 코딩 에이전트의 몫입니다.

### Anthropic의 도구

| 도구 | 무엇인가 | 할 수 있는 일 | 맞는 사람 |
| --- | --- | --- | --- |
| Claude 앱의 기본 대화창 (예전의 Chat과 Cowork가 통합됨) | 한 입력창에서 질문부터 파일 작업까지 처리 | 질문, 글쓰기, 자료 조사, 문서·표·발표자료 같은 파일 만들기, 예약 작업. 코드 프로젝트를 Git 기록과 함께 고치는 용도는 아님 | 모든 사람 |
| Claude 데스크톱 앱의 Code 탭 | 화면으로 쓰는 Claude Code | 폴더를 지정하면 파일을 만들고 고침. 바뀐 내용을 화면에서 확인하고, 여러 작업을 나란히 진행하고, 만든 화면을 미리 봄 | 터미널이 낯선 입문자 |
| Claude Code CLI | 터미널에서 쓰는 Claude Code | Code 탭과 같은 엔진이지만 에이전트 팀, 스크립트 연결(--print), Agent SDK, 모든 권한 모드를 쓸 수 있음 | 터미널에 익숙한 개발자 |

- 2026년 9월 16일에 Cowork가 일반 채팅과 합쳐져 별도 모드가 없어졌습니다. 한 입력창에 요청하면 Claude가 답만 할지, 파일을 다루는 긴 작업으로 이어갈지 스스로 판단합니다. 예전 Cowork 작업은 Recents(최근 항목)에 대화와 함께 표시됩니다. 단계적으로 배포되어서, 계정에 따라 Chat과 Cowork가 나뉜 화면이 남아 있을 수 있습니다.
- 반복 실행하는 예약 작업(Scheduled tasks)도 일반 대화창에서 만들고, 화면의 예약됨 항목에서 확인합니다. 메뉴 이름은 앱 버전과 요금제에 따라 다르게 보일 수 있습니다.
- 일반 대화창의 파일 작업은 기본적으로 Anthropic 클라우드에서 실행됩니다. 내 컴퓨터의 폴더나 브라우저가 필요한 작업은 데스크톱 앱이 켜져 있어야 합니다. 내 컴퓨터에서만 돌리려면 Code 탭을 씁니다.
- Code 탭과 CLI는 같은 설정 파일과 CLAUDE.md를 읽습니다. 4장에서 만드는 작업 규칙은 두 곳에 똑같이 적용됩니다.
- Code 탭은 앱에 Claude Code가 들어 있어서 따로 설치할 것이 없습니다. CLI는 별도로 설치해야 합니다.
- 터미널에서 하던 작업은 `/desktop` 명령으로 데스크톱 앱에 옮겨 이어갈 수 있습니다.

#### Code 탭과 CLI의 세부 차이

엔진은 같지만 기능이 똑같지는 않습니다. 아래는 Anthropic 공식 문서에서 확인한 차이입니다.

| 항목 | Code 탭 (데스크톱 앱) | Claude Code CLI |
| --- | --- | --- |
| 에이전트 팀 (여러 Claude가 서로 토론하고 작업을 나눔) | 쓸 수 없음. 대신 한 세션 안의 동적 워크플로우를 사용 | 쓸 수 있음 (실험 기능, 기본 꺼짐) |
| 스크립트와 자동화 (`--print`, Agent SDK) | 없음. 화면에서 대화로만 사용 | 있음 |
| 권한 모드 | Manual, Accept edits, Plan, Auto. dontAsk는 기본값으로 지정할 때만 | 모든 모드 사용 가능 |
| 외부 AI 서비스 연결 (Bedrock 등) | 기본은 Anthropic API. 연결하려면 별도 배포판 필요 | 직접 연결 가능 |
| Code Mode (실험 기능) | 켜도 적용되지 않음 | 사용 가능 |
| `/config`, `/ide` 같은 터미널 명령 | 다르게 동작하거나 "사용할 수 없음" 응답 | 정상 동작 |
| MCP 서버 설정 파일 | claude_desktop_config.json도 읽음 | 읽지 않음. `claude mcp add-from-claude-desktop`으로 복사 |
| 코드 변경 확인 | 줄 단위 댓글이 되는 시각적 비교 화면 | 터미널 출력 |
| 앱 미리보기, iOS 시뮬레이터 화면 | 내장 Browser pane과 시뮬레이터 pane | 없음. 컴퓨터 사용 기능으로 대신함 |
| 여러 작업 동시 진행 | 사이드바 탭으로 나란히 | 터미널을 여러 개 열어서 |
| 첨부 파일 | 이미지와 PDF | 이미지 |
| 반복 작업 | 예약 작업 화면 | cron, CI |
| 컴퓨터 사용 | macOS와 Windows | macOS (`/mcp`로 켬) |

- 에이전트 팀은 리드 Claude가 팀원 Claude들에게 일을 나눠 주고, 팀원끼리 메시지로 서로의 주장을 반박하며 결론을 모으는 기능입니다. 공식 문서의 예시도 "여러 가설을 세운 팀원들이 서로 반증하는 과학 토론"입니다. 쓰려면 CLI에서 환경 변수 `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`을 켜야 하고, 한 세션에 팀 하나만 만들 수 있으며, 토큰을 많이 씁니다.
- 업데이트: CLI는 설치 방식에 따라 백그라운드에서 자동으로 최신이 되고 `claude update`로 직접 올릴 수도 있습니다. 데스크톱 앱은 자기 안에 들어 있는 Claude Code 버전이 앱 업데이트에 묶여 있고, 앱 메뉴의 Check for Updates로 올립니다. 공식 문서에는 갱신 주기가 적혀 있지 않습니다. 사용자 보고(GitHub 이슈)에 따르면 앱의 내장 버전은 앱 릴리스에 고정되어 CLI보다 늦게 따라오는 경우가 있고, 앱에서는 버전을 고정할 수 없습니다. 새 기능을 가장 빨리 쓰려면 CLI가 유리하다는 말은 대체로 맞지만, 항상 그렇다고 단정할 수는 없습니다.

### OpenAI의 도구

| 도구 | 무엇인가 | 할 수 있는 일 | 맞는 사람 |
| --- | --- | --- | --- |
| ChatGPT 데스크톱 앱의 ChatGPT (Chat, Work) | 대화와 업무 작업 | 질문, 글쓰기, 자료 정리(Chat), 파일을 다루는 긴 업무(Work). 코드 프로젝트를 Git 기록과 함께 고치는 용도는 아님 | 모든 사람 |
| ChatGPT 데스크톱 앱의 Codex | 화면으로 쓰는 코딩 에이전트 | 프로젝트의 파일을 직접 고침. 여러 작업을 나란히 진행하고, Git 기능과 자동화를 화면에서 사용 | 터미널이 낯선 입문자 |
| Codex CLI | 터미널에서 쓰는 코딩 에이전트 | 앱의 Codex와 같은 계정과 설정을 사용. `codex exec`로 스크립트와 CI에 연결 | 터미널에 익숙한 개발자 |

- Codex 데스크톱 앱은 2026년 7월 9일에 ChatGPT 데스크톱 앱으로 합쳐졌습니다. 지금은 앱 하나 안에서 ChatGPT(그 안에 Chat과 Work)와 Codex를 골라 씁니다. 예전 ChatGPT 앱은 "ChatGPT Classic"이라는 이름으로 남아 있습니다.
- 2026년 11월 2일에 OpenAI가 Chat과 Work 탭을 하나로 합친다고 알렸고, 11월 25일 기준으로 일부 Pro 구독자부터 배포가 시작되었습니다. 모든 사용자에게 적용되는 시점은 확인되지 않았습니다. 이 통합에서도 Codex는 별도 도구로 남습니다.
- 앱의 Codex와 Codex CLI는 같은 설정과 AGENTS.md 파일을 읽습니다. AGENTS.md는 Claude Code의 CLAUDE.md에 해당하는 규칙 파일입니다.

#### 앱의 Codex와 Codex CLI의 세부 차이

| 항목 | ChatGPT 앱의 Codex | Codex CLI |
| --- | --- | --- |
| 화면 | 프로젝트별 채팅 목록, 변경 내용 비교 화면, 내장 터미널 | 터미널 화면 하나 |
| 여러 작업 동시 진행 | 프로젝트와 채팅 여러 개를 나란히 보면서 관리 | 터미널 창을 여러 개 열어서 직접 관리 |
| Git worktree | 앱에 통합된 기능. 새 채팅을 worktree에서 시작하고, 환경 준비 스크립트를 자동 실행 | `--worktree` 옵션과 `/worktree` 명령으로 사용. 로컬 실행에서만 가능 |
| 예약 작업(자동화) | 있음. 앱 화면에서 만들고 관리 | 관리 화면 없음 |
| 내장 브라우저 | 있음 | 없음 |
| 플러그인 화면 | 있음. 마켓플레이스와 설치 화면 | 플러그인은 쓸 수 있으나 화면은 없음 |
| 스크립트와 CI 연결 | 해당 없음 | `codex exec`로 비대화형 실행. 파이프라인에 AI 단계를 넣을 때 사용 |
| 설치 | ChatGPT 데스크톱 앱 안에 포함. macOS와 Windows | npm, Homebrew, 설치 스크립트. macOS, Linux, Windows |
| 같은 것 | 같은 에이전트, 같은 계정, 같은 AGENTS.md, 스킬과 MCP 서버 재사용 | 앞 칸과 동일 |

- 공식 개발자 커뮤니티의 비교표는 기능이 가장 많은 쪽을 데스크톱으로, 터미널 작업과 스크립트와 CI에는 CLI를 권합니다. 같은 프로젝트에서 두 곳을 섞어 써도 됩니다.
- 위 표의 "앱에만 있음"과 "CLI에만 있음" 중 공식 문서로 직접 확인한 것은 worktree, 내장 브라우저, 예약 작업 화면, `codex exec`, 설치 방식입니다.
- 아래 항목은 2차 자료(비교 블로그 등)에만 있어 확정하지 않았습니다. 원격 서버(SSH) 프로젝트 지원, 휴대폰 승인, Intel Mac 지원 여부, 앱이 새 기능을 먼저 받는다는 말입니다. 필요하면 공식 문서에서 다시 확인하십시오.
- Linux용 앱은 미리보기 단계로 알려져 있으나 이번 조사에서 공식 문서로 확인하지는 못했습니다.
- 갱신 주기는 공식 문서에 적혀 있지 않습니다. CLI는 변경 기록 페이지에 버전별로 올라옵니다.

### 두 회사 도구의 대응 관계

| 용도 | Anthropic | OpenAI |
| --- | --- | --- |
| 대화와 문서 작업 | Claude 앱의 기본 대화창 | ChatGPT 앱의 ChatGPT |
| 화면으로 코딩 | Claude 앱의 Code 탭 | ChatGPT 앱의 Codex |
| 터미널로 코딩 | Claude Code CLI | Codex CLI |
| AI가 읽는 규칙 파일 | CLAUDE.md | AGENTS.md |

### 고르는 기준

- 서비스를 만들 때는 대화형 창이 아니라 코딩 에이전트를 씁니다. 대화형 창에서 코드를 받아 복사해 붙이는 방식은 무엇이 바뀌었는지 기록이 남지 않습니다.
- 입문자는 화면으로 쓰는 코딩 에이전트(Code 탭 또는 앱의 Codex)로 시작합니다. 이 교재의 4장 이후는 Claude Code를 기준으로 설명합니다.
- CLI는 자동화가 필요해질 때 배워도 늦지 않습니다. 엔진이 같아서 익힌 지시 방법은 그대로 쓸 수 있습니다.
- 에이전트 팀 토론처럼 CLI에만 있는 기능이 필요하거나, 가장 새 기능을 바로 쓰고 싶으면 CLI를 씁니다. 코드 변경을 눈으로 확인하는 일이 많으면 Code 탭이 편합니다. 두 곳을 같은 프로젝트에서 함께 써도 됩니다.
- Codex도 같습니다. 여러 작업을 화면에서 나란히 관리하거나 내장 브라우저와 예약 작업을 쓰려면 앱, 스크립트와 CI에 넣으려면 CLI가 맞습니다.

이 절의 내용은 2026년 12월 기준입니다. 출처: [Claude Code 데스크톱 문서](https://code.claude.com/docs/en/desktop), [Claude Code 데스크톱 시작하기](https://code.claude.com/docs/en/desktop-quickstart), [Codex 앱 기능](https://developers.openai.com/codex/app/features.md), [새 ChatGPT 데스크톱 앱으로 옮기기](https://help.openai.com/en/articles/20001276), [Claude Cowork와 채팅이 하나의 Claude로 통합됨](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude), [웹·데스크톱·모바일에서 Cowork 사용하기](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile), [Claude Code 에이전트 팀](https://code.claude.com/docs/en/agent-teams), [Claude도 이미지를 만들 수 있나요? (Anthropic 도움말)](https://support.claude.com/en/articles/9002504-can-claude-produce-images), [Nano Banana 3 모델 카드 (Google DeepMind)](https://deepmind.google/models/model-cards/nano-banana-3/), [Nano Banana 3 리뷰와 Arena 순위](https://aimlapi.com/blog/nano-banana-3-review), [GPT Image 2.6 출시 정리](https://wpnews.pro/news/gpt-image-2-6-is-out-markup-editing-svg-and-gif-output-and-what-it-costs-per), [데스크톱 앱 내장 Claude Code 버전 고정 문제(GitHub 이슈)](https://github.com/anthropics/claude-code/issues/116671), [Codex CLI 개요](https://learn.chatgpt.com/docs/codex/cli), [Codex CLI 명령 옵션](https://learn.chatgpt.com/docs/cli/reference), [Codex 앱 소개(OpenAI)](https://openai.com/index/introducing-the-codex-app/), [Codex 데스크톱, CLI, API 비교(OpenAI 개발자 커뮤니티)](https://community.openai.com/t/codex-desktop-cli-and-apis-a-practical-comparison-for-developers/1409910)

## 기억할 원칙 3가지

1. 결과가 이상하면 모델을 바꾸기 전에 지시를 먼저 고친다. 대부분의 문제는 지시가 모호해서 생깁니다.
2. 처음에는 균형 등급으로 시작하고, 막힐 때만 최상위로 올린다.
3. AI는 틀린 내용을 자신 있게 말할 수 있다. 숫자, 날짜, 사실은 따로 확인합니다. 증거로 확인하는 방법은 5장에서 다룹니다.

## 실습

1. 같은 질문(예: "내 서비스 소개문을 3줄로 써줘")을 균형 등급과 가벼운 등급 모델에 각각 해 본다.
2. 결과를 비교하고, 차이가 모델 때문인지 지시 때문인지 적어 본다.

## 이해 확인 퀴즈

답을 고르면 바로 정답과 이유가 나옵니다. 점수는 저장되지 않으니 편하게 풀어 보세요.

<ChapterQuiz chapter="2" />

## 이 장의 체크

- [ ] 서비스 이름과 모델 이름을 구분할 수 있다
- [ ] 작업에 맞는 모델 등급을 고를 수 있다
- [ ] 대화형 창, 화면으로 쓰는 코딩 에이전트, CLI의 차이를 설명할 수 있다
- [ ] Claude에는 이미지 생성이 없고 ChatGPT와 Gemini에는 있다는 것을 설명할 수 있다
- [ ] 에이전트 팀처럼 CLI에만 있는 기능이 있다는 것을 알고 있다
