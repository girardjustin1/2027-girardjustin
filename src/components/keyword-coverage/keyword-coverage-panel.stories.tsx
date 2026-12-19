import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { keywordCoverage } from './keyword-coverage';
import { KeywordCoveragePanel } from './keyword-coverage-panel';

/** Made up: the Storybook is public, so the terms and resume text here are placeholders, not a real posting. */
const TERMS = ['design system', 'prototyping', 'cross-functional', 'user research', 'accessibility', 'React', 'workflows', 'B2B SaaS', 'zero-to-one', 'typography'];
const coverageFor = (text: string) => keywordCoverage(TERMS, text);

/**
 * Keyword coverage for one tailored resume: the share of the posting's own terms the resume carries, against the
 * 45–59% band, with the terms found and missing. Missing terms are not a to-do list.
 */
const meta = preview.meta({
  component: KeywordCoveragePanel,
  parameters: { layout: 'padded' },
  args: { coverage: coverageFor('Built a design system in React for complex workflows; prototypes in code; cross-functional with engineering.') },
});

export const InBand = meta.story({
  args: { coverage: coverageFor('Built a design system in React for complex workflows; prototypes in code; cross-functional with engineering. Ran user research.') },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('In band')).toBeVisible();
    await expect(canvas.getByText('found 5 of 10 posting terms')).toBeVisible();
  },
});

export const Low = meta.story({
  args: { coverage: coverageFor('Built a design system in React.') },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Low')).toBeVisible();
  },
});

export const High = meta.story({
  args: { coverage: coverageFor('Design systems in React for B2B SaaS workflows; prototyping; cross-functional; user research; accessibility; typography; zero-to-one.') },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('High, check for stuffing')).toBeVisible();
    await expect(canvas.getByText(/aren't a to-do list/)).toBeVisible();
  },
});
