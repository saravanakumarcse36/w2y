import { forwardRef } from 'react';

import { DEFAULT_BUTTON_SIZE, DEFAULT_BUTTON_VARIANT } from './Button.constants';
import styles from './Button.module.scss';
import type { ButtonProps } from './Button.types';
import { resolveButtonClassNames } from './Button.utils';

/**
 * Shared Button component — the single source of truth for button styling
 * across the app. Do not style ad-hoc buttons elsewhere; extend this component
 * (or its variants) instead, so visual changes only need to happen in one place.
 *
 * @example
 * <Button variant="secondary" isLoading={isSubmitting} onClick={handlePlaceOrder}>
 *   Place order
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = DEFAULT_BUTTON_VARIANT,
      size = DEFAULT_BUTTON_SIZE,
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      className,
      ...rest
    },
    ref,
  ) => {
    const classNames = [resolveButtonClassNames(styles, variant, size, fullWidth), className]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        className={classNames}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        {...rest}
      >
        {isLoading ? (
          <span role="status" aria-live="polite">
            Loading…
          </span>
        ) : (
          <>
            {leftIcon}
            {children}
            {rightIcon}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
