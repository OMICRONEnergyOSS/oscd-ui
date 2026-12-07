import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,t as r}from"./lit-B7Mc_02k.js";import{n as i,t as a}from"./scopedWcDecorator-CKli5qT4.js";import{n as o,t as s}from"./OscdFilledButton-C-QXx88r.js";import{o as c,s as l}from"./OscdItem-CX7U7oDU.js";import{_ as u,y as d}from"./menu-item-styles-DSEFQtCx.js";import{n as f,t as p}from"./OscdMenuItem-DPU0Hb9c.js";import{n as m,t as h}from"./OscdFilledIconButton-DCVwQrLr.js";import{n as g,t as _}from"./OscdMenuCheckboxItem-hwB2Ab7s.js";import{i as v,n as y,o as b,r as x,t as S}from"./split-button-BivWsF59.js";var C;function w(){return(w=e((()=>{o(),m(),y(),v(),C=class extends S{static{this.scopedElements={...S.scopedElements,"split-primary-button":s,"split-menu-button":h}}static{this.styles=[S.styles,b(`filled`),x]}}})))()}var T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{r(),u(),l(),g(),f(),a(),w(),{action:T}=__STORYBOOK_MODULE_ACTIONS__,{useArgs:E}=__STORYBOOK_MODULE_PREVIEW_API__,D={title:`Buttons / Filled Split Button`,tags:[`autodocs`],decorators:[i],parameters:{layout:`centered`,scopedElements:{"oscd-filled-split-button":C,"oscd-menu-checkbox-item":_,"oscd-menu-item":p,"oscd-icon":c}},args:{disabled:!1,primaryDisabled:!1,menuDisabled:!1,menuLabel:`Choose options`,menuIcon:``,"--oscd-split-button-container-height":``,"--oscd-split-button-container-shape":``,"--oscd-split-button-menu-icon-size":``,"--oscd-split-button-divider-color":``,checkableItemOne:!0,checkableItemTwo:!1},argTypes:{disabled:{control:`boolean`},primaryDisabled:{control:`boolean`},menuDisabled:{control:`boolean`},menuLabel:{control:`text`},menuIcon:{control:`text`},"--oscd-split-button-container-height":{control:`text`},"--oscd-split-button-container-shape":{control:`text`},"--oscd-split-button-menu-icon-size":{control:`text`},"--oscd-split-button-divider-color":{control:`text`},checkableItemOne:{control:`boolean`},checkableItemTwo:{control:`boolean`}}},O={render:e=>{let[r,i]=E(),a=(e,t)=>{if(t.currentTarget instanceof _){let{checked:n}=t.currentTarget;i({[e]:n}),T(`checkable item changed`)({item:e,checked:n})}};return n`
      <oscd-filled-split-button
        style=${d({"--oscd-split-button-container-height":e[`--oscd-split-button-container-height`]||void 0,"--oscd-split-button-container-shape":e[`--oscd-split-button-container-shape`]||void 0,"--oscd-split-button-menu-icon-size":e[`--oscd-split-button-menu-icon-size`]||void 0,"--oscd-split-button-divider-color":e[`--oscd-split-button-divider-color`]||void 0})}
        .disabled=${e.disabled}
        .primaryDisabled=${e.primaryDisabled}
        .menuDisabled=${e.menuDisabled}
        .menuLabel=${e.menuLabel}
        @action=${()=>T(`primary action`)(`clicked`)}
      >
        <oscd-icon slot="icon">check</oscd-icon>
        Run action
        ${e.menuIcon?n`<oscd-icon slot="menu-icon">${e.menuIcon}</oscd-icon>`:t}
        <oscd-menu-checkbox-item
          slot="menu-item"
          keep-open
          .checked=${e.checkableItemOne}
          @change=${e=>a(`checkableItemOne`,e)}
        >
          <span slot="headline">Checkable Item 1</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-checkbox-item
          slot="menu-item"
          keep-open
          .checked=${e.checkableItemTwo}
          @change=${e=>a(`checkableItemTwo`,e)}
        >
          <span slot="headline">Checkable Item 2</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-item
          slot="menu-item"
          @click=${()=>T(`Non-Checkable Item`)(`clicked`)}
        >
          <span slot="headline">Non-Checkable Item</span>
        </oscd-menu-item>
      </oscd-filled-split-button>
    `}},k={...O,args:{primaryDisabled:!0}},A={...O,args:{disabled:!0}},j={...O,args:{menuIcon:`more_vert`,"--oscd-split-button-container-height":`48px`,"--oscd-split-button-container-shape":`12px`,"--oscd-split-button-menu-icon-size":`20px`}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [_, updateArgs] = useArgs();
    const handleChange = (name: string, event: Event) => {
      if (event.currentTarget instanceof OscdMenuCheckboxItem) {
        const {
          checked
        } = event.currentTarget;
        updateArgs({
          [name]: checked
        });
        action('checkable item changed')({
          item: name,
          checked
        });
      }
    };
    return html\`
      <oscd-filled-split-button
        style=\${styleMap({
      '--oscd-split-button-container-height': args['--oscd-split-button-container-height'] || undefined,
      '--oscd-split-button-container-shape': args['--oscd-split-button-container-shape'] || undefined,
      '--oscd-split-button-menu-icon-size': args['--oscd-split-button-menu-icon-size'] || undefined,
      '--oscd-split-button-divider-color': args['--oscd-split-button-divider-color'] || undefined
    })}
        .disabled=\${args['disabled']}
        .primaryDisabled=\${args['primaryDisabled']}
        .menuDisabled=\${args['menuDisabled']}
        .menuLabel=\${args['menuLabel']}
        @action=\${() => action('primary action')('clicked')}
      >
        <oscd-icon slot="icon">check</oscd-icon>
        Run action
        \${args['menuIcon'] ? html\`<oscd-icon slot="menu-icon">\${args['menuIcon']}</oscd-icon>\` : nothing}
        <oscd-menu-checkbox-item
          slot="menu-item"
          keep-open
          .checked=\${args['checkableItemOne']}
          @change=\${(event: Event) => handleChange('checkableItemOne', event)}
        >
          <span slot="headline">Checkable Item 1</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-checkbox-item
          slot="menu-item"
          keep-open
          .checked=\${args['checkableItemTwo']}
          @change=\${(event: Event) => handleChange('checkableItemTwo', event)}
        >
          <span slot="headline">Checkable Item 2</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-item
          slot="menu-item"
          @click=\${() => action('Non-Checkable Item')('clicked')}
        >
          <span slot="headline">Non-Checkable Item</span>
        </oscd-menu-item>
      </oscd-filled-split-button>
    \`;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    primaryDisabled: true
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    disabled: true
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    menuIcon: 'more_vert',
    '--oscd-split-button-container-height': '48px',
    '--oscd-split-button-container-shape': '12px',
    '--oscd-split-button-menu-icon-size': '20px'
  }
}`,...j.parameters?.docs?.source}}},M=[`Default`,`PrimaryDisabled`,`Disabled`,`Customized`]})))()}N();export{j as Customized,O as Default,A as Disabled,k as PrimaryDisabled,M as __namedExportsOrder,D as default};