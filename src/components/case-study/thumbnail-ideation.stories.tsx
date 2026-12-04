import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HomePage } from '@/components/home/home-page';
import { HOME_PROPS } from '@/content/home-props';
import { withSuggestedCovers } from '@/content/project-covers';
import { THUMBNAIL_PICKS, THUMBNAIL_SETS, type ThumbnailOption, type ThumbnailSet } from '@/content/thumbnails';

import { ComponentCollage } from './component-collage';
import { CompositeFigure } from './composite-figure';

function Cover({ option }: { option: ThumbnailOption }) {
  if (option.collage) return <ComponentCollage collage={option.collage} />;
  return option.composite ? <CompositeFigure composite={option.composite} /> : null;
}

/** One project's options in a row, each labelled. */
function ThumbnailBoard({ sets }: { sets: ThumbnailSet[] }) {
  return (
    <div className="bg-background px-6 py-10 text-foreground sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        {sets.map((set) => (
          <section key={set.project} aria-label={set.name} className="flex flex-col gap-4">
            <h2 className="font-heading text-xl tracking-tight">{set.name}</h2>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {set.options.map((o, i) => (
                <li key={o.id} className="flex flex-col gap-2">
                  <Cover option={o} />
                  <p className="flex items-center gap-2 text-sm">
                    <span className="font-mono text-xs text-muted-foreground">{String.fromCharCode(65 + i)}</span>
                    <span>{o.label}</span>
                    {o.pick && (
                      <span className="rounded-sm border border-brand/50 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-brand uppercase">
                        Suggested
                      </span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/**
 * Cover image ideas for the five home page projects. Backdrops come from Higgsfield (no UI in
 * them); the devices are ls.graphics renders of the real screens, layered in code.
 */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Home/Cover Images',
  component: ThumbnailBoard,
  parameters: { layout: 'fullscreen' },
  args: { sets: THUMBNAIL_SETS },
});

/** Every option for every project. */
export const AllProjects = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'EventPipe' })).toBeVisible();
    await expect(canvas.getAllByText('Suggested')).toHaveLength(THUMBNAIL_SETS.length);
  },
});

export const Nimbus = meta.story({ args: { sets: THUMBNAIL_SETS.filter((s) => s.project === 'nimbus') } });
export const TenForeGolf = meta.story({ args: { sets: THUMBNAIL_SETS.filter((s) => s.project === 'tenfore-golf') } });
export const EventPipe = meta.story({ args: { sets: THUMBNAIL_SETS.filter((s) => s.project === 'eventpipe') } });
export const MerakiSpa = meta.story({ args: { sets: THUMBNAIL_SETS.filter((s) => s.project === 'meraki') } });
export const RollinAsia = meta.story({ args: { sets: THUMBNAIL_SETS.filter((s) => s.project === 'rollin-asia') } });

/** The five suggested covers at full size (also the source for the baked JPGs in assets/projects/v2). */
export const SuggestedSet = meta.story({
  render: () => (
    <div className="bg-background p-10">
      <div className="mx-auto flex w-[800px] max-w-full flex-col gap-10">
        {THUMBNAIL_PICKS.map((o) => (
          <div key={o.id} data-thumb={o.id}>
            <Cover option={o} />
          </div>
        ))}
      </div>
    </div>
  ),
});

/** The real home page with the five suggested covers in place of the current ones. */
export const OnTheHomePage = meta.story({
  render: () => <HomePage {...HOME_PROPS} backdrop="contour-tide" projects={withSuggestedCovers(HOME_PROPS.projects)} />,
});

/** The same covers in the numbered list layout. */
export const OnTheHomePageList = meta.story({
  render: () => (
    <HomePage {...HOME_PROPS} backdrop="contour-tide" workLayout="list" projects={withSuggestedCovers(HOME_PROPS.projects)} />
  ),
});
