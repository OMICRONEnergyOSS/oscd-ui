import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,g as n,n as r,t as i,v as a}from"./lit-B7Mc_02k.js";import{_ as o,f as s,h as c,n as l,r as u,t as d}from"./lit-element-BFvVAR9Z.js";import{t as f}from"./decorate-2OK4V6AF.js";import{_ as p,o as m,y as h}from"./menu-item-styles-DR40ZOas.js";import{n as g,t as _}from"./OscdMenu-CZOw9n6n.js";function v(e){let t=a(`--md-${e}-button`),r=a(`--md-${e}-icon-button`);return n`
    :host {
      /* Resolve inherited Material values before mapping the shared overrides. */
      --_primary-height: var(${t}-container-height, 40px);
      --_menu-height: var(${r}-container-height, 40px);
      --_primary-shape-start-start: var(
        ${t}-container-shape-start-start,
        var(${t}-container-shape, var(--md-sys-shape-corner-full, 9999px))
      );
      --_primary-shape-end-start: var(
        ${t}-container-shape-end-start,
        var(${t}-container-shape, var(--md-sys-shape-corner-full, 9999px))
      );
      --_menu-shape-start-end: var(
        ${r}-container-shape-start-end,
        var(
          ${r}-container-shape,
          var(--md-sys-shape-corner-full, 9999px)
        )
      );
      --_menu-shape-end-end: var(
        ${r}-container-shape-end-end,
        var(
          ${r}-container-shape,
          var(--md-sys-shape-corner-full, 9999px)
        )
      );
      --_menu-icon-size: var(${r}-icon-size, 24px);
    }

    split-primary-button {
      ${t}-container-height: var(
        --oscd-split-button-container-height,
        var(--_primary-height)
      );
      ${t}-container-shape-start-start: var(
        --oscd-split-button-container-shape,
        var(--_primary-shape-start-start)
      );
      ${t}-container-shape-end-start: var(
        --oscd-split-button-container-shape,
        var(--_primary-shape-end-start)
      );
      ${t}-container-shape-start-end: 0;
      ${t}-container-shape-end-end: 0;
    }

    split-menu-button {
      ${r}-container-height: var(
        --oscd-split-button-container-height,
        var(--_menu-height)
      );
      ${r}-container-shape-start-end: var(
        --oscd-split-button-container-shape,
        var(--_menu-shape-start-end)
      );
      ${r}-container-shape-end-end: var(
        --oscd-split-button-container-shape,
        var(--_menu-shape-end-end)
      );
      ${r}-icon-size: var(
        --oscd-split-button-menu-icon-size,
        var(--_menu-icon-size)
      );
      ${r}-container-shape-start-start: 0;
      ${r}-container-shape-end-start: 0;
    }
  `}var y,b,x;function S(){return(S=e((()=>{i(),y=n`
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
`,b=n`
  :host {
    --_split-button-outline-width: var(--md-outlined-button-outline-width, 1px);
  }

  split-menu-button {
    margin-inline-start: calc(-1 * var(--_split-button-outline-width));
  }
`,x=n`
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
`})))()}var C;function w(){return(w=e((()=>{i(),u(),p(),l(),g(),S(),C=class extends d(r){constructor(...e){super(...e),this.disabled=!1,this.primaryDisabled=!1,this.menuDisabled=!1,this.menuLabel=`Options`,this.menuOpen=!1,this.menuFocus=m.FIRST_ITEM,this.menuMinWidth=0,this.resizeObserver=new ResizeObserver(([e])=>{this.menuMinWidth=e.borderBoxSize[0].inlineSize})}static{this.scopedElements={"oscd-menu":_}}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this,{box:`border-box`})}disconnectedCallback(){this.resizeObserver.disconnect(),super.disconnectedCallback()}updated(e){(e.has(`disabled`)||e.has(`menuDisabled`))&&(this.disabled||this.menuDisabled)&&this.closeMenu()}handleAction(){this.disabled||this.primaryDisabled||(this.closeMenu(),this.dispatchEvent(new CustomEvent(`action`,{bubbles:!0,composed:!0})))}handleToggleMenu(){this.disabled||this.menuDisabled||(this.menuFocus=m.FIRST_ITEM,this.menuOpen=!this.menuOpen)}handleMenuKeydown(e){this.disabled||this.menuDisabled||e.key!==`ArrowDown`&&e.key!==`ArrowUp`||(e.preventDefault(),this.menuFocus=e.key===`ArrowUp`?m.LAST_ITEM:m.FIRST_ITEM,this.menuOpen=!0)}handleMenuClosing(){this.menuOpen=!1}closeMenu(){this.menuOpen=!1,this.menu?.close()}focus(){this.disabled||(this.primaryDisabled?this.menuDisabled||this.menuButton?.focus():this.primaryButton?.focus())}render(){return t`
      <split-primary-button
        part="primary-button"
        .disabled=${this.disabled||this.primaryDisabled}
        @click=${this.handleAction}
      >
        <slot name="icon" slot="icon"></slot>
        <slot></slot>
      </split-primary-button>
      <split-menu-button
        part="menu-button"
        .disabled=${this.disabled||this.menuDisabled}
        aria-label=${this.menuLabel}
        aria-haspopup="menu"
        aria-expanded=${this.menuOpen?`true`:`false`}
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
        style=${h({"--_split-button-width":`${this.menuMinWidth}px`})}
        .anchorElement=${this}
        positioning="popover"
        .open=${this.menuOpen}
        .defaultFocus=${this.menuFocus}
        @closing=${this.handleMenuClosing}
      >
        <slot name="menu-item"></slot>
      </oscd-menu>
    `}static{this.styles=y}},f([o({type:Boolean,reflect:!0})],C.prototype,`disabled`,void 0),f([o({type:Boolean,attribute:`primary-disabled`})],C.prototype,`primaryDisabled`,void 0),f([o({type:Boolean,attribute:`menu-disabled`})],C.prototype,`menuDisabled`,void 0),f([o({attribute:`menu-label`})],C.prototype,`menuLabel`,void 0),f([c()],C.prototype,`menuOpen`,void 0),f([c()],C.prototype,`menuFocus`,void 0),f([c()],C.prototype,`menuMinWidth`,void 0),f([s(`split-primary-button`)],C.prototype,`primaryButton`,void 0),f([s(`split-menu-button`)],C.prototype,`menuButton`,void 0),f([s(`oscd-menu`)],C.prototype,`menu`,void 0)})))()}export{b as a,S as i,w as n,v as o,x as r,C as t};