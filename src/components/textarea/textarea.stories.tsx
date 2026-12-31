import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../field';
import { Textarea } from '.';

const meta = { title: 'Textarea', component: Textarea.Root } satisfies Meta<typeof Textarea.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 320, padding: 12 }}>
      <Textarea.Root aria-label="같이 보낼 말" placeholder="같이 보낼 말을 적어 주세요" />
      <Field.Root invalid>
        <Textarea.Root aria-label="같이 보낼 말 invalid" defaultValue="같이 보낼 말 invalid" />
      </Field.Root>
      <Textarea.Root
        disabled
        aria-label="같이 보낼 말 disabled"
        defaultValue="같이 보낼 말 disabled"
      />
      <Textarea.Root
        autoSize
        aria-label="같이 보낼 말 auto size"
        defaultValue={
          '저녁은 제가 먼저 냈어요.\n택시비는 도윤 님이 내서 뺐어요.\n이번 주 일요일까지 보내 주시면 돼요. 늦어질 것 같으면 미리 알려 주세요.'
        }
      />
    </div>
  ),
};
