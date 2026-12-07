import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,n as r,t as i}from"./lit-B7Mc_02k.js";import{o as a,s as o,u as s}from"./iframe-DYGk9yjT.js";import{_ as c,a as l,f as u,n as d,r as f,s as p,t as m}from"./lit-element-BFvVAR9Z.js";import{i as h,n as g,o as _,r as v,s as y,t as b}from"./delegate-Dota4O8m.js";import{m as x,p as S,v as C,y as w}from"./form-submitter-Dx38_BXT.js";import{n as T,t as E}from"./OscdItem-CX7U7oDU.js";import{i as D,n as O,r as k,t as A}from"./menu-item-styles-DSEFQtCx.js";var j,M;function N(){return(N=e((()=>{y(),i(),f(),v(),a(),b(),D(),j=g(r),M=class extends j{constructor(){super(...arguments),this.disabled=!1,this.type=`menuitem`,this.href=``,this.target=``,this.keepOpen=!1,this.selected=!1,this.menuItemController=new k(this,{getHeadlineElements:()=>this.headlineElements,getSupportingTextElements:()=>this.supportingTextElements,getDefaultElements:()=>this.defaultElements,getInteractiveElement:()=>this.listItemRoot})}get typeaheadText(){return this.menuItemController.typeaheadText}set typeaheadText(e){this.menuItemController.setTypeaheadText(e)}render(){return this.renderListItem(n`
      <md-item>
        <div slot="container">
          ${this.renderRipple()} ${this.renderFocusRing()}
        </div>
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
        ${this.renderBody()}
      </md-item>
    `)}renderListItem(e){let n=this.type===`link`,r;switch(this.menuItemController.tagName){case`a`:r=o`a`;break;case`button`:r=o`button`;break;default:case`li`:r=o`li`}let i=n&&this.target?this.target:t;return s`
      <${r}
        id="item"
        tabindex=${this.disabled&&!n?-1:0}
        role=${this.menuItemController.role}
        aria-label=${this.ariaLabel||t}
        aria-selected=${this.ariaSelected||t}
        aria-checked=${this.ariaChecked||t}
        aria-expanded=${this.ariaExpanded||t}
        aria-haspopup=${this.ariaHasPopup||t}
        class="list-item ${h(this.getRenderClasses())}"
        href=${this.href||t}
        target=${i}
        @click=${this.menuItemController.onClick}
        @keydown=${this.menuItemController.onKeydown}
      >${e}</${r}>
    `}renderRipple(){return n` <md-ripple
      part="ripple"
      for="item"
      ?disabled=${this.disabled}></md-ripple>`}renderFocusRing(){return n` <md-focus-ring
      part="focus-ring"
      for="item"
      inward></md-focus-ring>`}getRenderClasses(){return{disabled:this.disabled,selected:this.selected}}renderBody(){return n`
      <slot></slot>
      <slot name="overline" slot="overline"></slot>
      <slot name="headline" slot="headline"></slot>
      <slot name="supporting-text" slot="supporting-text"></slot>
      <slot
        name="trailing-supporting-text"
        slot="trailing-supporting-text"></slot>
    `}focus(){this.listItemRoot?.focus()}},M.shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0},_([c({type:Boolean,reflect:!0})],M.prototype,`disabled`,void 0),_([c()],M.prototype,`type`,void 0),_([c()],M.prototype,`href`,void 0),_([c()],M.prototype,`target`,void 0),_([c({type:Boolean,attribute:`keep-open`})],M.prototype,`keepOpen`,void 0),_([c({type:Boolean})],M.prototype,`selected`,void 0),_([u(`.list-item`)],M.prototype,`listItemRoot`,void 0),_([p({slot:`headline`})],M.prototype,`headlineElements`,void 0),_([p({slot:`supporting-text`})],M.prototype,`supportingTextElements`,void 0),_([l({slot:``})],M.prototype,`defaultElements`,void 0),_([c({attribute:`typeahead-text`})],M.prototype,`typeaheadText`,null)})))()}var P;function F(){return(F=e((()=>{x(),T(),w(),N(),A(),d(),P=class extends m(M){static{this.scopedElements={"md-ripple":S,"md-item":E,"md-focus-ring":C}}static{this.styles=[O]}}})))()}export{N as i,F as n,M as r,P as t};