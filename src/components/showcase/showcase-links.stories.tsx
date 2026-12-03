import { useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase, type ShowcaseProps } from './showcase';
import { SHOWCASE_HOME, showcasePath, type ShowcaseLocation } from './showcase-location';

/** Deep links: every project and picture has its own address, and the address follows the visitor. */
const meta = preview.meta({
  title: 'Showcase (new base)/Links and Addresses',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: LEGACY_SHOWCASE,
});

/** A link straight to one picture: TowerIQ, picture 4. */
export const DeepLinkToPicture = meta.story({
  args: { location: { project: 'toweriq', shot: 4, overlay: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'TowerIQ details' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: /^TowerIQ, picture 4 of 15/ })).toHaveAttribute('aria-current', 'true');
  },
});

/** A link to a project that does not exist lands on the covers. */
export const DeepLinkUnknownProject = meta.story({
  args: { location: { project: 'not-a-project', shot: 2, overlay: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: /picture 2 of/ })).not.toBeInTheDocument();
    await expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible();
  },
});

/** Stands in for the browser: keeps the location and shows the address it would have. */
function WithAddressBar(props: ShowcaseProps) {
  const [location, setLocation] = useState<ShowcaseLocation>(props.location ?? SHOWCASE_HOME);
  return (
    <div className="flex h-svh flex-col">
      <p className="flex items-center gap-3 border-b border-border bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
        <output aria-label="Address">#{showcasePath(location)}</output>
        <button type="button" className="ml-auto underline" onClick={() => setLocation({ project: 'one-bite', shot: 2, overlay: null })}>
          Follow a link to One Bite, picture 2
        </button>
      </p>
      <div className="relative flex-1">
        <Showcase
          {...props}
          fill="container"
          location={location}
          onLocationChange={(next, mode) => {
            props.onLocationChange?.(next, mode);
            setLocation(next);
          }}
        />
      </div>
    </div>
  );
}

/**
 * Every place has its own address. Opening a project or a picture adds a step to the browser's
 * history; moving to the next picture replaces the address, so Back leaves the filmstrip in one step.
 */
export const AddressFollowsYou = meta.story({
  args: { onLocationChange: fn() },
  render: (args) => <WithAddressBar {...args} />,
  play: async ({ canvas, args }) => {
    const address = canvas.getByRole('status', { name: 'Address' });
    await expect(address).toHaveTextContent('#/showcase');

    await userEvent.click(canvas.getByRole('img', { name: /Printed mailer box|Pawlicy Advisor comparison/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: null, overlay: null }, 'push');

    await userEvent.click(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 3 of 13/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/3'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 3, overlay: null }, 'push');

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/4'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 4, overlay: null }, 'replace');

    // A link arriving from outside (browser back or forward, a pasted URL) moves the Showcase.
    await userEvent.click(canvas.getByRole('button', { name: 'Follow a link to One Bite, picture 2' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /^One Bite, picture 2 of 8/ })).toHaveAttribute('aria-current', 'true'));
    await expect(address).toHaveTextContent('#/showcase/one-bite/2');

    await userEvent.click(canvas.getByRole('button', { name: 'Resume' }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/resume'));
  },
});
