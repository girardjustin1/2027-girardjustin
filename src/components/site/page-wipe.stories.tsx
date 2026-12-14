import { useRef, useState } from 'react';
import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { BotAvatar } from 'bot-avatars';

import { AVATAR } from '@/content/landing';

import { PageWipe, runWipe } from './page-wipe';

/** Two stand-in pages and a button that moves between them with the wipe, as the site does between About and Work. */
function Demo() {
  const panel = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState<'About' | 'Work'>('About');
  return (
    <div className="min-h-svh bg-background p-10 font-sans text-foreground">
      <h1 className="text-6xl font-semibold">{page}</h1>
      <button type="button" className="mt-6 rounded-full bg-foreground px-5 py-2 text-background" onClick={() => runWipe(panel.current, () => setPage((was) => (was === 'About' ? 'Work' : 'About')))}>
        Go to {page === 'About' ? 'Work' : 'About'}
      </button>
      <PageWipe ref={panel} guide={<BotAvatar {...AVATAR} color="#ffffff" brightness={1} state="default" />} />
    </div>
  );
}

const meta = preview.meta({ component: PageWipe, parameters: { layout: 'fullscreen' } });

/** Press the button: the dark panel rises with his avatar in white, the page changes under it, and the avatar leads the panel off the top. */
export const AboutToWork = meta.story({
  render: () => <Demo />,
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Go to Work' }));
    const panel = canvasElement.querySelector<HTMLElement>('[data-page-wipe]')!;
    // It covers the window before the page changes, so the change is never seen.
    await waitFor(() => expect(panel.dataset.pageWipe).toBe('covered'), { timeout: 2000 });
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Work');
    // The guide is in view, in the middle, while the page changes.
    const guide = canvasElement.querySelector<HTMLElement>('[data-wipe-guide]')!;
    const box = guide.getBoundingClientRect();
    await expect(box.bottom).toBeGreaterThan(0);
    await expect(box.top).toBeLessThan(window.innerHeight);
    // Then it leaves and hides again.
    await waitFor(() => expect(getComputedStyle(panel).display).toBe('none'), { timeout: 3000 });
  },
});
