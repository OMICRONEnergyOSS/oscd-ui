import { expect, fixture, fixtureCleanup, waitUntil } from '@open-wc/testing';
import { sendKeys, sendMouse, resetMouse } from '@web/test-runner-commands';
import { html } from 'lit';

import { OscdMenu } from './OscdMenu.js';
import { OscdMenuCheckboxItem } from './OscdMenuCheckboxItem.js';
import type { OscdCheckbox } from '../checkbox/OscdCheckbox.js';

import './oscd-menu.js';
import './oscd-menu-item.js';
import './oscd-menu-checkbox-item.js';

describe('OscdMenuCheckboxItem', () => {
  let menu: OscdMenu;
  let item: OscdMenuCheckboxItem;
  let next: OscdMenuCheckboxItem;
  let anchor: HTMLButtonElement;

  beforeEach(async () => {
    const root = await fixture<HTMLDivElement>(
      html`<div style="position: relative">
        <button>Choose</button>
        <oscd-menu quick>
          <oscd-menu-checkbox-item keep-open>
            <span slot="headline">Checkable item 1</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-checkbox-item keep-open>
            <span slot="headline">Checkable item 2</span>
          </oscd-menu-checkbox-item>
          <oscd-menu-item>
            <span slot="headline">Non-Checkable item 3</span>
          </oscd-menu-item>
        </oscd-menu>
      </div>`,
    );
    anchor = root.querySelector('button')!;
    menu = root.querySelector('oscd-menu')!;
    [item, next] = root.querySelectorAll('oscd-menu-checkbox-item');
    await waitUntil(
      () =>
        menu instanceof OscdMenu &&
        item instanceof OscdMenuCheckboxItem &&
        next instanceof OscdMenuCheckboxItem,
    );
    await Promise.all([
      menu.updateComplete,
      item.updateComplete,
      next.updateComplete,
    ]);
    menu.anchorElement = anchor;
    anchor.focus();
    menu.show();
    await menu.updateComplete;
    await waitUntil(() => item.shadowRoot?.activeElement != null);
  });

  afterEach(async () => {
    fixtureCleanup();
    await resetMouse();
  });

  it('exposes checked state on a single checkable menu target', async () => {
    const target = item.shadowRoot!.querySelector('[role]')!;
    const visual =
      item.shadowRoot!.querySelector<OscdCheckbox>('oscd-checkbox')!;
    let changes = 0;
    item.addEventListener('change', () => {
      changes += 1;
    });
    await visual.updateComplete;
    expect(target.getAttribute('role')).to.equal('menuitemcheckbox');
    expect(target.getAttribute('aria-checked')).to.equal('false');
    expect(visual.parentElement!.hasAttribute('inert')).to.equal(true);
    expect(visual.parentElement!.getAttribute('aria-hidden')).to.equal('true');

    item.checked = true;
    await item.updateComplete;
    await visual.updateComplete;
    expect(target.getAttribute('aria-checked')).to.equal('true');
    expect(visual.checked).to.equal(true);
    expect(changes).to.equal(0);
  });

  it('renders when registered in a scoped registry', async () => {
    const scoped = await fixture<OscdMenuCheckboxItem>(
      html`<oscd-menu-checkbox-item checked>
        <span slot="headline">Scoped</span>
      </oscd-menu-checkbox-item>`,
      { scopedElements: { 'oscd-menu-checkbox-item': OscdMenuCheckboxItem } },
    );
    await scoped.updateComplete;
    expect(
      scoped.shadowRoot!.querySelector('[role]')!.getAttribute('aria-checked'),
    ).to.equal('true');
  });

  it('toggles once by clicking the checkbox visual and keeps the menu open', async () => {
    let changes = 0;
    menu.addEventListener('change', () => {
      changes += 1;
    });
    const visual =
      item.shadowRoot!.querySelector<OscdCheckbox>('oscd-checkbox')!;
    await visual.updateComplete;
    const rect = visual.getBoundingClientRect();
    await sendMouse({
      type: 'click',
      position: [rect.x + rect.width / 2, rect.y + rect.height / 2],
    });
    await item.updateComplete;
    expect(item.checked).to.equal(true);
    expect(next.checked).to.equal(false);
    expect(changes).to.equal(1);
    expect(menu.open).to.equal(true);
  });

  it('supports keyboard toggling, menu navigation and Escape', async () => {
    await sendKeys({ press: 'Space' });
    await item.updateComplete;
    expect(item.checked).to.equal(true);
    expect(menu.open).to.equal(true);

    await sendKeys({ press: 'Enter' });
    await item.updateComplete;
    expect(item.checked).to.equal(false);
    expect(menu.open).to.equal(true);

    await sendKeys({ press: 'ArrowDown' });
    expect(next.shadowRoot!.activeElement !== null).to.equal(true);
    await sendKeys({ press: 'Space' });
    await next.updateComplete;
    expect(next.checked).to.equal(true);
    await sendKeys({ press: 'Escape' });
    await waitUntil(() => !menu.open);
    expect(document.activeElement === anchor).to.equal(true);
  });

  it('does not toggle a disabled item', async () => {
    item.disabled = true;
    await item.updateComplete;
    let changes = 0;
    item.addEventListener('change', () => {
      changes += 1;
    });
    item.click();
    item.shadowRoot!.querySelector('[role]')!.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: ' ',
        code: 'Space',
        bubbles: true,
      }),
    );
    expect(item.checked).to.equal(false);
    expect(changes).to.equal(0);
    expect(
      item.shadowRoot!.querySelector('[role]')!.getAttribute('aria-disabled'),
    ).to.equal('true');
    expect(menu.open).to.equal(true);
  });

  it('closes on selection unless keep-open is set, and on outside click', async () => {
    item.keepOpen = false;
    item.click();
    await waitUntil(() => !menu.open);
    expect(item.checked).to.equal(true);
    item.keepOpen = true;
    menu.show();
    await menu.updateComplete;
    document.body.click();
    await waitUntil(() => !menu.open);
  });

  it('closes after keyboard selection when keep-open is not set', async () => {
    item.keepOpen = false;
    await sendKeys({ press: 'Space' });
    await waitUntil(() => !menu.open);
    expect(item.checked).to.equal(true);
  });
});
