import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ClockIcon, XIcon } from '../../icons';
import { matched } from '../../screens/parts';
import { Field } from '../field';
import { Autocomplete } from '.';

const meta = {
  title: 'Autocomplete',
  component: Autocomplete.Root,
} satisfies Meta<typeof Autocomplete.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const recent = [{ label: '최근에 쓴 이름', items: ['주말 등산 모임', '12월 독서 모임', '팀 점심'] }];
const names = [
  '주말 등산 모임',
  '주말 풋살',
  '주말 독서 모임',
  '12월 독서 모임',
  '팀 점심',
  '집들이 선물',
  '연말 선물',
];

const required = (
  <span style={{ color: 'var(--ds-color-danger-fg)' }} aria-hidden>
    *
  </span>
);

interface NameProps {
  defaultValue?: string;
  open?: boolean;
}

/** Nothing typed yet: what was written before. Typing: the names that hold those letters. */
function Name({ defaultValue = '', open }: NameProps) {
  const [value, setValue] = useState(defaultValue);
  const query = value.trim();
  return (
    <Autocomplete.Root
      items={query ? names : recent}
      value={value}
      onValueChange={setValue}
      open={open}
      openOnInputClick
    >
      <Autocomplete.InputGroup>
        <Autocomplete.Input placeholder="예: 주말 등산 모임" aria-required />
        <Autocomplete.Clear aria-label="지우기">
          <XIcon />
        </Autocomplete.Clear>
      </Autocomplete.InputGroup>
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={4}>
          <Autocomplete.Popup>
            <Autocomplete.List>
              {query
                ? (name: string) => (
                    <Autocomplete.Item key={name} value={name}>
                      {matched(name, query)}
                    </Autocomplete.Item>
                  )
                : (group: (typeof recent)[number]) => (
                    <Autocomplete.Group key={group.label} items={group.items}>
                      <Autocomplete.GroupLabel>{group.label}</Autocomplete.GroupLabel>
                      <Autocomplete.Collection>
                        {(name: string) => (
                          <Autocomplete.Item key={name} value={name}>
                            <ClockIcon />
                            {name}
                          </Autocomplete.Item>
                        )}
                      </Autocomplete.Collection>
                    </Autocomplete.Group>
                  )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}

const help = '정산을 받는 사람에게 보여요.';

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <div style={{ width: 240 }}>
        <Field.Root>
          <Field.Label>모임 이름{required}</Field.Label>
          <Name open />
        </Field.Root>
      </div>
      <div style={{ width: 240 }}>
        <Field.Root>
          <Field.Label>모임 이름{required}</Field.Label>
          <Name defaultValue="주말" open />
        </Field.Root>
      </div>
      <div style={{ display: 'grid', gap: 20, width: 240 }}>
        <Field.Root>
          <Field.Label>모임 이름{required}</Field.Label>
          <Name defaultValue="주말 등산 모임" />
          <Field.Description>{help}</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label>모임 이름{required}</Field.Label>
          <Name defaultValue="주" />
          <Field.Error match>두 글자 이상 적어 주세요.</Field.Error>
        </Field.Root>
        <Field.Root disabled>
          <Field.Label>Disabled</Field.Label>
          <Name />
          <Field.Description>{help}</Field.Description>
        </Field.Root>
      </div>
    </div>
  ),
};
