# Design System

Personal React design system: styled compound components on top of [Base UI](https://base-ui.com), design tokens, and icons.

```tsx
import '@es-kimo/design-system/styles.css';
import { Button, Dialog } from '@es-kimo/design-system';
import { XIcon } from '@es-kimo/design-system/icons';

<Dialog.Root>
  <Dialog.Trigger render={<Button.Root variant="outline" tone="neutral" />}>Open</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Backdrop />
    <Dialog.Popup>
      <Dialog.Title>Title</Dialog.Title>
      <Dialog.Close render={<Button.Root variant="ghost" tone="neutral" aria-label="Close" />}>
        <XIcon />
      </Dialog.Close>
    </Dialog.Popup>
  </Dialog.Portal>
</Dialog.Root>;
```

- **Theming** — everything is a CSS variable in `@layer ds.*`, so plain CSS overrides always win. Follows the OS color scheme by default; force one with `color-scheme: light | dark` on any element.
- **Look** — the visual language of [dayuse](https://dayuse.kr), generalized: slate neutrals, one blue accent, flat bordered surfaces. The brand lives only in the primitive tokens, so another project rebrands by overriding `--ds-color-blue-*` / `--ds-color-gray-*` (or the semantic `--ds-color-accent-*`). Shape and size defaults are deliberately moderate; a product that wants rounder or touch-sized controls overrides `--ds-radius-*` and `--ds-size-control-*`.
- **Font** — the stack starts with Pretendard but the package does not ship it. Load it yourself (e.g. `@fontsource-variable/pretendard`) or the system font is used.
- **Responsive** — components ship no breakpoints. Use the `size` prop or override `--ds-<component>-*` variables in your own media queries.

Development: `pnpm install`, `pnpm dev` (Storybook), `pnpm check`. Conventions live in [CLAUDE.md](./CLAUDE.md).
