import { setProjectAnnotations } from '@storybook/react-vite';
import { afterAll, beforeAll } from 'vitest';
import { userEvent } from 'vitest/browser';
import preview from '../.storybook/preview';

const annotations = setProjectAnnotations([preview]);
beforeAll(annotations.beforeAll);

// Every file runs in the same page, and the pointer stays where the last click left it. Parked
// in the corner, it cannot leave a control of the next file's screenshots looking hovered.
afterAll(async () => {
  await userEvent.hover(document.documentElement, { position: { x: 0, y: 0 } });
});
