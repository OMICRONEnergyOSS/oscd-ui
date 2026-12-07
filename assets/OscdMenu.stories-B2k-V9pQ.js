import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,t as n}from"./lit-B7Mc_02k.js";import{n as r,t as i}from"./scopedWcDecorator-CKli5qT4.js";import{n as a,t as o}from"./OscdFilledButton-C-QXx88r.js";import{t as s}from"./oscd-filled-button-BS91Pxr6.js";import{o as c,s as l}from"./OscdItem-CX7U7oDU.js";import{n as u,t as d}from"./oscd-menu-item-oiwPXMFg.js";import{n as f,t as p}from"./OscdListItem-anibil_b.js";import{t as m}from"./oscd-list-item-DbZQzxsx.js";import{n as h,t as g}from"./OscdMenuItem-DPU0Hb9c.js";import{n as _,t as v}from"./OscdMenu-CqmreydG.js";import{t as y}from"./oscd-menu-CN4LAc1X.js";import{n as b,t as x}from"./OscdMenuCheckboxItem-hwB2Ab7s.js";function S(){return(S=e((()=>{b(),customElements.define(`oscd-menu-checkbox-item`,x)})))()}var C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),y(),d(),S(),m(),u(),s(),_(),h(),b(),f(),l(),a(),i(),{useArgs:C}=__STORYBOOK_MODULE_PREVIEW_API__,{action:w}=__STORYBOOK_MODULE_ACTIONS__,T={title:`Menus / Menu`,tags:[`autodocs`],decorators:[r],parameters:{layout:`centered`,scopedElements:{"oscd-menu":v,"oscd-menu-item":g,"oscd-menu-checkbox-item":x,"oscd-list-item":p,"oscd-icon":c,"oscd-filled-button":o}},argTypes:{open:{control:{type:`boolean`}}}},E={args:{open:!1},render:e=>{let[n,r]=C();return t`
      <div style="position: relative;">
        <oscd-filled-button
          id="menu-button"
          @click=${()=>r({open:!e.open})}
        >
          Open Menu
        </oscd-filled-button>
        <oscd-menu
          anchor="menu-button"
          ?open=${e.open}
          @closed=${()=>r({open:!1})}
        >
          <oscd-menu-item>Option 1</oscd-menu-item>
          <oscd-menu-item>Option 2</oscd-menu-item>
          <oscd-menu-item>Option 3</oscd-menu-item>
          <oscd-menu-item>Option 4</oscd-menu-item>
          <oscd-menu-item>Option 5</oscd-menu-item>
        </oscd-menu>
      </div>
    `}},D={args:{open:!1},render:e=>{let[n,r]=C();return t`
      <div style="position: relative;">
        <oscd-filled-button
          id="ctx-anchor-1"
          @click=${()=>r({open:!e.open})}
        >
          Open Context Menu
        </oscd-filled-button>
        <oscd-menu
          anchor="ctx-anchor-1"
          ?open=${e.open}
          @closed=${()=>r({open:!1})}
        >
          <oscd-list-item type="text">
            <oscd-icon slot="start">developer_board</oscd-icon>
            <div slot="headline">Headline</div>
            <div slot="supporting-text">non-interactive Item</div>
          </oscd-list-item>

          <li divider role="separator"></li>

          <oscd-menu-item @click=${()=>w(`rotate`)(`clicked`)}>
            <oscd-icon slot="start">rotate_right</oscd-icon>
            <div slot="headline">Menu Item 1</div>
          </oscd-menu-item>

          <oscd-menu-item @click=${()=>w(`flip`)(`clicked`)}>
            <oscd-icon slot="start">flip</oscd-icon>
            <div slot="headline">Menu Item 2</div>
          </oscd-menu-item>

          <oscd-menu-item @click=${()=>w(`delete`)(`clicked`)}>
            <oscd-icon slot="start">delete</oscd-icon>
            <div slot="headline">Menu Item 3</div>
          </oscd-menu-item>
        </oscd-menu>
      </div>
    `}},O={args:{open:!1,checkableItemOne:!0,checkableItemTwo:!1},render:e=>{let[n,r]=C(),i=(e,t)=>{t.currentTarget instanceof x&&(r({[e]:t.currentTarget.checked}),w(`checkable item changed`)({item:e,checked:t.currentTarget.checked}))};return t`
      <div style="position: relative;">
        <oscd-filled-button
          id="checks-anchor"
          @click=${()=>r({open:!e.open})}
        >
          Choose checks
        </oscd-filled-button>
        <oscd-menu
          anchor="checks-anchor"
          ?open=${e.open}
          @closed=${()=>r({open:!1})}
        >
          <oscd-menu-checkbox-item
            keep-open
            .checked=${e.checkableItemOne}
            @change=${e=>i(`checkableItemOne`,e)}
          >
            <span slot="headline">Checkable Item 1</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-checkbox-item
            keep-open
            .checked=${e.checkableItemTwo}
            @change=${e=>i(`checkableItemTwo`,e)}
          >
            <span slot="headline">Checkable Item 2</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-item
            @click=${()=>w(`Non-Checkable Item`)(`clicked`)}
          >
            <span slot="headline">Non-Checkable Item</span>
          </oscd-menu-item>
        </oscd-menu>
      </div>
    `}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  },
  render: argz => {
    const [_, updateArgs] = useArgs();
    return html\`
      <div style="position: relative;">
        <oscd-filled-button
          id="menu-button"
          @click=\${() => updateArgs({
      open: !argz['open']
    })}
        >
          Open Menu
        </oscd-filled-button>
        <oscd-menu
          anchor="menu-button"
          ?open=\${argz['open']}
          @closed=\${() => updateArgs({
      open: false
    })}
        >
          <oscd-menu-item>Option 1</oscd-menu-item>
          <oscd-menu-item>Option 2</oscd-menu-item>
          <oscd-menu-item>Option 3</oscd-menu-item>
          <oscd-menu-item>Option 4</oscd-menu-item>
          <oscd-menu-item>Option 5</oscd-menu-item>
        </oscd-menu>
      </div>
    \`;
  }
}`,...E.parameters?.docs?.source},description:{story:`Default menu with interactive items and a button anchor.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  },
  render: argz => {
    const [_, updateArgs] = useArgs();
    return html\`
      <div style="position: relative;">
        <oscd-filled-button
          id="ctx-anchor-1"
          @click=\${() => updateArgs({
      open: !argz['open']
    })}
        >
          Open Context Menu
        </oscd-filled-button>
        <oscd-menu
          anchor="ctx-anchor-1"
          ?open=\${argz['open']}
          @closed=\${() => updateArgs({
      open: false
    })}
        >
          <oscd-list-item type="text">
            <oscd-icon slot="start">developer_board</oscd-icon>
            <div slot="headline">Headline</div>
            <div slot="supporting-text">non-interactive Item</div>
          </oscd-list-item>

          <li divider role="separator"></li>

          <oscd-menu-item @click=\${() => action('rotate')('clicked')}>
            <oscd-icon slot="start">rotate_right</oscd-icon>
            <div slot="headline">Menu Item 1</div>
          </oscd-menu-item>

          <oscd-menu-item @click=\${() => action('flip')('clicked')}>
            <oscd-icon slot="start">flip</oscd-icon>
            <div slot="headline">Menu Item 2</div>
          </oscd-menu-item>

          <oscd-menu-item @click=\${() => action('delete')('clicked')}>
            <oscd-icon slot="start">delete</oscd-icon>
            <div slot="headline">Menu Item 3</div>
          </oscd-menu-item>
        </oscd-menu>
      </div>
    \`;
  }
}`,...D.parameters?.docs?.source},description:{story:`Menu consisting of oscd-list-items (non-interactive items which serve as group
headings) and standards oscd-menu-items.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    checkableItemOne: true,
    checkableItemTwo: false
  },
  render: argz => {
    const [_, updateArgs] = useArgs();
    const updateChecked = (name: string, event: Event) => {
      if (event.currentTarget instanceof OscdMenuCheckboxItem) {
        updateArgs({
          [name]: event.currentTarget.checked
        });
        action('checkable item changed')({
          item: name,
          checked: event.currentTarget.checked
        });
      }
    };
    return html\`
      <div style="position: relative;">
        <oscd-filled-button
          id="checks-anchor"
          @click=\${() => updateArgs({
      open: !argz['open']
    })}
        >
          Choose checks
        </oscd-filled-button>
        <oscd-menu
          anchor="checks-anchor"
          ?open=\${argz['open']}
          @closed=\${() => updateArgs({
      open: false
    })}
        >
          <oscd-menu-checkbox-item
            keep-open
            .checked=\${argz['checkableItemOne']}
            @change=\${(event: Event) => updateChecked('checkableItemOne', event)}
          >
            <span slot="headline">Checkable Item 1</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-checkbox-item
            keep-open
            .checked=\${argz['checkableItemTwo']}
            @change=\${(event: Event) => updateChecked('checkableItemTwo', event)}
          >
            <span slot="headline">Checkable Item 2</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-item
            @click=\${() => action('Non-Checkable Item')('clicked')}
          >
            <span slot="headline">Non-Checkable Item</span>
          </oscd-menu-item>
        </oscd-menu>
      </div>
    \`;
  }
}`,...O.parameters?.docs?.source},description:{story:`Multiple independently checkable options remain open while they are changed.`,...O.parameters?.docs?.description}}},k=[`Default`,`MenuWithMixedItems`,`CheckableItems`]})))()}A();export{O as CheckableItems,E as Default,D as MenuWithMixedItems,k as __namedExportsOrder,T as default};