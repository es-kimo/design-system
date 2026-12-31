import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from '.';

const meta = { title: 'Stepper', component: Stepper.Root } satisfies Meta<typeof Stepper.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const steps = [
  { label: '금액', note: '96,000원' },
  { label: '사람', note: '누구와 나눌지 골라요.' },
  { label: '확인', note: '보내기 전에 한 번 더 봐요.' },
  { label: '보내기' },
];

function stateOf(index: number, current: number): Stepper.State {
  if (index < current) return 'done';
  return index === current ? 'current' : 'upcoming';
}

function Steps({ current, ...props }: Stepper.RootProps & { current: number }) {
  return (
    <Stepper.Root aria-label="새 정산 단계" {...props}>
      {steps.map(({ label, note }, index) => (
        <Stepper.Step key={label} state={stateOf(index, current)}>
          <Stepper.Trigger>{label}</Stepper.Trigger>
          {props.orientation === 'vertical' && note && (
            <Stepper.Description>{note}</Stepper.Description>
          )}
        </Stepper.Step>
      ))}
    </Stepper.Root>
  );
}

/** The head of a narrow screen: the name of the screen, "2/4" at its end, the bar under it. */
function Head({ current }: { current: number }) {
  return (
    <div style={{ display: 'grid', gap: 12, width: 320 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <strong style={{ fontSize: 16 }}>새 정산</strong>
        <span
          aria-hidden
          style={{
            color: 'var(--ds-color-fg-muted)',
            fontSize: 13,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {current + 1}/{steps.length}
        </span>
      </div>
      <Stepper.Root variant="bar">
        {steps.map(({ label }, index) => (
          <Stepper.Step key={label} state={stateOf(index, current)} />
        ))}
      </Stepper.Root>
    </div>
  );
}

export const Shapes: Story = {
  parameters: { screenshot: { width: 800, height: 560 } },
  render: () => (
    <div style={{ display: 'grid', gap: 12, padding: 16 }}>
      <span style={name}>horizontal · 1/4</span>
      <Steps current={0} />
      <span style={name}>horizontal · 2/4</span>
      <Steps current={1} />
      <span style={name}>horizontal · 4/4</span>
      <Steps current={3} />
      <div style={{ display: 'flex', gap: 64, paddingTop: 12 }}>
        <div style={{ display: 'grid', gap: 12, alignContent: 'start', width: 280 }}>
          <span style={name}>vertical</span>
          <Steps current={1} orientation="vertical" />
        </div>
        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <span style={name}>bar · 2/4</span>
          <Head current={1} />
          <span style={{ ...name, paddingTop: 12 }}>bar · 4/4</span>
          <Head current={3} />
        </div>
      </div>
    </div>
  ),
};
