import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReceiptTextIcon, UploadIcon, XIcon } from '../../icons';
import { Button } from '../button';
import { Field } from '../field';
import { Progress } from '../progress';
import { FileUpload } from '.';

const meta = {
  title: 'FileUpload',
  component: FileUpload.Root,
  parameters: { screenshot: { width: 1200, height: 560 } },
} satisfies Meta<typeof FileUpload.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const conditions = 'JPG, PNG · 한 장에 5MB까지 · 3장까지';
const limits = { accept: 'image/jpeg,image/png', multiple: true, maxFiles: 3, maxSize: 5e6 };

const caption = {
  margin: '0 0 8px',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 'var(--ds-font-size-xs)',
} as const;

interface BoxProps {
  label: string;
  disabled?: boolean;
  error?: string;
}

function Box({ label, disabled, error }: BoxProps) {
  return (
    <Field.Root invalid={Boolean(error)}>
      <Field.Label>{label}</Field.Label>
      <FileUpload.Root {...limits} disabled={disabled}>
        <FileUpload.Dropzone>
          {({ dragging }) => (
            <>
              <UploadIcon />
              {dragging ? (
                <span>여기에 놓으세요</span>
              ) : (
                <span>
                  사진을 끌어다 놓거나 <strong>고르세요</strong>
                </span>
              )}
              <FileUpload.Hint>{conditions}</FileUpload.Hint>
            </>
          )}
        </FileUpload.Dropzone>
      </FileUpload.Root>
      {error && <Field.Error match>{error}</Field.Error>}
    </Field.Root>
  );
}

const files = [
  { name: '등산 입장권.jpg', status: 'done', size: '1.2MB' },
  { name: '점심 영수증.jpg', status: 'uploading', percent: 60 },
  { name: '주차 영수증.png', status: 'error' },
] as const;

/** Each row says where its own file is, and a failed one is tried again from its own row. */
function Files({ count = files.length }: { count?: number }) {
  return (
    <FileUpload.List aria-label="올린 사진">
      {files.slice(0, count).map((file) => (
        <FileUpload.Item key={file.name} status={file.status}>
          <FileUpload.ItemMedia>
            <ReceiptTextIcon />
          </FileUpload.ItemMedia>
          <FileUpload.ItemName>{file.name}</FileUpload.ItemName>
          <FileUpload.ItemMeta>
            {file.status === 'done' && file.size}
            {file.status === 'uploading' && (
              <>
                <Progress.Root size="sm" value={file.percent} aria-label={`${file.name} 올리는 중`}>
                  <Progress.Track>
                    <Progress.Indicator />
                  </Progress.Track>
                </Progress.Root>
                {file.percent}%
              </>
            )}
            {file.status === 'error' && '올리지 못했어요.'}
          </FileUpload.ItemMeta>
          {file.status === 'error' && (
            <Button.Root variant="soft" tone="neutral" size="sm">
              다시 올리기
            </Button.Root>
          )}
          <FileUpload.ItemRemove aria-label={`${file.name} 지우기`}>
            <XIcon />
          </FileUpload.ItemRemove>
        </FileUpload.Item>
      ))}
    </FileUpload.List>
  );
}

export const BoxButtonAndRows: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 32, padding: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        <Box label="영수증 사진" />
        <Box label="놓을 수 있을 때" />
        <Box label="영수증 사진" error="3장까지 올릴 수 있어요. 한 장을 지우고 다시 골라 주세요." />
        <Box label="Disabled" disabled />
      </div>
      <div style={{ display: 'flex', alignItems: 'start', gap: 48 }}>
        <div style={{ width: 480 }}>
          <p style={caption}>Done / Uploading / Error</p>
          <Files />
        </div>
        {/* A narrow screen has one button in place of the box. */}
        <div style={{ width: 358 }}>
          <p style={caption}>Narrow</p>
          <Field.Root>
            <Field.Label>영수증 사진 (선택)</Field.Label>
            <FileUpload.Root {...limits} count={2}>
              <FileUpload.Trigger render={<Button.Root variant="soft" tone="neutral" />}>
                <UploadIcon />
                영수증 사진 고르기
              </FileUpload.Trigger>
            </FileUpload.Root>
            <Field.Description>{conditions}</Field.Description>
          </Field.Root>
          <div style={{ marginTop: 8 }}>
            <Files count={2} />
          </div>
        </div>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    // Files held over the second box: it says so until they are dropped or taken away.
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File([], '영수증.jpg', { type: 'image/jpeg' }));
    canvas
      .getByRole('button', { name: /놓을 수 있을 때/ })
      .dispatchEvent(new DragEvent('dragenter', { bubbles: true, dataTransfer }));
    await canvas.findByText('여기에 놓으세요');
  },
};
