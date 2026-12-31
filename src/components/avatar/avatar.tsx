import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './avatar.css';

export interface RootProps extends BaseAvatar.Root.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  return <BaseAvatar.Root data-size={size} {...props} className={cx('ds-avatar', className)} />;
}

/** Give `alt=""` when the name is written beside the avatar, and the name when it stands alone. */
export const Image = styled(BaseAvatar.Image, 'ds-avatar-image');

/**
 * Shown while there is no picture: the letters of the name (the usage picks them) or `UserIcon`.
 * Every person gets the same grey.
 */
export const Fallback = styled(BaseAvatar.Fallback, 'ds-avatar-fallback');
