import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckIcon, ChevronDownIcon } from '../../icons';
import { Field } from '../field';
import { Select } from '.';

const meta = { title: 'Select', component: Select.Root } satisfies Meta<typeof Select.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];
const vegetables = [
  { value: 'carrot', label: 'Carrot' },
  { value: 'celery', label: 'Celery', disabled: true },
];
const items = [...fruits, ...vegetables];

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
        <Select.Value placeholder="Select a food" />
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
          <Select.Popup>
            <Select.List>
              <Select.Group>
                <Select.GroupLabel>Fruits</Select.GroupLabel>
                {fruits.map((item) => (
                  <Item key={item.value} {...item} />
                ))}
              </Select.Group>
              <Select.Separator />
              <Select.Group>
                <Select.GroupLabel>Vegetables</Select.GroupLabel>
                {vegetables.map((item) => (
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
            <Field.Label>Size {size}</Field.Label>
            <Example size={size} defaultValue="apple" />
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
          <Field.Error match>Select a food.</Field.Error>
        </Field.Root>
        <Field.Root disabled>
          <Field.Label>Disabled</Field.Label>
          <Example defaultValue="banana" />
        </Field.Root>
      </div>
    </div>
  ),
};

export const Open: Story = {
  render: () => (
    <div style={{ width: 320, padding: 12 }}>
      <Field.Root>
        <Field.Label>Food</Field.Label>
        <Example defaultValue="banana" defaultOpen />
      </Field.Root>
    </div>
  ),
};
