import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { Button } from '../button';
import { Spinner } from '.';

const meta = { title: 'Spinner', component: Spinner.Root } satisfies Meta<typeof Spinner.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const column = { display: 'grid', alignContent: 'start', gap: 28 };
const block = { display: 'grid', gap: 10 };
const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const row = { display: 'flex', alignItems: 'center', gap: 20 };
const note = { color: 'var(--ds-color-fg-muted)', fontSize: 'var(--ds-font-size-xs)' };
/* The one for the middle of a screen is not a size of its own: the usage gives it. */
const screen = {
  '--ds-spinner-size': 'var(--ds-size-icon-xl)',
  '--ds-spinner-thickness': '3px',
} as React.CSSProperties;
const item: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  height: 'var(--ds-size-control-lg)',
  borderBottom: '1px solid var(--ds-color-border-subtle)',
  fontSize: 'var(--ds-font-size-md)',
};

/** The ring takes the color of the text around it, and never the accent. */
export const SizesAndPlaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, padding: 24 }}>
      <div style={column}>
        <div style={block}>
          <div style={name}>sm 16 / md 18 / lg 24 / 32</div>
          <div style={row}>
            <Spinner.Root size="sm" />
            <Spinner.Root />
            <Spinner.Root size="lg" />
            <Spinner.Root style={screen} />
          </div>
        </div>
        <div style={block}>
          <div style={name}>In a button</div>
          <div style={{ ...row, gap: 8 }}>
            <Button.Root size="sm" variant="soft" loading>
              알려주기
            </Button.Root>
            <Button.Root loading>보내기</Button.Root>
            <Button.Root size="lg" variant="soft" tone="neutral" loading>
              링크 복사
            </Button.Root>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Beside text</div>
          <div role="status" style={{ ...row, ...note, gap: 8 }}>
            <Spinner.Root size="sm" />
            계좌를 확인하고 있어요.
          </div>
        </div>
      </div>
      <div style={column}>
        <div style={block}>
          <div style={name}>Middle of a section</div>
          <div
            role="status"
            style={{ ...block, ...note, justifyItems: 'center', paddingBlock: 32 }}
          >
            <Spinner.Root size="lg" />
            내역을 불러오고 있어요.
          </div>
        </div>
        <div style={block}>
          <div style={name}>End of a list</div>
          <div>
            <div style={item}>12월 독서 모임</div>
            <div style={item}>팀 점심</div>
            <div style={{ ...item, justifyContent: 'center', borderBottom: 0 }}>
              <Spinner.Root aria-label="더 불러오는 중" style={note} />
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};
