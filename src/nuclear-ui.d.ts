declare module '@nuclearplayer/ui' {
  import type { ComponentPropsWithoutRef, FC, ReactNode } from 'react';

  type ButtonProps = ComponentPropsWithoutRef<'button'> & {
    variant?: 'default' | 'secondary';
    size?: 'default' | 'lg';
  };

  type BoxProps = ComponentPropsWithoutRef<'div'> & {
    variant?: 'primary' | 'secondary' | 'tertiary' | 'warning';
    shadow?: 'default' | 'none';
  };

  type EmptyStateProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
    title: string;
    description?: string;
  };

  type ScrollableAreaProps = {
    children: ReactNode;
    className?: string;
    viewportClassName?: string;
  };

  export const Box: FC<BoxProps>;
  export const EmptyState: FC<EmptyStateProps>;
  export const ScrollableArea: FC<ScrollableAreaProps>;
  export const Button: FC<ButtonProps>;
  export const formatTimeMillis: (totalMillis: number) => string;
}
