import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import {
  ChevronRightIcon,
  CircleCheckIcon,
  PlusIcon,
  SendIcon,
  TriangleAlertIcon,
} from '../../icons';
import { Alert } from '../alert';
import { Button } from '.';

const meta = { title: 'Button', component: Button.Root } satisfies Meta<typeof Button.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;
const column = { display: 'grid', alignContent: 'start', gap: 20 };
const block = { display: 'grid', gap: 8 };
const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const row = { display: 'flex', alignItems: 'center', gap: 8 };
const heading: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontSize: 'var(--ds-font-size-xl)',
  fontWeight: 'var(--ds-font-weight-semibold)',
};
/* Beside a heading the button is only as tall as the words, and hangs out to the edge. */
const more = {
  '--ds-button-padding': 'var(--ds-space-2)',
  '--ds-button-gap': 'var(--ds-space-0-5)',
  marginInlineEnd: 'calc(-1 * var(--ds-space-2))',
} as React.CSSProperties;
/* An alert has no slot for actions: the button takes the text column and keeps its own width. */
const inAlert: React.CSSProperties = {
  gridColumn: '-2 / -1',
  justifySelf: 'start',
  marginTop: 'var(--ds-space-2)',
};

/** Where each variant belongs, and the tones a button may take. */
export const VariantsAndTones: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, padding: 24 }}>
      <div style={column}>
        <div style={block}>
          <div style={name}>solid · 주 행동 / soft · 그 밖의 행동</div>
          <div style={row}>
            <Button.Root>정산 요청 보내기</Button.Root>
            <Button.Root variant="soft">링크 복사</Button.Root>
          </div>
        </div>
        <div style={block}>
          <div style={name}>ghost · 면이 필요 없는 자리</div>
          <div style={heading}>
            받을 돈
            <Button.Root variant="ghost" tone="neutral" size="sm" style={more}>
              전체 보기
              <ChevronRightIcon />
            </Button.Root>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Tones</div>
          <div style={row}>
            <Button.Root variant="soft" tone="neutral">
              취소
            </Button.Root>
            <Button.Root tone="danger">지우기</Button.Root>
            <Button.Root variant="soft" tone="danger">
              내보내기
            </Button.Root>
          </div>
        </div>
      </div>
      <div style={column}>
        <div style={block}>
          <div style={name}>outline · 알림 상자 위에서 그 상자의 톤으로</div>
          <Alert.Root tone="warning">
            <Alert.Icon>
              <TriangleAlertIcon />
            </Alert.Icon>
            <Alert.Title>마감이 하루 남았어요</Alert.Title>
            <Alert.Description>아직 두 명이 보내지 않았어요.</Alert.Description>
            <Button.Root variant="outline" tone="warning" size="sm" style={inAlert}>
              한 번 더 알려주기
            </Button.Root>
          </Alert.Root>
          <Alert.Root tone="success">
            <Alert.Icon>
              <CircleCheckIcon />
            </Alert.Icon>
            <Alert.Title>모두 보냈어요</Alert.Title>
            <Alert.Description>받은 돈 96,000원을 내역에 정리해 뒀어요.</Alert.Description>
            <Button.Root variant="outline" tone="success" size="sm" style={inAlert}>
              내역 보기
            </Button.Root>
          </Alert.Root>
        </div>
      </div>
    </div>
  ),
};

const foot: React.CSSProperties = { display: 'flex', gap: 8, width: 358 };

export const SizesAndStates: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto auto',
        justifyContent: 'start',
        gap: 40,
        padding: 24,
      }}
    >
      <div style={column}>
        <div style={block}>
          <div style={name}>sm 36 / md 48 / lg 52</div>
          <div style={row}>
            {sizes.map((size) => (
              <Button.Root key={size} size={size}>
                보내기
              </Button.Root>
            ))}
          </div>
        </div>
        <div style={block}>
          <div style={name}>Icon and text</div>
          <div style={row}>
            {sizes.map((size) => (
              <Button.Root key={size} size={size} variant="soft">
                <PlusIcon />
                초대하기
              </Button.Root>
            ))}
          </div>
        </div>
        <div style={block}>
          <div style={name}>Icon only</div>
          <div style={row}>
            {sizes.map((size) => (
              <Button.Root
                key={size}
                size={size}
                variant="soft"
                tone="neutral"
                aria-label="모임 만들기"
              >
                <PlusIcon />
              </Button.Root>
            ))}
            <Button.Root aria-label="정산 요청 보내기">
              <SendIcon />
            </Button.Root>
            <Button.Root variant="ghost" tone="neutral" aria-label="멤버 초대">
              <PlusIcon />
            </Button.Root>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Foot · 1 : 2</div>
          <div style={foot}>
            <Button.Root size="lg" variant="soft" tone="neutral" style={{ flex: 1 }}>
              링크 복사
            </Button.Root>
            <Button.Root size="lg" style={{ flex: 2 }}>
              한 번에 알려주기
            </Button.Root>
          </div>
        </div>
      </div>
      <div style={column}>
        <div style={block}>
          <div style={name}>Loading · 너비 그대로</div>
          <div style={row}>
            <Button.Root size="sm" variant="soft">
              알려주기
            </Button.Root>
            <Button.Root size="sm" variant="soft" loading>
              알려주기
            </Button.Root>
            <Button.Root>보내기</Button.Root>
            <Button.Root loading>보내기</Button.Root>
          </div>
        </div>
        <div style={block}>
          <div style={name}>Disabled</div>
          <div style={row}>
            <Button.Root disabled>동의하면 보낼 수 있어요</Button.Root>
            <Button.Root disabled variant="soft" tone="danger">
              내보내기
            </Button.Root>
            <Button.Root disabled variant="outline" tone="neutral">
              다시 시도
            </Button.Root>
          </div>
        </div>
      </div>
    </div>
  ),
};
