import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase, type ShowcaseProps } from './showcase';
import { SHOWCASE_HOME, parseShowcasePath, showcasePath, type ShowcaseLocation } from './showcase-location';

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
    // No project is open: no picture in view, no "Scroll for details" button, no details sheet.
    await expect(canvas.queryByRole('button', { name: /picture 2 of/ })).not.toBeInTheDocument();
    await expect(canvas.queryByRole('button', { name: 'Scroll for details' })).toBeNull();
    await expect(canvas.queryByRole('dialog')).toBeNull();
    // The covers rise in on load, so the first one takes a moment to show.
    await waitFor(() => expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible());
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
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: null, overlay: null, details: false }, 'push');

    await userEvent.click(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 3 of 13/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/3'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 3, overlay: null, details: false }, 'push');

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/4'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 4, overlay: null, details: false }, 'replace');

    // A link arriving from outside (browser back or forward, a pasted URL) moves the Showcase.
    await userEvent.click(canvas.getByRole('button', { name: 'Follow a link to One Bite, picture 2' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /^One Bite, picture 2 of 8/ })).toHaveAttribute('aria-current', 'true'));
    await expect(address).toHaveTextContent('#/showcase/one-bite/2');

    await userEvent.click(canvas.getByRole('button', { name: 'Resume' }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/resume'));
  },
});

/** A link straight to a project's details: `/showcase/toweriq/details` opens on the sheet, over the mosaic. */
export const DeepLinkToDetails = meta.story({
  args: { location: parseShowcasePath('/showcase/toweriq/details')! },
  play: async ({ canvas, args }) => {
    await expect(args.location).toEqual({ project: 'toweriq', shot: null, overlay: null, details: true });
    const sheet = canvas.getByRole('dialog', { name: 'TowerIQ: Project details' });
    await expect(sheet).toBeVisible();
    await expect(within(sheet).getByRole('heading', { level: 2, name: 'TowerIQ' })).toBeVisible();
    // The project's button and pictures are out of reach behind the sheet.
    const button = canvas.getByRole('button', { name: 'Scroll for details' });
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(button).not.toBeVisible();
    await expect(canvas.queryByRole('button', { name: /^TowerIQ, picture/ })).toBeNull();
    // One step back lands on the project's mosaic, not on the covers.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(button).toBeVisible());
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getAllByRole('button', { name: /^TowerIQ, picture/ })).toHaveLength(15);
  },
});

/**
 * The details sheet has its own address. Opening it adds `/details`; a click on the dark ground
 * round the panel closes it and the address is the project's again. Both are steps for Back.
 */
export const DetailsCloseOnTheGround = meta.story({
  args: { location: { project: 'toweriq', shot: null, overlay: null }, onLocationChange: fn() },
  render: (args) => <WithAddressBar {...args} />,
  play: async ({ canvas, canvasElement, args }) => {
    const address = canvas.getByRole('status', { name: 'Address' });
    const button = canvas.getByRole('button', { name: 'Scroll for details' });
    await userEvent.click(button);
    const sheet = await canvas.findByRole('dialog', { name: 'TowerIQ: Project details' });
    await waitFor(() => expect(sheet).toBeVisible());
    await expect(address).toHaveTextContent('#/showcase/toweriq/details');
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'toweriq', shot: null, overlay: null, details: true }, 'push');

    // A click on the panel itself changes nothing.
    await userEvent.click(within(sheet).getByRole('heading', { level: 2, name: 'TowerIQ' }));
    await expect(canvas.getByRole('dialog')).toBe(sheet);
    await expect(args.onLocationChange).toHaveBeenCalledTimes(1);

    await userEvent.click(canvasElement.querySelector('[data-sheet-ground]')!);
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(address).toHaveTextContent(/#\/showcase\/toweriq$/);
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'toweriq', shot: null, overlay: null, details: false }, 'push');
    await waitFor(() => expect(button).toHaveFocus());
  },
});
