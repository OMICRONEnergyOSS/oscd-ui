import {
  html,
  LitElement,
  type CSSResultGroup,
  type PropertyValues,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';

import { OscdMenu, FocusState } from '../../menu/OscdMenu.js';
import { styles } from './styles.js';

/** Shared interaction and layout; concrete variants register both button classes. */
export abstract class SplitButton extends ScopedElementsMixin(LitElement) {
  static scopedElements = {
    'oscd-menu': OscdMenu,
  };

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, attribute: 'primary-disabled' })
  primaryDisabled = false;

  @property({ type: Boolean, attribute: 'menu-disabled' })
  menuDisabled = false;

  @property({ attribute: 'menu-label' })
  menuLabel = 'Options';

  @state()
  private menuOpen = false;

  @state()
  private menuFocus: 'first-item' | 'last-item' = FocusState.FIRST_ITEM;

  @state()
  private menuMinWidth = 0;

  @query('split-primary-button')
  private primaryButton?: HTMLElement;

  @query('split-menu-button')
  private menuButton?: HTMLElement;

  @query('oscd-menu')
  private menu?: OscdMenu;

  private readonly resizeObserver = new ResizeObserver(([entry]) => {
    this.menuMinWidth = entry.borderBoxSize[0].inlineSize;
  });

  override connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver.observe(this, { box: 'border-box' });
  }

  override disconnectedCallback(): void {
    this.resizeObserver.disconnect();
    super.disconnectedCallback();
  }

  protected override updated(changed: PropertyValues): void {
    if (
      (changed.has('disabled') || changed.has('menuDisabled')) &&
      (this.disabled || this.menuDisabled)
    ) {
      this.closeMenu();
    }
  }

  private handleAction(): void {
    if (this.disabled || this.primaryDisabled) {
      return;
    }
    this.closeMenu();
    this.dispatchEvent(
      new CustomEvent('action', { bubbles: true, composed: true }),
    );
  }

  private handleToggleMenu(): void {
    if (this.disabled || this.menuDisabled) {
      return;
    }
    this.menuFocus = FocusState.FIRST_ITEM;
    this.menuOpen = !this.menuOpen;
  }

  private handleMenuKeydown(event: KeyboardEvent): void {
    if (
      this.disabled ||
      this.menuDisabled ||
      (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')
    ) {
      return;
    }
    event.preventDefault();
    this.menuFocus =
      event.key === 'ArrowUp' ? FocusState.LAST_ITEM : FocusState.FIRST_ITEM;
    this.menuOpen = true;
  }

  private handleMenuClosing(): void {
    this.menuOpen = false;
  }

  private closeMenu(): void {
    this.menuOpen = false;
    this.menu?.close();
  }

  override focus(): void {
    if (this.disabled) {
      return;
    }
    if (this.primaryDisabled) {
      if (!this.menuDisabled) {
        this.menuButton?.focus();
      }
      return;
    }
    this.primaryButton?.focus();
  }

  override render() {
    return html`
      <split-primary-button
        part="primary-button"
        .disabled=${this.disabled || this.primaryDisabled}
        @click=${this.handleAction}
      >
        <slot name="icon" slot="icon"></slot>
        <slot></slot>
      </split-primary-button>
      <split-menu-button
        part="menu-button"
        .disabled=${this.disabled || this.menuDisabled}
        aria-label=${this.menuLabel}
        aria-haspopup="menu"
        aria-expanded=${this.menuOpen ? 'true' : 'false'}
        @click=${this.handleToggleMenu}
        @keydown=${this.handleMenuKeydown}
      >
        <span class="menu-icon" inert aria-hidden="true">
          <slot name="menu-icon">
            <svg viewBox="0 -960 960 960">
              <path
                d="M480-360 280-560h400L480-360Z"
                fill="currentColor"
              ></path>
            </svg>
          </slot>
        </span>
      </split-menu-button>
      <oscd-menu
        part="menu"
        style=${styleMap({
          '--_split-button-width': `${this.menuMinWidth}px`,
        })}
        .anchorElement=${this}
        positioning="popover"
        .open=${this.menuOpen}
        .defaultFocus=${this.menuFocus}
        @closing=${this.handleMenuClosing}
      >
        <slot name="menu-item"></slot>
      </oscd-menu>
    `;
  }

  static override styles: CSSResultGroup = styles;
}
