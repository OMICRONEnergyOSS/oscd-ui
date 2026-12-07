import { html, nothing, type CSSResultOrNative } from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { MenuItemEl } from '@omicronenergy/oscd-material-web-base/menu/internal/menuitem/menu-item.js';
import { styles } from '@omicronenergy/oscd-material-web-base/menu/internal/menuitem/menu-item-styles.js';
import {
  CloseReason,
  createDefaultCloseMenuEvent,
} from '@omicronenergy/oscd-material-web-base/menu/internal/controllers/shared.js';

import { OscdCheckbox } from '../checkbox/OscdCheckbox.js';
import { OscdFocusRing } from '../focus/OscdFocusRing.js';
import { OscdItem } from '../labs/item/OscdItem.js';
import { OscdRipple } from '../ripple/OscdRipple.js';

declare global {
  interface HTMLElementTagNameMap {
    'oscd-menu-checkbox-item': OscdMenuCheckboxItem;
  }
}

/**
 * A checkable menu item. The `change` event fires when the user toggles it.
 * Set `keep-open` to allow multiple changes without closing the menu.
 */
export class OscdMenuCheckboxItem extends ScopedElementsMixin(MenuItemEl) {
  static scopedElements = {
    'md-ripple': OscdRipple,
    'md-item': OscdItem,
    'md-focus-ring': OscdFocusRing,
    'oscd-checkbox': OscdCheckbox,
  };

  @property({ type: Boolean })
  checked = false;

  private handleClick(): void {
    if (this.disabled) {
      return;
    }

    this.toggleChecked();
    if (!this.keepOpen) {
      this.dispatchEvent(
        createDefaultCloseMenuEvent(this, {
          kind: CloseReason.CLICK_SELECTION,
        }),
      );
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.dispatchEvent(
        createDefaultCloseMenuEvent(this, {
          kind: CloseReason.KEYDOWN,
          key: 'Escape',
        }),
      );
      return;
    }
    if (
      this.disabled ||
      event.repeat ||
      (event.key !== ' ' && event.key !== 'Enter')
    ) {
      return;
    }

    event.preventDefault();
    this.toggleChecked();
    if (!this.keepOpen) {
      this.dispatchEvent(
        createDefaultCloseMenuEvent(this, {
          kind: CloseReason.KEYDOWN,
          key: event.code,
        }),
      );
    }
  }

  private toggleChecked(): void {
    this.checked = !this.checked;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  override click(): void {
    this.listItemRoot?.click();
  }

  protected override render() {
    return this.renderListItem(html`
      <md-item>
        <div slot="container">
          ${this.renderRipple()} ${this.renderFocusRing()}
        </div>
        <span slot="start" inert aria-hidden="true">
          <oscd-checkbox
            .checked=${this.checked}
            ?disabled=${this.disabled}
          ></oscd-checkbox>
        </span>
        <slot name="end" slot="end"></slot>
        ${this.renderBody()}
      </md-item>
    `);
  }

  protected override renderListItem(content: unknown) {
    return html`
      <li
        id="item"
        tabindex=${this.disabled ? -1 : 0}
        role="menuitemcheckbox"
        aria-label=${this.ariaLabel || nothing}
        aria-checked=${this.checked ? 'true' : 'false'}
        aria-disabled=${this.disabled ? 'true' : nothing}
        class="list-item ${classMap(this.getRenderClasses())}"
        @click=${this.handleClick}
        @keydown=${this.handleKeydown}
      >
        ${content}
      </li>
    `;
  }

  static override styles: CSSResultOrNative[] = [styles];
}
