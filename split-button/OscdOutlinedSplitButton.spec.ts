import { expect, fixture, fixtureCleanup, waitUntil } from '@open-wc/testing';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { resetMouse, sendKeys, sendMouse } from '@web/test-runner-commands';
import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

import { OscdIcon } from '../icon/OscdIcon.js';
import { OscdMenu } from '../menu/OscdMenu.js';
import { OscdMenuCheckboxItem } from '../menu/OscdMenuCheckboxItem.js';
import { OscdMenuItem } from '../menu/OscdMenuItem.js';
import { OscdOutlinedSplitButton } from './OscdOutlinedSplitButton.js';

class SplitButtonHarness extends ScopedElementsMixin(LitElement) {
  static scopedElements = {
    'oscd-outlined-split-button': OscdOutlinedSplitButton,
    'oscd-menu-checkbox-item': OscdMenuCheckboxItem,
    'oscd-menu-item': OscdMenuItem,
    'oscd-icon': OscdIcon,
  };

  @property({ type: Boolean })
  customMenuIcon = false;

  override render() {
    return html`
      <oscd-outlined-split-button menu-label="Choose options">
        <oscd-icon slot="icon">check</oscd-icon>
        Run action
        ${
          this.customMenuIcon
            ? html`<oscd-icon slot="menu-icon">more_vert</oscd-icon>`
            : nothing
        }
        <oscd-menu-checkbox-item slot="menu-item" keep-open checked>
          <span slot="headline">Checkable Item 1</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-checkbox-item slot="menu-item" keep-open>
          <span slot="headline">Checkable Item 2</span>
        </oscd-menu-checkbox-item>
        <oscd-menu-item slot="menu-item">
          <span slot="headline">Non-Checkable Item</span>
        </oscd-menu-item>
      </oscd-outlined-split-button>
      <button id="outside">Outside</button>
    `;
  }
}

customElements.define('split-button-test-harness', SplitButtonHarness);

async function clickElement(element: Element): Promise<void> {
  const rect = element.getBoundingClientRect();
  await sendMouse({
    type: 'click',
    position: [
      Math.round(rect.x + rect.width / 2),
      Math.round(rect.y + rect.height / 2),
    ],
  });
}

describe('OscdOutlinedSplitButton', () => {
  let host: SplitButtonHarness;
  let split: OscdOutlinedSplitButton;
  let menu: OscdMenu;
  let primary: HTMLElement;
  let trigger: HTMLElement;
  let first: OscdMenuCheckboxItem;
  let second: OscdMenuCheckboxItem;
  let actions: number;

  const expanded = () => trigger.getAttribute('aria-expanded');
  const openMenu = async () => {
    await clickElement(trigger);
    await waitUntil(
      () => menu.open && first.shadowRoot!.activeElement !== null,
    );
    await split.updateComplete;
  };

  beforeEach(async () => {
    host = await fixture<SplitButtonHarness>(
      html`<split-button-test-harness></split-button-test-harness>`,
    );
    split = host.shadowRoot!.querySelector('oscd-outlined-split-button')!;
    await split.updateComplete;
    menu = split.shadowRoot!.querySelector('oscd-menu')!;
    primary = split.shadowRoot!.querySelector('split-primary-button')!;
    trigger = split.shadowRoot!.querySelector('split-menu-button')!;
    [first, second] = split.querySelectorAll('oscd-menu-checkbox-item');
    await Promise.all([
      menu.updateComplete,
      first.updateComplete,
      second.updateComplete,
    ]);
    menu.quick = true;
    actions = 0;
    host.addEventListener('action', () => {
      actions += 1;
    });
  });

  afterEach(async () => {
    fixtureCleanup();
    await resetMouse();
  });

  it('projects button content and menu entries through a scoped registry', async () => {
    expect(primary.querySelector('slot:not([name])') !== null).to.equal(true);
    expect(split.querySelector('[slot="icon"]') instanceof OscdIcon).to.equal(
      true,
    );
    await openMenu();
    expect(menu.items.length).to.equal(3);
    expect(menu.items[0] === first).to.equal(true);
    expect(expanded()).to.equal('true');
    expect(actions).to.equal(0);
  });

  it('toggles projected checkbox items without activating or closing the button', async () => {
    await openMenu();
    await sendKeys({ press: 'Space' });
    await first.updateComplete;
    expect(first.checked).to.equal(false);
    await sendKeys({ press: 'ArrowDown' });
    await sendKeys({ press: 'Enter' });
    await second.updateComplete;
    expect(second.checked).to.equal(true);
    expect(menu.open).to.equal(true);
    expect(expanded()).to.equal('true');
    expect(actions).to.equal(0);
  });

  it('aligns the menu with the full split button', async () => {
    await openMenu();
    const buttonBounds = split.getBoundingClientRect();
    const menuBounds = menu.getBoundingClientRect();
    expect(menuBounds.left).to.be.closeTo(buttonBounds.left, 1);
    expect(menuBounds.top).to.be.closeTo(buttonBounds.bottom, 1);
  });

  it('closes before emitting the primary action and supports keyboard activation', async () => {
    await openMenu();
    let openAtAction: boolean | undefined;
    split.addEventListener('action', () => {
      openAtAction = menu.open;
    });
    await clickElement(primary);
    expect(openAtAction).to.equal(false);
    expect(actions).to.equal(1);
    await split.updateComplete;
    expect(expanded()).to.equal('false');
    primary.focus();
    await sendKeys({ press: 'Enter' });
    expect(actions).to.equal(2);
  });

  it('closes on Escape, restores trigger focus, and reopens from the keyboard', async () => {
    trigger.focus();
    await sendKeys({ press: 'Space' });
    await waitUntil(() => first.shadowRoot!.activeElement !== null);
    await sendKeys({ press: 'Escape' });
    await waitUntil(() => !menu.open && expanded() === 'false');
    expect(split.shadowRoot!.activeElement === trigger).to.equal(true);
    await sendKeys({ press: 'ArrowUp' });
    const last = split.querySelector('oscd-menu-item')!;
    await waitUntil(() => last.shadowRoot!.activeElement !== null);
    expect(menu.open).to.equal(true);
  });

  it('syncs expanded state after outside clicks and ordinary menu actions', async () => {
    await openMenu();
    await clickElement(host.shadowRoot!.querySelector('#outside')!);
    await waitUntil(() => !menu.open && expanded() === 'false');
    await openMenu();
    await clickElement(split.querySelector('oscd-menu-item')!);
    await waitUntil(() => !menu.open && expanded() === 'false');
    expect(actions).to.equal(0);
  });

  it('can disable the primary action while keeping options available', async () => {
    split.primaryDisabled = true;
    await split.updateComplete;
    await clickElement(primary);
    expect(actions).to.equal(0);
    await openMenu();
    expect(menu.open).to.equal(true);
  });

  it('can disable only the menu and closes it when disabled', async () => {
    await openMenu();
    split.menuDisabled = true;
    await split.updateComplete;
    await waitUntil(() => !menu.open && expanded() === 'false');
    await clickElement(trigger);
    expect(menu.open).to.equal(false);
    await clickElement(primary);
    expect(actions).to.equal(1);
  });

  it('disables both halves together', async () => {
    split.disabled = true;
    await split.updateComplete;
    await clickElement(primary);
    await clickElement(trigger);
    expect(actions).to.equal(0);
    expect(menu.open).to.equal(false);
  });

  it('replaces the fallback arrow with a decorative supplied icon', async () => {
    const slot = split.shadowRoot!.querySelector<HTMLSlotElement>(
      'slot[name="menu-icon"]',
    )!;
    const fallback = slot.querySelector('svg')!;
    expect(fallback.getBoundingClientRect().width).to.equal(24);

    host.customMenuIcon = true;
    await host.updateComplete;
    const icon = split.querySelector<OscdIcon>('[slot="menu-icon"]')!;
    await icon.updateComplete;
    await waitUntil(() => slot.assignedElements().includes(icon));
    expect(fallback.getBoundingClientRect().width).to.equal(0);
    expect(icon.getBoundingClientRect().width).to.equal(24);
    expect(slot.parentElement!.getAttribute('aria-hidden')).to.equal('true');
    expect(slot.parentElement!.inert).to.equal(true);
    expect(trigger.getAttribute('aria-label')).to.equal('Choose options');

    await clickElement(icon);
    await waitUntil(() => menu.open);
    expect(actions).to.equal(0);
  });

  it('coordinates height, outer shape and icon size without rounding the join', async () => {
    split.style.setProperty('--oscd-split-button-container-height', '48px');
    split.style.setProperty('--oscd-split-button-container-shape', '12px');
    split.style.setProperty('--oscd-split-button-menu-icon-size', '20px');
    const primaryStyle = getComputedStyle(
      primary.shadowRoot!.querySelector('button')!,
    );
    const triggerStyle = getComputedStyle(
      trigger.shadowRoot!.querySelector('button')!,
    );
    expect(primary.getBoundingClientRect().height).to.equal(48);
    expect(trigger.getBoundingClientRect().height).to.equal(48);
    expect(primaryStyle.borderStartStartRadius).to.equal('12px');
    expect(primaryStyle.borderEndStartRadius).to.equal('12px');
    expect(triggerStyle.borderStartEndRadius).to.equal('12px');
    expect(triggerStyle.borderEndEndRadius).to.equal('12px');
    expect(primaryStyle.borderStartEndRadius).to.equal('0px');
    expect(triggerStyle.borderStartStartRadius).to.equal('0px');
    const arrow = split.shadowRoot!.querySelector('svg')!;
    expect(arrow.getBoundingClientRect().width).to.equal(20);

    host.customMenuIcon = true;
    await host.updateComplete;
    const icon = split.querySelector<OscdIcon>('[slot="menu-icon"]')!;
    await icon.updateComplete;
    expect(icon.getBoundingClientRect().width).to.equal(20);
    expect(getComputedStyle(icon).fontSize).to.equal('20px');
  });

  it('preserves inherited Material tokens and restores them after shared overrides', async () => {
    host.style.setProperty('--md-outlined-button-container-height', '46px');
    host.style.setProperty(
      '--md-outlined-icon-button-container-height',
      '44px',
    );
    host.style.setProperty('--md-outlined-button-container-shape', '9px');
    host.style.setProperty(
      '--md-outlined-icon-button-container-shape-start-end',
      '7px',
    );
    host.style.setProperty('--md-outlined-icon-button-icon-size', '18px');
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
    expect(
      split.shadowRoot!.querySelector('svg')!.getBoundingClientRect().width,
    ).to.equal(18);

    split.style.setProperty('--oscd-split-button-container-height', '50px');
    split.style.setProperty('--oscd-split-button-container-shape', '14px');
    expect(primary.getBoundingClientRect().height).to.equal(50);
    expect(trigger.getBoundingClientRect().height).to.equal(50);
    expect(getComputedStyle(triggerTarget).borderStartEndRadius).to.equal(
      '14px',
    );
    split.style.removeProperty('--oscd-split-button-container-height');
    split.style.removeProperty('--oscd-split-button-container-shape');
    expect(primary.getBoundingClientRect().height).to.equal(46);
    expect(getComputedStyle(triggerTarget).borderStartEndRadius).to.equal(
      '7px',
    );
  });

  it('overlaps outlines by their configured width', () => {
    host.style.setProperty('--md-outlined-button-outline-width', '3px');
    host.style.setProperty('--md-outlined-icon-button-outline-width', '3px');
    expect(
      primary.getBoundingClientRect().right -
        trigger.getBoundingClientRect().left,
    ).to.be.closeTo(3, 0.1);
  });

  it('accepts menu sizing through the menu CSS part', async () => {
    const style = document.createElement('style');
    style.textContent =
      'oscd-outlined-split-button::part(menu) { min-width: 280px; max-height: 120px; }';
    host.shadowRoot!.append(style);
    await openMenu();
    expect(menu.getBoundingClientRect().width).to.be.at.least(280);
    expect(menu.getBoundingClientRect().height).to.be.at.most(120);
  });

  it('keeps short-content menus at least as wide as the full button', async () => {
    split.style.width = '400px';
    await openMenu();
    await waitUntil(
      () =>
        menu.getBoundingClientRect().width >=
        split.getBoundingClientRect().width,
    );
    expect(menu.getBoundingClientRect().width).to.be.closeTo(400, 1);
    split.style.width = '450px';
    await waitUntil(() => menu.getBoundingClientRect().width >= 450);
    expect(menu.getBoundingClientRect().width).to.be.closeTo(450, 1);
    split.style.width = '350px';
    await waitUntil(() => menu.getBoundingClientRect().width < 400);
    expect(menu.getBoundingClientRect().width).to.be.closeTo(350, 1);
  });

  it('allows long menu content to grow beyond the button width', async () => {
    first.querySelector('[slot="headline"]')!.textContent =
      'A much longer menu item label that should not be constrained by the button';
    await openMenu();
    expect(menu.getBoundingClientRect().width).to.be.greaterThan(
      split.getBoundingClientRect().width,
    );
  });

  it('allows an explicit menu width narrower than the button', async () => {
    split.style.width = '400px';
    const style = document.createElement('style');
    style.textContent =
      'oscd-outlined-split-button::part(menu) { min-width: 160px; max-width: 160px; }';
    host.shadowRoot!.append(style);
    await openMenu();
    expect(menu.getBoundingClientRect().width).to.be.closeTo(160, 1);
  });
});
