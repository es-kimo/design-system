import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronDownIcon } from '../../icons';
import { Accordion } from '.';

const meta = {
  title: 'Accordion',
  component: Accordion.Root,
} satisfies Meta<typeof Accordion.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const questions = [
  {
    question: '받을 때 수수료가 있나요?',
    answer: '받는 쪽은 언제나 무료예요. 보내는 쪽만 다른 은행으로 보낼 때 한 번에 500원이 들어요.',
  },
  {
    question: '정산을 잘못 보냈어요',
    answer: '아직 아무도 보내지 않았다면 정산 상세에서 지우고 다시 만들 수 있어요.',
  },
  {
    question: '해외 계좌로 받을 수 있나요?',
    answer: '아직은 국내 계좌로만 받을 수 있어요.',
    disabled: true,
  },
];

export const OpenAndDisabled: Story = {
  render: () => (
    // The pressed face of a row reaches past its text, so the list keeps room at its sides.
    <div style={{ width: 358, padding: '12px 16px' }}>
      <Accordion.Root defaultValue={[questions[0].question]}>
        {questions.map(({ question, answer, disabled }) => (
          <Accordion.Item key={question} value={question} disabled={disabled}>
            <Accordion.Header>
              <Accordion.Trigger>
                {question}
                <ChevronDownIcon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>{answer}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  ),
};
