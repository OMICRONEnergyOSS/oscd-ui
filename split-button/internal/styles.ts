import { css, unsafeCSS } from 'lit';

export const styles = css`
  :host {
    position: relative;
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
  }

  .menu-icon {
    display: inline-flex;
    --md-icon-size: 1em;
  }

  .menu-icon svg,
  .menu-icon ::slotted(*) {
    width: 100%;
    height: 100%;
    font-size: inherit;
  }

  oscd-menu {
    min-width: max(112px, var(--_split-button-width));
  }
`;

export function variantStyles(variant: 'outlined' | 'filled') {
  const button = unsafeCSS(`--md-${variant}-button`);
  const iconButton = unsafeCSS(`--md-${variant}-icon-button`);

  return css`
    :host {
      /* Resolve inherited Material values before mapping the shared overrides. */
      --_primary-height: var(${button}-container-height, 40px);
      --_menu-height: var(${iconButton}-container-height, 40px);
      --_primary-shape-start-start: var(
        ${button}-container-shape-start-start,
        var(${button}-container-shape, var(--md-sys-shape-corner-full, 9999px))
      );
      --_primary-shape-end-start: var(
        ${button}-container-shape-end-start,
        var(${button}-container-shape, var(--md-sys-shape-corner-full, 9999px))
      );
      --_menu-shape-start-end: var(
        ${iconButton}-container-shape-start-end,
        var(
          ${iconButton}-container-shape,
          var(--md-sys-shape-corner-full, 9999px)
        )
      );
      --_menu-shape-end-end: var(
        ${iconButton}-container-shape-end-end,
        var(
          ${iconButton}-container-shape,
          var(--md-sys-shape-corner-full, 9999px)
        )
      );
      --_menu-icon-size: var(${iconButton}-icon-size, 24px);
    }

    split-primary-button {
      ${button}-container-height: var(
        --oscd-split-button-container-height,
        var(--_primary-height)
      );
      ${button}-container-shape-start-start: var(
        --oscd-split-button-container-shape,
        var(--_primary-shape-start-start)
      );
      ${button}-container-shape-end-start: var(
        --oscd-split-button-container-shape,
        var(--_primary-shape-end-start)
      );
      ${button}-container-shape-start-end: 0;
      ${button}-container-shape-end-end: 0;
    }

    split-menu-button {
      ${iconButton}-container-height: var(
        --oscd-split-button-container-height,
        var(--_menu-height)
      );
      ${iconButton}-container-shape-start-end: var(
        --oscd-split-button-container-shape,
        var(--_menu-shape-start-end)
      );
      ${iconButton}-container-shape-end-end: var(
        --oscd-split-button-container-shape,
        var(--_menu-shape-end-end)
      );
      ${iconButton}-icon-size: var(
        --oscd-split-button-menu-icon-size,
        var(--_menu-icon-size)
      );
      ${iconButton}-container-shape-start-start: 0;
      ${iconButton}-container-shape-end-start: 0;
    }
  `;
}

export const outlinedStyles = css`
  :host {
    --_split-button-outline-width: var(--md-outlined-button-outline-width, 1px);
  }

  split-menu-button {
    margin-inline-start: calc(-1 * var(--_split-button-outline-width));
  }
`;

export const filledStyles = css`
  split-menu-button {
    position: relative;
    --_split-button-divider-foreground: var(
      --md-filled-icon-button-icon-color,
      var(--md-sys-color-on-primary, #fff)
    );
  }

  split-menu-button[disabled] {
    --_split-button-divider-foreground: var(
      --md-filled-icon-button-disabled-icon-color,
      var(--md-sys-color-on-surface, #1d1b20)
    );
  }

  split-menu-button::before {
    content: '';
    position: absolute;
    inset-block: 20%;
    inset-inline-start: 0;
    border-inline-start: 1px solid
      var(
        --oscd-split-button-divider-color,
        color-mix(
          in srgb,
          var(--_split-button-divider-foreground) 30%,
          transparent
        )
      );
    pointer-events: none;
    z-index: 1;
  }

  @media (forced-colors: active) {
    split-menu-button::before {
      border-color: var(--oscd-split-button-divider-color, ButtonText);
      /* Preserve explicit colors while defaulting to the system palette. */
      forced-color-adjust: none;
    }

    split-menu-button[disabled]::before {
      border-color: var(--oscd-split-button-divider-color, GrayText);
    }
  }
`;
