import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchIcon, XIcon } from '../../icons';
import { Field } from '../field';
import { Input } from '.';

const meta = { title: 'Input', component: Input.Root } satisfies Meta<typeof Input.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 320, padding: 12 }}>
      <Input.Root size="sm" aria-label="모임 이름 sm" placeholder="모임 이름 sm" />
      <Input.Root size="md" aria-label="모임 이름 md" placeholder="모임 이름 md" />
      <Input.Root size="lg" aria-label="모임 이름 lg" defaultValue="주말 등산 모임 lg" />
      <Input.Root disabled aria-label="모임 이름 disabled" defaultValue="주말 등산 모임 disabled" />
    </div>
  ),
};

const sizes = ['sm', 'md', 'lg'] as const;

/** Before the text: what kind of input it is. After it: its unit, or the one thing to do with it. */
export const Adornments: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <div style={{ display: 'grid', gap: 12, width: 320 }}>
        <Input.Group>
          <Input.Prefix>
            <SearchIcon />
          </Input.Prefix>
          <Input.Root type="search" aria-label="찾기" placeholder="모임이나 이름으로 찾기" />
        </Input.Group>
        <Input.Group>
          <Input.Root inputMode="numeric" aria-label="금액" defaultValue="96,000" />
          <Input.Suffix>원</Input.Suffix>
        </Input.Group>
        <Input.Group>
          <Input.Prefix>
            <SearchIcon />
          </Input.Prefix>
          <Input.Root aria-label="찾기" defaultValue="등산" />
          <Input.Action aria-label="지우기">
            <XIcon />
          </Input.Action>
        </Input.Group>
        <Field.Root invalid>
          <Field.Label>금액</Field.Label>
          <Input.Group>
            <Input.Root inputMode="numeric" defaultValue="0" />
            <Input.Suffix>원</Input.Suffix>
          </Input.Group>
          <Field.Error match>금액을 적어 주세요.</Field.Error>
        </Field.Root>
        <Input.Group>
          <Input.Prefix>
            <SearchIcon />
          </Input.Prefix>
          <Input.Root disabled aria-label="금액 disabled" defaultValue="96,000" />
          <Input.Suffix>원</Input.Suffix>
        </Input.Group>
      </div>
      <div style={{ display: 'grid', gap: 12, width: 240 }}>
        {sizes.map((size) => (
          <Input.Group key={size} size={size}>
            <Input.Prefix>
              <SearchIcon />
            </Input.Prefix>
            <Input.Root aria-label={`찾기 ${size}`} defaultValue={`등산 ${size}`} />
            <Input.Action aria-label="지우기">
              <XIcon />
            </Input.Action>
          </Input.Group>
        ))}
        {sizes.map((size) => (
          <Input.Group key={size} size={size}>
            <Input.Root inputMode="numeric" aria-label={`금액 ${size}`} defaultValue="96,000" />
            <Input.Suffix>원</Input.Suffix>
          </Input.Group>
        ))}
      </div>
    </div>
  ),
};
