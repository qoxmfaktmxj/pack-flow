# PackFlow

PackFlow는 여행별 짐 목록을 차분하게 정리하고 준비 진행률을 확인하는 SvelteKit 기반 한국어 패킹 플래너입니다. 서버 메모리에만 데이터를 보관하는 데모 앱이라 로컬 실행이 간단하고, 여행 생성부터 템플릿 적용, 체크리스트 관리까지 바로 확인할 수 있습니다.

## 프로젝트 개요

- 목적: 여행 일정과 패킹 체크리스트를 한 곳에서 관리
- 기술 스택: SvelteKit, TypeScript, Vitest, Playwright
- 데이터 저장 방식: 서버 프로세스 메모리
- UI 방향: 웜 크림 배경, 세이지 그린 중심의 부드러운 라이프스타일 제품 톤

## 주요 기능

- 홈 페이지에서 전체 데모 여행과 준비도 요약 확인
- 여행 목록 조회 및 기존 여행 복제
- 새 여행 생성
- 여행 상세 페이지에서 일정 정보, 태그, 진행률, 수량 통계 확인
- 패킹 아이템 CRUD
- 카테고리별 그룹핑
- 포장 상태, 카테고리, 필수 여부 필터
- 해변, 출장, 겨울 템플릿 불러오기
- 중복 이름+카테고리 아이템은 템플릿에서 다시 추가하지 않음
- 데모 시드 데이터 제공

## 사용자 흐름

1. 홈 또는 여행 목록에서 새 여행을 만듭니다.
2. 여행 상세 페이지에서 템플릿을 불러오거나 아이템을 직접 추가합니다.
3. 체크 버튼으로 짐을 완료 처리하고 진행률 변화를 확인합니다.
4. 필터 적용으로 특정 카테고리나 미포장 아이템만 좁혀 봅니다.
5. 비슷한 일정은 여행 복제로 빠르게 다시 시작합니다.

## 화면 예시

### 홈 화면

시드 여행 요약과 전체 준비도, 템플릿 종류를 한 번에 보여줘서 새 여행을 만들기 전에 현재 데모 상태를 빠르게 훑어볼 수 있습니다.

![PackFlow 홈 화면](./docs/screenshots/home.png)

### 여행 상세 화면

`제주 주말 리셋` 예시 여행 기준으로 진행률 카드, 템플릿 추가, 새 아이템 입력, 카테고리별 체크리스트와 필터 UI를 함께 확인할 수 있습니다.

![PackFlow 여행 상세 화면](./docs/screenshots/trip-detail.png)

## 상태 모델

앱은 아래 두 모델만 메모리에 유지합니다.

```ts
type Trip = {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  styleTag: string;
  createdAt: string;
};

type PackingItem = {
  id: string;
  tripId: string;
  name: string;
  category: string;
  quantity: number;
  essential: boolean;
  packed: boolean;
  memo: string;
};
```

추가 규칙:

- 진행률은 `packed === true` 인 체크리스트 항목 개수 기준으로 계산합니다.
- 총 수량 통계는 `quantity` 합으로 별도 표시합니다.
- 필터는 여행 상세 페이지의 GET 쿼리(`status`, `category`, `essentialOnly`)로 처리합니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 또는 터미널에 표시되는 주소를 엽니다.

## 테스트 방법

```bash
npm run check
npm test
npm run test:e2e
npm run build
```

참고:

- `npm test`는 진행률/필터 유틸과 여행 생성 액션을 검증합니다.
- `npm run test:e2e`는 브라우저에서 여행 생성, 아이템 추가, 템플릿 불러오기, 필터 흐름을 검증합니다.

## 폴더 구조

```text
src/
  lib/
    components/        공용 UI 컴포넌트
    data/              템플릿/시드 데이터
    server/            인메모리 저장소와 폼 검증
    utils/             진행률, 필터, 날짜 계산
    types.ts           공용 타입
  routes/
    +page.*            홈
    trips/
      +page.*          여행 목록
      new/+page.*      여행 생성
      [id]/+page.*     여행 상세와 아이템 관리
tests/
  unit/                Vitest 단위 테스트
  e2e/                 Playwright 브라우저 테스트
playwright.config.ts   E2E 설정
AGENTS.md              다음 Codex 세션용 작업 지침
```

## 인메모리 방식의 한계

- 서버를 재시작하면 사용자가 만든 여행과 아이템이 모두 초기화됩니다.
- 여러 서버 인스턴스로 확장할 수 없습니다.
- 프로덕션 영속 저장소가 없으므로 실제 서비스 데이터 보관 용도로는 적합하지 않습니다.
- 동시에 여러 사용자가 붙어도 세션 분리가 없습니다.

## 수동 확인용 데모 흐름

1. `/trips/new` 에서 새 여행을 생성합니다.
2. 상세 페이지에서 `해변 템플릿 불러오기`를 눌러 기본 아이템을 채웁니다.
3. `여권` 같은 아이템을 직접 추가합니다.
4. 체크 버튼으로 포장 완료 처리합니다.
5. `카테고리 필터`와 `필수만 보기`를 적용해 목록이 바뀌는지 확인합니다.
