import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CheckIcon,
  ChevronDownIcon,
  DownloadIcon,
  LayoutGridIcon,
  ListFilterIcon,
  ListIcon,
  RefreshCwIcon,
  SearchIcon,
  XIcon,
} from '../../icons';
import { Badge } from '../badge';
import { Input } from '../input';
import { Select } from '../select';
import { Toggle, ToggleGroup } from '../toggle';
import { Tooltip } from '../tooltip';
import { Toolbar } from '.';

const meta = { title: 'Toolbar', component: Toolbar.Root } satisfies Meta<typeof Toolbar.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const caption = {
  margin: '0 0 8px',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 'var(--ds-font-size-xs)',
} as const;

const kinds = ['전체', '받음', '보냄'];
const orders = ['최근 순', '금액 큰 순', '이름 순'];

/** An icon button says its name to whoever points at it; the name is its `aria-label`. */
function IconTool({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<Toolbar.Button />} aria-label={label}>
        {children}
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="top" sideOffset={8}>
          <Tooltip.Popup>{label}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function Search({ label }: { label: string }) {
  return (
    <Input.Group size="sm" style={{ width: 240 }}>
      <Input.Prefix>
        <SearchIcon />
      </Input.Prefix>
      <Toolbar.Input type="search" aria-label={label} placeholder="모임이나 이름으로 찾기" />
    </Input.Group>
  );
}

function Order({ label }: { label: string }) {
  return (
    <Select.Root items={orders} defaultValue={orders[0]}>
      <Toolbar.Button render={<Select.Trigger size="sm" />} aria-label={label} data-align="end">
        <Select.Value />
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Toolbar.Button>
      <Select.Portal>
        <Select.Positioner sideOffset={4} align="end" alignItemWithTrigger={false}>
          <Select.Popup>
            {orders.map((order) => (
              <Select.Item key={order} value={order}>
                <Select.ItemText>{order}</Select.ItemText>
                <Select.ItemIndicator>
                  <CheckIcon />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

/** Finding and filtering at the left, the order and small actions at the right. */
function History({ name, disabled }: { name: string; disabled?: boolean }) {
  return (
    <Toolbar.Root aria-label={name} disabled={disabled}>
      <Search label={`${name} 찾기`} />
      <Toolbar.Separator />
      <ToggleGroup.Root size="sm" defaultValue={['전체']} aria-label={`${name} 구분`}>
        {kinds.map((kind) => (
          <Toolbar.Button key={kind} render={<Toggle.Root value={kind} />}>
            {kind}
          </Toolbar.Button>
        ))}
      </ToggleGroup.Root>
      <Order label={`${name} 정렬`} />
      <Toolbar.Separator />
      <Toolbar.Group>
        <IconTool label="새로 고침">
          <RefreshCwIcon />
        </IconTool>
        <IconTool label="내려받기">
          <DownloadIcon />
        </IconTool>
      </Toolbar.Group>
    </Toolbar.Root>
  );
}

const chip = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  height: 32,
  paddingInline: '12px 4px',
  borderRadius: 'var(--ds-radius-full)',
  backgroundColor: 'var(--ds-color-bg-subtle)',
  fontSize: 'var(--ds-font-size-sm)',
  fontWeight: 'var(--ds-font-weight-medium)',
} as const;

const chipRemove = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 24,
  height: 24,
  padding: 0,
  border: 0,
  borderRadius: 'var(--ds-radius-full)',
  background: 'none',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 'var(--ds-size-icon-sm)',
  cursor: 'pointer',
} as const;

const clear = {
  marginInlineStart: 4,
  padding: 0,
  border: 0,
  background: 'none',
  color: 'var(--ds-color-fg-muted)',
  font: 'inherit',
  fontSize: 'var(--ds-font-size-sm)',
  fontWeight: 'var(--ds-font-weight-semibold)',
  letterSpacing: 'inherit',
  cursor: 'pointer',
} as const;

export const WideAndNarrow: Story = {
  render: () => (
    <Tooltip.Provider>
      <div style={{ display: 'grid', gap: 20, padding: 12 }}>
        <div>
          <p style={caption}>Wide</p>
          <History name="내역 도구" />
        </div>
        <div>
          <p style={caption}>Disabled</p>
          <History name="멈춘 내역 도구" disabled />
        </div>
        <div>
          <p style={caption}>Icons</p>
          <Toolbar.Root aria-label="보기 도구">
            <ToggleGroup.Root size="sm" defaultValue={['목록']} aria-label="보기">
              <Toolbar.Button render={<Toggle.Root value="목록" />} aria-label="목록으로 보기">
                <ListIcon />
              </Toolbar.Button>
              <Toolbar.Button render={<Toggle.Root value="격자" />} aria-label="격자로 보기">
                <LayoutGridIcon />
              </Toolbar.Button>
            </ToggleGroup.Root>
            <Toolbar.Separator />
            <Toolbar.Group>
              <IconTool label="새로 고침">
                <RefreshCwIcon />
              </IconTool>
              <IconTool label="내려받기">
                <DownloadIcon />
              </IconTool>
            </Toolbar.Group>
            <Toolbar.Separator />
            <Toolbar.Button variant="soft">내려받기</Toolbar.Button>
          </Toolbar.Root>
        </div>
        {/* A narrow screen keeps the search and sends the rest to a sheet. */}
        <div style={{ width: 358 }}>
          <p style={caption}>Narrow</p>
          <Toolbar.Root aria-label="좁은 화면의 내역 도구">
            <Input.Group style={{ flex: 1 }}>
              <Input.Prefix>
                <SearchIcon />
              </Input.Prefix>
              <Toolbar.Input
                size="md"
                type="search"
                aria-label="좁은 화면에서 찾기"
                placeholder="모임이나 이름으로 찾기"
              />
            </Input.Group>
            <Toolbar.Button variant="soft" size="md">
              <ListFilterIcon />
              거르기
              <Badge.Root variant="solid" tone="accent" size="sm">
                2
              </Badge.Root>
            </Toolbar.Button>
          </Toolbar.Root>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
            {['받음', '12월'].map((filter) => (
              <span key={filter} style={chip}>
                {filter}
                <button type="button" style={chipRemove} aria-label={`${filter} 빼기`}>
                  <XIcon />
                </button>
              </span>
            ))}
            <button type="button" style={clear}>
              모두 지우기
            </button>
          </div>
        </div>
      </div>
    </Tooltip.Provider>
  ),
};
