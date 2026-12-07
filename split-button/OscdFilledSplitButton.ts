import { OscdFilledButton } from '../button/OscdFilledButton.js';
import { OscdFilledIconButton } from '../iconbutton/OscdFilledIconButton.js';
import { SplitButton } from './internal/split-button.js';
import { filledStyles, variantStyles } from './internal/styles.js';

declare global {
  interface HTMLElementTagNameMap {
    'oscd-filled-split-button': OscdFilledSplitButton;
  }
}

/**
 * A filled primary action with a separate dropdown.
 *
 * @tagname oscd-filled-split-button
 * @slot - Primary button content.
 * @slot icon - Primary button icon.
 * @slot menu-icon - Decorative dropdown icon; defaults to a downward arrow.
 * @slot menu-item - Items displayed in the dropdown.
 * @csspart primary-button - Primary action button.
 * @csspart menu-button - Dropdown trigger button.
 * @csspart menu - Dropdown menu; accepts sizing constraints.
 * @cssprop --oscd-split-button-container-height - Height of both button halves; falls back to their respective Material tokens.
 * @cssprop --oscd-split-button-container-shape - Outer corner radius of both halves; falls back to their respective Material tokens.
 * @cssprop --oscd-split-button-menu-icon-size - Dropdown icon size; falls back to the Material icon-button token (24px).
 * @cssprop --oscd-split-button-divider-color - Inset divider color; defaults to a muted icon foreground. Set transparent to hide.
 * @fires action - Primary action requested; menu clicks do not emit this event.
 */
export class OscdFilledSplitButton extends SplitButton {
  static override scopedElements = {
    ...SplitButton.scopedElements,
    'split-primary-button': OscdFilledButton,
    'split-menu-button': OscdFilledIconButton,
  };

  static override styles = [
    SplitButton.styles,
    variantStyles('filled'),
    filledStyles,
  ];
}
