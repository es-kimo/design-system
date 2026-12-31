# Design System

개인 웹 프로젝트용 React 디자인 시스템. Base UI 위에 스타일과 토큰만 얹는다. 한국어와 한국 사용자의 모바일 화면이 기준이다.
이 파일은 "지금 유효한 규칙"만 담는다. 결정의 배경과 이력은 커밋/PR 본문에 남기고, 별도 문서는 만들지 않는다. 예외는 `SCREENS.md` 하나다: `src/screens/grammar.ts`에서 만들어지는 문서이고 손으로 고치지 않는다.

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
- `scripts/` — 위 둘을 `src/generated/`(gitignore)로 변환하고 `SCREENS.md`를 만든다. 이해 못 하는 입력은 추측하지 않고 실패한다.
- `src/components/<name>/` — `<name>.tsx`(파트), `<name>.css`, `<name>.test.tsx`, `<name>.stories.tsx`, `index.ts`(`export * as Name`).
- `src/screens/` — 컴포넌트를 조합한 예시 화면(스토리 전용, 패키지에 들어가지 않는다). 화면 규칙의 기준이다.
- `src/screens/grammar.ts` — 화면 규칙의 원본. 약속 하나가 항목 하나다.
- `SCREENS.md` — `grammar.ts`, `src/screens/skeletons/`, `src/screens/layout.css`에서 만들어지는 문서(커밋한다). 패키지의 `dist/SCREENS.md`로 나가고, 원본과 어긋나면 테스트가 실패한다.
- `test/stories.test.tsx` — 모든 스토리를 light/dark로 렌더해 axe 검사 + 스크린샷 비교.

## 컴포넌트

- DOM 없는 파트(`Root`, `Portal` 등)는 Base UI 것을 그대로 재수출하고, DOM 있는 파트는 `styled(Base.Part, 'ds-<component>-<part>')`로 클래스만 붙인다.
- 자체 prop은 `data-*` 속성으로 내려 CSS가 읽는다(`variant` → `data-variant`). 상태는 Base UI의 `data-disabled`, `data-invalid` 등을 그대로 쓴다.
- 톤은 `neutral | accent | danger | success | warning`, 크기는 `sm | md | lg`로 통일한다.
- 상태 표현은 전 컴포넌트가 같다: 로딩 = `loading` prop → `data-loading` + `aria-busy`, 포커스 유지·동작 차단 / 에러 = `data-invalid` + danger 톤 + 텍스트 메시지 / 비활성 = `data-disabled`.
- 새 컴포넌트는 좁은 화면과 넓은 화면을 함께 정한다. 컴포넌트는 하나이고 차이(담는 그릇, 칸의 크기, 펼침)는 사용처가 prop과 변수로 고른다.

## 스타일

- 모든 규칙은 `@layer ds.components` 안에 둔다(사용처 CSS가 항상 이긴다). 클래스는 `ds-` 접두사, 내부 전용 변수는 `--_` 접두사.
- 조정 가능한 치수는 루트에 `--ds-<component>-*` 변수로 선언하고 semantic 토큰을 참조한다.
- 색은 semantic 토큰만 쓴다(primitive 직접 참조 금지). 다크 모드는 `light-dark()`가 처리하므로 컴포넌트에 다크 분기를 쓰지 않는다.

## 디자인

흰 바탕과 얇은 선, 아껴 쓰는 색으로 정돈하고, 말과 반응은 다정하게 한다. 브랜드는 primitive 값(무채색에 가까운 회색, 쪽빛 `blue.600`, Pretendard)에만 있고 semantic 이름과 컴포넌트는 브랜드를 모른다. 제품은 primitive나 `--ds-color-accent-*`만 덮어써서 자기 브랜드를 입힌다.

- **뼈대는 선, 손이 닿는 곳은 면.** 구역을 나누는 일은 선과 띠가 맡고, 누를 수 있는 것은 면으로 만든다. 주 행동은 `solid`, 그 밖의 행동은 `soft`. `outline`은 색 면 위에 올려야 할 때만 쓰고 `bg.surface`로 채운다. `ghost`는 머리의 아이콘 버튼과 구역 제목 옆 "전체 보기"처럼 면이 필요 없는 자리에 쓴다. 초록·노랑(success·warning)으로 채운 버튼은 쓰지 않고, 두 톤은 알림 상자와 그 위의 `outline`에만 쓴다. 아이콘만 있는 버튼은 정사각이고 이름(`aria-label`)을 붙인다. 입력 칸은 선이고, 그 안의 버튼(숫자 입력의 −/+)은 `soft` neutral과 같은 면이다.
- **면**: 바탕(`bg.canvas`)은 흰색이고 카드로 감싸지 않는다. 구역 사이는 선이 아니라 `bg.subtle` 띠다. 선의 세기는 셋이다: 줄 사이는 옅은 선(1px `border.subtle`), 영역의 경계(탭 밑줄, 합계 위, 떠 있는 레이어의 테두리)는 보통 선(`border.default`), 글 사이에 낀 영수증을 여는 자리는 먹선(`fg.default`). 누를 수 있는 글자 사이는 세로 선(높이 12px)으로, 읽기만 하는 메타 사이는 가운뎃점으로 나눈다. 그림자는 떠 있는 레이어에만 쓴다: 트리거에 붙는 것(팝오버, 메뉴, 셀렉트)과 토스트는 `shadow.md`, 모달(다이얼로그, 시트)은 `shadow.lg`. 그라디언트와 색 있는 그림자는 쓰지 않는다.
- **색**: 강조색은 세 자리에만 쓴다. 주 행동, 선택된 것, 사용자가 받는 쪽의 숫자. 나머지는 글자색 3단계와 회색이다. 색이 보이면 뜻이 있어야 한다.
- **반경**: 체크박스·배지·칸 안의 −/+ 버튼 같은 작은 것 `sm`(4px), 컨트롤 `md`(6px), 알림 상자·팝오버·메뉴·다이얼로그·토스트 `lg`(12px), 시트(`Sheet`) `xl`(16px, 화면 가장자리에 닿는 모서리는 0), 아바타·아이콘 자리·칩·단계의 동그라미 `full`. 크기가 달라도 반경은 같다. 스케일 밖의 값을 만들지 않는다.
- **크기**: 컨트롤 높이는 `size.control`(36/48/52) 하나로 통일해 버튼과 입력이 나란히 맞게 한다. 줄 안의 버튼은 sm, 입력과 보통 버튼(다이얼로그의 버튼 포함)은 md, 화면 발과 아래 시트의 주 버튼은 lg. 옆에서 나오는 시트는 폭 440px(`--ds-sheet-size`, 넓게 쓸 때 560px)이고 발의 버튼은 md다. 입력 글자는 md 이상에서 16px(`font.size.lg`, iOS 확대 방지). 아바타는 32/40/48px(여럿을 나란히 32, 줄 40, 머리 옆 48)이고 프로필의 64는 사용처가 변수로 준다. 체크박스와 라디오는 22px, 스위치는 46×28px, 달력의 날짜 칸은 40px(시트 안에서는 높이 44px), 슬라이더는 트랙 6px에 손잡이 24px이 기준(md)이다. 칩은 높이 32px(sm 28px)에 ×의 누르는 자리 24px, 단계(`Stepper`)는 동그라미 24px이고 좁은 화면의 막대는 높이 4px이다. 펼쳐 둔 목록(`Listbox`)의 줄은 44px, 사람 줄 52px, 설명이 있는 줄 60px이다. 칸 안에 붙는 버튼(암호의 눈, 숫자의 −/+)은 칸 높이에서 12px를 뺀 정사각이고, 여러 줄 입력은 한 줄일 때 입력과 같은 높이에서 내용만큼 자란다(끄는 손잡이 없음).
- **아이콘**: 선 아이콘은 `stroke.icon`(1.5)으로 가늘게 그린다. 그 자체가 상태인 표시(체크, 토스트의 체크)만 `stroke.mark`(2.5)이고, `--ds-icon-stroke`로 바꾼다. 아이콘 크기는 글자 크기와 따로 `size.icon`(16/18/24/32)으로 정한다: 줄 안의 버튼 sm, 버튼·알림·토스트·줄 끝 화살표 md, 머리와 하단 탭 lg, 결과 표시 xl. Spinner도 같은 크기를 쓴다(글자 옆 sm, 버튼 안과 목록 끝 md, 구역 가운데 lg, 화면 가운데 xl은 사용처가 변수로).
- **글자**: 크기는 `font.size` 2xs~4xl(12/13/14/15/16/17/19/22/30px)만 쓴다. 본문·줄·탭·토스트 15(`md`), 메타·날짜·도움말 13(`xs`), 레이블과 보통 버튼 14(`sm`), 입력 값과 lg 버튼·화면 이름·줄의 숫자 16(`lg`), 구역 제목 17(`xl`), 시트·다이얼로그·홈의 제목 19(`2xl`), 결과 제목 22(`3xl`), 요약의 큰 숫자 30(`4xl`), 배지·툴팁·하단 탭 12(`2xs`). 본문 400, 레이블·버튼·구역 제목 600, 화면·시트·다이얼로그의 제목과 숫자 700. 모든 컴포넌트는 `tracking.snug`, 제목과 큰 숫자는 `tracking.tight` + `leading.snug`. 여러 줄이 될 수 있는 글에는 `word-break: keep-all`, 숫자에는 `tabular-nums`. 글자색은 `fg.default` → `fg.muted` → `fg.subtle` 3단계이고, `fg.subtle`은 canvas/surface 위에서만 쓴다.
- **말**: 해요체. 화면과 구역의 제목은 짧은 명사이고, 문장은 도움말·확인·결과에만 쓴다. 비활성 버튼은 이유를 말한다("동의하면 보낼 수 있어요"). 상태를 바꾸는 아이콘 버튼은 아이콘이 지금 상태를 그리고 이름이 누르면 할 일을 말한다(가려진 암호 = 줄 그은 눈 + "암호 보기"). 숫자는 단위와 함께 쓰고("4명"), 슬라이더의 값은 항상 글자로도 보인다.
- **톤**: 연한 면은 `subtle` 배경 + `fg` 글자이고 테두리가 없다. solid는 흰 글자와 4.5:1을 넘는 단계(accent 600, 다크에서는 500, danger 600, 그 밖의 상태색 700).
- **상태**: 포커스 = 2px `border.focus` 링(입력은 링이 테두리를 대신하고 옅은 halo가 붙는다. 버튼을 품은 칸은 안의 입력이 포커스를 받을 때 칸 전체가 받고, 슬라이더 손잡이는 끄는 동안 `accent.solid` 테두리와 같은 halo를 받는다) / 누름 = `scale: 0.97` + 한 단계 진한 면 / 선택됨 = `accent.solid` 채움 + `accent.on-solid` 표시(꺼진 스위치도 면이다: `border.strong` 채움 + 흰 손잡이) / 비활성 = 톤을 버리고 `bg.muted` + `fg.disabled`(끝 값에 닿은 −/+는 면을 두고 아이콘만 흐려진다).
- **가리킴**(hover): 가리킴 < 누름 < 포커스. 가리키면 색만 한 단계 움직이고 크기·굵기·위치는 그대로다. 입력 계열은 테두리가 진해지고(`border.strong-hover`), 글자 링크는 `fg.default`가 된다. 비활성·불러오는 중은 답하지 않고, 오류와 선택됨의 색은 가리켜도 그대로다. 반드시 `@media (hover: hover)` 안에 쓴다.
- **모션**: 누르면 반드시 답하고, 결과는 그 자리에서 바뀐다(버튼 → "알렸어요"). 나타나는 것은 온 곳을 보여 준다: 시트는 붙어 있는 가장자리(아래 또는 옆)에서 미끄러져 나오고, 다이얼로그는 제자리에서 커지고, 토스트는 조금 떠오른다. hover·press는 `duration.fast`, 상태 전환(탭 표시, 체크)과 트리거에 붙는 레이어는 `duration.normal`, 모달·토스트·진행 막대는 `duration.slow`. 툴팁은 hover에 대한 답이라 기다리게 하지 않는다(여는 지연 100ms, `duration.fast`). 기본은 `easing.out`, 화면 안에서 자리를 옮기는 것(탭 표시, 스위치 손잡이)은 `easing.in-out`. ease-in은 쓰지 않는다. `prefers-reduced-motion`에서는 모두 끈다.
- **대비**: 글자 4.5:1, 컨트롤 경계(`border.strong`)와 포커스 링 3:1 이상. 토큰 값을 바꾸면 light/dark 양쪽에서 다시 계산한다.

## 화면

컴포넌트를 조합하는 규칙이다. 원본은 `src/screens/grammar.ts`이고 `SCREENS.md`와 화법 스토리(Grammar)가 거기서 나온다. 화면을 만들거나 고치기 전에 `SCREENS.md`를 읽는다.

- 화면 규칙을 더하거나 바꿀 때는 `grammar.ts`의 약속(`id`, 폭, 화면 종류, 한 줄 약속, 한 줄 이유, 쓰는 것, 수준)을 고치고 `pnpm generate`로 `SCREENS.md`를 다시 만든다. 같은 문장을 이 파일이나 스토리에 다시 적지 않는다.
- 약속의 `id`는 고정 이름이다. 스토리의 번호 옆 이름과 문서의 `id`가 같고, 한번 내보낸 이름은 바꾸지 않는다.
- `src/screens/`의 예시 화면이 기준이고, 그 스크린샷이 규칙의 회귀 테스트다. 문구가 서로 다르면 예시 화면이 맞다.
- 화면 레이아웃 CSS는 사용처 CSS이므로 `@layer` 밖에 두고, 값은 토큰만 쓴다. 모든 화면이 쓰는 레이아웃은 `layout.css`(문서에 통째로 실린다), 예시 화면에만 필요한 것은 `screens.css`에 둔다. 약속의 `className`은 `layout.css`에 있는 클래스만 적는다.
- 문서의 뼈대 코드는 `src/screens/skeletons/`의 파일 그대로다. 뼈대는 타입 검사를 받고 스토리(GrammarSkeletons)로 그려지며, 컴포넌트와 아이콘, `layout.css`만 import한다.

## 테스트

- 코드 테스트(`*.test.tsx`)는 **우리가 추가한 동작과 접근성 연결**만 다룬다. Base UI가 이미 보장하는 동작, 스타일, 스냅샷 DOM은 테스트하지 않는다. 컴포넌트당 보통 1~3개.
- 디자인 검증은 스토리 스크린샷뿐이다. 컴포넌트별 시각 테스트 코드를 따로 쓰지 않는다. 스크린샷 프레임은 800×480이고, 스토리가 `parameters.screenshot`으로 바꿀 수 있다(예시 화면은 390×844, 넓은 화면 예시는 1280×800).
- PR을 열면 그 PR의 Storybook이 Pages의 `pr-<번호>/`에 올라가고 링크가 댓글로 달린다(PR을 닫으면 지워진다). 스크린샷으로 알기 어려운 모양과 반응은 거기서 직접 눌러 확인한다.
- 스크린샷이 바뀌면 의도한 변경인지 이미지를 직접 확인한 뒤 `pnpm test:update`로 갱신하고, PR 본문에 무엇이 왜 바뀌었는지 적는다.
- `test:update`는 허용 오차(0.2%) 안의 변화를 일치로 보고 기준 이미지를 다시 쓰지 않는다. 스타일을 고친 뒤에는 해당 스토리의 png를 지우고 새로 만들어야 이미지가 코드와 맞는다.

## 스토리

- 컴포넌트당 1~3개. 한 스토리에 variant/size/상태를 매트릭스로 모은다(스토리 하나 = 스크린샷 2장). 예시 화면은 화면 하나가 스토리 하나다.
- 좁은 화면과 넓은 화면에서 다르게 놓이는 컴포넌트는 스토리나 예시 화면에서 두 폭을 모두 보여 준다.
- 오버레이는 열린 상태(`defaultOpen`)로 둔다. 문서용 MDX, 설명 문단은 쓰지 않는다. 예외는 화법 스토리다: 약속과 이유를 한 줄씩 보여 주고, 그 글은 `grammar.ts`에서 온다.
- 문구는 실제 화면에 쓰일 한국어(해요체)로 쓴다. 상태·크기·톤을 가리키는 이름표만 영어 그대로 둔다.

## 명령어

- `pnpm generate` 토큰·아이콘·`SCREENS.md` 생성(테스트와 빌드는 `SCREENS.md`를 다시 쓰지 않고 비교만 한다) / `pnpm dev` Storybook / `pnpm test` 전체 테스트 / `pnpm test:update` 스크린샷 갱신 / `pnpm lint:fix` / `pnpm check` (lint + typecheck + test + build, CI와 동일)

## 배포

- 버전은 `package.json`의 `version` 하나다. `v<version>` 태그로 GitHub 릴리스를 발행하면 `publish.yml`이 `pnpm check`를 돌린 뒤 npm에 올린다(토큰 없이 trusted publishing). 태그와 `version`이 다르면 실패한다.
- 바뀐 내용은 릴리스 노트에 쓴다. CHANGELOG 파일은 만들지 않는다.
- 1.0 전에는 깨지는 변경(파트·prop·클래스·변수·토큰 이름, 화법 `id`)이 minor, 나머지가 patch다.
- 패키지에는 `dist`만 들어간다. 예시 화면·스토리·테스트의 타입은 `tsconfig.build.json`에서 빼고, 선언 파일의 CSS import는 `scripts/types.ts`가 지운다(CSS는 `styles.css` 하나로 나간다).

## 완료 기준

컴포넌트 구현 + 동작 테스트 + 스토리 + 스크린샷이 한 커밋/PR에 함께 있고, `pnpm check`가 통과한다. `src/index.ts`에 export를 추가했는지 확인한다.
