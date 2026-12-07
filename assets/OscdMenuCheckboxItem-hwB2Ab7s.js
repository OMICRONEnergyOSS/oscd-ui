import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,t as r}from"./lit-B7Mc_02k.js";import{_ as i,n as a,r as o,t as s}from"./lit-element-BFvVAR9Z.js";import{t as c}from"./decorate-2OK4V6AF.js";import{i as l,r as u}from"./delegate-Dota4O8m.js";import{m as d,p as f,v as p,y as m}from"./form-submitter-Dx38_BXT.js";import{n as h,t as g}from"./OscdItem-CX7U7oDU.js";import{a as _,f as v,n as y,p as b,t as x}from"./menu-item-styles-DSEFQtCx.js";import{i as S,r as C}from"./OscdMenuItem-DPU0Hb9c.js";import{n as w,t as T}from"./OscdCheckbox-BB2ntxjB.js";var E;function D(){return(D=e((()=>{r(),o(),u(),a(),S(),x(),b(),w(),m(),h(),d(),E=class extends s(C){constructor(...e){super(...e),this.checked=!1}static{this.scopedElements={"md-ripple":f,"md-item":g,"md-focus-ring":p,"oscd-checkbox":T}}handleClick(){this.disabled||(this.toggleChecked(),this.keepOpen||this.dispatchEvent(v(this,{kind:_.CLICK_SELECTION})))}handleKeydown(e){e.key===`Escape`?(e.preventDefault(),this.dispatchEvent(v(this,{kind:_.KEYDOWN,key:`Escape`}))):this.disabled||e.repeat||e.key!==` `&&e.key!==`Enter`||(e.preventDefault(),this.toggleChecked(),this.keepOpen||this.dispatchEvent(v(this,{kind:_.KEYDOWN,key:e.code})))}toggleChecked(){this.checked=!this.checked,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}click(){this.listItemRoot?.click()}render(){return this.renderListItem(n`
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
    `)}renderListItem(e){return n`
      <li
        id="item"
        tabindex=${this.disabled?-1:0}
        role="menuitemcheckbox"
        aria-label=${this.ariaLabel||t}
        aria-checked=${this.checked?`true`:`false`}
        aria-disabled=${this.disabled?`true`:t}
        class="list-item ${l(this.getRenderClasses())}"
        @click=${this.handleClick}
        @keydown=${this.handleKeydown}
      >
        ${e}
      </li>
    `}static{this.styles=[y]}},c([i({type:Boolean})],E.prototype,`checked`,void 0)})))()}export{D as n,E as t};