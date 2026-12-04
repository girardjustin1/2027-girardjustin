import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_PROJECTS } from '@/content/legacy-site';

import { LegacyInventory, LegacyPageCopy, LegacyProjectSheet, LegacySiteFiles } from './legacy-archive';

const bySlug = (slug: string) => LEGACY_PROJECTS.find((p) => p.slug === slug)!;

const meta = preview.meta({
  title: 'Archive/Old Site (girardjustin.com)',
  component: LegacyProjectSheet,
  parameters: { layout: 'fullscreen' },
  args: { project: bySlug('fusion-worldwide') },
});

/** Start here: what was captured from the old site and what needs a decision before reuse. */
export const Inventory = meta.story({
  render: () => <LegacyInventory />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('row')).toHaveLength(7);
    await expect(canvas.getByText('Check before reuse')).toBeVisible();
  },
});

export const FusionWorldwide = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem').length).toBeGreaterThanOrEqual(12);
  },
});

export const PawlicyAdvisor = meta.story({ args: { project: bySlug('pawlicy-advisor') } });

export const CheersCash = meta.story({ args: { project: bySlug('cheers-cash') } });

export const TowerIQ = meta.story({ args: { project: bySlug('toweriq') } });

export const OneBite = meta.story({ args: { project: bySlug('one-bite') } });

export const Tablelist = meta.story({ args: { project: bySlug('tablelist') } });

/** Hero, closing call to action and search metadata from the old home page. */
export const HomePageCopy = meta.story({ render: () => <LegacyPageCopy page="home" /> });

/** The old About page from top to bottom. */
export const AboutPageCopy = meta.story({ render: () => <LegacyPageCopy page="about" /> });

/** Logos, icons, the About image and other site-wide files. */
export const SiteFiles = meta.story({ render: () => <LegacySiteFiles /> });
