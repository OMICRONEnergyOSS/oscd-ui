import { expect, fixture, waitUntil } from '@open-wc/testing';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { sendKeys } from '@web/test-runner-commands';
import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

import { OscdFilledButton } from '../button/OscdFilledButton.js';
import { OscdIcon } from '../icon/OscdIcon.js';
import { OscdFilledIconButton } from '../iconbutton/OscdFilledIconButton.js';
import { OscdMenu } from '../menu/OscdMenu.js';
import { OscdMenuCheckboxItem } from '../menu/OscdMenuCheckboxItem.js';
import { OscdFilledSplitButton } from './OscdFilledSplitButton.js';

class FilledSplitButtonHarness extends ScopedElementsMixin(LitElement) {
  static scopedElements = {
    'oscd-filled-split-button': OscdFilledSplitButton,
    'oscd-menu-checkbox-item': OscdMenuCheckboxItem,
    'oscd-icon': OscdIcon,
  };

  @property({ type: Boolean })
  customMenuIcon = false;

  override render() {
    return html`
      <oscd-filled-split-button menu-label="Choose options">
        Run action
        ${
          this.customMenuIcon
            ? html`<oscd-icon slot="menu-icon">more_vert</oscd-icon>`
            : nothing
        }
        <oscd-menu-checkbox-item slot="menu-item" keep-open checked>
          <span slot="headline">Checkable Item 1</span>
        </oscd-menu-checkbox-item>
      </oscd-filled-split-button>
    `;
  }
}

customElements.define(
  'filled-split-button-test-harness',
  FilledSplitButtonHarness,
);

describe('OscdFilledSplitButton', () => {
  let host: FilledSplitButtonHarness;
  let split: OscdFilledSplitButton;
  let menu: OscdMenu;
  let primary: OscdFilledButton;
  let trigger: OscdFilledIconButton;
  let item: OscdMenuCheckboxItem;

  const openMenu = async () => {
    trigger.focus();
    await sendKeys({ press: 'Space' });
    await waitUntil(() => menu.open && item.shadowRoot!.activeElement !== null);
  };

  beforeEach(async () => {
    host = await fixture<FilledSplitButtonHarness>(
      html`<filled-split-button-test-harness></filled-split-button-test-harness>`,
    );
    split = host.shadowRoot!.querySelector('oscd-filled-split-button')!;
    await split.updateComplete;
    menu = split.shadowRoot!.querySelector('oscd-menu')!;
    primary = split.shadowRoot!.querySelector<OscdFilledButton>(
      'split-primary-button',
    )!;
    trigger =
      split.shadowRoot!.querySelector<OscdFilledIconButton>(
        'split-menu-button',
      )!;
    item = split.querySelector('oscd-menu-checkbox-item')!;
    await Promise.all([
      primary.updateComplete,
      trigger.updateComplete,
      menu.updateComplete,
      item.updateComplete,
    ]);
    menu.quick = true;
  });

  it('joins scoped filled buttons without an outline overlap or gap', () => {
    expect(primary instanceof OscdFilledButton).to.equal(true);
    expect(trigger instanceof OscdFilledIconButton).to.equal(true);
    expect(primary.getBoundingClientRect().height).to.equal(40);
    expect(trigger.getBoundingClientRect().height).to.equal(40);
    expect(primary.getBoundingClientRect().right).to.be.closeTo(
      trigger.getBoundingClientRect().left,
      0.1,
    );
    const primaryStyle = getComputedStyle(
      primary.shadowRoot!.querySelector('button')!,
    );
    const triggerStyle = getComputedStyle(
      trigger.shadowRoot!.querySelector('button')!,
    );
    expect(primaryStyle.borderStartStartRadius).to.equal('9999px');
    expect(triggerStyle.borderStartEndRadius).to.equal('9999px');
    expect(primaryStyle.borderStartEndRadius).to.equal('0px');
    expect(triggerStyle.borderStartStartRadius).to.equal('0px');
    expect(
      split.shadowRoot!.querySelector('svg')!.getBoundingClientRect().width,
    ).to.equal(24);
  });

  it('maps shared overrides to filled tokens and restores inherited values', () => {
    host.style.setProperty('--md-filled-button-container-height', '46px');
    host.style.setProperty('--md-filled-icon-button-container-height', '44px');
    host.style.setProperty('--md-filled-button-container-shape', '9px');
    host.style.setProperty(
      '--md-filled-icon-button-container-shape-start-end',
      '7px',
    );
    host.style.setProperty('--md-filled-icon-button-icon-size', '18px');
    const primaryTarget = primary.shadowRoot!.querySelector('button')!;
    const triggerTarget = trigger.shadowRoot!.querySelector('button')!;
    expect(primary.getBoundingClientRect().height).to.equal(46);
    expect(trigger.getBoundingClientRect().height).to.equal(44);
    expect(getComputedStyle(primaryTarget).borderStartStartRadius).to.equal(
      '9px',
    );
    expect(getComputedStyle(triggerTarget).borderStartEndRadius).to.equal(
      '7px',
    );
    const arrow = split.shadowRoot!.querySelector('svg')!;
    expect(arrow.getBoundingClientRect().width).to.equal(18);

    split.style.setProperty('--oscd-split-button-container-height', '48px');
    split.style.setProperty('--oscd-split-button-container-shape', '12px');
    split.style.setProperty('--oscd-split-button-menu-icon-size', '20px');
    expect(primary.getBoundingClientRect().height).to.equal(48);
    expect(trigger.getBoundingClientRect().height).to.equal(48);
    expect(getComputedStyle(primaryTarget).borderStartStartRadius).to.equal(
      '12px',
    );
    expect(getComputedStyle(triggerTarget).borderStartEndRadius).to.equal(
      '12px',
    );
    expect(getComputedStyle(primaryTarget).borderStartEndRadius).to.equal(
      '0px',
    );
    expect(getComputedStyle(triggerTarget).borderStartStartRadius).to.equal(
      '0px',
    );
    expect(arrow.getBoundingClientRect().width).to.equal(20);

    split.style.removeProperty('--oscd-split-button-container-height');
    split.style.removeProperty('--oscd-split-button-container-shape');
    split.style.removeProperty('--oscd-split-button-menu-icon-size');
    expect(primary.getBoundingClientRect().height).to.equal(46);
    expect(trigger.getBoundingClientRect().height).to.equal(44);
    expect(getComputedStyle(primaryTarget).borderStartStartRadius).to.equal(
      '9px',
    );
    expect(getComputedStyle(triggerTarget).borderStartEndRadius).to.equal(
      '7px',
    );
    expect(arrow.getBoundingClientRect().width).to.equal(18);
  });

  it('keeps projected checkboxes open without firing the primary action', async () => {
    let actions = 0;
    split.addEventListener('action', () => {
      actions += 1;
    });
    await openMenu();
    expect(menu.items[0] === item).to.equal(true);
    await sendKeys({ press: 'Space' });
    expect(item.checked).to.equal(false);
    expect(menu.open).to.equal(true);
    expect(actions).to.equal(0);

    primary.focus();
    await sendKeys({ press: 'Enter' });
    expect(actions).to.equal(1);
    expect(menu.open).to.equal(false);
  });

  it('keeps the menu available with a disabled primary and disables both together', async () => {
    split.primaryDisabled = true;
    await split.updateComplete;
    expect(primary.disabled).to.equal(true);
    expect(trigger.disabled).to.equal(false);
    await openMenu();
    split.disabled = true;
    await split.updateComplete;
    await waitUntil(() => !menu.open);
    expect(primary.disabled).to.equal(true);
    expect(trigger.disabled).to.equal(true);
  });

  it('sizes and aligns the menu to the full filled button', async () => {
    split.style.width = '350px';
    await openMenu();
    await waitUntil(() => menu.getBoundingClientRect().width >= 350);
    const buttonBounds = split.getBoundingClientRect();
    const menuBounds = menu.getBoundingClientRect();
    expect(menuBounds.left).to.be.closeTo(buttonBounds.left, 1);
    expect(menuBounds.top).to.be.closeTo(buttonBounds.bottom, 1);
    expect(menuBounds.width).to.be.closeTo(buttonBounds.width, 1);
  });

  it('sizes a supplied decorative menu icon with the shared token', async () => {
    host.customMenuIcon = true;
    await host.updateComplete;
    split.style.setProperty('--oscd-split-button-menu-icon-size', '20px');
    const icon = split.querySelector('oscd-icon')!;
    await icon.updateComplete;
    expect(icon.getBoundingClientRect().width).to.equal(20);
    expect(trigger.getAttribute('aria-label')).to.equal('Choose options');
    expect(
      split
        .shadowRoot!.querySelector('.menu-icon')!
        .getAttribute('aria-hidden'),
    ).to.equal('true');
  });

  it('adds an inset decorative divider without taking space or pointer events', () => {
    const divider = getComputedStyle(trigger, '::before');
    expect(divider.content).to.equal('""');
    expect(divider.position).to.equal('absolute');
    expect(divider.borderInlineStartWidth).to.equal('1px');
    expect(divider.pointerEvents).to.equal('none');
    expect(parseFloat(divider.top)).to.be.greaterThan(0);
    expect(parseFloat(divider.bottom)).to.be.greaterThan(0);
    expect(parseFloat(divider.height)).to.be.lessThan(
      trigger.getBoundingClientRect().height,
    );
    expect(primary.getBoundingClientRect().right).to.be.closeTo(
      trigger.getBoundingClientRect().left,
      0.1,
    );
  });

  it('supports overriding and hiding the divider without changing button size', () => {
    const width = split.getBoundingClientRect().width;
    split.style.setProperty(
      '--oscd-split-button-divider-color',
      'rgb(1, 2, 3)',
    );
    expect(
      getComputedStyle(trigger, '::before').borderInlineStartColor,
    ).to.equal('rgb(1, 2, 3)');
    split.style.setProperty('--oscd-split-button-divider-color', 'transparent');
    expect(
      getComputedStyle(trigger, '::before').borderInlineStartColor,
    ).to.equal('rgba(0, 0, 0, 0)');
    expect(split.getBoundingClientRect().width).to.equal(width);
  });
});
