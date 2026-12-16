# 포트폴리오 프로젝트 탐색 — 객체지향 설계 개선

**이준혁 · 객체지향프로그래밍 과제 2**

[제출용 Public 저장소](https://github.com/junehuk/portfolio-oop-assignment) · [실행 사이트](https://junehuk.github.io/portfolio-oop-assignment/)

> 프로젝트 검색·기술 태그 필터·초기화를 추가하고, 콘텐츠·원본 목록·검색 상태의 책임을 객체로 분리했습니다. 이 README에 개선 전후, 설계 결정, 실행 방법과 실제 검증 결과를 모두 정리했습니다.

## 1. 무엇을 왜 개선했는가?

기준은 기존 GitHub Pages의 오래된 빌드가 아닌, 함께 업데이트한 최신 React·TypeScript 포트폴리오입니다. 이전에는 `HomePage`가 일반 객체 배열을 직접 순회해 프로젝트를 표시했습니다. 실행 시 콘텐츠 검증이나 탐색 조건을 담당하는 객체가 없어, 검색 기능을 추가하면 화면에 여러 책임이 섞이기 쉬웠습니다.

프로젝트를 찾는 기능을 추가하면서 **콘텐츠 규칙·목록 관리·조건 판단·화면 표시를 분리**했습니다. 새 프로젝트가 추가돼도 검색 로직과 카드 표시 코드를 고치지 않도록 하고, 잘못된 요청 후에도 기존의 유효한 상태를 유지하는 것이 개선 목적입니다.

| 구분 | 개선 전 | 개선 후 |
|---|---|---|
| 목록 표시 | 원본 배열을 HomePage에서 직접 순회 | 검색 객체의 결과를 기존 카드로 표시 |
| 식별·검증 | 제목을 화면 key로 사용, 정적 타입만 검사 | 고유 ID 사용, 공백 제목·빈 태그·중복 ID 검증 |
| 탐색 | 전체 목록만 표시 | 검색어·기술 태그 AND 조건, 초기화·빈 결과 안내 |
| 원본 보호 | 일반 배열·객체 참조 | 비공개 상태와 방어적 복사 |
| 유지한 동작 | 프로젝트 카드·상세보기·이미지 탭 | 기존 콘텐츠와 상세보기 유지, 닫기 후 탐색 조건 보존 |

**변경 전 자료:** 작업 시작 시 소스·이미지·설정을 [baseline/](baseline/)에 보관했습니다(의존성·빌드 결과·배포 계정 설정 제외). [이전 HomePage](baseline/src/pages/HomePage.tsx)와 [현재 HomePage](src/pages/HomePage.tsx)를 비교할 수 있으며, [MANIFEST.json](baseline/MANIFEST.json)의 SHA-256으로 보관 파일 56개의 무결성을 확인합니다.

## 2. 객체의 상태·책임과 협력

| 객체·구현 코드 | 관리하는 상태 | 책임과 동작 |
|---|---|---|
| [Project](src/domain/Project.ts) | 비공개 ID·콘텐츠 | 생성 시 ID·제목·태그 검증, `matches`·`hasTag`로 일치 판단, `toView`로 콘텐츠 사본 제공 |
| [ProjectCatalog](src/domain/ProjectCatalog.ts) | ID별 프로젝트 Map | `add`에서 중복 ID 거부, `all`로 등록 순서의 목록 사본 제공, 기술 목록 도출 |
| [ProjectSearch](src/domain/ProjectSearch.ts) | 협력할 목록·검색어·선택 태그 | 조건 변경·검증, `results`로 AND 조건 결과 제공, `reset`으로 초기화 |

[ProjectExplorer](src/components/portfolio/ProjectExplorer.tsx)는 React 화면 컴포넌트입니다. 실제 [프로젝트 데이터](src/data/projects.ts)로 위 객체들을 만들고 사용자 입력을 전달하며, 결과를 기존 카드와 상세 모달로 표시합니다. 검색 규칙을 화면에서 다시 구현하지 않습니다.

**협력 사례:** 사용자가 React 태그 선택 → 화면이 `Search.setTag('React')` 요청 → Search가 Catalog의 태그 목록으로 검증 후 상태 변경 → `results()`가 Catalog의 원본 목록을 받아 각 Project에 `matches`·`hasTag` 요청 → 화면이 결과 Project의 `toView()`로 카드를 표시합니다. 객체지향 코드는 이 실제 화면 실행 경로에 사용됩니다.

## 3. 중요한 설계 결정과 객체지향 개념

**① 캡슐화·합성·방어적 복사.** `#` 비공개 필드로 상태의 직접 수정을 막습니다. Project는 입력과 표시용 반환값을 깊게 복사하고, Catalog는 배열 사본을 반환합니다. 외부에서 반환값을 수정해도 원본 콘텐츠와 등록 순서는 유지됩니다. 프로젝트·목록·검색은 부모/자식 관계가 아니므로 상속을 억지로 도입하지 않고, 서로 다른 책임의 객체를 합성해 협력하도록 했습니다.

**② 검증 후 변경해 규칙 유지.** 중복 ID는 등록 전에, 존재하지 않는 기술 태그는 조건 대입 전에 거부합니다. 거부 시 예외를 던지고 이전의 유효한 상태를 유지합니다. 검색은 원본을 수정하지 않으므로 초기화하면 처음 목록과 순서가 복구됩니다. 공백 제목·ID와 빈 태그는 허용하지 않으며 기술 태그의 공백·중복은 정리합니다.

검색어는 앞뒤 공백과 영문 대소문자를 무시하고 제목·소개·설명·기술에 부분 일치합니다. 기술 태그는 등록된 값과 정확히 일치하고 하나만 선택합니다. 두 조건은 AND로 결합하며, 같은 태그를 다시 누르면 태그만 해제됩니다. 화면에서는 등록된 태그만 제공하고, 잘못된 태그 요청은 자동 테스트에서 직접 호출해 확인합니다.

## 4. 실제 확인한 동작과 결과

2026-12-16, Windows·Node.js v24.14.0·Chrome 158 환경에서 검증했습니다. GitHub에 올린 코드를 **별도 빈 폴더로 새로 clone**해 `npm ci`, 테스트, 원본 해시, 린트·빌드도 재확인했습니다. 단위 테스트는 실제 객체를 사용하며 외부 API나 mock에 의존하지 않습니다.

| 사례 | 입력·요청 조건 | 예상 결과 | 실제 |
|---|---|---|---|
| 정상 검색 T04 / B02 | ` FOCUS ` 입력 | 공백·대소문자를 무시하고 Focus AI만 표시 | 통과 |
| 경계 T05 / B03 | Focus 검색 + React 태그 | 결과 0개, 화면에는 빈 결과 안내 | 통과 |
| 복구 T06 / B04 | 빈 결과에서 조건 초기화 | 조건 해제, 원래 순서의 전체 3개 복구 | 통과 |
| 잘못된 변경 T07 | React+여기 조건에서 없는 태그 요청 | 예외 발생, 기존 조건과 여기도 결과 유지 | 통과 |
| 콘텐츠 규칙 T01·03·12 | 공백 제목·빈 태그·중복 ID 등록 | 잘못된 등록 거부, 기존 목록 유지 | 통과 |
| 원본 보호 T02·08 | 입력·반환 콘텐츠 수정, 결과 배열 pop/reverse | 객체 내부 콘텐츠와 원본 순서 유지 | 통과 |
| 확장 T10 | 같은 Catalog에 Spring Boot 항목 추가 | 기존 Search에서 새 태그·항목 검색 가능 | 통과 |
| 빈 목록·독립성 T09·11 | 빈 Catalog 조회, 검색 객체 하나만 변경 | 빈 목록 안전 처리, 다른 검색 상태 유지 | 통과 |
| 기존 기능 B06 / 실제 데이터 T13 | 필터 후 상세 이미지 탭 선택·Escape 닫기 | 상세 표시, 닫기 후 조건 유지, 기존 사례 콘텐츠 보존 | 통과 |
| 배포·모바일 B07·08·09 | 하위 경로 이미지 로딩·390px 검색 | 대표 이미지 3개 로딩, 가로 넘침·런타임 예외 없음 | 통과 |

**결과: 단위 테스트 13/13, 브라우저 시나리오 9/9, ESLint·TypeScript/Vite 빌드 통과.** [단위 테스트 코드](tests/domain.test.mjs)와 [실제 출력](docs/evidence/unit-tests.txt), [브라우저 검사 코드](tests/browser.mjs)와 [결과 JSON](docs/evidence/browser-results.json), [데스크톱](docs/evidence/desktop.png)·[빈 결과](docs/evidence/empty.png)·[모바일](docs/evidence/mobile.png) 캡처를 보관했습니다. [해시 확인](docs/evidence/baseline.txt)·[빌드](docs/evidence/build.txt)·[린트](docs/evidence/lint.txt) 출력도 포함합니다.

[GitHub Actions 배포](https://github.com/junehuk/portfolio-oop-assignment/actions/runs/49817502464)도 성공했습니다. 공개 사이트에서 검색 → 태그 조합 → 빈 결과 → 초기화와 대표 이미지 로딩을 직접 확인했습니다. 외부 서비스 로그인·iframe 내부 기능 전체는 검증 범위가 아닙니다.

## 5. 다른 방식 대비 이점·비용·한계

화면에 `filter`와 검증을 모두 작성하는 방식보다 책임과 상태 소유자가 분명하고, DOM 없이 규칙을 테스트하기 쉽습니다. 순수 함수와 React 상태만으로도 구현 가능하지만 이 설계는 관련 정보와 변경 규칙을 객체에 함께 둡니다. 대신 객체와 React 표시 상태를 동기화하는 코드 및 깊은 복사 비용이 생깁니다. 현재 소규모 정적 콘텐츠에는 적절하지만 대규모 데이터에는 비용을 재검토해야 합니다. 서버 저장·관리자 UI·복수 태그·실행 중 목록 변경의 자동 React 구독은 구현 범위 밖입니다.

새 프로젝트는 `src/data/projects.ts`에 고유 `id`와 필수 콘텐츠를 추가합니다. 기술 목록·검색·카드 코드는 수정할 필요가 없습니다. T10은 같은 목록에 새 항목을 등록한 뒤 기존 탐색 객체가 조회하는 확장 사례를 검증합니다.

## 6. 실행·검증·게시 방법

**Node.js 24 이상**과 npm이 필요합니다. 테스트는 Node 내장 러너와 TypeScript 실행을 사용합니다.

```sh
git clone https://github.com/junehuk/portfolio-oop-assignment.git
cd portfolio-oop-assignment
npm ci
npm run dev
```

터미널에 표시되는 주소(기본 `http://127.0.0.1:5173/`)에서 Projects로 이동합니다. 검증 및 빌드 명령은 다음과 같습니다.

```sh
npm test
node tests/verify-baseline.mjs
npm run lint
npm run build
npm run preview
```

TypeScript는 JavaScript로 빌드되어 `dist/`에 생성됩니다. GitHub Pages에서 Java/Python 백엔드를 실행하는 구조가 아닙니다. `main`에 push하면 [Pages workflow](.github/workflows/pages.yml)가 테스트·린트·빌드 후 `dist/`를 게시합니다. 상대 base와 이미지 경로로 저장소 하위 경로를 지원합니다. 다른 저장소에 재게시한다면 Settings → Pages → Source를 GitHub Actions로 설정합니다.

브라우저 검사 재현(선택): Chrome 설치 후 `npm install --no-save --package-lock=false playwright`를 실행하고, `npm run preview -- --host 127.0.0.1 --port 4173`으로 서버를 켭니다. 다른 PowerShell 터미널에서 `$env:TEST_URL='http://127.0.0.1:4173/'; node tests/browser.mjs`를 실행합니다. macOS/Linux는 `TEST_URL=http://127.0.0.1:4173/ node tests/browser.mjs`입니다. 결과와 캡처는 `docs/evidence/`에 저장됩니다.

## 7. 출처와 AI 활용

본인의 기존 포트폴리오 디자인·콘텐츠와 여기도·칸칸·Focus AI 서비스 캡처, 사용자 제공 시연 영상 캡처를 재사용했습니다. 팀 프로젝트 내 기여 근거 링크는 `src/data/projects.ts`에 유지했습니다. 참고 자료는 [Node test runner](https://nodejs.org/api/test.html), [JavaScript private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements), [React useState](https://react.dev/reference/react/useState), [Vite 정적 배포](https://vite.dev/guide/static-deploy)입니다. 구현·문서·테스트 작성에 OpenAI Codex를 활용했습니다.
