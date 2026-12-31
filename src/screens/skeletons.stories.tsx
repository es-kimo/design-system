import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Nav } from '../components/nav';
import { HouseIcon, ReceiptTextIcon, UserIcon, UsersIcon } from '../icons';
import { NarrowConfirm } from './skeletons/narrow-confirm';
import { NarrowEmpty } from './skeletons/narrow-empty';
import { NarrowForm } from './skeletons/narrow-form';
import { NarrowList } from './skeletons/narrow-list';
import { NarrowResult } from './skeletons/narrow-result';
import { NarrowSettings } from './skeletons/narrow-settings';
import { WideDetail } from './skeletons/wide-detail';
import { WideForm } from './skeletons/wide-form';
import { WideList } from './skeletons/wide-list';
import { WideSettings } from './skeletons/wide-settings';

/**
 * The code `SCREENS.md` hands to an agent, drawn as it is: each story is one file under
 * `skeletons/`, so what the document says can be typed, rendered and checked like any screen.
 */
const meta = {
  title: 'GrammarSkeletons',
  parameters: { screenshot: { width: 390, height: 844 } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const wide = { screenshot: { width: 1280, height: 800 } };

const links = [
  { label: '홈', Icon: HouseIcon },
  { label: '모임', Icon: UsersIcon },
  { label: '내역', Icon: ReceiptTextIcon },
  { label: '내 정보', Icon: UserIcon },
];

/** The skeletons of a form and of settings leave the navigation out: it stands here. */
function Shell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <div className="screen pc">
      <Nav.Root aria-label="주 메뉴" orientation="vertical">
        <Nav.Title>정산</Nav.Title>
        <Nav.List>
          {links.map(({ label, Icon }) => (
            <Nav.Item key={label}>
              <Nav.Link href={`#${label}`} current={label === current}>
                <Icon />
                {label}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav.List>
      </Nav.Root>
      {children}
    </div>
  );
}

export const NarrowListAndDetail: Story = {
  name: '좁은 화면 · 목록과 상세',
  render: () => <NarrowList />,
};
export const NarrowFormScreen: Story = { name: '좁은 화면 · 폼', render: () => <NarrowForm /> };
export const NarrowConfirmSheet: Story = {
  name: '좁은 화면 · 보내기 전 확인',
  render: () => (
    <>
      <NarrowForm />
      <NarrowConfirm defaultOpen />
    </>
  ),
};
export const NarrowResultScreen: Story = {
  name: '좁은 화면 · 결과',
  render: () => <NarrowResult />,
};
export const NarrowEmptyScreen: Story = {
  name: '좁은 화면 · 빈 상태',
  render: () => <NarrowEmpty />,
};
export const NarrowSettingsScreen: Story = {
  name: '좁은 화면 · 설정',
  render: () => <NarrowSettings />,
};
export const WideListScreen: Story = {
  name: '넓은 화면 · 목록',
  parameters: wide,
  render: () => <WideList />,
};
export const WideDetailSheet: Story = {
  name: '넓은 화면 · 상세',
  parameters: wide,
  render: () => (
    <>
      <WideList />
      <WideDetail defaultOpen />
    </>
  ),
};
export const WideFormScreen: Story = {
  name: '넓은 화면 · 폼',
  parameters: wide,
  render: () => (
    <Shell current="모임">
      <WideForm />
    </Shell>
  ),
};
export const WideSettingsScreen: Story = {
  name: '넓은 화면 · 설정',
  parameters: wide,
  render: () => (
    <Shell current="내 정보">
      <WideSettings />
    </Shell>
  ),
};
