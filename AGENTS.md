# AGENTS.md

이 저장소에서 작업하는 Codex 세션은 아래 기준을 따릅니다.

## 프로젝트 성격

- 앱 이름: `PackFlow`
- 목적: 여행 패킹 체크리스트와 진행률 관리
- 프레임워크: SvelteKit + TypeScript
- 저장 방식: 서버 인메모리만 사용
- UI 언어: 한국어

## 빠른 실행

```bash
npm install
npm run dev
```

## 검증 명령

작업 후 가능하면 아래 순서로 확인합니다.

```bash
npm run check
npm test
npm run test:e2e
npm run build
```

## 구현 규칙

- 데이터 영속화 라이브러리나 외부 DB를 추가하지 않습니다.
- 핵심 상태는 `src/lib/server/store.ts` 의 메모리 배열에서만 관리합니다.
- 여행 생성, 템플릿 로드, 아이템 CRUD는 SvelteKit 폼 액션을 우선 사용합니다.
- 상세 페이지 필터는 GET 쿼리(`status`, `category`, `essentialOnly`) 기준입니다.
- 진행률은 아이템 행 개수 기준으로 계산합니다. `quantity` 는 별도 통계용입니다.
- 템플릿 적용 시 같은 `name + category` 조합은 중복 추가하지 않습니다.
- UI 변경 시 기존의 부드러운 크림/세이지/코랄 톤을 유지합니다.
- 불필요한 전역 스토어 추가보다 로컬 상태나 서버 액션을 우선합니다.

## 주요 파일

- `src/lib/server/store.ts`: 여행/아이템 인메모리 저장소
- `src/lib/server/validators.ts`: 폼 검증
- `src/lib/utils/packing.ts`: 진행률, 필터, 그룹핑 계산
- `src/lib/data/templates.ts`: 해변/출장/겨울 템플릿
- `src/routes/trips/[id]/+page.server.ts`: 상세 페이지 로드 및 액션
- `src/routes/trips/[id]/+page.svelte`: 체크리스트 UI
- `tests/unit/*`: 유틸/액션 단위 테스트
- `tests/e2e/trip-flow.spec.ts`: 핵심 사용자 흐름 E2E

## 주의사항

- 인메모리 앱이라 개발 서버 재시작 시 데이터가 초기화됩니다.
- Playwright는 `playwright.config.ts` 에서 항상 새 dev server를 띄우도록 설정되어 있습니다.
- 입력 폼은 사용 중 값이 지워지지 않도록 로컬 상태를 사용합니다. 관련 코드 변경 시 E2E를 다시 확인하세요.
