import type { Meta, StoryObj } from '@storybook/react-vite';
import { BellIcon, LayoutGridIcon, ListIcon } from '../../icons';
import { Field } from '../field';
import { Toggle, ToggleGroup } from '.';

const meta = { title: 'Toggle', component: Toggle.Root } satisfies Meta<typeof Toggle.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const column = { display: 'grid', alignContent: 'start', gap: 20 };
const block = { display: 'grid', gap: 6 };
const label = { fontSize: 14, fontWeight: 600 };
const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const row = { display: 'flex', alignItems: 'center', gap: 8 };
const periods = ['1개월', '3개월', '6개월', '직접'];
const days = ['월', '화', '수', '목', '금', '토', '일'];

function Periods(props: ToggleGroup.RootProps) {
  return (
    <ToggleGroup.Root defaultValue={['3개월']} {...props}>
      {periods.map((period) => (
        <Toggle.Root key={period} value={period}>
          {period}
        </Toggle.Root>
      ))}
    </ToggleGroup.Root>
  );
}

export const GroupsAndStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, padding: 16 }}>
      <div style={column}>
        <div style={block}>
          <div id="period" style={label}>
            기간
          </div>
          <Periods aria-labelledby="period" />
        </div>
        <Field.Root>
          <div id="days" style={label}>
            반복 요일
          </div>
          <ToggleGroup.Root
            multiple
            defaultValue={['월', '수', '금']}
            aria-labelledby="days"
            aria-describedby="days-help"
          >
            {days.map((day) => (
              <Toggle.Root key={day} value={day}>
                {day}
              </Toggle.Root>
            ))}
          </ToggleGroup.Root>
          <Field.Description id="days-help">월, 수, 금마다 알려요.</Field.Description>
        </Field.Root>
        <div style={block}>
          <div style={name}>Disabled</div>
          <Periods aria-label="기간" disabled />
        </div>
      </div>

      <div style={column}>
        <div style={block}>
          <div style={name}>sm</div>
          <Periods aria-label="기간" size="sm" />
        </div>
        <div style={block}>
          <div style={name}>lg</div>
          <Periods aria-label="기간" size="lg" />
        </div>
        <div style={block}>
          <div style={name}>Icon only · vertical</div>
          <div style={{ ...row, alignItems: 'start', gap: 16 }}>
            <ToggleGroup.Root
              size="sm"
              defaultValue={['list']}
              aria-label="보기 방식"
              style={{ width: 'fit-content' }}
            >
              <Toggle.Root value="list" aria-label="목록으로 보기">
                <ListIcon />
              </Toggle.Root>
              <Toggle.Root value="grid" aria-label="격자로 보기">
                <LayoutGridIcon />
              </Toggle.Root>
            </ToggleGroup.Root>
            <ToggleGroup.Root
              size="sm"
              orientation="vertical"
              defaultValue={['받을 돈']}
              aria-label="정산 종류"
            >
              <Toggle.Root value="받을 돈">받을 돈</Toggle.Root>
              <Toggle.Root value="보낼 돈">보낼 돈</Toggle.Root>
            </ToggleGroup.Root>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Off / On / Disabled</div>
          <div style={row}>
            <Toggle.Root size="sm">
              <BellIcon />
              알림
            </Toggle.Root>
            <Toggle.Root size="sm" defaultPressed>
              <BellIcon />
              알림
            </Toggle.Root>
            <Toggle.Root size="sm" disabled>
              <BellIcon />
              알림
            </Toggle.Root>
            <Toggle.Root defaultPressed>
              <BellIcon />
              알림
            </Toggle.Root>
          </div>
        </div>
      </div>
    </div>
  ),
};
