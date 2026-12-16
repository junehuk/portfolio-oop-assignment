# 평가 기준 대응 및 전후 비교

과제 안내는 객체 상태와 동작, 책임과 협력, 규칙 유지, 실제 기능 연결, 비교 자료와 검증 근거를 평가한다. 상속·클래스 수·화려함은 별도 가점이 아니다. 아래는 안내의 요구를 구현에 대응시킨 표다. 점수를 보장하는 자체 채점표는 아니다.

| 요구사항 | 구현 근거 | 확인 근거 |
|---|---|---|
| ① 상태와 동작 | Project의 ID·콘텐츠와 검증/판단, Search의 조건과 변경/초기화 | T01, T04–07 |
| ② 책임과 협력 | 콘텐츠·목록·조건·React 표시 책임 분리 | DESIGN의 시퀀스, B02–06 |
| ③ 규칙 유지 | 공백 제목·빈 태그 거부, 중복 ID 방지, 잘못된 태그 거부 후 상태 보존 | T01–03, T07, T12 |
| ④ 기법 선택 이유 | 비공개 필드, 합성, 방어적 복사, 상속을 쓰지 않은 이유 | DESIGN 3·5절 |
| 실제 페이지 사용 | HomePage가 ProjectExplorer를 호출하고 결과를 기존 카드와 모달에 전달 | B01–06, T13 |
| 작업 전 보관 | 최신 로컬 소스를 baseline에 복사, SHA-256 기록 | verify-baseline.mjs |
| 정상/경계/상태/확장 | 실제 값으로 검사하는 내장 Node 테스트 | T01–13, 브라우저 B01–09 |
| 실행·게시 가능 | Vite 빌드, 상대 자산 경로, Pages workflow | build.txt, B07 |
| 별도 Public 저장소 | 새 저장소 업로드 절차와 실행 방법 포함 | README의 별도 Public 저장소 및 Pages 공개 주소 확인 완료 |
| 출처 및 AI 사용 | 기존 캡처·서비스 기여 링크 유지, Codex 활용 공개 | README 마지막 절 |

## 개선 전후

| 항목 | 이전: baseline | 현재 |
|---|---|---|
| 목록 연결 | HomePage가 projects 배열을 직접 map | ProjectExplorer가 Search 결과를 map |
| 프로젝트 식별 | title을 React key로 사용 | 명시적 ID로 중복 검증·key 지정 |
| 검증 | 정적 타입만 있음 | 객체 생성과 변경 시 런타임 검증 |
| 탐색 | 전체 목록만 표시 | 텍스트·기술 필터·초기화·결과 수·빈 결과 |
| 변경 보호 | 일반 배열·객체 참조 | 비공개 필드와 목록/콘텐츠 사본 |
| 상세 화면 | 카드로 선택해 모달 표시 | 같은 모달·화면 탭·기여 콘텐츠 유지 |
| 배포 | 루트 절대 이미지 경로 | 상대 base/이미지 경로로 저장소 하위 경로 지원 |

직접 비교할 파일: `baseline/src/pages/HomePage.tsx` ↔ `src/pages/HomePage.tsx`, `baseline/src/data/projects.ts` ↔ `src/data/projects.ts`. 신규 코드는 `src/domain/`과 `ProjectExplorer.tsx`다. baseline과 현재는 이미지 경로 및 ID를 제외한 기존 프로젝트 콘텐츠를 유지한다. React·CSS·타입 설정 변경은 화면 연결과 정적 배포에 필요한 범위다.
