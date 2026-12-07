import { html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { action } from 'storybook/actions';
import { useArgs } from 'storybook/preview-api';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

import { OscdIcon } from '../icon/OscdIcon.js';
import { OscdMenuCheckboxItem } from '../menu/OscdMenuCheckboxItem.js';
import { OscdMenuItem } from '../menu/OscdMenuItem.js';
import { scopedWcDecorator } from '../utils/storybook/scopedWcDecorator.js';
import { OscdFilledSplitButton } from './OscdFilledSplitButton.js';

const meta: Meta = {
  title: 'Buttons / Filled Split Button',
  tags: ['autodocs'],
  decorators: [scopedWcDecorator],
  parameters: {
    layout: 'centered',
    scopedElements: {
      'oscd-filled-split-button': OscdFilledSplitButton,
      'oscd-menu-checkbox-item': OscdMenuCheckboxItem,
      'oscd-menu-item': OscdMenuItem,
      'oscd-icon': OscdIcon,
    },
  },
  args: {
    disabled: false,
    primaryDisabled: false,
    menuDisabled: false,
    menuLabel: 'Choose options',
    menuIcon: '',
    '--oscd-split-button-container-height': '',
    '--oscd-split-button-container-shape': '',
    '--oscd-split-button-menu-icon-size': '',
    '--oscd-split-button-divider-color': '',
    checkableItemOne: true,
    checkableItemTwo: false,
  },
  argTypes: {
    disabled: { control: 'boolean' },
    primaryDisabled: { control: 'boolean' },
    menuDisabled: { control: 'boolean' },
    menuLabel: { control: 'text' },
    menuIcon: { control: 'text' },
    '--oscd-split-button-container-height': { control: 'text' },
    '--oscd-split-button-container-shape': { control: 'text' },
    '--oscd-split-button-menu-icon-size': { control: 'text' },
    '--oscd-split-button-divider-color': { control: 'text' },
    checkableItemOne: { control: 'boolean' },
    checkableItemTwo: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: args => {
    const [_, updateArgs] = useArgs();
    const handleChange = (name: string, event: Event) => {
      if (event.currentTarget instanceof OscdMenuCheckboxItem) {
        const { checked } = event.currentTarget;
        updateArgs({ [name]: checked });
        action('checkable item changed')({ item: name, checked });
      }
    };

    return html`
      <oscd-filled-split-button
        style=${styleMap({
          '--oscd-split-button-container-height':
            args['--oscd-split-button-container-height'] || undefined,
          '--oscd-split-button-container-shape':
            args['--oscd-split-button-container-shape'] || undefined,
          '--oscd-split-button-menu-icon-size':
            args['--oscd-split-button-menu-icon-size'] || undefined,
          '--oscd-split-button-divider-color':
            args['--oscd-split-button-divider-color'] || undefined,
        })}
        .disabled=${args['disabled']}
        .primaryDisabled=${args['primaryDisabled']}
        .menuDisabled=${args['menuDisabled']}
        .menuLabel=${args['menuLabel']}
        @action=${() => action('primary action')('clicked')}
      >
        <oscd-icon slot="icon">check</oscd-icon>
        Run action
        ${
          args['menuIcon']
            ? html`<oscd-icon slot="menu-icon">${args['menuIcon']}</oscd-icon>`
            : nothing
        }
        <oscd-menu-checkbox-item
          slot="menu-item"
          keep-open
          .checked=${args['checkableItemOne']}
          @change=${(event: Event) => handleChange('checkableItemOne', event)}
        >
          <span slot="headline">Checkable Item 1</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-checkbox-item
          slot="menu-item"
          keep-open
          .checked=${args['checkableItemTwo']}
          @change=${(event: Event) => handleChange('checkableItemTwo', event)}
        >
          <span slot="headline">Checkable Item 2</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-item
          slot="menu-item"
          @click=${() => action('Non-Checkable Item')('clicked')}
        >
          <span slot="headline">Non-Checkable Item</span>
        </oscd-menu-item>
      </oscd-filled-split-button>
    `;
  },
};

export const PrimaryDisabled: Story = {
  ...Default,
  args: { primaryDisabled: true },
};

export const Disabled: Story = {
  ...Default,
  args: { disabled: true },
};

export const Customized: Story = {
  ...Default,
  args: {
    menuIcon: 'more_vert',
    '--oscd-split-button-container-height': '48px',
    '--oscd-split-button-container-shape': '12px',
    '--oscd-split-button-menu-icon-size': '20px',
  },
};
