import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CheckIcon, ChevronDownIcon, XIcon } from '../../icons';
import { Field } from '../field';
import { Combobox } from '.';

const meta = { title: 'Combobox', component: Combobox.Root } satisfies Meta<typeof Combobox.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const banks = [
  '국민은행',
  '신한은행',
  '우리은행',
  '하나은행',
  '농협은행',
  '기업은행',
  '카카오뱅크',
  '토스뱅크',
  '케이뱅크',
];
const people = ['김민지', '이도윤', '박서연', '박준호', '최민준'];

/** "이" after a final consonant, "가" after a vowel. */
function subject(word: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  return code >= 0 && code <= 11171 && code % 28 === 0 ? '가' : '이';
}

function Rows() {
  return (
    <Combobox.List>
      {(item: string) => (
        <Combobox.Item key={item} value={item}>
          {item}
          <Combobox.ItemIndicator>
            <CheckIcon />
          </Combobox.ItemIndicator>
        </Combobox.Item>
      )}
    </Combobox.List>
  );
}

interface BankProps {
  size?: Combobox.InputGroupProps['size'];
  defaultValue?: string;
  'aria-label'?: string;
}

function Bank({ size, defaultValue, ...input }: BankProps) {
  const [query, setQuery] = useState(defaultValue ?? '');
  return (
    // The first match is highlighted while typing, so one Enter picks it.
    <Combobox.Root
      items={banks}
      defaultValue={defaultValue}
      inputValue={query}
      onInputValueChange={setQuery}
      autoHighlight
    >
      <Combobox.InputGroup size={size}>
        <Combobox.Input placeholder="은행 이름" {...input} />
        <Combobox.Clear aria-label="지우기">
          <XIcon />
        </Combobox.Clear>
        <Combobox.Trigger aria-label="목록 열기">
          <ChevronDownIcon />
        </Combobox.Trigger>
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={4}>
          <Combobox.Popup>
            {/* Says back what was looked for instead of showing an empty box. */}
            <Combobox.Empty>
              '{query}'{subject(query)} 들어간 은행이 없어요.
            </Combobox.Empty>
            <Rows />
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

function People() {
  return (
    <Combobox.Root items={people} multiple defaultValue={people.slice(0, 2)} autoHighlight>
      <Combobox.InputGroup>
        <Combobox.Chips>
          <Combobox.Value>
            {(value: string[]) => (
              <>
                {value.map((name) => (
                  <Combobox.Chip key={name} aria-label={name}>
                    {name}
                    <Combobox.ChipRemove aria-label={`${name} 빼기`}>
                      <XIcon />
                    </Combobox.ChipRemove>
                  </Combobox.Chip>
                ))}
                <Combobox.Input />
              </>
            )}
          </Combobox.Value>
        </Combobox.Chips>
        <Combobox.Trigger aria-label="목록 열기">
          <ChevronDownIcon />
        </Combobox.Trigger>
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={4}>
          <Combobox.Popup>
            <Combobox.Empty>그런 이름이 없어요.</Combobox.Empty>
            <Rows />
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

const sizes = ['sm', 'md', 'lg'] as const;

export const SizesAndStates: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <div style={{ display: 'grid', gap: 12, width: 240 }}>
        {sizes.map((size) => (
          <Bank key={size} size={size} defaultValue="카카오뱅크" aria-label={`받을 은행 ${size}`} />
        ))}
        <Field.Root disabled>
          <Field.Label>Disabled</Field.Label>
          <Bank defaultValue="카카오뱅크" />
        </Field.Root>
      </div>
      <div style={{ display: 'grid', gap: 24, width: 320 }}>
        <Field.Root>
          <Field.Label>받을 은행</Field.Label>
          <Bank />
          <Field.Description>이름을 쓰면 걸러 줘요.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label>받을 은행</Field.Label>
          <Bank />
          <Field.Error match>은행을 골라 주세요.</Field.Error>
        </Field.Root>
        <Field.Root>
          <Field.Label>함께할 사람</Field.Label>
          <People />
        </Field.Root>
      </div>
    </div>
  ),
};

/** Being typed in: the list has narrowed to what matches, and its first row is already pointed at. */
export const Open: Story = {
  render: () => (
    <div style={{ width: 320, padding: 12 }}>
      <Field.Root>
        <Field.Label>받을 은행</Field.Label>
        <Bank />
        <Field.Description>이름을 쓰면 걸러 줘요.</Field.Description>
      </Field.Root>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: '받을 은행' }), '뱅');
  },
};
