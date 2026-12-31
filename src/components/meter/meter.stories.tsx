import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { Meter } from '.';

const meta = { title: 'Meter', component: Meter.Root } satisfies Meta<typeof Meter.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;
const now: CSSProperties = { color: 'var(--ds-color-fg-default)', fontWeight: 600 };
const note: CSSProperties = {
  margin: '8px 0 0',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 13,
  lineHeight: 1.35,
};

/** The value in words: the part that is there now is the part that reads first. */
function Amount({
  label,
  value,
  max,
  unit = '원',
  tone,
  children,
}: {
  label: string;
  value: number;
  max: number;
  unit?: string;
  tone?: Meter.RootProps['tone'];
  children?: ReactNode;
}) {
  const text = (n: number) => `${n.toLocaleString('ko-KR')}${unit}`;
  return (
    <div>
      <Meter.Root
        value={Math.min(value, max)}
        max={max}
        tone={tone}
        aria-valuetext={`${text(max)} 중 ${text(value)}`}
      >
        <Meter.Label>{label}</Meter.Label>
        <Meter.Value>
          {() => (
            <>
              <span style={now}>{text(value)}</span> / {text(max)}
            </>
          )}
        </Meter.Value>
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
      {children && <p style={note}>{children}</p>}
    </div>
  );
}

export const TonesSizesAndSummary: Story = {
  args: { value: 50 },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 40, padding: 16 }}>
      <div style={{ display: 'grid', gap: 20, width: 320 }}>
        <Amount label="모인 돈" value={72000} max={96000}>
          24,000원 남았어요.
        </Amount>
        <Amount label="보낸 사람" value={3} max={4} unit="명" />
        <Amount label="모인 돈" value={0} max={96000} />
        <Amount label="모인 돈" value={96000} max={96000} tone="success">
          다 모였어요.
        </Amount>
        <Amount label="이번 달 보낸 돈" value={180000} max={200000} tone="warning">
          한도까지 20,000원 남았어요.
        </Amount>
        <Amount label="이번 달 보낸 돈" value={212000} max={200000} tone="danger">
          한도를 12,000원 넘었어요.
        </Amount>
      </div>
      <div style={{ display: 'grid', gap: 20, width: 320 }}>
        {sizes.map((size) => (
          <Meter.Root key={size} size={size} value={75}>
            <Meter.Label>모인 돈 {size}</Meter.Label>
            <Meter.Value />
            <Meter.Track>
              <Meter.Indicator />
            </Meter.Track>
          </Meter.Root>
        ))}
        {/* In a summary the label and the number are already written, so the bar stands alone. */}
        <div style={{ marginTop: 12 }}>
          <p style={{ ...note, margin: 0, fontSize: 14 }}>모인 돈</p>
          <p
            style={{
              margin: 0,
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.35,
              letterSpacing: 'var(--ds-font-tracking-tight)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            72,000원
          </p>
          <p style={{ ...note, margin: '4px 0 12px', fontSize: 14 }}>4명 중 3명이 보냈어요.</p>
          <Meter.Root
            value={72000}
            max={96000}
            aria-label="모인 돈"
            aria-valuetext="96,000원 중 72,000원"
          >
            <Meter.Track>
              <Meter.Indicator />
            </Meter.Track>
          </Meter.Root>
        </div>
      </div>
    </div>
  ),
};
