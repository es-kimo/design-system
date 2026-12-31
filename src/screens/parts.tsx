import { type ReactNode, useState } from 'react';
import { Button } from '../components/button';
import { Toast } from '../components/toast';
import { CheckIcon, HouseIcon, ReceiptTextIcon, UserIcon, UsersIcon } from '../icons';

/** A flat drawing stands in for a photograph: nothing is fetched and nobody real is shown. */
export function photo(back: string, figure: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${back}"/><circle cx="32" cy="26" r="11" fill="${figure}"/><ellipse cx="32" cy="64" rx="21" ry="19" fill="${figure}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Button.Root aria-label={label} variant="ghost" tone="neutral" className="screen-icon-button">
      {children}
    </Button.Root>
  );
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <CheckIcon />
        <Toast.Title />
      </Toast.Content>
    </Toast.Root>
  ));
}

/** Wraps a screen so anything in it can say what just happened. One toast at a time is enough. */
export function Toasts({ children }: { children: ReactNode }) {
  return (
    <Toast.Provider timeout={2400} limit={1}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className="screen-toasts">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

/**
 * A secondary action that answers twice: the button becomes its own result, and a toast says
 * who was told.
 */
export function Nudge({ children = '알려주기', toast }: { children?: ReactNode; toast: string }) {
  const { add } = Toast.useToastManager();
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <span className="screen-done" role="status">
        <CheckIcon />
        알렸어요
      </span>
    );
  }
  return (
    <Button.Root
      variant="soft"
      size="sm"
      onClick={() => {
        setDone(true);
        add({ title: toast });
      }}
    >
      {children}
    </Button.Root>
  );
}

const tabs = [
  { href: '#home', label: '홈', Icon: HouseIcon },
  { href: '#groups', label: '모임', Icon: UsersIcon },
  { href: '#history', label: '내역', Icon: ReceiptTextIcon },
  { href: '#me', label: '내 정보', Icon: UserIcon },
] as const;

/** Screens reached by tab keep the tab bar where the foot would be. */
export function BottomNav({ current }: { current: (typeof tabs)[number]['label'] }) {
  return (
    <nav aria-label="주 메뉴" className="screen-nav">
      {tabs.map(({ href, label, Icon }) => (
        <a key={href} href={href} aria-current={label === current ? 'page' : undefined}>
          <Icon />
          {label}
        </a>
      ))}
    </nav>
  );
}
