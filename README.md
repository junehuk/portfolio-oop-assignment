# 포트폴리오 프로젝트 탐색 — 객체지향 설계 개선 과제

이준혁의 최신 포트폴리오에 **프로젝트 검색·기술 태그 필터·조건 초기화**를 추가하고, 데이터 검증·목록 관리·검색 상태의 책임을 객체로 분리했습니다. 객체는 테스트용 예제에 머물지 않고 실제 React 프로젝트 목록을 생성하는 데 사용됩니다.

## 공개 저장소와 실행 사이트

- 제출할 Public 저장소: https://github.com/junehuk/portfolio-oop-assignment
- GitHub Pages: https://junehuk.github.io/portfolio-oop-assignment/

## 먼저 볼 자료

- **[제출 요약: 설계 결정과 확인 사례](docs/SUBMISSION.md)** — 평가자가 먼저 읽을 핵심 설명

- [설계 설명](docs/DESIGN.md): 개선 목적, 객체 간 협력, 개념 적용, 설계 선택과 한계
- [평가 기준 대응표와 개선 전후 비교](docs/REQUIREMENTS.md)
- [검증 결과 및 재현 절차](docs/TEST-RESULTS.md)
- [구두 설명 준비](docs/EXPLAIN.md): 실제 사례로 설계 설명하기
- [개선 전 소스](baseline/), [원본 파일 SHA-256](baseline/MANIFEST.json)

## 실행

Node.js **24 이상**과 npm이 필요합니다. Node 자체의 TypeScript 실행과 내장 테스트 러너를 사용하므로 별도 테스트 프레임워크가 필요 없습니다.

```sh
npm ci
npm run dev
```

터미널에 표시되는 주소(기본 `http://127.0.0.1:5173/`)에서 Projects로 이동합니다.

```sh
npm test
node tests/verify-baseline.mjs
npm run lint
npm run build
npm run preview -- --host 127.0.0.1
```

빌드 결과는 `dist/`입니다. `index.html`을 파일로 더블클릭하는 대신 Vite preview 또는 정적 HTTP 서버로 실행하세요.

## 확인할 기능

1. 초기 목록은 여기도 → 칸칸 → Focus AI 순서입니다.
2. `focus`를 검색하면 Focus AI만 표시됩니다. 앞뒤 공백과 영문 대소문자는 무시합니다.
3. 검색 상태에서 `React` 태그를 선택하면 AND 조건에 의해 빈 결과 안내가 나옵니다.
4. **조건 초기화**를 누르면 검색어와 태그가 해제되고 처음 목록과 순서가 복구됩니다.
5. 같은 태그를 다시 누르면 태그만 해제됩니다. 상세보기를 닫아도 탐색 조건은 유지됩니다.

![프로젝트 탐색 화면](docs/evidence/desktop.png)

## 구현 위치

| 파일 | 역할 |
|---|---|
| `src/domain/Project.ts` | 제목·ID·태그 검증, 콘텐츠 보호, 개별 검색 조건 판단 |
| `src/domain/ProjectCatalog.ts` | 중복 ID 방지, 원본 목록·등록 순서 관리 |
| `src/domain/ProjectSearch.ts` | 검색어·태그 상태, 조건 검증·결과·초기화 |
| `src/components/portfolio/ProjectExplorer.tsx` | 사용자 요청 전달, 결과와 상태 표시 |
| `src/data/projects.ts` | 최신 포트폴리오 콘텐츠와 명시적인 프로젝트 ID |
| `tests/domain.test.mjs` | 정상·경계·실패 시 상태 보존·확장·실제 콘텐츠 검증 |

## 새 프로젝트 추가

`src/data/projects.ts` 배열에 기존 형식의 데이터와 **고유한 `id`**, 비어 있지 않은 `title`, `techStack`을 추가합니다. `summary`, `description`, `features`도 타입에 맞게 작성합니다. 검색 객체와 화면의 태그 목록은 수정하지 않아도 새 콘텐츠를 사용합니다. 실행 중 콘텐츠를 추가하는 관리자 UI는 범위에 포함하지 않았습니다. 목록 객체의 추가 동작은 T10에서 검증합니다.

## 원본 보관과 비교

기준은 2026-12-16 작업 시작 시 이 대화에서 업데이트한 `work/profile` 소스입니다. 과거 GitHub Pages의 빌드 파일을 기준으로 삼지 않았습니다. 원본 전체를 `baseline/`에 보존했으며 의존성, 빌드 결과, 배포 계정 설정은 제외했습니다. 파일이 보관 시점 이후 바뀌지 않았는지는 `node tests/verify-baseline.mjs`로 확인합니다. 원본과 현재 `src/pages/HomePage.tsx`, `src/data/projects.ts`를 비교하면 실제 연결 지점과 유지된 콘텐츠를 확인할 수 있습니다.

## 다른 저장소로 재게시하기 (참고)

현재 제출용 Public 저장소와 Pages 배포는 완료되어 있습니다. 아래는 다른 저장소에 다시 게시할 경우의 절차입니다. 이 폴더가 저장소의 **최상위 폴더**가 되도록 업로드합니다. 기존 `portfolio-pages`를 덮어쓰지 않습니다.

1. GitHub에서 새로운 **Public** 저장소를 만듭니다. 예: `portfolio-oop-assignment`. 빈 저장소로 생성합니다.
2. 이 폴더에서 실행합니다. 아래 URL의 저장소 이름은 실제 만든 이름으로 바꾸세요.

```sh
git init -b main
git add .
git commit -m "Implement object-oriented portfolio exploration with evidence"
git remote add origin https://github.com/junehuk/portfolio-oop-assignment.git
git push -u origin main
```

3. 저장소 **Settings → Pages → Source → GitHub Actions**를 선택합니다.
4. Actions에서 `Verify and deploy portfolio`를 실행합니다. 테스트·린트·빌드 후 Pages에 게시합니다.
5. Actions가 보여주는 배포 URL을 열어 검색과 이미지 로딩을 확인하고 그 URL을 저장소 About에 기록합니다. 저장소 이름이 위 예시라면 주소는 `https://junehuk.github.io/portfolio-oop-assignment/`입니다.
6. 과제에는 **새 공개 저장소 URL**을 제출합니다. 현재 저장소는 별도로 생성한 공개 과제 저장소이며, GitHub Actions로 테스트·빌드 후 Pages에 배포합니다.

`vite.config.ts`의 상대 base와 콘텐츠의 상대 이미지 경로로 저장소 하위 경로를 지원합니다. 실제 하위 경로의 로컬 정적 서버에서도 검증했습니다.

## 브라우저 검사 다시 실행하기 (선택)

Chrome이 설치된 환경에서 추가로 Playwright를 설치합니다. 단위 테스트·일반 실행에는 필요 없습니다.

```sh
npm install --no-save --package-lock=false playwright
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

별도 터미널에서 macOS/Linux는 `TEST_URL=http://127.0.0.1:4173/ node tests/browser.mjs`, PowerShell은 다음을 실행합니다.

```powershell
$env:TEST_URL='http://127.0.0.1:4173/'
node tests/browser.mjs
```

기본값은 저장소 하위 경로 검증에 사용한 로컬 주소입니다. 실행 결과와 스크린샷은 `docs/evidence/`에 갱신됩니다. Playwright 모듈을 별도 설치한 경우 `PLAYWRIGHT_MODULE` 환경변수로 모듈 경로를 지정할 수도 있습니다.

## 출처와 AI 활용

기존 디자인과 프로젝트 콘텐츠는 이 대화에서 함께 수정한 본인 포트폴리오를 재사용했습니다. 여기도·칸칸·Focus AI 이미지는 기존 포트폴리오의 서비스 캡처 및 사용자 제공 시연 영상 캡처입니다. 기여 근거 링크는 `src/data/projects.ts`에 유지했습니다. 외부 서비스나 팀 프로젝트 전체를 본인의 단독 구현으로 주장하지 않습니다.

구현과 문서·테스트 작성에 OpenAI Codex를 활용했습니다. 제출 전 `docs/EXPLAIN.md`의 사례를 직접 실행하고 자신의 말로 설명해야 합니다. 참고 API 문서: [Node test runner](https://nodejs.org/api/test.html), [JavaScript private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements), [React useState](https://react.dev/reference/react/useState), [Vite 정적 배포](https://vite.dev/guide/static-deploy).
