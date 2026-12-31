import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronLeftIcon, ChevronRightIcon } from '../../icons';
import { Pagination } from '.';
import { pageCells } from './page-cells';

const meta = {
  title: 'Pagination',
  component: Pagination.Root,
} satisfies Meta<typeof Pagination.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

interface PagesProps {
  page: number;
  last: number;
  size?: Pagination.RootProps['size'];
}

function Pages({ page, last, size }: PagesProps) {
  return (
    <Pagination.Root aria-label="쪽 이동" size={size}>
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Previous href={`#${page - 1}`} aria-label="이전 쪽" disabled={page === 1}>
            <ChevronLeftIcon />
          </Pagination.Previous>
        </Pagination.Item>
        {pageCells(page, last).map((cell) => (
          <Pagination.Item key={cell}>
            {typeof cell === 'number' ? (
              <Pagination.Link href={`#${cell}`} current={cell === page}>
                {cell}
              </Pagination.Link>
            ) : (
              <Pagination.Ellipsis />
            )}
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next href={`#${page + 1}`} aria-label="다음 쪽" disabled={page === last}>
            <ChevronRightIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>
  );
}

const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const block = { display: 'grid', gap: 6 };

export const SizesAndEnds: Story = {
  args: { 'aria-label': '쪽 이동' },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 32, padding: 16 }}>
      <div style={{ display: 'grid', gap: 16 }}>
        <div style={block}>
          <div style={name}>sm · 5 / 12</div>
          <Pages size="sm" page={5} last={12} />
        </div>
        <div style={block}>
          <div style={name}>sm · 1 / 12</div>
          <Pages size="sm" page={1} last={12} />
        </div>
        <div style={block}>
          <div style={name}>sm · 12 / 12</div>
          <Pages size="sm" page={12} last={12} />
        </div>
        <div style={block}>
          <div style={name}>Count only</div>
          <Pagination.Root aria-label="쪽 이동" size="sm">
            <Pagination.List>
              <Pagination.Item>
                <Pagination.Previous href="#4" aria-label="이전 쪽">
                  <ChevronLeftIcon />
                </Pagination.Previous>
              </Pagination.Item>
              <Pagination.Item aria-current="page" style={{ paddingInline: 12 }}>
                <span>
                  <strong>5</strong>{' '}
                  <span style={{ color: 'var(--ds-color-fg-subtle)' }}>/ 12</span>
                </span>
              </Pagination.Item>
              <Pagination.Item>
                <Pagination.Next href="#6" aria-label="다음 쪽">
                  <ChevronRightIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.List>
          </Pagination.Root>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 16 }}>
        <div style={block}>
          <div style={name}>md</div>
          <Pages page={3} last={5} />
        </div>
        <div style={block}>
          <div style={name}>lg</div>
          <Pages size="lg" page={3} last={5} />
        </div>
      </div>
    </div>
  ),
};
