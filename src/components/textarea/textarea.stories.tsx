import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Field } from '../field';
import { Input } from '../input';
import { Textarea } from '.';

const meta = { title: 'Textarea', component: Textarea.Root } satisfies Meta<typeof Textarea.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The count is the caller's: it shares a line with the description and turns the field invalid. */
function Counted({ limit, defaultValue }: { limit: number; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  const over = value.length > limit;
  return (
    <Field.Root invalid={over}>
      <Field.Label>소개</Field.Label>
      <Textarea.Root value={value} onValueChange={setValue} />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <Field.Description>모임 화면 맨 위에 보여요.</Field.Description>
        <span
          style={{
            color: over ? 'var(--ds-color-danger-fg)' : 'var(--ds-color-fg-subtle)',
            fontSize: 'var(--ds-font-size-xs)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span style={visuallyHidden}>글자 수 </span>
          {value.length}/{limit}
        </span>
      </div>
    </Field.Root>
  );
}

const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
} as const;

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <div style={{ display: 'grid', gap: 12, width: 320 }}>
        <Input.Root aria-label="모임 이름" defaultValue="주말 등산 모임" />
        <Textarea.Root aria-label="같이 보낼 말" placeholder="같이 보낼 말을 적어 주세요" />
        <Textarea.Root
          aria-label="같이 보낼 말 grows"
          defaultValue={
            '저녁은 제가 먼저 냈어요.\n택시비는 도윤 님이 내서 뺐어요.\n이번 주 일요일까지 보내 주시면 돼요. 늦어질 것 같으면 미리 알려 주세요.'
          }
        />
        <Textarea.Root
          disabled
          aria-label="같이 보낼 말 disabled"
          defaultValue="같이 보낼 말 disabled"
        />
      </div>
      <div style={{ display: 'grid', gap: 24, width: 320 }}>
        <Counted limit={100} defaultValue="매주 토요일 아침에 가까운 산을 올라요." />
        <Counted limit={20} defaultValue="매주 토요일 아침에 가까운 산을 올라요." />
      </div>
    </div>
  ),
};
