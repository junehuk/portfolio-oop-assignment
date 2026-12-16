# 테스트 결과

## 실행 환경과 범위

2026-12-16, Windows, Node.js v24.14.0, 프로젝트 package-lock.json에 맞춰 `npm ci` 설치 후 검증했다. 브라우저는 Playwright로 Chrome을 실행했다. 정확한 Chrome 버전은 [browser-results.json](evidence/browser-results.json)에 있다. 단위 테스트는 외부 API나 mock 없이 실제 객체를 사용한다. 브라우저는 빌드 결과를 로컬 정적 서버의 `/portfolio-oop-assignment/dist/` 하위 경로에서 열었다. 이후 GitHub Actions 배포를 완료했으며 공개 사이트에서도 검색·태그 AND·초기화·대표 이미지 3개 로딩을 확인했다.

## 자동 테스트: 입력·기대·실제

| ID | 입력·요청 조건 | 예상 결과 | 실제 |
|---|---|---|---|
| T01 | 공백 제목/ID 또는 빈 기술 태그로 생성 | 각각 생성 거부 | PASS |
| T02 | 생성 후 원본 태그와 반환 스냅샷 수정 | 내부 제목·태그 유지 | PASS |
| T03 | 기존 travel과 같은 ID 등록 | 거부, travel/focus 순서와 내용 유지 | PASS |
| T04 | ` FOCUS `, `typescript`, 소개 문장 검색 | 각각 focus/travel/travel | PASS |
| T05 | Focus 검색+React 태그 | 빈 배열, 원본 유지 | PASS |
| T06 | 무결과 조건에서 reset | 빈 조건과 travel/focus 원래 순서 복원 | PASS |
| T07 | React+여기 조건에서 없는기술 선택 | 예외, 기존 조건과 travel 결과 유지 | PASS |
| T08 | 결과 pop 및 반환 목록 reverse | 원본 순서와 다음 조회 결과 유지 | PASS |
| T09 | 빈 Catalog에서 검색·초기화 | 오류 없이 빈 목록 | PASS |
| T10 | 동일 Catalog에 새 ID/Spring Boot 항목 추가 | 기존 Search에서 새 태그·결과 조회, 초기화 시 3개 | PASS |
| T11 | 같은 Catalog를 쓰는 Search 두 개 중 하나 변경 | 다른 Search는 전체 목록·빈 조건 유지 | PASS |
| T12 | 공백/중복 React 태그, 부분 태그 Reac | 정규화·중복 제거, 부분 태그 거부 | PASS |
| T13 | 실제 포트폴리오 3개 로딩 및 JavaScript 선택 | ID 순서와 Focus AI 검색, 상세 사례 콘텐츠 보존 | PASS |

[단위 테스트 실제 출력](evidence/unit-tests.txt). `npm test`로 재현한다. 구현 전 공백 제목 거부 테스트가 `Missing expected exception`으로 실패하는 것을 확인하고 검증 로직을 작성했다.

## 실제 브라우저 검사

| ID | 입력·요청 조건 | 예상 결과 | 실제 |
|---|---|---|---|
| B01 | 페이지 최초 진입 | 여기도·칸칸·Focus AI 3개 원래 순서 | PASS |
| B02 | ` FOCUS ` 입력 | Focus AI 1개 | PASS |
| B03 | B02에서 React 버튼 클릭 | 카드 0개와 빈 결과 안내 | PASS |
| B04 | 조건 초기화 클릭 | 입력 비움, 전체 태그 선택, 3개 복원 | PASS |
| B05 | JavaScript 태그 두 번 클릭 | Focus AI만 → 전체 목록 | PASS |
| B06 | JavaScript 필터→Focus 상세→커뮤니티 탐색→Escape | 상세 제목/이미지 표시, 닫기 후 1개 필터 유지 | PASS |
| B07 | 저장소 하위 경로에서 대표 이미지 3개 로딩 | complete와 naturalWidth>0 | PASS |
| B08 | 390×844 뷰포트에서 칸칸 검색 | 결과 1개, 문서 가로 넘침 없음 | PASS |
| B09 | 위 전체 동작의 pageerror 수집 | 런타임 예외 0건 | PASS |

브라우저 입력과 클릭을 통한 실제 결과는 [JSON](evidence/browser-results.json), 재현 스크립트는 [browser.mjs](../tests/browser.mjs)에 있다. README의 선택 실행 절차를 따른다.

![데스크톱 검색과 태그](evidence/desktop.png)
![AND 조건 빈 결과](evidence/empty.png)
![모바일 검색](evidence/mobile.png)

## 빌드·정적 검사·원본

- `npm run build`: TypeScript 및 Vite 빌드 통과. [실제 출력](evidence/build.txt)
- `npm run lint`: ESLint 오류 없음. [실제 출력](evidence/lint.txt)
- `node tests/verify-baseline.mjs`: 보관 파일 해시 일치. [실제 출력](evidence/baseline.txt)

## 검증의 한계

직접 체험 iframe은 외부 서비스 상태와 로그인에 의존하므로 외부 서비스의 정상 작동은 검증 범위가 아니다. 실제 금융/여행 API를 호출한 테스트가 아니다. 별도 Public 저장소 생성 및 GitHub Pages 공개 URL 접근 확인을 완료했다. 정상 상세보기의 회귀는 Focus AI 이미지 탭과 모달 닫기를 대표 사례로 확인했으며 모든 프로젝트의 모든 탭을 전수 검사하지는 않았다. npm 설치에서 기존 의존성의 보안 감사 경고가 보고됐으며, 이번 과제에서는 의존성 보안 업데이트를 수행하지 않았다.

## 공개 배포 확인

- 저장소: https://github.com/junehuk/portfolio-oop-assignment
- 사이트: https://junehuk.github.io/portfolio-oop-assignment/
- 배포 실행: https://github.com/junehuk/portfolio-oop-assignment/actions/runs/49817502464
- GitHub Actions에서 npm ci·단위 테스트·린트·빌드·Pages 배포 성공.
- 공개 사이트 직접 조작: focus 검색 1개 → React 태그 조합 0개/빈 결과 안내 → 초기화 3개 복구. 대표 이미지 3개 naturalWidth>0 확인.

## 제출 직전 재검증

GitHub main(9194ed5)을 별도 빈 폴더에 shallow clone하여 로컬 작업 폴더에만 존재하는 파일에 의존하지 않는지 확인했다. 보관 원본 56개 SHA-256 일치, npm ci 성공, 단위 테스트 13/13 통과, ESLint 및 TypeScript/Vite 빌드 통과. 공개 페이지에서도 FOCUS 검색 후 React 선택 시 0개 안내, 초기화 시 원래 3개 복구를 재확인했다. 문서의 오래된 배포 전 설명을 수정하고 제출 핵심 요약을 추가했다.
