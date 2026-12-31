# Design System

개인 웹 프로젝트용 React 디자인 시스템. Base UI 위에 스타일과 토큰만 얹는다. 한국어와 한국 사용자의 모바일 화면이 기준이다.
이 파일은 "지금 유효한 규칙"만 담는다. 결정의 배경과 이력은 커밋/PR 본문에 남기고, 별도 문서는 만들지 않는다.

## 원칙

1. **Base UI 위에 만든다.** 대응하는 primitive가 있으면 반드시 그것을 감싼다. 직접 구현은 primitive가 없을 때만.
2. **DOM을 추가하지 않는다.** 파트 하나는 엘리먼트 하나. 장식은 pseudo-element로 해결한다(예: Button 로딩 스피너).
3. **compound만 만든다.** 모든 컴포넌트는 `Button.Root`처럼 네임스페이스로 내보낸다. 엘리먼트가 하나뿐이어도 `Root`. 예외는 아이콘(`CheckIcon`)뿐.
4. **유연성이 먼저다.** Base UI의 prop(`render`, `className`, `ref`, 상태 콜백)을 전부 그대로 통과시킨다. 막거나 감추지 않는다.
5. **반응형은 사용처가 정한다.** 컴포넌트 CSS에 뷰포트 media/container query를 쓰지 않는다. 크기는 `size` prop과 `--ds-<component>-*` 변수로 열어 두고, 사용처가 자기 breakpoint에서 덮어쓴다. 사용자 환경 쿼리(`prefers-reduced-motion`, `hover`, `forced-colors`)만 허용.
6. **접근성은 기본값이다.** WCAG 2.2 AA. 키보드 조작, 포커스 표시, 이름/설명 연결, 색 대비를 지킨다.
7. **값은 토큰으로만 쓴다.** CSS에 색/간격/폰트 리터럴을 직접 쓰지 않는다.

## 구조

- `tokens/*.json` — 토큰 원본(DTCG). primitive → semantic 2계층. 다크 값은 `$extensions.mode.dark`.
- `icons/*.svg` — 아이콘 원본. 파일을 추가하면 `<Name>Icon` 컴포넌트가 생긴다.
- `scripts/` — 위 둘을 `src/generated/`(gitignore)로 변환. 이해 못 하는 입력은 추측하지 않고 실패한다.
- `src/components/<name>/` — `<name>.tsx`(파트), `<name>.css`, `<name>.test.tsx`, `<name>.stories.tsx`, `index.ts`(`export * as Name`).
- `src/screens/` — 컴포넌트를 조합한 예시 화면(스토리 전용, 패키지에 들어가지 않는다). 화면 규칙의 기준이다.
- `test/stories.test.tsx` — 모든 스토리를 light/dark로 렌더해 axe 검사 + 스크린샷 비교.

## 컴포넌트

- DOM 없는 파트(`Root`, `Portal` 등)는 Base UI 것을 그대로 재수출하고, DOM 있는 파트는 `styled(Base.Part, 'ds-<component>-<part>')`로 클래스만 붙인다.
- 자체 prop은 `data-*` 속성으로 내려 CSS가 읽는다(`variant` → `data-variant`). 상태는 Base UI의 `data-disabled`, `data-invalid` 등을 그대로 쓴다.
- 톤은 `neutral | accent | danger | success | warning`, 크기는 `sm | md | lg`로 통일한다.
- 상태 표현은 전 컴포넌트가 같다: 로딩 = `loading` prop → `data-loading` + `aria-busy`, 포커스 유지·동작 차단 / 에러 = `data-invalid` + danger 톤 + 텍스트 메시지 / 비활성 = `data-disabled`.

## 스타일

- 모든 규칙은 `@layer ds.components` 안에 둔다(사용처 CSS가 항상 이긴다). 클래스는 `ds-` 접두사, 내부 전용 변수는 `--_` 접두사.
- 조정 가능한 치수는 루트에 `--ds-<component>-*` 변수로 선언하고 semantic 토큰을 참조한다.
- 색은 semantic 토큰만 쓴다(primitive 직접 참조 금지). 다크 모드는 `light-dark()`가 처리하므로 컴포넌트에 다크 분기를 쓰지 않는다.

## 디자인

흰 바탕과 얇은 선, 아껴 쓰는 색으로 정돈하고, 말과 반응은 다정하게 한다. 브랜드는 primitive 값(무채색에 가까운 회색, 쪽빛 `blue.600`, Pretendard)에만 있고 semantic 이름과 컴포넌트는 브랜드를 모른다. 제품은 primitive나 `--ds-color-accent-*`만 덮어써서 자기 브랜드를 입힌다.

- **뼈대는 선, 손이 닿는 곳은 면.** 구역을 나누는 일은 선과 띠가 맡고, 누를 수 있는 것은 면으로 만든다. 주 행동은 `solid`, 그 밖의 행동은 `soft`. `outline`은 색 면 위에 올려야 할 때만 쓰고 `bg.surface`로 채운다.
- **면**: 바탕(`bg.canvas`)은 흰색이고 카드로 감싸지 않는다. 구역 사이는 `bg.subtle` 띠, 줄 사이는 1px `border.subtle`, 영역의 경계(탭 밑줄, 합계 위, 떠 있는 레이어의 테두리)는 `border.default`. 그림자는 떠 있는 레이어에만 쓴다: 트리거에 붙는 것(팝오버, 메뉴, 셀렉트)은 `shadow.md`, 모달(다이얼로그, 시트)은 `shadow.lg`. 그라디언트와 색 있는 그림자는 쓰지 않는다.
- **색**: 강조색은 세 자리에만 쓴다. 주 행동, 선택된 것, 사용자가 받는 쪽의 숫자. 나머지는 글자색 3단계와 회색이다. 색이 보이면 뜻이 있어야 한다.
- **반경**: 체크박스·배지 같은 작은 표시 `sm`(4px), 컨트롤 `md`(6px), 알림 상자·팝오버·메뉴·다이얼로그 `lg`(12px), 시트 `xl`(16px), 아바타·아이콘 자리 `full`. 크기가 달라도 반경은 같다. 스케일 밖의 값을 만들지 않는다.
- **크기**: 컨트롤 높이는 `size.control`(36/44/52) 하나로 통일해 버튼과 입력이 나란히 맞게 한다. 줄 안의 버튼은 sm, 입력과 보통 버튼은 md, 화면 발의 주 버튼은 lg. 입력 글자는 md 이상에서 16px(iOS 확대 방지).
- **글자**: 본문 400, 레이블·버튼 600, 제목·숫자 700. 모든 컴포넌트는 `tracking.snug`, 제목과 큰 숫자는 `tracking.tight` + `leading.snug`. 여러 줄이 될 수 있는 글에는 `word-break: keep-all`, 숫자에는 `tabular-nums`. 글자색은 `fg.default` → `fg.muted` → `fg.subtle` 3단계이고, `fg.subtle`은 canvas/surface 위에서만 쓴다.
- **말**: 해요체. 화면과 구역의 제목은 짧은 명사이고, 문장은 도움말·확인·결과에만 쓴다. 비활성 버튼은 이유를 말한다("동의하면 보낼 수 있어요").
- **톤**: 연한 면은 `subtle` 배경 + `fg` 글자이고 테두리가 없다. solid는 흰 글자와 4.5:1을 넘는 단계(accent 600, 다크에서는 500, 상태색 700).
- **상태**: 포커스 = 2px `border.focus` 링(입력은 링이 테두리를 대신하고 옅은 halo가 붙는다) / 누름 = `scale: 0.97` + 한 단계 진한 면 / 선택됨 = `accent.solid` 채움 + `accent.on-solid` 표시 / 비활성 = 톤을 버리고 `bg.muted` + `fg.disabled`.
- **모션**: 누르면 반드시 답하고, 결과는 그 자리에서 바뀐다(버튼 → "알렸어요"). hover·press는 `duration.fast`, 상태 전환(탭 표시, 체크)과 트리거에 붙는 레이어는 `duration.normal`, 모달은 `duration.slow`. 기본은 `easing.out`, 화면 안에서 자리를 옮기는 것(탭 표시, 스위치 손잡이)은 `easing.in-out`. ease-in은 쓰지 않는다. `prefers-reduced-motion`에서는 모두 끈다.
- **대비**: 글자 4.5:1, 컨트롤 경계(`border.strong`)와 포커스 링 3:1 이상. 토큰 값을 바꾸면 light/dark 양쪽에서 다시 계산한다.

## 화면

컴포넌트를 조합하는 규칙이다. `src/screens/`의 예시 화면이 기준이고, 그 스크린샷이 이 규칙의 회귀 테스트다.

- **머리 · 몸 · 발.** 머리에는 화면 이름 한 줄, 발에는 그 화면의 주 행동 하나(`solid`, lg). 채운 버튼은 화면에 하나다. 발에 두 버튼을 나란히 두면 1:2로 나누고 주 행동이 넓은 쪽이다. 탭으로 오가는 화면은 발 자리에 하단 탭(아이콘 + 글자)을 둔다.
- **요약**은 이름표 → 큰 숫자 → 설명 한 줄 순서다. 문장으로 풀지 않는다.
- **줄**은 왼쪽에 이름과 메타 한 줄, 오른쪽에 숫자를 둔다. 숫자는 굵게 쓰고 부호(+, -)와 단위를 숫자와 같은 크기로 쓴다. 다른 화면으로 가는 줄은 누르면 글자 밖까지 면이 깔린다.
- **영수증**(내역, 확인)은 왼쪽 이름, 오른쪽 숫자이고 합계 위에만 선을 긋는다.
- 화면 레이아웃 CSS는 사용처 CSS이므로 `@layer` 밖에 두고, 값은 토큰만 쓴다.

## 테스트

- 코드 테스트(`*.test.tsx`)는 **우리가 추가한 동작과 접근성 연결**만 다룬다. Base UI가 이미 보장하는 동작, 스타일, 스냅샷 DOM은 테스트하지 않는다. 컴포넌트당 보통 1~3개.
- 디자인 검증은 스토리 스크린샷뿐이다. 컴포넌트별 시각 테스트 코드를 따로 쓰지 않는다. 스크린샷 프레임은 800×480이고, 스토리가 `parameters.screenshot`으로 바꿀 수 있다(예시 화면은 390×844).
- 스크린샷이 바뀌면 의도한 변경인지 이미지를 직접 확인한 뒤 `pnpm test:update`로 갱신하고, PR 본문에 무엇이 왜 바뀌었는지 적는다.
- `test:update`는 허용 오차(0.2%) 안의 변화를 일치로 보고 기준 이미지를 다시 쓰지 않는다. 스타일을 고친 뒤에는 해당 스토리의 png를 지우고 새로 만들어야 이미지가 코드와 맞는다.

## 스토리

- 컴포넌트당 1~3개. 한 스토리에 variant/size/상태를 매트릭스로 모은다(스토리 하나 = 스크린샷 2장).
- 오버레이는 열린 상태(`defaultOpen`)로 둔다. 문서용 MDX, 설명 문단은 쓰지 않는다.
- 문구는 실제 화면에 쓰일 한국어(해요체)로 쓴다. 상태·크기·톤을 가리키는 이름표만 영어 그대로 둔다.

## 명령어

- `pnpm dev` Storybook / `pnpm test` 전체 테스트 / `pnpm test:update` 스크린샷 갱신 / `pnpm lint:fix` / `pnpm check` (lint + typecheck + test + build, CI와 동일)

## 완료 기준

컴포넌트 구현 + 동작 테스트 + 스토리 + 스크린샷이 한 커밋/PR에 함께 있고, `pnpm check`가 통과한다. `src/index.ts`에 export를 추가했는지 확인한다.
