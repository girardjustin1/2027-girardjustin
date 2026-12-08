import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';
import { EVENTPIPE_WORK, NIMBUS_WORK, ROLLIN_ASIA_WORK } from '@/content/work-dec-2026';

import { Showcase } from './showcase';

/**
 * The projects of Dec 7 2026, as the site shows them: no details sheet, so the project's Storybook
 * links sit under its pictures, and the picture named as the project's `middle` takes the exact middle
 * of the mosaic (nine pictures of one shape: three rows of three around it).
 */
const meta = preview.meta({
  // Beside the Showcase's other stories (the path alone would file it as components/showcase/…).
  title: 'Showcase (new base)/Storybook Links',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: { ...LEGACY_SHOWCASE, projects: [ROLLIN_ASIA_WORK, NIMBUS_WORK], showDetails: false },
});

/** The middle of the mosaic: the project's middle picture (picture 1) sits at the window's centre, in the middle row. */
async function expectInTheMiddle(picture: HTMLElement, others: HTMLElement[]) {
  const box = picture.getBoundingClientRect();
  await expect(Math.abs(box.left + box.width / 2 - window.innerWidth / 2)).toBeLessThan(2);
  const tops = [...new Set(others.map((o) => Math.round(o.getBoundingClientRect().top)))].sort((a, b) => a - b);
  await expect(tops).toHaveLength(3);
  await expect(Math.round(box.top)).toBe(tops[1]);
}

/** One Storybook: Rollin’ Asia's nine pictures in three rows of three, with the restaurant's site and its Storybook linked under them. */
export const OneStorybook = meta.story({
  args: { location: { project: 'rollin-asia', shot: null, overlay: null } },
  play: async ({ canvas }) => {
    const link = await canvas.findByRole('link', { name: /^View the Rollin’ Asia Storybook/ });
    await waitFor(() => expect(link).toBeVisible());
    await expect(link).toHaveAttribute('href', 'https://rollinasia-storybook.vercel.app/');
    await expect(link).toHaveAttribute('target', '_blank');
    const site = canvas.getByRole('link', { name: /^Visit Rollin’ Asia/ });
    await expect(site).toHaveAttribute('href', 'https://rollinasiarestaurant.com/');
    await expect(site).toHaveAttribute('target', '_blank');
    // No details sheet: nothing under the pictures but the links.
    await expect(canvas.queryByRole('button', { name: 'Scroll for details' })).toBeNull();
    const pictures = canvas.getAllByRole('button', { name: /^Rollin’ Asia, picture \d of 9/ });
    await expect(pictures).toHaveLength(9);
    await waitFor(() => expectInTheMiddle(canvas.getByRole('button', { name: /^Rollin’ Asia, picture 1 of 9/ }), pictures));
  },
});

/** Two Storybooks side by side: Nimbus has one for the product and one for the blog. */
export const TwoStorybooks = meta.story({
  args: { location: { project: 'nimbus-design-systems', shot: null, overlay: null } },
  play: async ({ canvas }) => {
    const product = await canvas.findByRole('link', { name: /^View the Nimbus product Storybook/ });
    await waitFor(() => expect(product).toBeVisible());
    await expect(product).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-v1/');
    await expect(canvas.getByRole('link', { name: /^View the Nimbus blog Storybook/ })).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-webflow/');
  },
});

/** Nine pictures (EventPipe, Dec 8 2026): three rows round the middle, the logo picture in the exact middle, and its two Storybooks linked under them. */
export const NinePictures = meta.story({
  args: { projects: [EVENTPIPE_WORK, NIMBUS_WORK], location: { project: 'eventpipe', shot: null, overlay: null } },
  play: async ({ canvas }) => {
    const presto = await canvas.findByRole('link', { name: /^View the Presto booking Storybook/ });
    await waitFor(() => expect(presto).toBeVisible());
    await expect(presto).toHaveAttribute('href', 'https://epprestodesign.github.io/presto-2026/?path=/docs/start-here-overview--docs');
    await expect(canvas.getByRole('link', { name: /^View the EventPipe design system Storybook/ })).toHaveAttribute(
      'href',
      'https://epprestodesign.github.io/eventpipe-prototype-ds/?path=/docs/start-here-overview--docs',
    );
    const pictures = canvas.getAllByRole('button', { name: /^EventPipe, picture \d+ of 9/ });
    await expect(pictures).toHaveLength(9);
    await waitFor(() => expectInTheMiddle(canvas.getByRole('button', { name: /^EventPipe, picture 1 of 9/ }), pictures));
  },
});
