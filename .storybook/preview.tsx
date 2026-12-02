import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

// Same global CSS as the app: Tailwind v4, shadcn theme tokens, fonts.
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: 'Light / dark theme (toggles the `.dark` class shadcn uses)',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
    surface: {
      description: 'Container colours (sets data-surface on <html>, see src/index.css)',
      toolbar: {
        title: 'Surfaces',
        icon: 'paintbrush',
        items: [
          { value: 'warm', title: 'Warm greys (ramp.com)' },
          { value: 'neutral', title: 'Neutral greys' },
        ],
        dynamicTitle: true,
      },
    },
    typeface: {
      description: 'Typeface preset (sets data-typeface on <html>, see src/index.css)',
      toolbar: {
        title: 'Typeface',
        icon: 'paragraph',
        items: [
          { value: 'default', title: 'Current: Inter / Plus Jakarta / DM Mono' },
          { value: 'fragment-labels', title: 'Fragment Mono labels' },
          { value: 'inter-fragment', title: 'Inter + Fragment Mono (hansoljang.com)' },
          { value: 'serif-headings', title: 'Serif headings: Libre Baskerville (rachelchen.tech)' },
          { value: 'all-mono', title: 'All mono: Fragment Mono' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    typeface: 'default',
    surface: 'warm',
  },
  decorators: [
    (Story, context) => {
      const root = document.documentElement;
      root.classList.toggle('dark', context.globals.theme === 'dark');
      if ((context.globals.surface ?? 'warm') === 'warm') root.dataset.surface = 'warm';
      else delete root.dataset.surface;
      const typeface = context.globals.typeface ?? 'default';
      if (typeface === 'default') delete root.dataset.typeface;
      else root.dataset.typeface = typeface;
      return (
        // key remounts the story so layout that measures text (ResumeDocument) re-measures.
        <div key={typeface} className="bg-background text-foreground">
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    layout: 'centered',
    options: {
      storySort: {
        order: ['Start Here', 'Pages', 'Case Studies', 'Sections', 'Media', 'Lab', 'UI', 'Archive'],
      },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
