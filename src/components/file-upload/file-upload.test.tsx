import { expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { FileUpload } from '.';

function file(name: string, type: string, size = 1) {
  return new File([new Uint8Array(size)], name, { type });
}

function drop(target: Element, files: File[]) {
  const dataTransfer = new DataTransfer();
  for (const one of files) dataTransfer.items.add(one);
  for (const type of ['dragenter', 'dragover', 'drop']) {
    target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }));
  }
}

test('pressing the box, or Enter on it, opens the file picker', async () => {
  const { container } = await render(
    <FileUpload.Root>
      <FileUpload.Dropzone>Pick a photo</FileUpload.Dropzone>
    </FileUpload.Root>,
  );
  const opened = vi.fn((event: Event) => event.preventDefault());
  container.querySelector('input[type="file"]')?.addEventListener('click', opened);

  await page.getByRole('button', { name: 'Pick a photo' }).click();
  expect(opened).toHaveBeenCalledTimes(1);
  await userEvent.keyboard('{Enter}');
  expect(opened).toHaveBeenCalledTimes(2);
});

test('hands on the files that pass and turns the rest away with the reason', async () => {
  const onFilesAccepted = vi.fn();
  const onFilesRejected = vi.fn();
  await render(
    <FileUpload.Root
      accept="image/jpeg,.png"
      multiple
      maxFiles={3}
      count={1}
      maxSize={10}
      onFilesAccepted={onFilesAccepted}
      onFilesRejected={onFilesRejected}
    >
      <FileUpload.Dropzone>
        {({ dragging }) => (dragging ? 'Drop here' : 'Pick photos')}
      </FileUpload.Dropzone>
    </FileUpload.Root>,
  );
  const box = page.getByRole('button', { name: 'Pick photos' }).element();
  const [a, b, c] = [file('a.jpg', 'image/jpeg'), file('b.PNG', ''), file('c.jpg', 'image/jpeg')];
  const [pdf, heavy] = [file('d.pdf', 'application/pdf'), file('e.jpg', 'image/jpeg', 11)];

  const dataTransfer = new DataTransfer();
  dataTransfer.items.add(a);
  box.dispatchEvent(new DragEvent('dragenter', { bubbles: true, dataTransfer }));
  await expect
    .element(page.getByRole('button', { name: 'Drop here' }))
    .toHaveAttribute('data-dragging');

  drop(box, [a, pdf, heavy, b, c]);
  await expect.element(page.getByRole('button', { name: 'Pick photos' })).toBeVisible();
  expect(onFilesAccepted).toHaveBeenCalledWith([a, b]);
  expect(onFilesRejected).toHaveBeenCalledWith([
    { file: pdf, reason: 'type' },
    { file: heavy, reason: 'size' },
    { file: c, reason: 'count' },
  ]);
});

test('is named by the field label and its own text, and described by the help and the error', async () => {
  await render(
    <Field.Root invalid>
      <Field.Label>Receipts</Field.Label>
      <FileUpload.Root>
        <FileUpload.Dropzone>Pick photos</FileUpload.Dropzone>
      </FileUpload.Root>
      <Field.Description>Up to three.</Field.Description>
      <Field.Error match>Too many.</Field.Error>
    </Field.Root>,
  );
  const box = page.getByRole('button', { name: 'Receipts Pick photos' });
  await expect.element(box).toHaveAccessibleDescription('Up to three. Too many.');
  await expect.element(box).toHaveAttribute('data-invalid');
});
