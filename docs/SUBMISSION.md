# 제출 요약: 포트폴리오 프로젝트 탐색의 객체지향 개선

**제출 저장소:** [junehuk/portfolio-oop-assignment](https://github.com/junehuk/portfolio-oop-assignment) · **실행 사이트:** [GitHub Pages](https://junehuk.github.io/portfolio-oop-assignment/)

## 개선 목적과 이전 방식

함께 업데이트한 최신 포트폴리오를 기준으로 프로젝트 검색·기술 태그 필터·초기화를 추가했다. 이전에는 일반 객체 배열을 HomePage가 직접 순회했으며 실행 시 데이터 검증과 탐색 조건을 담당할 객체가 없었다. 콘텐츠가 추가돼도 화면과 검색 규칙을 함께 고치지 않도록 책임을 분리했다. 개선 전 소스 전체는 [baseline](../baseline/)에 보관했으며 파일별 SHA-256으로 원본 보존을 확인한다. 비교 자료: [이전 HomePage](../baseline/src/pages/HomePage.tsx), [현재 HomePage](../src/pages/HomePage.tsx), [추가된 실제 탐색 화면](../src/components/portfolio/ProjectExplorer.tsx).

## 객체의 책임과 실제 협력

| 객체 | 상태와 동작 |
|---|---|
| [Project](../src/domain/Project.ts) | ID·콘텐츠를 소유하고 제목·태그를 검증한다. 검색어/기술 일치 여부를 판단하고 표시용 사본을 반환한다. |
| [ProjectCatalog](../src/domain/ProjectCatalog.ts) | ID별 프로젝트와 등록 순서를 보관한다. 중복 ID를 거부하고 목록 사본·등록된 기술 목록을 제공한다. |
| [ProjectSearch](../src/domain/ProjectSearch.ts) | 검색어·선택 태그를 소유한다. 조건을 변경·초기화하며 Catalog와 Project에 요청해 결과를 만든다. |

React의 ProjectExplorer는 입력을 객체 메서드에 전달하고 반환 결과를 기존 카드·상세보기로 표시한다. 예를 들어 React 태그 선택 시 **화면 → Search.setTag → Catalog.tags로 검증 → Search.results → Project.matches/hasTag → 카드 표시**로 협력한다. 실제 포트폴리오 데이터가 이 경로를 거치며, 별도 예제 화면에만 객체를 사용한 것이 아니다.

## 중요한 설계 결정 두 가지

1. **캡슐화·합성·방어적 복사:** 비공개 `#` 필드로 직접 수정을 막고, 입력 및 반환 콘텐츠를 깊게 복사한다. Catalog도 배열 사본을 반환해 화면의 변경이 원본을 오염시키지 않게 한다. 세 객체는 부모·자식 관계가 아니므로 상속 대신 합성으로 협력한다.
2. **검증한 뒤 변경:** 중복 ID 검사 후 등록하고, 허용된 태그인지 검사한 뒤 조건을 변경한다. 실패 시 예외를 던지며 기존 유효한 상태를 유지한다. 필터는 원본을 변경하지 않아 초기화하면 등록 순서대로 전체 목록이 복구된다.

## 확인 사례와 결과

| 입력·요청 | 예상 결과 | 실제 |
|---|---|---|
| ` FOCUS ` 검색 | 공백·대소문자를 무시하고 Focus AI 1개 | 통과 |
| 위 상태에서 React 태그 선택 후 초기화 | AND 조건으로 0개/안내 → 원래 3개 복구 | 통과 |
| React+여기 조건에서 없는 태그 요청 | 거부, 기존 조건과 여기도 결과 유지 | 통과 |
| 중복 ID 등록 및 반환 배열 수정 | 등록 거부·원본 순서 유지 | 통과 |
| 기존 목록에 Spring Boot 프로젝트 추가 | 기존 Search가 새 기술과 항목 검색 | 통과 |

[단위 테스트 13개](../tests/domain.test.mjs), [브라우저 시나리오 9개 및 증거](TEST-RESULTS.md)가 통과했다. 기존 상세보기와 닫은 뒤 필터 보존, 모바일 가로 넘침 없음, 하위 경로 이미지 로딩도 확인했다. 별도 Public 저장소를 새로 내려받아 설치·테스트·원본 해시를 재확인했다. 공개 사이트에서도 검색·태그·초기화·대표 이미지 3개 로딩을 확인했다.

## 이점·비용·한계와 실행

화면 내부에 filter와 검증을 모두 넣는 방식보다 책임과 상태 소유자가 분명하고 DOM 없이 규칙을 테스트하기 쉽다. 순수 함수만으로도 구현할 수 있지만 객체는 관련 상태와 변경 규칙을 한곳에 둔다. 대신 파일과 React 동기화 코드, 깊은 복사 비용이 추가된다. 현재 소규모 정적 콘텐츠에 적합하며 서버 저장·관리자 UI·실시간 목록 구독은 범위 밖이다. 외부 서비스 로그인·iframe 내부 기능 전체는 검증하지 않았다.

Node.js 24 이상에서 `npm ci`, `npm run dev`로 실행한다. `npm test`, `node tests/verify-baseline.mjs`, `npm run lint`, `npm run build`로 검증하고 `npm run preview`로 결과를 확인한다. TypeScript는 JavaScript로 빌드되며 GitHub Actions가 dist를 Pages에 게시한다. 자세한 실행·배포 절차는 [README](../README.md)에 있다.

**출처:** 본인의 기존 포트폴리오와 서비스 캡처·사용자 제공 시연 영상, [Node 테스트 문서](https://nodejs.org/api/test.html), [JS private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements). 구현·문서·테스트에 OpenAI Codex를 활용했으며, 본인이 사례를 직접 실행하고 설명할 수 있도록 [설명 준비 자료](EXPLAIN.md)를 포함했다.
