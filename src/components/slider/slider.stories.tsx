import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { Field } from '../field';
import { Slider } from '.';

const meta = { title: 'Slider', component: Slider.Root } satisfies Meta<typeof Slider.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The ends of the scale are the caller's: plain text under the control. */
const ends = {
  display: 'flex',
  gridColumn: '1 / -1',
  justifyContent: 'space-between',
  color: 'var(--ds-color-fg-subtle)',
  fontSize: 'var(--ds-font-size-xs)',
} as React.CSSProperties;

const won = (value: number) => (value === 0 ? '0원' : `${value}만 원`);

function Remind(props: React.ComponentProps<typeof Slider.Root>) {
  return (
    <Field.Root>
      <Slider.Root defaultValue={3} min={1} max={7} {...props}>
        <Field.Label>마감 알림 {props.size}</Field.Label>
        <Slider.Value>{(_, [days]) => `${days}일 전`}</Slider.Value>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
        <div style={ends}>
          <span>1일 전</span>
          <span>7일 전</span>
        </div>
      </Slider.Root>
    </Field.Root>
  );
}

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 32, padding: 12 }}>
      <div style={{ display: 'grid', gap: 20, width: 280 }}>
        <Remind size="sm" defaultValue={1} />
        <Remind size="md" />
        <Remind size="lg" defaultValue={7} />
        <Remind disabled />
      </div>
      <div style={{ display: 'grid', gap: 20, width: 280 }}>
        <Slider.Root defaultValue={[1, 5]} min={0} max={10}>
          <Slider.Label>금액</Slider.Label>
          <Slider.Value>{(_, [from, to]) => `${won(from)} ~ ${won(to)}`}</Slider.Value>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb aria-label="가장 적은 금액" />
              <Slider.Thumb aria-label="가장 많은 금액" />
            </Slider.Track>
          </Slider.Control>
          <div style={ends}>
            <span>0원</span>
            <span>10만 원</span>
          </div>
        </Slider.Root>
      </div>
      <Slider.Root orientation="vertical" defaultValue={3} min={1} max={7}>
        <Slider.Label>마감 알림</Slider.Label>
        <Slider.Value>{(_, [days]) => `${days}일 전`}</Slider.Value>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  ),
};
