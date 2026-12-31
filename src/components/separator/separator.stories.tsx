import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { Separator } from '.';

const meta = { title: 'Separator', component: Separator.Root } satisfies Meta<
  typeof Separator.Root
>;
export default meta;
type Story = StoryObj<typeof meta>;

const vars = (style: Record<`--ds-separator-${string}`, string>) => style as React.CSSProperties;
const subtle = vars({ '--ds-separator-color': 'var(--ds-color-border-subtle)' });
const ink = vars({ '--ds-separator-color': 'var(--ds-color-fg-default)' });

const column: React.CSSProperties = {
  display: 'grid',
  alignContent: 'start',
  gap: 28,
  fontSize: 'var(--ds-font-size-md)',
  lineHeight: 'var(--ds-font-leading-normal)',
};
const block = { display: 'grid', gap: 8 };
const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const line: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontVariantNumeric: 'tabular-nums',
};
const muted = { color: 'var(--ds-color-fg-muted)' };
const bold = { fontWeight: 'var(--ds-font-weight-bold)' };
const link: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  color: 'var(--ds-color-fg-muted)',
  fontSize: 'var(--ds-font-size-xs)',
  textDecoration: 'underline',
  textUnderlineOffset: 4,
};
const total: React.CSSProperties = { flex: 1, textAlign: 'center' };
const figure: React.CSSProperties = {
  fontSize: 'var(--ds-font-size-2xl)',
  fontWeight: 'var(--ds-font-weight-bold)',
  fontVariantNumeric: 'tabular-nums',
  letterSpacing: 'var(--ds-font-tracking-tight)',
  lineHeight: 'var(--ds-font-leading-snug)',
};
const small = { ...muted, fontSize: 'var(--ds-font-size-xs)' };

export const StrengthsAndOrientations: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, padding: 24 }}>
      <div style={column}>
        <div style={block}>
          <div style={name}>Horizontal · 합계 위</div>
          <div style={line}>
            <span style={muted}>저녁 식사</span>
            <span>62,000원</span>
          </div>
          <div style={line}>
            <span style={muted}>카페</span>
            <span>18,000원</span>
          </div>
          <Separator.Root style={{ marginBlock: 4 }} />
          <div style={{ ...line, ...bold }}>
            <span>합계</span>
            <span>80,000원</span>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Subtle · 줄 사이</div>
          <div>
            <div style={{ paddingBlock: 10 }}>정산 알림</div>
            <Separator.Root style={subtle} />
            <div style={{ paddingBlock: 10 }}>마감 하루 전 알림</div>
            <Separator.Root style={subtle} />
            <div style={{ paddingBlock: 10 }}>밤에는 조용히</div>
          </div>
        </div>
      </div>
      <div style={column}>
        <div style={block}>
          <div style={name}>Vertical · 누를 수 있는 글자 사이</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ds-space-3)' }}>
            <a href="#terms" style={link}>
              이용약관
            </a>
            <Separator.Root
              orientation="vertical"
              style={vars({ '--ds-separator-length': 'var(--ds-space-3)' })}
            />
            <a href="#privacy" style={link}>
              개인정보처리방침
            </a>
            <Separator.Root
              orientation="vertical"
              style={vars({ '--ds-separator-length': 'var(--ds-space-3)' })}
            />
            <a href="#help" style={link}>
              고객센터
            </a>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Vertical · 부모 높이만큼</div>
          <div style={{ display: 'flex' }}>
            <div style={total}>
              <div style={small}>받을 돈</div>
              <div style={{ ...figure, color: 'var(--ds-color-accent-fg)' }}>48,000원</div>
            </div>
            <Separator.Root orientation="vertical" />
            <div style={total}>
              <div style={small}>보낼 돈</div>
              <div style={figure}>12,000원</div>
            </div>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Ink · 글 사이에 낀 영수증</div>
          <div>
            <Separator.Root style={ink} />
            <div style={{ ...block, gap: 12, paddingBlock: 16 }}>
              <div style={line}>
                <span style={muted}>받는 사람</span>
                <span>3명</span>
              </div>
              <div style={{ ...line, ...bold }}>
                <span>한 사람에</span>
                <span style={{ color: 'var(--ds-color-accent-fg)' }}>24,000원</span>
              </div>
            </div>
            <Separator.Root />
          </div>
        </div>
      </div>
    </div>
  ),
};
