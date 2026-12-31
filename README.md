# Design System

Personal React design system: styled compound components on top of [Base UI](https://base-ui.com), design tokens, and icons.

```tsx
import '@es-kimo/design-system/styles.css';
import { Button, Dialog } from '@es-kimo/design-system';
import { XIcon } from '@es-kimo/design-system/icons';

<Dialog.Root>
  <Dialog.Trigger render={<Button.Root variant="soft" tone="neutral" />}>Open</Dialog.Trigger>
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
- **Look** — Korean-first and sized for phones: a white canvas divided by bands and hairlines instead of cards, near-neutral grays, one deep blue accent used sparingly, and tinted fills for anything that can be pressed. The brand lives only in the primitive tokens, so a product rebrands by overriding `--ds-color-blue-*` / `--ds-color-gray-*` (or the semantic `--ds-color-accent-*`), and reshapes with `--ds-radius-*` and `--ds-size-control-*`. `src/screens` shows how the components are put together into whole screens.
- **Font** — the stack starts with Pretendard but the package does not ship it. Load it yourself (e.g. `@fontsource-variable/pretendard`) or the system font is used.
- **Responsive** — components ship no breakpoints. Use the `size` prop or override `--ds-<component>-*` variables in your own media queries.

Development: `pnpm install`, `pnpm dev` (Storybook), `pnpm check`. Conventions live in [CLAUDE.md](./CLAUDE.md).
