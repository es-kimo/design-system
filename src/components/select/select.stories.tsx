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

export const Open: Story = {
  render: () => (
    <div style={{ width: 320, padding: 12 }}>
      <Field.Root>
        <Field.Label>모임</Field.Label>
        <Example defaultValue="reading" defaultOpen />
      </Field.Root>
    </div>
  ),
};
