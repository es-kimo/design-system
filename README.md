# Design System

Personal React design system: styled compound components on top of [Base UI](https://base-ui.com), design tokens, and icons.

```bash
pnpm add @es-kimo/design-system
```

React 19 is a peer dependency.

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

## Building screens

How the components are put together into a screen (head, body and foot; bands and hairlines instead of cards; the same screen on a wide one) is written down in [SCREENS.md](./SCREENS.md): the rules as a table, a skeleton for each kind of screen, and the layout CSS the skeletons use.

- **Coding agents**: read `SCREENS.md` before building or changing a screen. After install it is at `node_modules/@es-kimo/design-system/dist/SCREENS.md` (also exported as `@es-kimo/design-system/SCREENS.md`).
- **People**: open the `Grammar` stories in Storybook. They show the same rules as numbers on example screens.

The file is generated from `src/screens/grammar.ts`; do not edit it by hand.

## Notes

- **Theming** — everything is a CSS variable in `@layer ds.*`, so plain CSS overrides always win. Follows the OS color scheme by default; force one with `color-scheme: light | dark` on any element.
- **Look** — Korean-first and sized for phones: a white canvas divided by bands and hairlines instead of cards, near-neutral grays, one deep blue accent used sparingly, and tinted fills for anything that can be pressed. The brand lives only in the primitive tokens, so a product rebrands by overriding `--ds-color-blue-*` / `--ds-color-gray-*` (or the semantic `--ds-color-accent-*`), and reshapes with `--ds-radius-*` and `--ds-size-control-*`. `src/screens` shows how the components are put together into whole screens.
- **Font** — the stack starts with Pretendard but the package does not ship it. Load it yourself (e.g. `@fontsource-variable/pretendard`) or the system font is used.
- **Responsive** — components ship no breakpoints. Use the `size` prop or override `--ds-<component>-*` variables in your own media queries.

Development (Node 22.18 or later): `pnpm install`, `pnpm dev` (Storybook), `pnpm check`. Conventions live in [CLAUDE.md](./CLAUDE.md).

Releasing: set `version` in `package.json`, merge, then publish a GitHub release tagged `v<version>`; the `Publish` workflow runs `pnpm check` and sends it to npm. The release notes are the changelog. npm trusts the workflow (trusted publishing), so no token is stored; only the first version of a new package needs an `NPM_TOKEN` repository secret, which is deleted afterwards.

[MIT](./LICENSE)
