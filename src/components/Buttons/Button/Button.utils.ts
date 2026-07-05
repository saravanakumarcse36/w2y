import type { ButtonSize, ButtonVariant } from './Button.types';

/**
 * Resolves the CSS Module class names for a given variant/size combination.
 * Kept as a pure function (no JSX, no hooks) so it's trivially unit-testable
 * and reusable outside the component if another element ever needs the same styling logic.
 *
 * @param styles - the CSS Modules object imported by the component
 * @param variant - visual style of the button
 * @param size - button size
 * @param fullWidth - whether the button should span its container
 */
export function resolveButtonClassNames(
  styles: Record<string, string>,
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
): string {
  return [
    styles.base,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    fullWidth ? styles.fullWidth : '',
  ]
    .filter(Boolean)
    .join(' ');
}
