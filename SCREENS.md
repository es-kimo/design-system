<!-- src/screens/grammar.ts에서 만들어진 문서예요. 손으로 고치지 말고 원본을 고친 뒤 pnpm generate를 돌려요. -->

# 화면의 화법

@es-kimo/design-system의 컴포넌트를 화면으로 짤 때 따르는 약속이에요.
컴포넌트는 부품이고, 이 문서는 부품을 놓는 자리와 순서예요.

## 읽는 법

1. 화면의 종류를 골라요: `list` · `detail` · `form` · `confirm` · `result` · `empty` · `settings`.
2. 폭을 골라요: `narrow` · `wide`. 경계는 제품이 정해요(기본 1024부터 wide). 컴포넌트는 폭에 따라 스스로 바뀌지 않으니 사용처가 두 배치 가운데 하나를 그려요.
3. [뼈대](#뼈대)에서 그 종류와 폭의 코드를 복사해 채워요. 레이아웃 클래스는 패키지에 들어 있지 않으니 [레이아웃 CSS](#레이아웃-css)도 함께 가져가요.
4. [약속](#약속) 표에서 그 폭(`both` 포함)과 종류의 `must`를 모두 지켰는지 확인해요. `should`는 다른 이유가 없으면 따라요.
5. [하지 않는 것](#하지-않는-것)을 한 번 더 봐요.

## 약속

`id`는 고정 이름이에요. Storybook의 화법 스토리(Grammar)에서 번호 옆에 보이는 이름과 같아요. "쓰는 것"에서 `.screen-*`와 `.pc-*`는 레이아웃 클래스, `Name.Part`는 컴포넌트, `--ds-*`는 변수, `border.subtle` 같은 이름은 토큰(`--ds-color-border-subtle`)이에요. 치수는 px예요.

| id | 폭 | 화면 | 수준 | 약속 | 이유 | 쓰는 것 |
| --- | --- | --- | --- | --- | --- | --- |
| `narrow.head` | narrow | list · detail · form · empty · settings | must | 화면 이름 한 줄을 가운데에 둬요. 아래에는 옅은 선 하나. | 어느 화면에서든 같은 자리에서 이름을 찾아요. | `.screen-head` `border.subtle` |
| `narrow.head.home` | narrow | list | must | 홈만 화면 이름을 왼쪽에 크게(19/700) 쓰고 아래 선이 없어요. | 돌아갈 곳이 없는 화면이라 뒤로 가기 자리가 필요 없어요. | `.screen-head` `[data-root]` |
| `summary` | both | list · detail | must | 이름표 → 큰 숫자 → 설명 한 줄 순서예요. 문장으로 풀지 않아요. | 가장 궁금한 숫자가 가장 먼저 읽혀요. | `.screen-label` `.screen-figure` `.screen-summary-foot` |
| `band` | narrow | 모두 | must | 구역 사이는 회색 띠, 줄 사이는 1px 선이에요. 카드로 감싸지 않아요. | 나누는 일을 선과 띠에만 맡기면 색과 면이 뜻을 가져요. | `.screen-band` `bg.subtle` `border.subtle` |
| `row` | both | list · detail · settings | must | 왼쪽에 이름과 메타 한 줄, 오른쪽에 굵은 숫자. 줄 안의 버튼은 옅은 면(sm)이에요. | 영수증처럼 오른쪽 끝이 맞아야 숫자를 견줄 수 있어요. | `.screen-row` `.screen-row-main` `.screen-row-title` `.screen-row-meta` `Button.Root variant="soft" size="sm"` |
| `row.amount` | both | list · detail | must | 숫자는 굵게 쓰고 부호(+, -)와 단위를 숫자와 같은 크기로 써요. 받는 쪽의 숫자만 강조색이에요. |  | `.screen-amount` `accent.fg` `[data-kind="in"]` |
| `row.press` | both | list · settings | must | 다른 화면으로 가는 줄은 누르면 글자 밖까지 면이 깔려요. | 줄 전체가 손이 닿는 곳이라는 것을 면이 말해요. | `.screen-row` `a.screen-row[href]` |
| `row.label` | both | settings | must | 설정·메뉴처럼 내용이 아니라 항목을 가리키는 줄은 이름을 굵게 쓰지 않아요. |  | `.screen-row-label` |
| `narrow.foot` | narrow | list · detail · form | must | 그 화면의 주 행동 하나. 채운 버튼은 화면에 하나뿐이에요. | 다음에 할 일이 늘 엄지 아래 같은 자리에 있어요. | `.screen-foot` `Button.Root size="lg"` |
| `action.one` | both | 모두 | must | 주 행동만 채운 버튼(solid)이고 그 밖의 행동은 옅은 면(soft)이에요. | 색이 한 곳에만 있어야 다음에 할 일이 보여요. | `Button.Root` `Button.Root variant="soft"` |
| `foot.pair` | both | detail · form · confirm · result | must | 나란히 두면 1:2, 주 행동이 넓은 쪽이에요. 누를 수 없을 때는 버튼이 이유를 말해요. | 넓은 쪽이 곧 권하는 쪽이에요. | `.screen-actions` `Button.Root variant="soft" tone="neutral"` |
| `narrow.tabbar` | narrow | list · empty · settings | must | 탭으로 오가는 화면은 발 자리에 하단 탭(아이콘 + 글자)을 둬요. |  | `.screen-nav` `Nav.Root` `Nav.Link current` |
| `sheet.edge` | both | detail · form · confirm | must | 시트가 붙는 가장자리는 swipeDirection 하나로 정해요. 좁은 화면은 아래, 넓은 화면은 오른쪽이에요. | 나온 곳을 보여 줘야 돌아갈 곳을 알아요. | `Sheet.Root swipeDirection="right"` |
| `sheet.parts` | both | detail · form | must | 머리·몸·발로 나눈 시트는 몸만 스크롤되고 발은 늘 보여요. |  | `Sheet.Header` `Sheet.Body` `Sheet.Footer` |
| `sheet.close` | wide | detail · form | must | 옆 시트에는 손잡이 대신 머리 끝에 닫기 버튼(ghost, sm)을 둬요. |  | `Sheet.Close` `Button.Root variant="ghost" tone="neutral" size="sm"` |
| `receipt` | both | detail · confirm · result | must | 왼쪽 이름, 오른쪽 숫자. 글 사이에 낀 영수증은 위를 먹선으로 열고 아래를 선으로 닫아요. 가장 중요한 한 줄만 강조색이에요. | 색이 한 줄에만 있어야 그 줄이 결론으로 읽혀요. | `.screen-receipt` `.screen-sheet-receipt` `fg.default` `border.default` `accent.fg` `[data-strong]` |
| `receipt.total` | both | detail · confirm · result | must | 영수증 안에서는 합계 위에만 선을 그어요. |  | `.screen-receipt` `border.default` `[data-total]` |
| `list.date` | narrow | list | must | 긴 목록은 날짜가 구역 제목이에요. 날짜를 회색 띠에 쓰고 그 아래에 줄을 둬요. |  | `.screen-group` `bg.subtle` |
| `list.sum` | both | list | should | 기간의 합은 목록 위에 요약으로 둬요. |  | `.screen-totals` |
| `confirm.title` | narrow | confirm | must | 보내기 전 확인은 시트로 올려요. 제목은 물음 한 줄이에요. | 하던 화면이 뒤에 남아 있어 무엇을 확인하는지 알아요. | `Sheet.Popup` `Sheet.Title` |
| `confirm.order` | narrow | confirm | must | 제목(물음) → 영수증 → 동의 → 1:2 버튼 순서예요. |  | `Sheet.Content` |
| `confirm.consent` | both | confirm · form | must | 상대에게 무엇이 보이는지 말하고 동의를 받아요. | 동의는 버튼을 누르기 직전, 버튼 바로 위에서 받아요. | `.screen-agree` `Checkbox.Root` |
| `delete.dialog` | both | confirm | must | 되돌릴 수 없는 일(지우기)은 가운데 다이얼로그로 묻고, 취소와 danger 버튼을 반반으로 나눠요. | 지키는 것과 없애는 것의 무게가 같아요. | `.screen-confirm` `.screen-dialog-actions` `AlertDialog.Root` `Button.Root tone="danger"` |
| `delete.answer` | both | confirm | must | 제목이 물음이고 버튼이 그 답이에요("지울까요?" → "지우기"). |  | `AlertDialog.Title` |
| `delete.cancel` | both | confirm | must | 취소가 왼쪽이고 처음 포커스를 받아요. 바깥을 눌러도 닫히지 않아요. |  | `AlertDialog.Close` |
| `result.title` | narrow | result | must | 결과는 화면을 통째로 써요. 가운데 정렬과 문장으로 된 제목은 여기에만 써요. | 일이 끝났다는 것은 다른 어떤 화면과도 달라 보여야 해요. | `.screen-result` `.screen-mark` `.screen-result-title` `.screen-result-note` `size.icon.xl` `font.size.3xl` |
| `result.next` | both | result | must | 다음에 갈 곳을 바로 아래에 둬요. 여기서도 채운 버튼은 하나예요. | 끝난 화면에서 길을 잃지 않아요. | `.screen-foot` `.screen-actions` `Button.Root size="lg"` |
| `toast` | both | 모두 | must | 방금 한 일을 과거형 한 줄로 한 번 더 말하고 사라져요. 한 번에 하나, 발이나 하단 탭을 가리지 않게 올려요. | 누르면 반드시 답한다는 약속을 화면이 바뀌지 않을 때도 지켜요. | `.screen-toasts` `Toast.Provider limit={1}` `Toast.Root` `--ds-toast-offset` |
| `wide.nav` | wide | list · detail · form · empty · settings | must | 하단 탭은 왼쪽 내비게이션이 돼요. 폭 240, 내용과는 선 하나로 나눠요. 항목과 순서는 그대로예요. | 넓어졌다고 카드나 그림자를 쓰지 않아요. | `.pc` `Nav.Root orientation="vertical"` `--ds-nav-width` |
| `wide.head` | wide | list · detail · form · empty · settings | must | 왼쪽에 큰 화면 이름(22/700), 오른쪽에 도구와 주 행동(sm). 아래 선도 발도 없어요. | 채운 버튼은 여전히 화면에 하나예요. | `.pc-head` `.pc-head-actions` `Button.Root size="sm"` |
| `wide.content` | wide | 모두 | must | 내용은 왼쪽에서 시작해 960에서 멈춰요. 가운데로 모으지 않아요. | 화면이 넓어져도 글이 시작하는 자리가 움직이지 않아요. | `.pc-main` `.pc-content` |
| `wide.section` | wide | 모두 | must | 구역 사이는 띠가 아니라 간격(40)과 구역 제목이에요. |  | `.pc-section` `.pc-section-head` |
| `wide.button` | wide | 모두 | must | lg(52) 버튼은 쓰지 않아요. 머리와 줄은 sm, 폼과 시트의 발은 md예요. |  | `Button.Root size="sm"` `Button.Root size="md"` |
| `wide.summary` | wide | list · detail | should | 요약은 나란히 놓고 세로 선으로 나눠요. 순서는 그대로예요. |  | `.pc-summary` `Separator.Root orientation="vertical"` |
| `wide.toolbar` | wide | list | should | 목록이나 표 위의 한 줄이고 높이는 하나(sm, 36)예요. 왼쪽은 찾고 거르기, 오른쪽(data-align="end"부터)은 보기와 작은 행동이에요. 채운 버튼을 두지 않고, 만지면 바로 바뀌어요. | 거르는 일에는 "적용"이 없어요. 결과가 바로 아래에서 바뀌는 것이 답이에요. | `.pc-tools` `.pc-history-search` `Toolbar.Root` `Toolbar.Input` `Toolbar.Separator` `Toolbar.Button` `Input.Group size="sm"` `ToggleGroup.Root size="sm"` `Select.Trigger size="sm"` |
| `narrow.toolbar` | narrow | list | should | 좁은 화면의 도구 줄은 찾기만 두고(md) 나머지는 "거르기" 시트로 보내요. |  | `Toolbar.Root` `Toolbar.Input size="md"` `Sheet.Root` |
| `wide.table` | wide | list | must | 줄은 표가 돼요. 띠는 머리 줄에만 남고, 이름 칸이 남는 폭을 갖고, 숫자는 맨 오른쪽 칸에 굵게 써요. |  | `Table.Root` `Table.RowHeader` `Table.Cell numeric tone="accent"` |
| `wide.table.date` | wide | list | must | 날짜로 묶던 긴 목록은 날짜가 첫 칸이 돼요. |  | `Table.Cell` |
| `wide.sheet` | wide | list · detail | must | 다른 화면으로 가던 줄은 화면을 갈아타지 않고 오른쪽 시트(440)로 열어요. | 목록이 그대로 남아 있어 다음 줄로 바로 넘어가요. | `Table.RowTrigger` `Sheet.Root swipeDirection="right"` `Sheet.Popup` `--ds-sheet-size` |
| `wide.sheet.form` | wide | form · settings | must | 줄에서 여는 폼도 오른쪽 시트 안에 넣어요. 바꾸는 화면이 뒤에 그대로 보여요. |  | `.pc-sheet` `.pc-sheet-form` `Sheet.Body` `Sheet.Footer` |
| `wide.breadcrumb` | wide | detail · form | must | 두 단계 아래 화면부터는 화면 이름 바로 위(사이 8)에 지나온 길을 보여 줘요. 좁은 화면에서는 쓰지 않아요. | 뒤로 가기 버튼 대신 어디에 있는지를 말해요. | `Breadcrumb.Root` `Breadcrumb.Page` |
| `wide.form` | wide | form | must | 화면에 펼쳐 둔 폼은 이름표를 왼쪽 열(160)에 두고 칸은 400에서 멈춰요. 남는 자리는 비워 둬요. | 칸이 길어지면 눈이 이름표와 값을 잇지 못해요. | `.pc-form` `Form.Root` `Field.Root orientation="horizontal"` `--ds-field-label-width` |
| `wide.form.actions` | wide | form | must | 폼만 있는 화면의 버튼은 이름표 열이 아니라 칸 열 아래에 둬요. |  | `.screen-actions` `.pc-form-actions` `Button.Root type="submit"` |
| `wide.receipt` | wide | form · confirm | must | 확인 시트를 올리는 대신, 폼 옆에 늘 보이는 영수증(320)을 둬요. | 적는 대로 결과가 보여서 따로 확인할 일이 없어요. | `.pc-columns` |
| `wide.action` | wide | form · confirm | must | 영수증이 있는 폼의 주 행동은 영수증 아래(md), 취소와 1:2예요. 발은 없어요. |  | `Form.Actions` `Button.Root type="submit"` |
| `wide.result` | wide | result | must | 결과는 화면 전체가 아니라 내용 자리의 가운데에 써요. 내비게이션은 남아요. |  | `.screen-result` |
| `wide.toast` | wide | 모두 | must | 토스트도 내용 자리의 가운데에 떠요. 내비게이션의 폭만큼 비켜요. |  | `.pc-toasts` `--ds-toast-inset-start` |
| `wide.tooltip` | wide | 모두 | must | 아이콘만 있는 버튼은 가리키거나 포커스하면 이름을 말하고, 그 말은 aria-label과 같아요. 글자가 있는 버튼에는 달지 않아요. |  | `Tooltip.Root` `Tooltip.Trigger` |
| `wide.tooltip.side` | wide | 모두 | should | 툴팁은 머리에서는 아래로, 줄과 발에서는 위로 떠요. |  | `Tooltip.Positioner side="bottom"` |
| `wide.settings` | wide | settings | should | 설정은 왼쪽에 구역 제목, 오른쪽에 줄을 둬요. 구역 사이는 선 하나예요. |  | `.pc-settings-section` `border.default` |
| `input.group` | both | form · list | must | 입력 칸 안의 앞 자리는 칸의 종류(찾기 아이콘), 뒤 자리는 단위나 행동 하나(지우기)예요. |  | `Input.Group` `Input.Prefix` `Input.Suffix` `Input.Action` |
| `input.unit` | both | form | must | 단위는 이름표가 아니라 설명으로 읽히고, 앞뒤 자리를 눌러도 입력이 포커스를 받아요. |  | `Input.Suffix` |
| `field.label` | both | form | must | 이름표는 위가 기본이에요. 가로 배치는 넓은 화면의 폼에만 쓰고, 한 폼에는 한 가지 배치만 써요. 뷰포트에 따라 스스로 바뀌지 않아요. |  | `Field.Root` `Field.Label` |
| `field.count` | both | form | should | 글자 수는 도움말과 같은 줄 오른쪽 끝에 사용처가 놓아요. 넘으면 danger 글자색과 invalid예요. |  | `.screen-help` `.screen-count` `Field.Description` `fg.subtle` `danger.fg` |
| `field.unit` | both | form | should | Intl에 없는 단위는 숫자 바로 뒤에, 슬라이더의 끝 값은 트랙 아래 양 끝에 사용처가 놓아요. |  | `.screen-scale` `NumberField.Root` `Slider.Root` |
| `field.error` | both | form | must | 오류 문장은 도움말 자리를 대신해요. |  | `Field.Error` |
| `form.validate` | both | form | must | 칸을 떠날 때 처음 검사하고, 오류가 난 칸은 고치는 동안 바로 다시 봐요. | 적는 도중에 틀렸다고 말하지 않아요. | `Form.Root` |
| `form.submit` | both | form | must | 보내면 전부 검사하고 첫 오류 칸에 포커스를 줘요. 보내는 동안 버튼은 loading이에요. |  | `Form.Root` `Button.Root loading` |
| `form.server` | both | form | must | 서버가 돌려준 오류도 그 칸 아래 같은 자리에 쓰고, 어느 칸의 잘못도 아닌 오류는 폼 위 알림으로 말해요. 적은 내용은 지우지 않아요. |  | `Form.Root errors` `Alert.Root tone="danger"` |
| `form.disable` | both | form · confirm | must | 버튼을 미리 막는 것은 조건이 하나일 때만이에요. 막은 버튼은 이유를 말해요("동의하면 보낼 수 있어요"). |  | `Button.Root disabled` |
| `form.words` | both | form | must | 오류 문장은 우리 말로 써요. 브라우저의 문장이 보이지 않게 validate로 검사해요. |  | `Field.Root validate` |
| `fieldset` | both | form | must | 붙어 다니는 칸(은행과 계좌 번호, 주소)은 한 이름으로 묶고, 상자나 선 없이 간격(안 8, 묶음 사이 24)으로만 묶어요. |  | `Fieldset.Root` `Fieldset.Legend` |
| `fieldset.once` | both | form | must | 묶음 안의 칸은 이름표를 다시 달지 않고, 도움말과 오류는 묶음에 한 번만 써요. |  | `Fieldset.Root` |
| `terms.all` | both | form | must | "전체 동의"가 맨 위, 선 아래에 낱개예요. |  | `.screen-terms` `.screen-terms-rule` `.screen-term` `CheckboxGroup.Root` `Checkbox.Root parent` |
| `terms.kind` | both | form | must | 필수·선택은 색이 아니라 이름 뒤의 글자로 적고, 전문 보기는 줄 끝 화살표로 체크와 떼어 둬요. |  | `.screen-term-kind` `.screen-term-more` |
| `otp.cells` | both | form | must | 인증번호는 칸 48 여섯 개이고 가운데를 나누지 않아요. |  | `OTPField.Root` `OTPField.Input` |
| `otp.submit` | both | form | must | 다 적으면 바로 확인하고 발의 버튼은 남겨요. 틀려도 적은 번호를 지우지 않아요. |  | `OTPField.Root onValueComplete` |
| `otp.foot` | both | form | should | 남은 시간과 "다시 받기"는 칸 아래에 둬요. |  | `.screen-code-foot` |
| `date.wide` | wide | form | must | 달력은 하나이고 그릇만 달라요. 넓은 화면은 트리거 아래 팝오버(여백 12)이고 날짜를 누르면 바로 정해져요. |  | `.pc-calendar` `Calendar.Root` `Popover.Popup` |
| `date.narrow` | narrow | form | must | 좁은 화면의 달력은 아래 시트(칸 높이 44)에 담고, 발의 버튼("12월 24일로 정하기")을 눌러야 정해져요. |  | `.screen-sheet-calendar` `Calendar.Root fill` `Sheet.Popup` `--ds-calendar-cell-size` |
| `date.look` | both | form | must | 일요일부터, 주말에 색 없이, 이번 달 날짜만 보여요. 오늘은 굵은 숫자와 점, 고른 날은 강조색 면이에요. |  | `Calendar.Grid` |
| `date.words` | both | form | must | 고른 날은 요일까지 써요("2026년 12월 24일 (목)"). 트리거는 Select와 같은 상자에 달력 아이콘이에요. |  | `Calendar.Trigger` |
| `date.range` | both | list · form | must | 기간은 두 번 눌러 골라요. 첫 번째가 시작, 두 번째가 끝이고 시작보다 앞을 누르면 그날이 새 시작이에요. 강조색 면은 시작과 끝 두 칸뿐이고 사이는 옅은 띠예요. | 사이가 띠라서 날짜가 그대로 읽혀요. | `Calendar.Root mode="range"` `Calendar.Day` `accent.solid` `accent.subtle` |
| `date.range.words` | both | list · form | must | 트리거는 "2026년 12월 1일 ~ 12월 24일"처럼 쓰고(같은 해면 뒤의 해를 생략), 고른 기간 옆에 며칠인지 말해요("12월 8일 ~ 12월 14일 (7일)"). 한도가 있으면 넘기 전에 이유를 말해요. |  | `Calendar.Trigger` `Calendar.formatRange` `Calendar.countDays` `Calendar.Root maxDays` |
| `date.presets` | both | list | must | 자주 쓰는 기간(이번 달, 지난 달, 최근 3개월, 올해)이 먼저이고, 달력은 "직접 고르기"를 위한 것이에요. | 대부분은 달력을 넘기지 않고 한 번에 골라요. | `Listbox.Root` `ToggleGroup.Root` |
| `date.range.wide` | wide | list | must | 넓은 화면의 기간은 트리거 아래 팝오버예요. 왼쪽에 자주 쓰는 기간 목록(168), 선, 오른쪽에 두 달(사이 20). 끝 날을 누르거나 목록에서 고르는 즉시 정해지고 닫혀요. 시작만 고른 동안은 가리키는 날까지 회색 띠로 미리 보여요. |  | `.pc-calendar` `.pc-period` `.pc-period-presets` `Popover.Popup` `Listbox.List` `Calendar.Root months={2}` `Calendar.Grid offset={1}` `--ds-calendar-months-gap` `border.subtle` `bg.subtle` |
| `date.range.narrow` | narrow | list | must | 좁은 화면의 기간은 아래 시트예요. 제목 → 토글 묶음("이번 달 · 지난 달 · 3개월 · 직접") → 한 달(칸 높이 44) → 발의 버튼("12월 1일 ~ 24일 보기") 순서이고, 버튼을 눌러야 정해져요. |  | `.screen-sheet-presets` `.screen-sheet-calendar` `Sheet.Popup` `ToggleGroup.Root` `Calendar.Root fill` `Button.Root size="lg"` |
| `date.typed` | both | form | must | 가까운 날은 고르고 먼 날(생년월일)은 숫자 여덟 자리로 적어요. 적는 동안 점이 찍히고("2026. 12. 24.") 칸을 떠나면 요일이 붙어요. 칸 끝의 달력 버튼으로 같은 값을 고를 수도 있고, 틀린 날짜는 칸을 떠날 때 우리 말로 말해요("없는 날짜예요."). | 먼 날짜를 찾아 달력을 넘기게 하지 않아요. | `Calendar.Input` `Calendar.parseTyped` `Input.Group` `Input.Action` `Field.Root validate` |
| `upload.box` | wide | form | must | 끌어다 놓기는 덤이고 상자 전체가 버튼이에요. 점선은 이 상자에만 쓰고, 강조색은 놓을 수 있을 때만 써요. |  | `FileUpload.Root` `FileUpload.Dropzone` |
| `upload.button` | narrow | form | must | 좁은 화면은 상자 대신 버튼 하나예요. | 손가락으로는 끌어다 놓을 것이 없어요. | `FileUpload.Root` `FileUpload.Trigger` |
| `upload.hint` | both | form | must | 조건(형식·크기·장수)을 고르기 전에 말해요. 다 찬 버튼은 이유를 말해요("3장까지 올릴 수 있어요"). |  | `FileUpload.Hint` `FileUpload.Trigger` |
| `upload.rows` | both | form | must | 올린 것은 그 아래 한 줄씩이고, 줄마다 상태를 따로 보여 주며 실패는 그 줄에서 다시 올려요. |  | `.screen-files` `FileUpload.List` `FileUpload.Item` `FileUpload.ItemRemove` |
| `options.row` | both | form · settings | must | Select·Menu·ContextMenu·Combobox·Autocomplete·Listbox의 목록은 같은 줄(44)을 써요. 고른 줄은 굵은 글자와 끝의 체크로 알리고, 회색 면은 지금 가리키는 줄에만 깔아요. |  | `Select.Item` `Select.ItemIndicator` `Menu.Item` `ContextMenu.Item` `Combobox.Item` `Autocomplete.Item` `Listbox.Item` |
| `options.disabled` | both | form · settings · detail | must | 못 누르는 줄은 숨기지 않고 이유를 한 줄로 말해요("내일 다시 보낼 수 있어요."). |  | `Menu.Item disabled` |
| `options.long` | both | form · settings | should | 여섯 줄이 넘으면 마지막 줄을 반쯤 잘라 더 있음을 보여 주고, 일곱 개가 넘는 목록은 Select 대신 Combobox를 써요. |  | `Select.Root` `Combobox.Root` |
| `menu.flat` | both | list · detail · settings | must | 메뉴는 한 겹만 쓰고, 줄의 이름은 할 일이에요("링크 복사"). |  | `Menu.Root` `Menu.Item` |
| `menu.danger` | both | list · detail · settings | must | 위험한 일은 선으로 떼어 맨 아래에 danger로 두고, 누르면 다이얼로그로 한 번 더 물어요. |  | `Menu.Separator` `Menu.Item tone="danger"` `AlertDialog.Root` |
| `contextmenu.shortcut` | both | list · detail | must | 오른쪽 클릭 메뉴는 지름길이지 유일한 길이 아니에요. 같은 항목이 같은 순서로 줄 끝 ⋯ 버튼(Menu)에도 있어요. | 오른쪽 클릭은 보이지 않아서, 모르는 사람과 손가락으로 쓰는 사람에게는 없는 길이에요. | `ContextMenu.Root` `ContextMenu.Trigger` `ContextMenu.Popup` `Menu.Trigger` |
| `contextmenu.open` | both | list · detail | must | 오른쪽 클릭 메뉴가 열려 있는 동안 그 줄에 bg.subtle 면이 깔려요. |  | `ContextMenu.Trigger` `bg.subtle` |
| `menu.keys` | wide | list · detail | should | 단축키 표시는 넓은 화면에서만 써요. |  | `Menu.Shortcut` |
| `suggest.kind` | both | form | must | 정해진 것 가운데 고르면 Combobox, 적는 것을 거들면 Autocomplete예요. |  | `Combobox.Root` `Autocomplete.Root` |
| `suggest.typed` | both | form | must | Autocomplete는 적은 글자가 값이라 체크 표시가 없고, 맞는 것이 없으면 말없이 닫히고, 맞은 글자만 굵게(600) 써요. 방향키로 옮기는 동안 칸의 글자는 바뀌지 않아요. |  | `Autocomplete.Input` `Autocomplete.Item` |
| `suggest.count` | both | form | should | 넓은 화면은 여섯 줄, 좁은 화면은 넷까지 보여요. | 좁은 화면은 자판이 절반을 가려요. | `.screen-suggestions` `Autocomplete.Popup` `--ds-autocomplete-list-max-height` |
| `scroll.where` | both | list · detail · confirm | must | 스크롤 자리는 안쪽 자리(시트의 몸, 긴 메뉴, 표, 내비게이션)에만 쓰고 화면 전체는 브라우저에 맡겨요. Viewport에는 이름을 붙여요. |  | `ScrollArea.Root` `ScrollArea.Viewport aria-label` |
| `scroll.bar` | both | list · detail · confirm | must | 막대는 가리키거나 스크롤할 때만 보이고 자리를 차지하지 않아요. |  | `ScrollArea.Scrollbar` `ScrollArea.Thumb` |
| `scroll.edge` | both | list · detail · confirm | should | 끝을 흐리지 않고, 내용이 머리 밑으로 들어간 것은 선으로 말해요(data-overflow-y-start를 읽어 머리 아래에 border.subtle). |  | `ScrollArea.Root` `border.subtle` |
| `popover` | both | 모두 | must | 팝오버는 궁금할 때만 여는 설명이에요. 제목 한 줄과 두 문장까지이고, 꼭 읽어야 하는 것(오류, 확인)은 넣지 않아요. |  | `Popover.Root` `Popover.Title` `Popover.Description` |
| `toggle.band` | both | list · form | must | 토글 묶음은 회색 띠이고, 고른 칸은 흰 면 + 강조색 글자예요. 채우지 않아요. |  | `ToggleGroup.Root` `Toggle.Root` `bg.subtle` `bg.surface` |
| `toggle.use` | both | list · form | must | 탭은 화면의 내용을 바꾸고, 토글 묶음은 같은 내용의 조건이나 보기를 바꿔요. |  | `Tabs.Root` `ToggleGroup.Root` |
| `toggle.count` | both | list · form | should | 토글 묶음은 넷까지 쓰고 다섯부터는 Select예요(요일처럼 한 글자짜리는 일곱까지). |  | `ToggleGroup.Root` `Select.Root` |
| `tabs.line` | both | list · detail | must | 탭은 선이고 내비게이션은 면이에요. |  | `Tabs.List` `Tabs.Indicator` `Nav.Link` |
| `tabs.vertical` | wide | list · detail · settings | must | 세로 탭은 넓은 화면에서만 써요. 목록 폭(160~200)은 사용처가 줘요. |  | `Tabs.Root orientation="vertical"` |
| `tabs.overflow` | both | list · detail | must | 탭이 넘치면 줄을 바꾸지 않고 옆으로 밀리며, 고른 탭은 보이는 자리로 와요. |  | `.screen-tabs` `Tabs.List` |
| `pagination.cells` | both | list | must | 지금 쪽은 옅은 강조색 면이에요. 처음과 끝은 늘 보이고 번호 칸은 일곱 개로 고정해 화살표가 움직이지 않게 해요(좁은 화면은 sm). |  | `.screen-pages` `Pagination.Root` `Pagination.Link current` `accent.subtle` |
| `pagination.more` | both | list | should | 이어 보는 목록은 쪽 번호보다 "더 보기"가 먼저예요. |  | `Button.Root variant="soft"` |
| `accordion` | both | detail · settings | must | 아코디언의 선은 줄 사이에만 그어요. 꼭 읽어야 하는 것(금액, 동의)은 접지 않아요. |  | `Accordion.Root` `Accordion.Item` |
| `collapsible.trigger` | both | detail · confirm | must | 하나를 접을 때 써요(여럿은 아코디언). 트리거는 무엇이 숨었는지 세어서 말하고("내역 3건 더 보기") 열리면 "접기"가 돼요. |  | `Collapsible.Root` `Collapsible.Trigger` |
| `collapsible.align` | both | detail · confirm | should | 트리거의 글자는 내용의 왼쪽 선에 맞춰요. |  | `--ds-collapsible-trigger-offset` |
| `collapsible.never` | both | detail · confirm | must | 합계·오류·동의는 접지 않아요. 넓은 화면에서는 펼쳐 둬요. |  | `.pc-receipt` `Collapsible.Root defaultOpen` |
| `quantity.kind` | both | list · detail | must | Progress는 일이 얼마나 됐는지, Meter는 지금 얼마나 찼는지예요. |  | `Progress.Root` `Meter.Root` |
| `quantity.text` | both | list · detail | must | 값은 늘 글자로도 써요(aria-valuetext는 "96,000원 중 72,000원"). |  | `.screen-progress` `.pc-note` `Meter.Root aria-valuetext` |
| `quantity.tone` | both | list · detail | must | 막대는 기본이 accent예요. success·warning·danger는 뜻이 있을 때만 쓰고 설명 한 줄이 같이 바뀌어요("한도를 12,000원 넘었어요."). |  | `Meter.Root tone="danger"` |
| `quantity.wide` | wide | list · detail | should | 넓은 화면에서는 막대에 최대 폭(400)을 줘요. |  | `.pc-meter` |
| `avatar.fallback` | both | list · detail · settings | must | 사진이 없으면 이름의 끝 두 글자를 써요(김민지 → 민지, 영어 이름은 앞 글자 둘). 사람마다 색을 입히지 않아요. |  | `Avatar.Root` `Avatar.Fallback` |
| `avatar.group` | both | list · detail | must | 여럿은 겹치지 않고 나란히 넷까지 보여 주고 그다음은 "+2"로 적어요. |  | `Avatar.Root size="sm"` |
| `avatar.alt` | both | list · detail · settings | must | 이름이 옆에 글자로 있으면 alt=""이고, 아바타만 있으면 이름을 붙여요. |  | `Avatar.Image alt=""` |
| `wait.kind` | both | 모두 | must | 모양을 알면 Skeleton, 모르면 Spinner예요. |  | `Skeleton.Root` `Spinner.Root` |
| `wait.frame` | both | 모두 | must | 뼈대(머리, 구역 제목, 띠, 이름표)는 진짜로 그리고 내용만 기다려요. 내용이 와도 줄과 선이 움직이지 않게 해요. |  | `.screen-face` `.screen-figure-wait` `.screen-amount-wait` `Skeleton.Root` |
| `wait.button` | both | 모두 | must | 버튼은 Skeleton으로 바꾸지 않고 비활성으로 두고 이유를 말해요("멤버를 불러오고 있어요"). |  | `Button.Root disabled` |
| `wait.cover` | both | 모두 | must | 화면 전체를 덮어 막지 않아요. Spinner는 둘레의 글자색으로 돌리고 강조색으로 돌리지 않아요. |  | `Spinner.Root` |
| `empty` | both | empty | must | 빈 상태는 오류가 아니에요. 이 자리가 무엇을 위한 곳인지 말하고 첫 행동을 옅은 면(soft) 버튼으로 권해요. |  | `.screen-center` `EmptyState.Root` `EmptyState.Actions` `Button.Root variant="soft"` |
| `settings.instant` | both | settings | must | 설정은 만지는 즉시 바뀌어요. 저장 버튼도 발도 없어요. | 켜고 끄는 일에 한 번 더 누를 것을 두지 않아요. | `.screen-row` `.screen-overline` `Switch.Root` |
| `settings.rest` | both | settings | must | 드물게 쓰는 것(탈퇴)은 맨 아래 회색 자리에 글자로만 둬요. 누를 수 있는 글자 사이는 세로 선으로 나눠요. |  | `.screen-rest` `.screen-link` `.screen-links` `.pc-rest` `Separator.Root orientation="vertical"` |
| `chip.use` | both | list · form | must | 칩은 사용자가 고른 것(거르는 조건, 고른 사람)에만 써요. 상태는 Badge, 행동은 Button이에요. 면은 회색 하나이고 ×는 이름이 있는 버튼이에요("받음 지우기"). | 빼거나 켜고 끌 수 있다는 것이 칩의 뜻이에요. | `Chip.Root` `Chip.Label` `Chip.Remove` `Badge.Root` `bg.subtle` |
| `chip.clear` | both | list · form | must | 칩이 둘 이상이면 끝에 글자 링크 "모두 지우기"를 둬요. 채운 버튼으로 만들지 않아요. |  | `.pc-chips` `.screen-link` `.screen-link-action` |
| `chip.focus` | both | list · form | must | 칩을 뺀 뒤 포커스는 다음 칩의 ×로, 마지막이면 앞 칩으로 가요. | 키보드로 여럿을 이어서 뺄 수 있어요. | `Chip.Remove` |
| `chip.layout` | both | list · form | must | 좁은 화면은 한 줄로 두고 옆으로 밀며 ×의 누르는 자리를 칩 높이(32)까지 넓혀요. 넓은 화면은 줄을 바꿔 가며 놓아요. 칩 사이는 8이에요. |  | `.screen-chips` `.pc-chips` `--ds-chip-remove-size` |
| `chip.toggle` | both | list · form | should | 넷까지는 토글 묶음, 그보다 많거나 줄이 바뀌어도 되는 자리에는 고르는 칩을 써요. 켜진 칩만 옅은 강조색 면이에요. |  | `Chip.Toggle` `ToggleGroup.Root` `accent.subtle` |
| `listbox.kind` | both | form · list | must | 넷까지는 Radio, 그보다 많거나 줄에 그림·설명이 붙으면 Listbox예요. 사람 줄은 52(아바타 40), 설명이 있는 줄은 60이에요. |  | `Listbox.Root` `Listbox.Item` `Listbox.ItemDescription` `RadioGroup.Root` |
| `listbox.sheet` | narrow | form | must | 좁은 화면에서 줄이 많은 Select는 트리거와 아래 시트의 몸에 놓은 Listbox가 돼요. 하나 고르기는 누르면 정해지고 시트가 닫혀요. | 작은 목록을 띄우는 것보다 엄지가 닿는 자리에서 넓게 골라요. | `.screen-sheet-listbox` `Listbox.Trigger` `Sheet.Body` `Listbox.List` |
| `listbox.wide` | wide | form · list | must | 넓은 화면에서는 화면의 한 칸이나 팝오버 안에 그대로 놓고, 누르는 즉시 바뀌어요. |  | `Listbox.List` `Popover.Popup` |
| `listbox.multiple` | both | form | must | 여럿 고르면 고른 것을 따로 보여 줘요. 목록 위의 칩으로, 또는 발의 버튼에 수로("3명 고르기"). 좁은 화면의 시트에서는 발의 버튼으로 정해요. |  | `.screen-listbox` `.screen-row-note` `Listbox.Root multiple` `Chip.Root` `Sheet.Footer` |
| `listbox.focus` | both | form · list | must | 목록은 Tab 한 자리예요. 포커스 링은 목록 전체에 두르고 회색 면이 지금 줄을 말해요. 화살표로 옮기고, 글자를 치면 그 글자로 시작하는 줄로 가요. |  | `Listbox.List` `border.focus` |
| `stepper.count` | both | form · confirm | must | 여러 화면에 걸친 일은 2~5단계로 보여 줘요. 하나면 쓰지 않고 다섯이 넘으면 일을 나눠요. 이름은 짧은 명사예요("금액", "사람", "확인", "보내기"). |  | `Stepper.Root` `Stepper.Step` |
| `stepper.one` | both | form · confirm | must | 채운 색은 지금 단계 하나예요. 끝난 단계는 옅은 면과 체크, 남은 단계는 회색이에요. Progress는 기다리는 일의 양이고 Stepper는 사용자가 넘기는 단계라서, 결과 화면에는 두지 않아요. |  | `Stepper.Step state="current"` `Progress.Root` `accent.solid` `accent.subtle` |
| `stepper.back` | both | form · confirm | must | 끝난 단계만 눌러서 돌아가요. 남은 단계는 누를 수 없고, 앞으로는 발의 버튼으로만 가요. | 건너뛴 단계가 생기지 않아요. | `Stepper.Trigger` `Button.Root` |
| `stepper.narrow` | narrow | form · confirm | must | 좁은 화면은 머리 바로 아래에 막대(높이 4, 칸 사이 4)를 두고 머리 오른쪽에 "2/4"를 써요. 화면 이름이 곧 단계 이름이고, 막대는 "4단계 중 2단계"로 읽혀요. 머리의 선은 막대 아래로 내려가요. |  | `.screen-steps` `.screen-head-count` `.screen-label-line` `Stepper.Root variant="bar"` `--ds-stepper-bar-height` `bg.muted` `border.subtle` |
| `stepper.wide` | wide | form · confirm | must | 넓은 화면은 화면 이름 아래 · 폼 위(사이 24)에 번호 동그라미(24)와 이름을 가로로 둬요. 단계마다 설명이 필요하면 세로로 놓아요. |  | `.pc-steps` `Stepper.Root orientation="vertical"` `Stepper.Description` `border.default` |

## 좁은 화면에서 넓은 화면으로

| 좁은 화면 | 넓은 화면 |
| --- | --- |
| 하단 탭 | 왼쪽 내비게이션. 항목과 순서는 그대로예요. |
| 머리: 가운데 화면 이름 한 줄 | 왼쪽에 큰 화면 이름, 오른쪽에 도구. 아래 선은 없어요. |
| 발: 주 행동 하나(lg) | 목록 화면은 머리 오른쪽(sm), 폼은 영수증 아래나 칸 열 아래(md) |
| 구역 사이의 회색 띠 | 간격 40과 구역 제목. 띠는 표의 머리 줄에만 남아요. |
| 줄: 이름과 메타, 오른쪽 숫자 | 표의 줄. 메타가 칸으로 나뉘어요. |
| 긴 목록: 날짜가 띠 | 날짜가 첫 칸 |
| 다른 화면으로 가는 줄 | 오른쪽 시트. 목록은 뒤에 남아요. |
| 칸의 이름표: 위 | 펼쳐 둔 폼은 왼쪽 열. 시트 안의 폼은 그대로 위예요. |
| 보내기 전 확인: 아래 시트 | 폼 옆의 영수증과 동의 |
| 지우기 확인: 다이얼로그 | 그대로 가운데 다이얼로그 |
| 결과: 화면 통째로 | 내용 자리 가운데. 내비게이션은 남아요. |
| 설정: 구역 제목 아래에 줄 | 왼쪽에 구역 제목, 오른쪽에 줄 |
| 날짜 고르기: 아래 시트와 발의 버튼 | 트리거 아래 팝오버. 누르면 바로 정해져요. |
| 기간 고르기: 아래 시트(토글 묶음, 한 달, 발의 버튼) | 트리거 아래 팝오버(기간 목록과 두 달). 누르면 바로 정해져요. |
| 줄이 많은 Select: 트리거와 아래 시트의 Listbox | Select 그대로, 또는 화면의 한 칸이나 팝오버에 놓은 Listbox |
| 단계: 머리 아래 막대와 "2/4" | 화면 이름 아래 번호 동그라미와 이름 |
| 칩: 한 줄, 옆으로 밀어요 | 줄을 바꿔 가며 놓아요 |
| 접는 자리: 접어 둬요 | 펼쳐 둬요 |
| 토스트: 아래 가운데, 발 위 | 내용 자리의 아래 가운데 |

## 치수

넓은 화면의 치수예요(px).

| 자리 | 값 |
| --- | --- |
| 넓은 화법을 쓰는 폭 | 제품이 정해요(기본 1024부터) |
| 내비게이션 | 240 |
| 내용의 여백 | 위 32 · 좌우 40 · 아래 40 |
| 내용의 최대 폭 | 960 |
| 화면 이름 | 22 / 700 |
| 머리와 내용 사이 | 24 |
| 구역 사이 | 40 |
| 도구 줄 | 36 |
| 표 | 머리 줄 40 · 줄 56 |
| 폼 | 이름표 160 + 사이 24 + 칸 최대 400 |
| 폼과 영수증 | 사이 40 · 영수증 320 |
| 오른쪽 시트 | 440(넓게 쓸 때 560) |
| 설정 | 구역 제목 200 + 줄 최대 560 |
| 기간 팝오버 | 기간 목록 168 + 두 달(사이 20) |
| 단계 | 동그라미 24 · 폼과 사이 24 |

## 뼈대

컴포넌트와 토큰은 패키지에서, 레이아웃은 아래 CSS에서 와요. 스타일은 앱에서 한 번만 불러와요.

```tsx
import '@es-kimo/design-system/styles.css';
import { Button } from '@es-kimo/design-system';
import { CheckIcon } from '@es-kimo/design-system/icons';
import './screens.css'; // 아래 '레이아웃 CSS'를 저장한 파일
```

### 좁은 화면 (narrow)

#### list · detail — 목록과 상세

`narrow-list.tsx` · 머리 → 요약 → 띠 → 구역 제목과 줄 → 발 순서예요.

```tsx
import { Button } from '@es-kimo/design-system';
import { ChevronLeftIcon } from '@es-kimo/design-system/icons';
import './screens.css';

const waiting = [
  { name: '박서연', note: '12월 28일에 알림', amount: '24,000원' },
  { name: '최민준', note: '아직 알리지 않음', amount: '24,000원' },
];

export function NarrowList() {
  return (
    <div className="screen">
      <header className="screen-head">
        <Button.Root
          aria-label="뒤로"
          variant="ghost"
          tone="neutral"
          className="screen-icon-button"
        >
          <ChevronLeftIcon />
        </Button.Root>
        <h1>주말 등산 모임</h1>
      </header>
      <main className="screen-body">
        <section className="screen-section">
          <p className="screen-label">받을 돈</p>
          <p className="screen-figure">48,000원</p>
          <div className="screen-summary-foot">4명 중 2명이 보냈어요.</div>
        </section>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2>아직 안 보낸 사람</h2>
        </div>
        <div className="screen-list">
          {waiting.map(({ name, note, amount }) => (
            <div key={name} className="screen-row">
              <div className="screen-row-main">
                <div className="screen-row-title">{name}</div>
                <div className="screen-row-meta">{note}</div>
              </div>
              <div className="screen-amount">{amount}</div>
              <Button.Root variant="soft" size="sm">
                알려주기
              </Button.Root>
            </div>
          ))}
        </div>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">정산 마감하기</Button.Root>
      </footer>
    </div>
  );
}
```

#### form — 폼

`narrow-form.tsx` · 이름표는 칸 위에 두고, 발의 버튼이 폼을 보내요.

```tsx
import { Button, Field, Form, Input } from '@es-kimo/design-system';
import { XIcon } from '@es-kimo/design-system/icons';
import './screens.css';

export function NarrowForm({ onSubmit }: { onSubmit?: (values: Record<string, string>) => void }) {
  return (
    <div className="screen">
      <header className="screen-head">
        <Button.Root
          aria-label="닫기"
          variant="ghost"
          tone="neutral"
          className="screen-icon-button"
        >
          <XIcon />
        </Button.Root>
        <h1>새 정산</h1>
      </header>
      <main className="screen-body">
        <Form.Root id="new-settlement" className="screen-form" onFormSubmit={onSubmit}>
          <Field.Root name="name" validate={(value) => (value ? null : '모임 이름을 적어 주세요.')}>
            <Field.Label>모임 이름</Field.Label>
            <Input.Root defaultValue="주말 등산 모임" />
            <Field.Error />
          </Field.Root>
          <Field.Root
            name="total"
            validate={(value) => (value ? null : '전체 금액을 적어 주세요.')}
          >
            <Field.Label>전체 금액</Field.Label>
            <Input.Group>
              <Input.Root inputMode="numeric" defaultValue="96,000" />
              <Input.Suffix>원</Input.Suffix>
            </Input.Group>
            <Field.Description>네 명이 나누면 한 사람에 24,000원이에요.</Field.Description>
            <Field.Error />
          </Field.Root>
        </Form.Root>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root type="submit" form="new-settlement" size="lg">
          다음
        </Button.Root>
      </footer>
    </div>
  );
}
```

#### confirm — 보내기 전 확인

`narrow-confirm.tsx` · 폼 화면 위에 올리는 시트예요. 물음 → 영수증 → 동의 → 1:2 버튼.

```tsx
import { useState } from 'react';
import { Button, Checkbox, Sheet } from '@es-kimo/design-system';
import './screens.css';

export function NarrowConfirm({
  onSend,
  ...props
}: React.ComponentProps<typeof Sheet.Root> & { onSend?: () => void }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <Sheet.Root {...props}>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Title>이대로 보낼까요?</Sheet.Title>
              <Sheet.Description>보낸 뒤에도 마감 전까지는 고칠 수 있어요.</Sheet.Description>
              <dl className="screen-receipt screen-sheet-receipt">
                <dt>모임</dt>
                <dd>주말 등산 모임</dd>
                <dt>전체 금액</dt>
                <dd>96,000원</dd>
                <dt data-total data-lead>
                  한 사람에
                </dt>
                <dd data-total data-lead data-strong>
                  24,000원
                </dd>
              </dl>
              <label className="screen-agree">
                <Checkbox.Root checked={agreed} onCheckedChange={setAgreed}>
                  <Checkbox.Indicator />
                </Checkbox.Root>
                <span>
                  받는 분에게 내 이름과 받을 계좌가 보여요. <strong>동의해요</strong>
                </span>
              </label>
              <div className="screen-actions">
                <Sheet.Close render={<Button.Root variant="soft" tone="neutral" size="lg" />}>
                  고치기
                </Sheet.Close>
                <Button.Root size="lg" disabled={!agreed} focusableWhenDisabled onClick={onSend}>
                  {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
                </Button.Root>
              </div>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  );
}
```

#### result — 결과

`narrow-result.tsx` · 가운데 정렬은 여기에만 써요. 발에 다음 갈 곳을 둬요.

```tsx
import { Button } from '@es-kimo/design-system';
import { CheckIcon } from '@es-kimo/design-system/icons';
import './screens.css';

export function NarrowResult() {
  return (
    <div className="screen">
      <main className="screen-body screen-result">
        <span className="screen-mark">
          <CheckIcon />
        </span>
        <h1 className="screen-result-title">정산 요청을 보냈어요</h1>
        <p className="screen-result-note">세 명에게 24,000원씩 알렸어요.</p>
        <dl className="screen-receipt">
          <dt>모임</dt>
          <dd>주말 등산 모임</dd>
          <dt>받을 돈</dt>
          <dd data-strong>72,000원</dd>
          <dt>마감일</dt>
          <dd>12월 31일 (목)</dd>
        </dl>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root variant="soft" tone="neutral" size="lg">
          링크 복사
        </Button.Root>
        <Button.Root size="lg">홈으로</Button.Root>
      </footer>
    </div>
  );
}
```

#### empty — 빈 상태

`narrow-empty.tsx` · 탭으로 오가는 화면이라 발 자리에 하단 탭이 있어요.

```tsx
import { Button, EmptyState, Nav } from '@es-kimo/design-system';
import { HouseIcon, ReceiptTextIcon, UserIcon, UsersIcon } from '@es-kimo/design-system/icons';
import './screens.css';

const tabs = [
  { href: '/', label: '홈', Icon: HouseIcon },
  { href: '/groups', label: '모임', Icon: UsersIcon },
  { href: '/history', label: '내역', Icon: ReceiptTextIcon },
  { href: '/me', label: '내 정보', Icon: UserIcon },
];

export function NarrowEmpty() {
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>모임</h1>
      </header>
      <main className="screen-body screen-center">
        <EmptyState.Root>
          <EmptyState.Icon>
            <UsersIcon />
          </EmptyState.Icon>
          <EmptyState.Title>아직 모임이 없어요</EmptyState.Title>
          <EmptyState.Description>
            자주 정산하는 사람들을 모임으로 묶어 두면 다음부터 한 번에 나눌 수 있어요.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button.Root variant="soft">모임 만들기</Button.Root>
          </EmptyState.Actions>
        </EmptyState.Root>
      </main>
      <Nav.Root aria-label="주 메뉴" className="screen-nav">
        <Nav.List>
          {tabs.map(({ href, label, Icon }) => (
            <Nav.Item key={href}>
              <Nav.Link href={href} current={label === '모임'}>
                <Icon />
                {label}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav.List>
      </Nav.Root>
    </div>
  );
}
```

#### settings — 설정

`narrow-settings.tsx` · 발이 없어요. 남는 자리는 회색이고 드물게 쓰는 것을 글자로 둬요.

```tsx
import { Switch } from '@es-kimo/design-system';
import { ChevronRightIcon } from '@es-kimo/design-system/icons';
import './screens.css';

const alerts = [
  { id: 'paid', title: '정산 알림', note: '누가 돈을 보내면 알려드려요', on: true },
  { id: 'night', title: '밤에는 조용히', note: '밤 10시부터 아침 8시까지', on: false },
];

export function NarrowSettings() {
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>내 정보</h1>
      </header>
      <main className="screen-body">
        <h2 className="screen-overline">알림</h2>
        <div className="screen-list">
          {alerts.map(({ id, title, note, on }) => (
            <div key={id} className="screen-row" data-setting>
              <div className="screen-row-main">
                <label className="screen-row-label" htmlFor={id}>
                  {title}
                </label>
                <div className="screen-row-meta" id={`${id}-note`}>
                  {note}
                </div>
              </div>
              <Switch.Root id={id} aria-describedby={`${id}-note`} defaultChecked={on}>
                <Switch.Thumb />
              </Switch.Root>
            </div>
          ))}
        </div>
        <div className="screen-band" />
        <h2 className="screen-overline">계정</h2>
        <div className="screen-list">
          <a className="screen-row" href="/account">
            <div className="screen-row-main">
              <div className="screen-row-label">받을 계좌 관리</div>
            </div>
            <span className="screen-chevron">
              카카오뱅크
              <ChevronRightIcon />
            </span>
          </a>
        </div>
        <div className="screen-rest">
          <a className="screen-link" href="/leave">
            탈퇴하기
          </a>
        </div>
      </main>
    </div>
  );
}
```

### 넓은 화면 (wide)

#### list — 목록

`wide-list.tsx` · 내비게이션 → 머리 → 요약 → 도구 줄 → 표 순서예요.

```tsx
import { useState } from 'react';
import { Button, Input, Nav, Separator, Table, Toggle, ToggleGroup, Toolbar } from '@es-kimo/design-system';
import { HouseIcon, PlusIcon, ReceiptTextIcon, SearchIcon } from '@es-kimo/design-system/icons';
import { WideDetail } from './wide-detail';
import './screens.css';

const rows = [
  { date: '12월 30일', name: '팀 점심', who: '이도윤에게', kind: '보냄', amount: '-9,500원' },
  { date: '12월 28일', name: '주말 등산 모임', who: '박서연', kind: '받음', amount: '+24,000원' },
];

export function WideList() {
  const [filter, setFilter] = useState(['전체']);
  const [detail, setDetail] = useState(false);
  return (
    <div className="screen pc">
      <Nav.Root aria-label="주 메뉴" orientation="vertical">
        <Nav.Title>정산</Nav.Title>
        <Nav.List>
          <Nav.Item>
            <Nav.Link href="/">
              <HouseIcon />홈
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/history" current>
              <ReceiptTextIcon />
              내역
            </Nav.Link>
          </Nav.Item>
        </Nav.List>
      </Nav.Root>
      <main className="pc-main">
        <div className="pc-content">
          <header className="pc-head">
            <h1>내역</h1>
            <Button.Root size="sm">
              <PlusIcon />새 정산
            </Button.Root>
          </header>
          <div className="pc-summary">
            <div>
              <p className="screen-label">이번 달 받을 돈</p>
              <p className="screen-figure">42,000원</p>
              <div className="screen-summary-foot">세 명이 아직 안 보냈어요.</div>
            </div>
            <Separator.Root orientation="vertical" />
            <div>
              <p className="screen-label">이번 달 보낼 돈</p>
              <p className="screen-figure">9,500원</p>
              <div className="screen-summary-foot">오늘 마감이 한 건 있어요.</div>
            </div>
          </div>
          <section className="pc-section">
            <Toolbar.Root aria-label="내역 도구" className="pc-tools">
              <Input.Group size="sm" className="pc-history-search">
                <Input.Prefix>
                  <SearchIcon />
                </Input.Prefix>
                <Toolbar.Input
                  type="search"
                  aria-label="찾기"
                  placeholder="모임이나 이름으로 찾기"
                />
              </Input.Group>
              <Toolbar.Separator />
              <ToggleGroup.Root
                size="sm"
                aria-label="구분"
                value={filter}
                onValueChange={setFilter}
              >
                <Toolbar.Button render={<Toggle.Root value="전체" />}>전체</Toolbar.Button>
                <Toolbar.Button render={<Toggle.Root value="받음" />}>받음</Toolbar.Button>
                <Toolbar.Button render={<Toggle.Root value="보냄" />}>보냄</Toolbar.Button>
              </ToggleGroup.Root>
            </Toolbar.Root>
            <Table.Root aria-label="이번 달 내역">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>날짜</Table.ColumnHeader>
                  <Table.ColumnHeader>모임</Table.ColumnHeader>
                  <Table.ColumnHeader>누구</Table.ColumnHeader>
                  <Table.ColumnHeader>구분</Table.ColumnHeader>
                  <Table.ColumnHeader align="end">금액</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {rows
                  .filter(({ kind }) => filter.includes('전체') || filter.includes(kind))
                  .map(({ date, name, who, kind, amount }) => (
                    <Table.Row key={name}>
                      <Table.Cell>{date}</Table.Cell>
                      <Table.RowHeader>
                        <Table.RowTrigger onClick={() => setDetail(true)}>{name}</Table.RowTrigger>
                      </Table.RowHeader>
                      <Table.Cell>{who}</Table.Cell>
                      <Table.Cell>{kind}</Table.Cell>
                      <Table.Cell numeric tone={kind === '받음' ? 'accent' : 'neutral'}>
                        {amount}
                      </Table.Cell>
                    </Table.Row>
                  ))}
              </Table.Body>
            </Table.Root>
          </section>
        </div>
      </main>
      <WideDetail open={detail} onOpenChange={setDetail} />
    </div>
  );
}
```

#### detail — 상세(오른쪽 시트)

`wide-detail.tsx` · 목록 화면에 붙여 쓰는 시트예요. 줄의 Table.RowTrigger가 열어요.

```tsx
import { Button, Sheet } from '@es-kimo/design-system';
import { XIcon } from '@es-kimo/design-system/icons';
import './screens.css';

export function WideDetail(props: React.ComponentProps<typeof Sheet.Root>) {
  return (
    <Sheet.Root swipeDirection="right" {...props}>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>주말 등산 모임</Sheet.Title>
                <Sheet.Close
                  render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
                  aria-label="닫기"
                >
                  <XIcon />
                </Sheet.Close>
              </Sheet.Header>
              <Sheet.Body className="pc-sheet">
                <p className="screen-label">받을 돈</p>
                <p className="screen-figure">48,000원</p>
                <p className="screen-label">4명 중 2명이 보냈어요.</p>
                <section className="pc-sheet-section">
                  <dl className="screen-receipt screen-sheet-receipt">
                    <dt>전체 금액</dt>
                    <dd>96,000원</dd>
                    <dt>한 사람에</dt>
                    <dd>24,000원</dd>
                    <dt>마감일</dt>
                    <dd>12월 31일 (목)</dd>
                  </dl>
                </section>
              </Sheet.Body>
              <Sheet.Footer>
                <Button.Root variant="soft" tone="neutral">
                  링크 복사
                </Button.Root>
                <Button.Root>알려주기</Button.Root>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  );
}
```

#### form · confirm — 폼과 옆의 영수증

`wide-form.tsx` · 지나온 길 → 화면 이름 → 왼쪽에 폼, 오른쪽에 영수증과 동의와 버튼.

```tsx
import { useState } from 'react';
import { Breadcrumb, Button, Checkbox, Field, Form, Input } from '@es-kimo/design-system';
import './screens.css';

/** 왼쪽 내비게이션은 목록(wide-list.tsx)과 같아서 여기서는 뺐어요. `<div className="screen pc">` 안에 Nav.Root 다음에 둬요. */
export function WideForm({ onSubmit }: { onSubmit?: (values: Record<string, string>) => void }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <main className="pc-main">
      <div className="pc-content">
        <Breadcrumb.Root aria-label="현재 위치">
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/groups">모임</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/groups/1">주말 등산 모임</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Page>새 정산</Breadcrumb.Page>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
        <header className="pc-head">
          <h1>새 정산</h1>
        </header>
        <div className="pc-columns">
          <Form.Root id="new-settlement" className="pc-form" onFormSubmit={onSubmit}>
            <Field.Root
              name="name"
              orientation="horizontal"
              validate={(value) => (value ? null : '모임 이름을 적어 주세요.')}
            >
              <Field.Label>모임 이름</Field.Label>
              <Input.Root defaultValue="주말 등산 모임" />
              <Field.Error />
            </Field.Root>
            <Field.Root
              name="total"
              orientation="horizontal"
              validate={(value) => (value ? null : '전체 금액을 적어 주세요.')}
            >
              <Field.Label>전체 금액</Field.Label>
              <Input.Group>
                <Input.Root inputMode="numeric" defaultValue="96,000" />
                <Input.Suffix>원</Input.Suffix>
              </Input.Group>
              <Field.Error />
            </Field.Root>
          </Form.Root>
          <aside>
            <div className="pc-section-head">
              <h2>보내기 전 확인</h2>
            </div>
            <dl className="screen-receipt screen-sheet-receipt">
              <dt>전체 금액</dt>
              <dd>96,000원</dd>
              <dt data-total data-lead>
                한 사람에
              </dt>
              <dd data-total data-lead data-strong>
                24,000원
              </dd>
            </dl>
            <label className="screen-agree">
              <Checkbox.Root checked={agreed} onCheckedChange={setAgreed}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              <span>
                받는 분에게 내 이름과 받을 계좌가 보여요. <strong>동의해요</strong>
              </span>
            </label>
            <Form.Actions>
              <Button.Root
                variant="soft"
                tone="neutral"
                render={<a href="/groups/1" />}
                nativeButton={false}
              >
                취소
              </Button.Root>
              <Button.Root
                type="submit"
                form="new-settlement"
                disabled={!agreed}
                focusableWhenDisabled
              >
                {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
              </Button.Root>
            </Form.Actions>
          </aside>
        </div>
      </div>
    </main>
  );
}
```

#### settings — 설정

`wide-settings.tsx` · 왼쪽에 구역 제목, 오른쪽에 줄. 저장 버튼이 없어요.

```tsx
import { Separator, Switch } from '@es-kimo/design-system';
import './screens.css';

const alerts = [
  { id: 'paid', title: '정산 알림', note: '누가 돈을 보내면 알려드려요', on: true },
  { id: 'night', title: '밤에는 조용히', note: '밤 10시부터 아침 8시까지', on: false },
];

/** 왼쪽 내비게이션은 목록(wide-list.tsx)과 같아서 여기서는 뺐어요. `<div className="screen pc">` 안에 Nav.Root 다음에 둬요. */
export function WideSettings() {
  return (
    <main className="pc-main">
      <div className="pc-content">
        <header className="pc-head">
          <h1>내 정보</h1>
        </header>
        <section className="pc-settings-section">
          <h2>알림</h2>
          <div>
            {alerts.map(({ id, title, note, on }) => (
              <div key={id} className="screen-row" data-setting>
                <div className="screen-row-main">
                  <label className="screen-row-label" htmlFor={id}>
                    {title}
                  </label>
                  <div className="screen-row-meta" id={`${id}-note`}>
                    {note}
                  </div>
                </div>
                <Switch.Root id={id} aria-describedby={`${id}-note`} defaultChecked={on}>
                  <Switch.Thumb />
                </Switch.Root>
              </div>
            ))}
          </div>
        </section>
        <div className="pc-rest screen-links">
          <a className="screen-link" href="/logout">
            로그아웃
          </a>
          <Separator.Root orientation="vertical" />
          <a className="screen-link" href="/leave">
            탈퇴하기
          </a>
        </div>
      </div>
    </main>
  );
}
```

### 레이아웃 CSS

`screens.css`로 저장해요. 사용처의 CSS라서 `@layer` 밖에 두고(그래야 컴포넌트의 스타일을 이겨요), 값은 토큰만 써요. 쓰지 않는 규칙은 지워도 돼요.

```css
/*
 * The layout of a screen: head, body and foot, bands and hairlines instead of cards, and the
 * same screen on a wide one. It is not part of the package. Like any consumer's CSS it sits
 * outside the `ds` layers, so it wins over the components without raising specificity, and
 * every value is a token. `SCREENS.md` carries this file whole (`pnpm generate`).
 */
.screen {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-height: 100dvh;
  /* The smallest thing a finger can hit: icon buttons in the head, text links, option rows. */
  --screen-touch: calc(var(--ds-space-10) + var(--ds-space-1));

  background-color: var(--ds-color-bg-canvas);
  color: var(--ds-color-fg-default);
  font-family: var(--ds-font-family-sans);
  letter-spacing: var(--ds-font-tracking-snug);
  font-size: var(--ds-font-size-md);
  line-height: var(--ds-font-leading-normal);
  word-break: keep-all;
}

/* Resets are kept at the lowest specificity so every rule below can override them. */
:where(.screen) :where(h1, h2, p) {
  margin: 0;
}

/*
 * A plain link reads as its text. A component drawn as a link (a button, a row of the navigation)
 * keeps the color the component gives it: this file is outside the layers, so `inherit` here
 * would win over a solid button's white.
 */
:where(.screen a:not([class*="ds-"])) {
  color: inherit;
}

:where(.screen a) {
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--ds-color-border-focus);
    outline-offset: 2px;
  }
}

/* Head: the name of the screen, one line. */
.screen-head {
  display: grid;
  flex: none;
  grid-template-columns: var(--screen-touch) minmax(0, 1fr) var(--screen-touch);
  align-items: center;
  height: var(--ds-size-control-lg);
  padding-inline: var(--ds-space-1);
  border-bottom: 1px solid var(--ds-color-border-subtle);

  & h1 {
    grid-column: 2;
    font-size: var(--ds-font-size-lg);
    font-weight: var(--ds-font-weight-semibold);
    text-align: center;
  }

  /* A root screen has no way back, so its name starts at the edge and may be larger. */
  &[data-root] {
    grid-template-columns: minmax(0, 1fr) auto;
    padding-inline-start: var(--ds-space-4);
    border-bottom: 0;

    & h1 {
      grid-column: 1;
      font-size: var(--ds-font-size-2xl);
      font-weight: var(--ds-font-weight-bold);
      letter-spacing: var(--ds-font-tracking-tight);
      text-align: start;
    }
  }
}

.screen-icon-button {
  --ds-button-height: var(--screen-touch);
  --ds-button-icon-size: var(--ds-size-icon-lg);
}

.screen-body {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.screen-section {
  padding: var(--ds-space-4);
}

/* Sections are separated by a band, rows by a hairline. Nothing is wrapped in a card. */
.screen-band {
  flex: none;
  height: var(--ds-space-2);
  background-color: var(--ds-color-bg-subtle);
}

.screen-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-3);
  padding: var(--ds-space-4) var(--ds-space-4) var(--ds-space-1);

  & h2 {
    font-size: var(--ds-font-size-xl);
    font-weight: var(--ds-font-weight-semibold);
    line-height: var(--ds-font-leading-snug);
    letter-spacing: var(--ds-font-tracking-tight);
  }

  /* A way to the whole list, and the count the section is about. */
  & a {
    display: inline-flex;
    align-items: center;
    min-height: var(--ds-size-control-sm);
    /* Tall enough to touch without making the heading row taller. */
    margin-block: calc(-1 * var(--ds-space-2));
    color: var(--ds-color-fg-subtle);
    font-size: var(--ds-font-size-xs);
  }

  & span {
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-sm);
    font-variant-numeric: tabular-nums;
  }

  & strong {
    color: var(--ds-color-accent-fg);
    font-weight: var(--ds-font-weight-bold);
  }
}

/* A mark that has to read at a glance (three dots, a check) is drawn heavier than a line icon. */
.screen-heavy {
  --ds-icon-stroke: var(--ds-stroke-mark);
}

/* Summary: label, big number, one line of explanation. */
.screen-label {
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-sm);
}

.screen-figure {
  font-size: var(--ds-font-size-4xl);
  font-weight: var(--ds-font-weight-bold);
  font-variant-numeric: tabular-nums;
  line-height: var(--ds-font-leading-snug);
  letter-spacing: var(--ds-font-tracking-tight);
}

.screen-summary-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-3);
  min-height: var(--ds-size-control-sm);
  margin-top: var(--ds-space-2);
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-sm);
}

/* What a button turns into once its job is done: the answer stays where the question was. */
.screen-done {
  display: inline-flex;
  align-items: center;
  gap: var(--ds-space-1);
  height: var(--ds-size-control-sm);
  color: var(--ds-color-accent-fg);
  font-size: var(--ds-font-size-sm);
  font-weight: var(--ds-font-weight-semibold);

  --ds-icon-stroke: var(--ds-stroke-mark);
}

/* Already done by someone else: said quietly, with a check. */
.screen-sent {
  display: inline-flex;
  align-items: center;
  gap: var(--ds-space-1);
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-sm);
}

.screen-tabs {
  padding-inline: var(--ds-space-4);
}

.screen-list {
  padding-inline: var(--ds-space-4);
}

/* A row: name and one line of meta on the left, the number on the right, a hairline below. */
.screen-row {
  display: flex;
  align-items: center;
  gap: var(--ds-space-3);
  box-sizing: border-box;
  min-height: var(--ds-size-control-lg);
  padding-block: var(--ds-space-3);
  border-bottom: 1px solid var(--ds-color-border-subtle);

  &:last-child {
    border-bottom: 0;
  }

  /* A setting carries a control instead of a number, so it sits a little tighter. */
  &[data-setting] {
    padding-block: var(--ds-space-2);
  }

  /* A row that leads somewhere answers the press with a surface that reaches past its text. */
  &[href] {
    margin-inline: calc(-1 * var(--ds-space-2));
    padding-inline: var(--ds-space-2);
    border-radius: var(--ds-radius-md);
    transition: background-color var(--ds-duration-fast) var(--ds-easing-out);

    &:active {
      background-color: var(--ds-color-neutral-subtle);
    }

    @media (hover: hover) {
      &:hover {
        background-color: var(--ds-color-bg-subtle);
      }
    }
  }
}

.screen-row-main {
  flex: 1;
  min-width: 0;
}

.screen-row-title {
  display: flex;
  align-items: center;
  gap: var(--ds-space-1-5);
  font-weight: var(--ds-font-weight-semibold);
}

/* A setting or a menu row names a thing rather than an item of content, so it is not bold. */
.screen-row-label {
  display: block;
}

.screen-row-meta {
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-xs);
  font-weight: var(--ds-font-weight-regular);
}

.screen-row-end {
  text-align: end;
}

/* Numbers sit on the right in the weight of a title, with the sign and the unit at the same size. */
.screen-amount {
  font-size: var(--ds-font-size-lg);
  font-weight: var(--ds-font-weight-bold);
  font-variant-numeric: tabular-nums;

  &[data-kind="in"] {
    color: var(--ds-color-accent-fg);
  }

  &[data-kind="done"] {
    color: var(--ds-color-fg-subtle);
  }
}

/* The bar sits right under the count it draws. */
.screen-progress {
  margin-bottom: var(--ds-space-1);
}

/* A receipt: names on the left, numbers on the right, a stronger line only above the total. */
.screen-receipt {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  row-gap: var(--ds-space-3);
  margin: 0;
  font-size: var(--ds-font-size-md);

  & dt {
    color: var(--ds-color-fg-muted);
  }

  & dd {
    margin: 0;
    padding-inline-start: var(--ds-space-4);
    font-weight: var(--ds-font-weight-medium);
    font-variant-numeric: tabular-nums;
    text-align: end;
  }

  & strong {
    font-weight: var(--ds-font-weight-bold);
  }

  /* The line the whole receipt leads to is a step larger. */
  & [data-lead] {
    font-size: var(--ds-font-size-xl);
  }

  & [data-total] {
    padding-top: var(--ds-space-3);
    border-top: 1px solid var(--ds-color-border-default);
  }

  & dd[data-total] {
    font-weight: var(--ds-font-weight-bold);
  }

  /* The one line that matters most takes the accent. */
  & dd[data-strong] {
    color: var(--ds-color-accent-fg);
    font-weight: var(--ds-font-weight-bold);
  }
}

.screen-form {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-6);
  padding: var(--ds-space-5) var(--ds-space-4);
}

/* Two buttons side by side split 1:2, and the filled one takes the wide side. */
.screen-actions {
  display: flex;
  gap: var(--ds-space-2);

  & > * {
    flex: 1;
  }

  & > [data-variant="solid"]:not(:only-child) {
    flex: 2;
  }
}

/* Foot: the one thing this screen is for. */
.screen-foot {
  flex: none;
  padding: var(--ds-space-3) var(--ds-space-4) var(--ds-space-8);
  border-top: 1px solid var(--ds-color-border-subtle);
}

/* Toasts clear the foot (or the tab bar) instead of covering the main action. */
.screen-toasts {
  --ds-toast-offset: calc(var(--ds-size-control-lg) + var(--ds-space-12));
}

.screen-center {
  align-items: center;
  justify-content: center;
}

/* Two totals side by side with a hairline between them; only the incoming one takes the accent. */
.screen-totals {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: var(--ds-space-2) var(--ds-space-4) var(--ds-space-4);
  text-align: center;

  & > :last-child {
    border-inline-start: 1px solid var(--ds-color-border-default);
  }

  & .screen-amount {
    font-size: var(--ds-font-size-2xl);
    letter-spacing: var(--ds-font-tracking-tight);
  }
}

/* In a long list the date is the section title, so it sits on a band of its own. */
.screen-group {
  margin: 0;
  padding: var(--ds-space-2) var(--ds-space-4);
  background-color: var(--ds-color-bg-subtle);
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-xs);
  font-weight: var(--ds-font-weight-medium);
}

/* The name of a group of settings: small, above its rows. */
.screen-overline {
  padding: var(--ds-space-4) var(--ds-space-4) 0;
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-xs);
  font-weight: var(--ds-font-weight-semibold);
}

/* What is left of the screen after the last section: the place for what is rarely needed. */
.screen-rest {
  flex: 1;
  padding: var(--ds-space-2) var(--ds-space-4);
  background-color: var(--ds-color-bg-subtle);
}

.screen-chevron {
  display: flex;
  align-items: center;
  gap: var(--ds-space-1);
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-sm);

  /* The arrow only says "this leads somewhere", so it is quieter than the value beside it. */
  & svg {
    color: var(--ds-color-border-strong);
    font-size: var(--ds-size-icon-md);
  }
}

/* What the user agrees to sits on a tinted box: it is the one thing to read before the button. */
.screen-agree {
  display: flex;
  align-items: flex-start;
  gap: var(--ds-space-3);
  margin-block: var(--ds-space-4);
  padding: var(--ds-space-3);
  border-radius: var(--ds-radius-md);
  background-color: var(--ds-color-bg-subtle);
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-sm);
  cursor: pointer;
}

/* A result: the only place where text is centered and a sentence is the title. */
.screen-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--ds-space-16) var(--ds-space-4) 0;
  text-align: center;

  & .screen-result-title {
    margin-top: var(--ds-space-5);
    font-size: var(--ds-font-size-3xl);
    font-weight: var(--ds-font-weight-bold);
    line-height: var(--ds-font-leading-snug);
    letter-spacing: var(--ds-font-tracking-tight);
  }

  & .screen-result-note {
    margin-top: var(--ds-space-1);
    color: var(--ds-color-fg-muted);
  }

  & .screen-receipt {
    align-self: stretch;
    margin-top: var(--ds-space-8);
    padding-block: var(--ds-space-4);
    border-top: 1px solid var(--ds-color-fg-default);
    border-bottom: 1px solid var(--ds-color-border-default);
    text-align: start;
  }
}

.screen-mark {
  display: grid;
  place-items: center;
  width: var(--ds-space-16);
  height: var(--ds-space-16);
  border-radius: var(--ds-radius-full);
  background-color: var(--ds-color-accent-subtle);
  color: var(--ds-color-accent-fg);
  font-size: var(--ds-size-icon-xl);

  @media (prefers-reduced-motion: no-preference) {
    animation: screen-pop var(--ds-duration-slow) var(--ds-easing-out) both;
  }
}

@keyframes screen-pop {
  from {
    opacity: 0;
    scale: 0.9;
  }
}

.screen-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--screen-touch);
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-sm);
  text-decoration: underline;
  text-underline-offset: var(--ds-space-1);
  transition: color var(--ds-duration-fast) var(--ds-easing-out);

  @media (hover: hover) {
    &:hover {
      color: var(--ds-color-fg-default);
    }
  }
}

/* The tab bar leaves room under the tabs for the edge of the phone. */
.screen-nav {
  flex: none;
  padding-bottom: var(--ds-space-6);
}

/* Inside a sheet or a dialog the receipt and the actions keep their distance from the text. */
.screen-sheet-receipt {
  margin-top: var(--ds-space-4);
  padding-top: var(--ds-space-4);
  border-top: 1px solid var(--ds-color-fg-default);
}

/* A question in the middle of the screen keeps well clear of its edges. */
.screen-confirm {
  --ds-dialog-margin: var(--ds-space-8);

  padding: var(--ds-space-6) var(--ds-space-5) var(--ds-space-5);
}

/* Keeping and destroying weigh the same, so a destructive question splits its buttons evenly. */
.screen-dialog-actions {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: var(--ds-space-2);
  margin-top: var(--ds-space-5);
}

/* Sizes that depend on where a part sits. */
.screen-row[href] .screen-row-title,
.screen-row:has(> .ds-avatar, > .screen-face) .screen-row-title {
  font-size: var(--ds-font-size-lg);
}

.screen-totals .screen-label,
.screen-rest .screen-link {
  font-size: var(--ds-font-size-xs);
}

/* Under a field: help on the left, and what the field is counting at the far end of the same line. */
.screen-help {
  display: flex;
  justify-content: space-between;
  gap: var(--ds-space-3);
}

.screen-count {
  flex: none;
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-xs);
  font-variant-numeric: tabular-nums;

  &[data-over] {
    color: var(--ds-color-danger-fg);
  }
}

.screen-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The ends of a scale, under its slider. */
.screen-scale {
  display: flex;
  grid-column: 1 / -1;
  justify-content: space-between;
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-xs);
}

/* Page numbers sit in the middle, under the list they turn. */
.screen-pages {
  display: flex;
  justify-content: center;
  padding: var(--ds-space-4) var(--ds-space-4) var(--ds-space-5);
}

/*
 * Terms: "agree to all" on top, a line, then each term on a row of its own. The rows touch, so
 * each is as tall as a finger, and whether a term is required is written after its name.
 */
.screen-terms {
  --ds-fieldset-gap: var(--ds-space-0);
  --ds-fieldset-legend-gap: var(--ds-space-1-5);

  align-items: stretch;
}

.screen-terms-rule {
  height: 1px;
  margin-block: var(--ds-space-1);
  background-color: var(--ds-color-border-default);
}

.screen-term {
  display: flex;
  align-items: center;
}

/* Checking is the left of the row and answers the press with a face that reaches past its text. */
.screen-term-check {
  display: flex;
  flex: 1;
  align-items: center;
  gap: var(--ds-space-3);
  min-width: 0;
  min-height: var(--screen-touch);
  margin-inline: calc(-1 * var(--ds-space-2));
  padding-inline: var(--ds-space-2);
  border-radius: var(--ds-radius-md);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--ds-duration-fast) var(--ds-easing-out);

  @media (hover: hover) {
    &:hover {
      background-color: var(--ds-color-bg-subtle);
    }
  }

  &:active {
    background-color: var(--ds-color-bg-subtle);
  }

  &[data-all] {
    font-size: var(--ds-font-size-lg);
    font-weight: var(--ds-font-weight-semibold);
  }
}

.screen-term-kind {
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-xs);
}

/* Reading the full text is the far end of the row: a way out of its own, apart from the check. */
.screen-term-more {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  width: var(--ds-space-8);
  height: var(--screen-touch);
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-size-icon-md);
}

/* Where a face, a big number and an amount will be, while they are on their way. */
.screen-face {
  --ds-skeleton-width: var(--ds-space-10);
  --ds-skeleton-height: var(--ds-space-10);
  --ds-skeleton-radius: var(--ds-radius-full);

  flex: none;
}

.screen-figure-wait {
  --ds-skeleton-width: calc(var(--ds-space-10) * 3);
}

.screen-amount-wait {
  --ds-skeleton-width: calc(var(--ds-space-16) + var(--ds-space-2));
}

/* In a row of a person the answer's check is the size of the button's icon it replaces. */
.screen-row .screen-done svg {
  font-size: var(--ds-size-icon-sm);
}

/* Text links side by side: a short upright line between things that can be pressed. */
.screen-links {
  display: flex;
  align-items: flex-start;
  gap: var(--ds-space-3);

  & .ds-separator {
    --ds-separator-length: var(--ds-space-3);

    align-self: auto;
    height: var(--screen-touch);
  }
}

/* A text link that does something here instead of leading away is a button underneath. */
.screen-link-action {
  padding: 0;
  border: 0;
  background: none;
  font-family: inherit;
  letter-spacing: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ds-color-border-focus);
    outline-offset: 2px;
  }
}

/* Under the boxes of a code: the time left at the start, the way to a new code at the end. */
.screen-code-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-xs);

  & strong {
    color: var(--ds-color-fg-default);
    font-weight: var(--ds-font-weight-semibold);
    font-variant-numeric: tabular-nums;
  }

  & .screen-link {
    font-size: inherit;
  }
}

/* A calendar in a sheet: a day is as tall as a finger, and the button keeps its distance. */
.screen-sheet-calendar {
  --ds-calendar-cell-size: calc(var(--ds-space-10) + var(--ds-space-1));

  margin-block: var(--ds-space-4);
}

/*
 * The same product on a wide screen: the left navigation, then the content at the left with a
 * large name and the main action beside it. No foot, no bands between sections: the only band
 * is the head of a table.
 */
.pc {
  --pc-content: 60rem;
  /* Settings: the name of a section on the left, its rows on the right. */
  --pc-aside: 12.5rem;
  --pc-rows: 35rem;

  flex-direction: row;
  height: 100dvh;
}

.pc-main {
  flex: 1;
  min-width: 0;
  padding: var(--ds-space-8) var(--ds-space-10) var(--ds-space-10);
  overflow-y: auto;
}

/* Starts at the left and stops growing: it is not centered on a very wide screen. */
.pc-content {
  max-width: var(--pc-content);
}

.pc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-4);
  min-height: var(--ds-size-control-sm);
  margin-bottom: var(--ds-space-6);

  & h1 {
    font-size: var(--ds-font-size-3xl);
    font-weight: var(--ds-font-weight-bold);
    line-height: var(--ds-font-leading-snug);
    letter-spacing: var(--ds-font-tracking-tight);
  }
}

/* Where the screen belongs sits right above its name. */
.pc-content > .ds-breadcrumb {
  margin-bottom: var(--ds-space-2);
}

.pc-head-actions {
  display: flex;
  gap: var(--ds-space-1);
}

/*
 * The toast centers on the content, not on the window: it steps aside by the width of the
 * navigation (`--ds-nav-width`). It is drawn outside the screen, so the width is repeated here.
 */
.pc-toasts {
  --ds-toast-inset-start: 15rem;
}

/*
 * A form that stands on the screen: labels in a column of their own, controls up to a width
 * that is still easy to read, and the two answers under the controls, not under the labels.
 */
.pc-form {
  --pc-form-label: 10rem;
  --pc-form-gap: var(--ds-space-6);
  --pc-form-control: 25rem;

  display: grid;
  gap: var(--ds-space-6);
  max-width: calc(var(--pc-form-label) + var(--pc-form-gap) + var(--pc-form-control));

  & .ds-field {
    --ds-field-label-width: var(--pc-form-label);
    --ds-field-label-gap: var(--pc-form-gap);
  }
}

.pc-form-actions {
  margin-inline-start: calc(var(--pc-form-label) + var(--pc-form-gap));
}

.pc-section {
  margin-top: var(--ds-space-10);
}

.pc-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-3);
  margin-bottom: var(--ds-space-3);

  & :is(h2, h3) {
    margin: 0;
    font-size: var(--ds-font-size-xl);
    font-weight: var(--ds-font-weight-semibold);
    line-height: var(--ds-font-leading-snug);
    letter-spacing: var(--ds-font-tracking-tight);
  }

  & span {
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-sm);
    font-variant-numeric: tabular-nums;
  }

  & strong {
    color: var(--ds-color-accent-fg);
    font-weight: var(--ds-font-weight-bold);
  }
}

/* Summaries side by side, an upright line between them. */
.pc-summary {
  display: flex;
  gap: var(--ds-space-6);

  & > :not(.ds-separator) {
    flex: 1;
    min-width: 0;
  }

  & .screen-label,
  & .screen-summary-foot {
    font-size: var(--ds-font-size-xs);
  }
}

/* A sheet is drawn outside the screen, so it brings the screen's resets with it. */
:where(.pc-sheet) :where(h3, p) {
  margin: 0;
}

/* Inside a side sheet: the figure first, then sections that keep their distance. */
.pc-sheet-section {
  margin-top: var(--ds-space-6);
}

.pc-sheet-form {
  display: grid;
  gap: var(--ds-space-6);
  margin-top: var(--ds-space-6);
}

.pc-settings-section {
  display: grid;
  grid-template-columns: var(--pc-aside) minmax(0, var(--pc-rows));
  padding-block: var(--ds-space-6);
  border-top: 1px solid var(--ds-color-border-default);

  &:first-of-type {
    padding-top: 0;
    border-top: 0;
  }

  & h2 {
    font-size: var(--ds-font-size-xl);
    font-weight: var(--ds-font-weight-semibold);
    line-height: var(--ds-font-leading-snug);
    letter-spacing: var(--ds-font-tracking-tight);
  }
}

.pc-profile {
  display: flex;
  align-items: center;
  gap: var(--ds-space-4);

  & .ds-avatar {
    --ds-avatar-size: var(--ds-space-16);
    --ds-avatar-font-size: var(--ds-font-size-xl);
  }

  & strong {
    display: block;
    font-size: var(--ds-font-size-2xl);
    font-weight: var(--ds-font-weight-bold);
    letter-spacing: var(--ds-font-tracking-tight);
  }
}

/* A row that opens something here instead of leading away is a button underneath. */
.pc-row-button {
  width: calc(100% + 2 * var(--ds-space-2));
  margin-inline: calc(-1 * var(--ds-space-2));
  padding-inline: var(--ds-space-2);
  border-width: 0 0 1px;
  border-radius: var(--ds-radius-md);
  background-color: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-align: start;
  cursor: pointer;
  transition: background-color var(--ds-duration-fast) var(--ds-easing-out);

  &:active {
    background-color: var(--ds-color-neutral-subtle);
  }

  @media (hover: hover) {
    &:hover {
      background-color: var(--ds-color-bg-subtle);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--ds-color-border-focus);
    outline-offset: -2px;
  }
}

.pc-rest {
  padding-top: var(--ds-space-4);
  border-top: 1px solid var(--ds-color-border-default);

  & .screen-link {
    font-size: var(--ds-font-size-xs);
  }
}

/* A control at the end of a row is as wide as its value, not as the row. */
.screen-row > .ds-select-trigger {
  flex: none;
  width: auto;
}

/* Two columns: what the screen is about on the left, its receipt at a fixed width on the right. */
.pc-columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 20rem;
  align-items: start;
  gap: var(--ds-space-10);
}

/* The line under a figure. */
.pc-note {
  margin-top: var(--ds-space-1);
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-sm);
}

/* A bar does not need the whole column to be read. */
.pc-meter {
  max-width: 25rem;
  margin-top: var(--ds-space-4);
}

/* A trigger for a date is as wide as the longest date, not as the form. */
.pc-form .ds-calendar-trigger {
  max-width: 20rem;
}

/* A popover that holds a month: only as large as the calendar, with less room around it. */
.pc-calendar {
  --ds-popover-max-width: none;
  --ds-popover-padding: var(--ds-space-3);
}

/*
 * A receipt that stands on the screen: names on the left, numbers on the right, and a line only
 * above the sum. The lines that can be folded sit between the first ones and the sum.
 */
.pc-receipt {
  & dl {
    display: grid;
    margin: 0;
  }

  & dl > div {
    display: flex;
    justify-content: space-between;
    gap: var(--ds-space-4);
    padding-block: var(--ds-space-1-5);
  }

  & dt {
    color: var(--ds-color-fg-muted);
  }

  & dd {
    margin: 0;
    font-weight: var(--ds-font-weight-medium);
    font-variant-numeric: tabular-nums;
  }

  /* The trigger's text starts where the names start. */
  & .ds-collapsible {
    --ds-collapsible-trigger-offset: var(--ds-collapsible-trigger-padding);
  }

  & dl[data-total] {
    margin-top: var(--ds-space-2);
    padding-top: var(--ds-space-2);
    border-top: 1px solid var(--ds-color-border-default);

    & dd {
      font-weight: var(--ds-font-weight-bold);
    }
  }
}

/* The line of tools above a table keeps a little distance from it. */
.pc-tools {
  flex: none;
  margin-bottom: var(--ds-space-3);
}

/* A long list fills the screen and scrolls under its own head; the page itself stays put. */
.pc-history {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100%;

  & > .ds-toolbar {
    flex: none;
    margin-bottom: var(--ds-space-3);
  }
}

.pc-history-search {
  width: calc(var(--ds-space-16) * 4 - var(--ds-space-4));
}

.pc-history-count {
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-xs);
  font-variant-numeric: tabular-nums;
}

.pc-history-list {
  flex: 0 1 auto;

  /* The band of the head stays while the rows go under it. */
  & .ds-table-column-header {
    position: sticky;
    top: 0;
    z-index: 1;
  }

  /* The bar belongs to the rows, so it starts below the head. */
  & .ds-scroll-area-scrollbar[data-orientation="vertical"] {
    margin-top: calc(var(--ds-space-10) + var(--ds-scroll-area-inset));
  }

  /* The name takes what the other columns leave. */
  & .ds-table-row-header {
    width: 100%;
  }
}

/* Read aloud, not shown: the name of a column that holds only a button. */
.pc-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The keyboard covers half of a narrow screen: four suggestions, not six. */
.screen-suggestions {
  --ds-autocomplete-list-max-height: calc(
    4 *
    var(--ds-list-item-height) +
    2 *
    var(--ds-list-padding) +
    2px
  );
}

/* What was picked follows its button closely: they are one thing. */
.screen-files {
  margin-top: calc(-1 * var(--ds-space-3));
}

/*
 * A task of several screens: "2/4" at the end of the head, the bar of steps right under it.
 * The line that closes the head moves below the bar.
 */
.screen-head-count {
  grid-column: 3;
  justify-self: center;
  color: var(--ds-color-fg-muted);
  font-size: var(--ds-font-size-xs);
  font-variant-numeric: tabular-nums;
}

.screen-head:has(+ .screen-steps) {
  border-bottom: 0;
}

.screen-steps {
  flex: none;
  padding: 0 var(--ds-space-4) var(--ds-space-3);
  border-bottom: 1px solid var(--ds-color-border-subtle);
}

/* A label with a note at the far end of its line: what the figure under it comes to for each. */
.screen-label-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--ds-space-3);

  & > :last-child {
    color: var(--ds-color-fg-muted);
    font-size: var(--ds-font-size-xs);
    font-variant-numeric: tabular-nums;
  }
}

/*
 * What was picked, on a narrow screen: one line of chips that is pushed sideways and runs to
 * both edges of the screen. The X is as tall as the chip, for a thumb.
 */
.screen-chips {
  --ds-chip-remove-size: var(--ds-space-8);

  display: flex;
  gap: var(--ds-space-2);
  margin-inline: calc(-1 * var(--ds-space-4));
  padding: var(--ds-space-2) var(--ds-space-4) var(--ds-space-0-5);
  overflow-x: auto;
  scrollbar-width: none;
}

/* A list to choose from, laid on the screen: the face of a row reaches past its text. */
.screen-listbox {
  padding: 0 var(--ds-space-1) var(--ds-space-3);
}

/*
 * The same list in the body of a sheet. The ring is drawn inside the list, where the scrolling
 * body cannot cut it, and the rows keep the list's own padding inside it, as in a Select. The
 * text of a row still starts where the title does. A sheet without a foot leaves under its last
 * row the room a foot leaves under its button, and the room scrolls with the list.
 */
.screen-sheet-listbox {
  --ds-list-item-padding: var(--ds-space-2);
  margin-inline: calc(-1 * var(--ds-space-3));
  margin-bottom: var(--ds-space-4);
  padding: var(--ds-list-padding);
  border-radius: var(--ds-list-radius);
  outline-offset: -2px;
}

/* Beside the name in a row: which of these is the user ("나"). */
.screen-row-note {
  color: var(--ds-color-fg-subtle);
  font-size: var(--ds-font-size-xs);
  font-weight: var(--ds-font-weight-regular);
}

/* The periods used most, above the calendar of a sheet. */
.screen-sheet-presets {
  margin-top: var(--ds-space-4);
}

/* In a line of tools a trigger for a period is as wide as what it says. */
.pc-history .ds-calendar-trigger {
  width: auto;
}

/* The conditions in force, under the tools: chips that wrap, and a text link to drop them all. */
.pc-chips {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ds-space-2);
  margin-bottom: var(--ds-space-3);

  & .screen-link {
    min-height: var(--ds-space-8);
    margin-inline-start: var(--ds-space-1);
  }
}

/* A popover for a period: the periods used most at the left, a line, then two months. */
.pc-period {
  display: flex;
  gap: var(--ds-space-3);
}

.pc-period-presets {
  flex: none;
  box-sizing: content-box;
  width: calc(var(--ds-space-16) * 2 + var(--ds-space-10));
  padding-inline-end: var(--ds-space-3);
  border-inline-end: 1px solid var(--ds-color-border-subtle);
  border-radius: 0;
}

/* The steps of a task on a wide screen: under the name of the screen, above the form. */
.pc-steps {
  margin-bottom: var(--ds-space-6);
}
```

## 하지 않는 것

- 카드로 감싸지 않아요. 그림자는 떠 있는 레이어(시트, 다이얼로그, 팝오버, 메뉴, 토스트)에만 써요.
- 채운 버튼을 한 화면에 둘 두지 않아요.
- 강조색을 주 행동, 선택된 것, 받는 쪽의 숫자 밖에 쓰지 않아요.
- 초록·노랑(success·warning)으로 채운 버튼을 쓰지 않아요.
- 그라디언트와 색 있는 그림자를 쓰지 않아요.
- 가운데 정렬과 문장으로 된 제목을 결과 화면 밖에서 쓰지 않아요.
- 넓은 화면에서 발, 하단 탭, lg(52) 버튼을 쓰지 않고, 내용을 가운데로 모으지 않아요.
- 좁은 화면에서 Breadcrumb과 세로 탭, 가로로 놓은 Field를 쓰지 않아요.
- 꼭 읽어야 하는 것(합계, 오류, 동의)을 접거나 팝오버에 넣지 않아요.
- 못 누르는 줄과 버튼을 숨기지 않아요. 이유를 말해요.
- 메뉴를 두 겹으로 만들지 않아요.
- 기다리는 동안 화면 전체를 덮어 막지 않아요.
- 사람마다 아바타에 색을 입히지 않고, 아바타를 겹치지 않아요.
- 컴포넌트가 화면 폭에 따라 스스로 바뀌기를 기대하지 않아요. 좁은 배치와 넓은 배치는 사용처가 골라요.
- 레이아웃 CSS에 색·간격·글자 크기를 리터럴로 쓰지 않아요. 토큰만 쓰고, 스케일 밖의 값을 만들지 않아요.
- 레이아웃 CSS를 @layer 안에 넣지 않아요.
