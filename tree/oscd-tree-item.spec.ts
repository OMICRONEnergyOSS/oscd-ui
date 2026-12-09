import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit';

import './oscd-tree-item.js';
import '../icon/oscd-icon.js';
import type { OscdTreeItem } from './OscdTreeItem.js';

describe('oscd-tree-item selected icon colors', () => {
  it('uses the inherited selected color for both icon slots and restores resting colors', async () => {
    const item = await fixture<OscdTreeItem>(
      html`<oscd-tree-item selected style="color: rgb(255, 255, 255)">
        <oscd-icon slot="start">article</oscd-icon>
        <span slot="headline">Selected item</span>
        <oscd-icon slot="end">check</oscd-icon>
      </oscd-tree-item>`,
    );
    const icons = item.querySelectorAll('oscd-icon');
    for (const icon of icons) {
      expect(getComputedStyle(icon).color).to.equal(
        getComputedStyle(item).color,
      );
    }
    item.selected = false;
    await item.updateComplete;
    for (const icon of icons) {
      expect(getComputedStyle(icon).color).to.equal('rgb(73, 69, 79)');
    }
  });

  it('preserves explicit leading and trailing color token overrides', async () => {
    const item = await fixture<OscdTreeItem>(
      html`<oscd-tree-item
        selected
        style="--md-list-item-leading-icon-color: rgb(1, 2, 3); --md-list-item-trailing-icon-color: rgb(4, 5, 6)"
      >
        <oscd-icon slot="start">article</oscd-icon>
        <oscd-icon slot="end">check</oscd-icon>
      </oscd-tree-item>`,
    );
    expect(
      getComputedStyle(item.querySelector('[slot="start"]')!).color,
    ).to.equal('rgb(1, 2, 3)');
    expect(
      getComputedStyle(item.querySelector('[slot="end"]')!).color,
    ).to.equal('rgb(4, 5, 6)');
  });
});
