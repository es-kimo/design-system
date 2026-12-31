import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { MinusIcon, PlusIcon } from '../../icons';
import { Field } from '../field';
import { NumberField } from '.';

const meta = {
  title: 'NumberField',
  component: NumberField.Root,
} satisfies Meta<typeof NumberField.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

function Stepper({ unit, label }: { unit?: string; label?: string }) {
  return (
    <NumberField.Group>
      <NumberField.Decrement aria-label="한 명 빼기">
        <MinusIcon />
      </NumberField.Decrement>
      <NumberField.Input aria-label={label} style={unit ? counted : undefined} />
      {unit && (
        <span aria-hidden style={suffix}>
          {unit}
        </span>
      )}
      <NumberField.Increment aria-label="한 명 더하기">
        <PlusIcon />
      </NumberField.Increment>
    </NumberField.Group>
  );
}

/*
 * `format` only takes what `Intl.NumberFormat` knows, and "명" is not one of its units. A unit it
 * does not know is the caller's: the input shrinks to its digits and the unit follows them.
 */
const counted = {
  flex: 'none',
  width: 'auto',
  marginInlineStart: 'auto',
  fieldSizing: 'content',
} as React.CSSProperties;
const suffix = {
  marginInlineEnd: 'auto',
  fontWeight: 'var(--ds-font-weight-semibold)',
} as React.CSSProperties;
const fixed = { '--ds-number-field-width': '148px' } as React.CSSProperties;

const sizes = ['sm', 'md', 'lg'] as const;

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 32, padding: 12 }}>
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        {sizes.map((size) => (
          <div key={size} style={{ display: 'flex', gap: 12 }}>
            <NumberField.Root size={size} defaultValue={4} min={2} max={30}>
              <Stepper label={`나눌 사람 ${size}`} />
            </NumberField.Root>
            <Field.Root invalid>
              <NumberField.Root size={size} defaultValue={31}>
                <Stepper label={`나눌 사람 ${size} invalid`} />
              </NumberField.Root>
            </Field.Root>
            <NumberField.Root size={size} disabled defaultValue={4}>
              <Stepper label={`나눌 사람 ${size} disabled`} />
            </NumberField.Root>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 24, width: 280 }}>
        <Field.Root>
          <Field.Label>나눌 사람</Field.Label>
          <NumberField.Root defaultValue={2} min={2} max={30} style={fixed}>
            <Stepper unit="명" />
          </NumberField.Root>
          <Field.Description>나를 포함한 수예요.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label>나눌 사람</Field.Label>
          <NumberField.Root defaultValue={30} min={2} max={30} style={fixed}>
            <Stepper unit="명" />
          </NumberField.Root>
          <Field.Error match>30명까지 나눌 수 있어요.</Field.Error>
        </Field.Root>
        <Field.Root>
          <Field.Label>마감까지</Field.Label>
          <NumberField.Root
            defaultValue={3}
            min={1}
            max={7}
            locale="ko-KR"
            format={{ style: 'unit', unit: 'day' }}
            style={{ '--ds-number-field-width': '100%' } as React.CSSProperties}
          >
            <NumberField.Group>
              <NumberField.Decrement aria-label="하루 빼기">
                <MinusIcon />
              </NumberField.Decrement>
              <NumberField.Input />
              <NumberField.Increment aria-label="하루 더하기">
                <PlusIcon />
              </NumberField.Increment>
            </NumberField.Group>
          </NumberField.Root>
        </Field.Root>
      </div>
    </div>
  ),
};
