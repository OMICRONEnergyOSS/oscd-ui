import { OscdOutlinedButton } from '../button/OscdOutlinedButton.js';
import { OscdOutlinedIconButton } from '../iconbutton/OscdOutlinedIconButton.js';
import { SplitButton } from './internal/split-button.js';
import { outlinedStyles, variantStyles } from './internal/styles.js';

declare global {
  interface HTMLElementTagNameMap {
    'oscd-outlined-split-button': OscdOutlinedSplitButton;
  }
}

/**
 * An outlined primary action with a separate dropdown.
 *
 * @tagname oscd-outlined-split-button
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
 * @fires action - Primary action requested; menu clicks do not emit this event.
 */
export class OscdOutlinedSplitButton extends SplitButton {
  static override scopedElements = {
    ...SplitButton.scopedElements,
    'split-primary-button': OscdOutlinedButton,
    'split-menu-button': OscdOutlinedIconButton,
  };

  static override styles = [
    SplitButton.styles,
    variantStyles('outlined'),
    outlinedStyles,
  ];
}
