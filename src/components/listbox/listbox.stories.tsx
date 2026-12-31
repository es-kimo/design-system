import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckIcon } from '../../icons';
import { Avatar } from '../avatar';
import { Listbox } from '.';

const meta = { title: 'Listbox', component: Listbox.Root } satisfies Meta<typeof Listbox.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const column = { display: 'grid', gap: 8, alignContent: 'start' };

const banks = ['국민은행', '신한은행', '우리은행', '하나은행', '농협은행'];
const people = ['김민지', '박서연', '최민준', '정하린'];
const members = [
  { name: '박서연', note: '지난달 함께 정산했어요' },
  { name: '최민준', note: '처음 함께해요' },
  { name: '정하린', note: '받을 계좌를 아직 안 적었어요', disabled: true },
];

function Check() {
  return (
    <Listbox.ItemIndicator>
      <CheckIcon />
    </Listbox.ItemIndicator>
  );
}

function Face({ person }: { person: string }) {
  return (
    <Avatar.Root>
      <Avatar.Fallback>{person.slice(-2)}</Avatar.Fallback>
    </Avatar.Root>
  );
}

function Bank({ bank }: { bank: string }) {
  return (
    <Listbox.Item value={bank}>
      <Listbox.ItemText>{bank}</Listbox.ItemText>
      <Check />
    </Listbox.Item>
  );
}

export const Kinds: Story = {
  parameters: { screenshot: { width: 800, height: 560 } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, padding: 16 }}>
      <div style={column}>
        <span style={name}>single</span>
        <Listbox.Root defaultValue="신한은행">
          <Listbox.List aria-label="은행">
            {banks.map((bank) => (
              <Bank key={bank} bank={bank} />
            ))}
          </Listbox.List>
        </Listbox.Root>
        <span style={name}>empty</span>
        <Listbox.Root>
          <Listbox.Empty>아직 모임에 멤버가 없어요.</Listbox.Empty>
        </Listbox.Root>
      </div>
      <div style={column}>
        <span style={name}>multiple</span>
        <Listbox.Root multiple defaultValue={people.slice(0, 2)}>
          <Listbox.List aria-label="나눌 사람">
            {people.map((person) => (
              <Listbox.Item key={person} value={person}>
                <Face person={person} />
                <Listbox.ItemText>{person}</Listbox.ItemText>
                <Check />
              </Listbox.Item>
            ))}
          </Listbox.List>
        </Listbox.Root>
        <span style={name}>groups</span>
        <Listbox.Root defaultValue="카카오뱅크">
          <Listbox.List aria-label="받을 은행">
            <Listbox.Group>
              <Listbox.GroupLabel>자주 쓰는 은행</Listbox.GroupLabel>
              <Bank bank="신한은행" />
              <Bank bank="카카오뱅크" />
            </Listbox.Group>
            <Listbox.Group>
              <Listbox.GroupLabel>모든 은행</Listbox.GroupLabel>
              <Bank bank="국민은행" />
              <Bank bank="농협은행" />
            </Listbox.Group>
          </Listbox.List>
        </Listbox.Root>
      </div>
      <div style={column}>
        <span style={name}>description</span>
        <Listbox.Root defaultValue="박서연">
          <Listbox.Label>함께할 사람</Listbox.Label>
          <Listbox.List>
            {members.map(({ name: person, note, disabled }) => (
              <Listbox.Item key={person} value={person} disabled={disabled}>
                <Face person={person} />
                <Listbox.ItemText>
                  {person}
                  {/* A row that cannot be chosen stays, and says why. */}
                  <Listbox.ItemDescription>{note}</Listbox.ItemDescription>
                </Listbox.ItemText>
                <Check />
              </Listbox.Item>
            ))}
          </Listbox.List>
        </Listbox.Root>
      </div>
    </div>
  ),
};
