import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { CustomerSentiment, type CustomerSentimentData } from './customer-sentiment';

/** Made up: the Storybook is public, and real reviews and companies stay in the local application folders. */
const DEMO: CustomerSentimentData = {
  company: 'Acme Tickets',
  asOf: 'Dec 2026',
  overall: { positive: 88, negative: 9, basis: 'From 1,200 star ratings, all time.' },
  recent: { positive: 35, negative: 62, basis: 'From every written review in the last 12 months (40).' },
  segments: [
    { name: 'Buyers', positive: 40, negative: 57 },
    { name: 'Sellers', positive: 0, negative: 100, basis: 'Only 2 first-hand accounts.', scoreable: false },
  ],
  caution: 'Keep the percentages to yourself. In front of the company, say "about 40 public reviews".',
  areas: [
    {
      area: 'User experience',
      positive: 60,
      negative: 40,
      summary: 'People like how quickly they find an event; the seat map confuses some.',
      quotes: [
        { text: 'Found my seats in under a minute.', sentiment: 'positive', source: 'App Store', rating: 5, date: 'Nov 2026' },
        { text: 'The seat map jumps around when I zoom.', sentiment: 'negative', source: 'Google Play', rating: 2, date: 'Oct 2026' },
      ],
    },
    {
      area: 'Product experience',
      positive: 55,
      negative: 45,
      quotes: [{ text: 'Everything I follow is in one place now.', sentiment: 'positive', source: 'Trustpilot', rating: 4, date: 'Sep 2026' }],
    },
    {
      area: 'Billing and refunds',
      positive: 10,
      negative: 90,
      summary: 'Most complaints are about money moments: fees shown late and refunds.',
      quotes: [{ text: 'The fee only showed up on the last screen.', sentiment: 'negative', source: 'Trustpilot', rating: 1, date: 'Dec 2026', url: 'https://example.com/review' }],
    },
  ],
  pitches: [
    { side: 'positive', angle: 'Everything in one place, so make it faster to scan.', proof: 'A design system several teams built from.' },
    { side: 'negative', angle: 'Show the full price before the last step.', proof: 'A one-page setup that kept every step in view.' },
  ],
  sources: [{ name: 'App Store', detail: '1,200 ratings' }, { name: 'Trustpilot', detail: '25 reviews', url: 'https://example.com' }],
};

/**
 * What customers say about a company's product, on an application's Sentiment tab: the positive and negative
 * split overall and for the last year, who is talking, each part of the product with its reviews word for word
 * (what they like beside what hurts), and the angles he could pitch from either side.
 */
const meta = preview.meta({
  component: CustomerSentiment,
  parameters: { layout: 'padded' },
  args: { data: DEMO },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'All time: 88% positive, 9% negative' })).toBeVisible();
    await expect(canvas.getByRole('article', { name: 'Billing and refunds' })).toBeVisible();
    await expect(canvas.getByText('“The fee only showed up on the last screen.”')).toBeVisible();
    await expect(canvas.getByText('Fix what hurts trust')).toBeVisible();
    await expect(canvas.getByRole('img', { name: 'Sellers: not scoreable' })).toBeVisible();
  },
});

/** Only the overall split and one area: no recent split, no segments, no pitches, no sources. */
export const Minimal = meta.story({
  args: {
    data: {
      company: 'Acme Tickets',
      overall: { positive: 70, negative: 30 },
      areas: [{ area: 'User experience', positive: 70, negative: 30 }],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Last 12 months')).toBeNull();
    await expect(canvas.queryByText('Angles you could pitch')).toBeNull();
  },
});

/** An area with only complaints says so in the praise column instead of leaving it blank. */
export const OnlyComplaints = meta.story({
  args: {
    data: {
      company: 'Acme Tickets',
      overall: { positive: 5, negative: 95 },
      areas: [
        {
          area: 'Billing and refunds',
          positive: 5,
          negative: 95,
          quotes: [{ text: 'I was charged twice.', sentiment: 'negative', source: 'Reddit', date: 'Dec 2026' }],
        },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No praise found for this.')).toBeVisible();
  },
});
