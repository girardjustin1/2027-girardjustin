import preview from '../../../.storybook/preview';

import { Toolkit } from './toolkit';

const meta = preview.meta({
  title: 'Shared Parts/Toolkit',
  component: Toolkit,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="bg-background p-10">
        <div className="mx-auto max-w-3xl">
          <Story />
        </div>
      </div>
    ),
  ],
});

/** Justin's apps as a light dock on a soft panel: hover to magnify and see names. */
export const Default = meta.story();
