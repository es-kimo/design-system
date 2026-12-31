import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckIcon, ChevronDownIcon } from '../../icons';
import { Field } from '../field';
import { Select } from '.';

const meta = { title: 'Select', component: Select.Root } satisfies Meta<typeof Select.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const open = [
  { value: 'hiking', label: '주말 등산 모임' },
  { value: 'reading', label: '12월 독서 모임' },
  { value: 'lunch', label: '팀 점심' },
];
const closed = [
  { value: 'gift', label: '연말 선물' },
  { value: 'trip', label: '가을 제주 여행', disabled: true },
];
const items = [...open, ...closed];

function Item({ value, label, disabled }: { value: string; label: string; disabled?: boolean }) {
  return (
    <Select.Item value={value} disabled={disabled}>
      <Select.ItemText>{label}</Select.ItemText>
      <Select.ItemIndicator>
        <CheckIcon />
      </Select.ItemIndicator>
    </Select.Item>
  );
}

interface ExampleProps {
  size?: Select.TriggerProps['size'];
  defaultValue?: string;
  defaultOpen?: boolean;
}

function Example({ size, ...props }: ExampleProps) {
  return (
    <Select.Root items={items} {...props}>
      <Select.Trigger size={size}>
        <Select.Value placeholder="모임 고르기" />
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
          <Select.Popup>
            <Select.List>
              <Select.Group>
                <Select.GroupLabel>정산 중</Select.GroupLabel>
                {open.map((item) => (
                  <Item key={item.value} {...item} />
                ))}
              </Select.Group>
              <Select.Separator />
              <Select.Group>
                <Select.GroupLabel>끝난 정산</Select.GroupLabel>
                {closed.map((item) => (
                  <Item key={item.value} {...item} />
                ))}
              </Select.Group>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

export const SizesAndStates: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <div style={{ display: 'grid', gap: 12, width: 320 }}>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Field.Root key={size}>
            <Field.Label>모임 {size}</Field.Label>
            <Example size={size} defaultValue="hiking" />
          </Field.Root>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 12, width: 320 }}>
        <Field.Root>
          <Field.Label>Placeholder</Field.Label>
          <Example />
        </Field.Root>
        <Field.Root invalid>
          <Field.Label>Invalid</Field.Label>
          <Example />
          <Field.Error match>모임을 골라 주세요.</Field.Error>
        </Field.Root>
        <Field.Root disabled>
          <Field.Label>Disabled</Field.Label>
          <Example defaultValue="reading" />
        </Field.Root>
      </div>
    </div>
  ),
};

const reason = {
  display: 'block',
  color: 'var(--ds-color-fg-subtle)',
  fontSize: 'var(--ds-font-size-xs)',
} as const;

interface Option {
  value: string;
  label: string;
  /** Why it cannot be picked. A row that cannot be pressed says when it can. */
  disabled?: string;
}

function Row({ value, label, disabled }: Option) {
  return (
    <Select.Item value={value} disabled={disabled != null}>
      <span style={{ flex: 1, minWidth: 0 }}>
        <Select.ItemText>{label}</Select.ItemText>
        {disabled && <span style={reason}>{disabled}</span>}
      </span>
      <Select.ItemIndicator>
        <CheckIcon />
      </Select.ItemIndicator>
    </Select.Item>
  );
}

const methods: Option[] = [
  { value: 'even', label: '똑같이 나누기' },
  { value: 'amount', label: '금액 직접 정하기' },
  { value: 'ratio', label: '비율로 나누기', disabled: '세 명부터 쓸 수 있어요.' },
];
const months: Option[] = [
  { value: 'this', label: '이번 달' },
  { value: 'last', label: '지난달' },
  { value: 'three', label: '최근 3개월' },
];
const custom: Option = { value: 'custom', label: '직접 정하기' };
const banks: Option[] = [
  '국민은행',
  '신한은행',
  '우리은행',
  '하나은행',
  '농협은행',
  '기업은행',
  '카카오뱅크',
  '토스뱅크',
  '케이뱅크',
].map((label) => ({ value: label, label }));

interface OpenExampleProps {
  label: string;
  items: Option[];
  children: React.ReactNode;
}

function OpenExample({ label, items, children }: OpenExampleProps) {
  return (
    <Field.Root style={{ flex: 1 }}>
      <Field.Label>{label}</Field.Label>
      {/* Not modal, so that the three lists stay open side by side. */}
      <Select.Root items={items} defaultValue={items[0]?.value} defaultOpen modal={false}>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon>
            <ChevronDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
            <Select.Popup>
              <Select.List>{children}</Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>
  );
}

export const Open: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <OpenExample label="정산 방식" items={methods}>
        {methods.map((item) => (
          <Row key={item.value} {...item} />
        ))}
      </OpenExample>
      <OpenExample label="기간" items={[...months, custom]}>
        <Select.Group>
          <Select.GroupLabel>달</Select.GroupLabel>
          {months.map((item) => (
            <Row key={item.value} {...item} />
          ))}
        </Select.Group>
        <Select.Separator />
        <Row {...custom} />
      </OpenExample>
      {/* More than six rows: the list stops halfway through the seventh to say there is more. */}
      <OpenExample label="받을 은행" items={banks}>
        {banks.map((item) => (
          <Row key={item.value} {...item} />
        ))}
      </OpenExample>
    </div>
  ),
};
