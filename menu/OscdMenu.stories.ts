import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { useArgs } from 'storybook/preview-api';
import { action } from 'storybook/actions';

import './oscd-menu.js';
import './oscd-menu-item.js';
import './oscd-menu-checkbox-item.js';
import '../list/oscd-list-item.js';
import '../icon/oscd-icon.js';
import '../button/oscd-filled-button.js';

import { OscdMenu } from './OscdMenu.js';
import { OscdMenuItem } from './OscdMenuItem.js';
import { OscdMenuCheckboxItem } from './OscdMenuCheckboxItem.js';
import { OscdListItem } from '../list/OscdListItem.js';
import { OscdIcon } from '../icon/OscdIcon.js';
import { OscdFilledButton } from '../button/OscdFilledButton.js';
import { scopedWcDecorator } from '@/utils/storybook/scopedWcDecorator.js';

const meta: Meta = {
  title: 'Menus / Menu',
  tags: ['autodocs'],
  decorators: [scopedWcDecorator],
  parameters: {
    layout: 'centered',
    scopedElements: {
      'oscd-menu': OscdMenu,
      'oscd-menu-item': OscdMenuItem,
      'oscd-menu-checkbox-item': OscdMenuCheckboxItem,
      'oscd-list-item': OscdListItem,
      'oscd-icon': OscdIcon,
      'oscd-filled-button': OscdFilledButton,
    },
  },
  argTypes: {
    open: { control: { type: 'boolean' } },
  },
};

export default meta;
type Story = StoryObj;

/**
 * Default menu with interactive items and a button anchor.
 */
export const Default: Story = {
  args: { open: false },
  render: argz => {
    const [_, updateArgs] = useArgs();

    return html`
      <div style="position: relative;">
        <oscd-filled-button
          id="menu-button"
          @click=${() => updateArgs({ open: !argz['open'] })}
        >
          Open Menu
        </oscd-filled-button>
        <oscd-menu
          anchor="menu-button"
          ?open=${argz['open']}
          @closed=${() => updateArgs({ open: false })}
        >
          <oscd-menu-item>Option 1</oscd-menu-item>
          <oscd-menu-item>Option 2</oscd-menu-item>
          <oscd-menu-item>Option 3</oscd-menu-item>
          <oscd-menu-item>Option 4</oscd-menu-item>
          <oscd-menu-item>Option 5</oscd-menu-item>
        </oscd-menu>
      </div>
    `;
  },
};

/**
 * Menu consisting of oscd-list-items (non-interactive items which serve as group
 * headings) and standards oscd-menu-items.
 */
export const MenuWithMixedItems: Story = {
  args: { open: false },
  render: argz => {
    const [_, updateArgs] = useArgs();

    return html`
      <div style="position: relative;">
        <oscd-filled-button
          id="ctx-anchor-1"
          @click=${() => updateArgs({ open: !argz['open'] })}
        >
          Open Context Menu
        </oscd-filled-button>
        <oscd-menu
          anchor="ctx-anchor-1"
          ?open=${argz['open']}
          @closed=${() => updateArgs({ open: false })}
        >
          <oscd-list-item type="text">
            <oscd-icon slot="start">developer_board</oscd-icon>
            <div slot="headline">Headline</div>
            <div slot="supporting-text">non-interactive Item</div>
          </oscd-list-item>

          <li divider role="separator"></li>

          <oscd-menu-item @click=${() => action('rotate')('clicked')}>
            <oscd-icon slot="start">rotate_right</oscd-icon>
            <div slot="headline">Menu Item 1</div>
          </oscd-menu-item>

          <oscd-menu-item @click=${() => action('flip')('clicked')}>
            <oscd-icon slot="start">flip</oscd-icon>
            <div slot="headline">Menu Item 2</div>
          </oscd-menu-item>

          <oscd-menu-item @click=${() => action('delete')('clicked')}>
            <oscd-icon slot="start">delete</oscd-icon>
            <div slot="headline">Menu Item 3</div>
          </oscd-menu-item>
        </oscd-menu>
      </div>
    `;
  },
};

/** Multiple independently checkable options remain open while they are changed. */
export const CheckableItems: Story = {
  args: { open: false, checkableItemOne: true, checkableItemTwo: false },
  render: argz => {
    const [_, updateArgs] = useArgs();
    const updateChecked = (name: string, event: Event) => {
      if (event.currentTarget instanceof OscdMenuCheckboxItem) {
        updateArgs({ [name]: event.currentTarget.checked });
        action('checkable item changed')({
          item: name,
          checked: event.currentTarget.checked,
        });
      }
    };

    return html`
      <div style="position: relative;">
        <oscd-filled-button
          id="checks-anchor"
          @click=${() => updateArgs({ open: !argz['open'] })}
        >
          Choose checks
        </oscd-filled-button>
        <oscd-menu
          anchor="checks-anchor"
          ?open=${argz['open']}
          @closed=${() => updateArgs({ open: false })}
        >
          <oscd-menu-checkbox-item
            keep-open
            .checked=${argz['checkableItemOne']}
            @change=${(event: Event) => updateChecked('checkableItemOne', event)}
          >
            <span slot="headline">Checkable Item 1</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-checkbox-item
            keep-open
            .checked=${argz['checkableItemTwo']}
            @change=${(event: Event) => updateChecked('checkableItemTwo', event)}
          >
            <span slot="headline">Checkable Item 2</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-item
            @click=${() => action('Non-Checkable Item')('clicked')}
          >
            <span slot="headline">Non-Checkable Item</span>
          </oscd-menu-item>
        </oscd-menu>
      </div>
    `;
  },
};
