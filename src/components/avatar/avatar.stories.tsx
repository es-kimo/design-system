import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { UserIcon } from '../../icons';
import { Avatar } from '.';

const meta = { title: 'Avatar', component: Avatar.Root } satisfies Meta<typeof Avatar.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A flat drawing stands in for a photograph: nothing is fetched and nobody real is shown. */
function photo(back: string, figure: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${back}"/><circle cx="32" cy="26" r="11" fill="${figure}"/><ellipse cx="32" cy="64" rx="21" ry="19" fill="${figure}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
const photos = {
  서연: photo('#f3d9c4', '#8a5a44'),
  하준: photo('#cfe0d4', '#3f6b57'),
  지호: photo('#d5dcee', '#44557f'),
  민지: photo('#eed6dc', '#8a4a5e'),
};

/** The picture arrives a moment after the first paint: wait for it so the screenshot shows it. */
async function pictures({ canvasElement }: { canvasElement: HTMLElement }, count: number) {
  for (let tries = 0; tries < 200; tries += 1) {
    const images = [...canvasElement.querySelectorAll('img')];
    if (images.length === count && images.every((image) => image.complete)) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error(`Expected ${count} pictures`);
}

const sizes = ['sm', 'md', 'lg'] as const;
const name = { paddingTop: 14, color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const block = { display: 'grid', gap: 10, justifyItems: 'start' };
const row = { display: 'flex', alignItems: 'center', gap: 12 };
const profile = {
  '--ds-avatar-size': 'var(--ds-space-16)',
  '--ds-avatar-font-size': 'var(--ds-font-size-2xl)',
  '--ds-avatar-icon-size': 'var(--ds-size-icon-xl)',
} as React.CSSProperties;

/** With nothing written beside it the avatar carries the name itself. */
export const SizesAndContent: Story = {
  play: (context) => pictures(context, 4),
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 56, padding: '10px 24px 24px' }}>
      <div style={block}>
        <div style={name}>Picture</div>
        <div style={row}>
          {sizes.map((size) => (
            <Avatar.Root key={size} size={size}>
              <Avatar.Image src={photos.서연} alt="박서연" />
              <Avatar.Fallback>서연</Avatar.Fallback>
            </Avatar.Root>
          ))}
        </div>
        <div style={name}>Name</div>
        <div style={row}>
          {sizes.map((size) => (
            <Avatar.Root key={size} size={size}>
              <Avatar.Fallback role="img" aria-label="김민지">
                민지
              </Avatar.Fallback>
            </Avatar.Root>
          ))}
          <Avatar.Root>
            <Avatar.Fallback role="img" aria-label="Minji Kim">
              MK
            </Avatar.Fallback>
          </Avatar.Root>
        </div>
        <div style={name}>Icon</div>
        <div style={row}>
          {sizes.map((size) => (
            <Avatar.Root key={size} size={size}>
              <Avatar.Fallback>
                <UserIcon aria-label="이름 없는 멤버" />
              </Avatar.Fallback>
            </Avatar.Root>
          ))}
        </div>
      </div>
      <div style={block}>
        <div style={name}>Profile · 64</div>
        <div style={row}>
          <Avatar.Root style={profile}>
            <Avatar.Image src={photos.민지} alt="김민지" />
            <Avatar.Fallback>민지</Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root style={profile}>
            <Avatar.Fallback role="img" aria-label="김민지">
              민지
            </Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root style={profile}>
            <Avatar.Fallback>
              <UserIcon aria-label="이름 없는 멤버" />
            </Avatar.Fallback>
          </Avatar.Root>
        </div>
      </div>
    </div>
  ),
};

const members = [
  { name: '박서연', short: '서연', src: photos.서연 },
  { name: '이도윤', short: '도윤' },
  { name: '최하준', short: '하준', src: photos.하준 },
  { name: '한지호', short: '지호', src: photos.지호 },
  { name: '정유나', short: '유나' },
  { name: '김민지', short: '민지' },
];
const person: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--ds-space-3)',
  paddingBlock: 'var(--ds-space-3)',
  lineHeight: 'var(--ds-font-leading-normal)',
};
const title = {
  fontSize: 'var(--ds-font-size-lg)',
  fontWeight: 'var(--ds-font-weight-semibold)',
};
const note = { color: 'var(--ds-color-fg-subtle)', fontSize: 'var(--ds-font-size-xs)' };
const hidden: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
};

/** Beside a written name the avatar is decoration: an empty `alt`, a fallback nobody reads out. */
export const InRowsAndGroups: Story = {
  play: (context) => pictures(context, 5),
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 56, padding: '10px 24px 24px' }}>
      <div style={{ ...block, width: 280, justifyItems: 'stretch' }}>
        <div style={name}>In a row · 40</div>
        <div>
          <div style={person}>
            <Avatar.Root>
              <Avatar.Image src={photos.서연} alt="" />
              <Avatar.Fallback aria-hidden>서연</Avatar.Fallback>
            </Avatar.Root>
            <div>
              <div style={title}>박서연</div>
              <div style={note}>12월 28일에 보냈어요</div>
            </div>
          </div>
          <div style={person}>
            <Avatar.Root>
              <Avatar.Fallback aria-hidden>도윤</Avatar.Fallback>
            </Avatar.Root>
            <div>
              <div style={title}>이도윤</div>
              <div style={note}>아직 보내지 않았어요</div>
            </div>
          </div>
        </div>
      </div>
      <div style={block}>
        <div style={name}>Side by side · 32</div>
        <div style={{ display: 'flex', gap: 'var(--ds-space-1)' }}>
          {members.slice(0, 4).map(({ name, short, src }) => (
            <Avatar.Root key={name} size="sm">
              {src && <Avatar.Image src={src} alt={name} />}
              <Avatar.Fallback role="img" aria-label={name}>
                {short}
              </Avatar.Fallback>
            </Avatar.Root>
          ))}
          <Avatar.Root size="sm">
            <Avatar.Fallback>
              <span aria-hidden>+{members.length - 4}</span>
              <span style={hidden}>외 {members.length - 4}명</span>
            </Avatar.Fallback>
          </Avatar.Root>
        </div>
        <div style={name}>Beside a title · 48</div>
        <div style={row}>
          <Avatar.Root size="lg">
            <Avatar.Image src={photos.지호} alt="" />
            <Avatar.Fallback aria-hidden>지호</Avatar.Fallback>
          </Avatar.Root>
          <div
            style={{
              fontSize: 'var(--ds-font-size-2xl)',
              fontWeight: 'var(--ds-font-weight-bold)',
              letterSpacing: 'var(--ds-font-tracking-tight)',
            }}
          >
            한지호
          </div>
        </div>
      </div>
    </div>
  ),
};
