import { defineMain } from '@storybook/react-vite/node';

/**
 * Stories kept to Justin's machine, like their addresses on the site (Q23, Dec 4 2026: "only keep on
 * my local"). `storybook dev` shows them; every `storybook build` (Vercel and Pages) leaves them out.
 * Resume Tool lists the held-back bullets (audit F-46, Dec 6 2026). The old-site Archive carries
 * withdrawn and flagged claims (audit F-47; Justin, Dec 6 2026: "Local only").
 */
const LOCAL_ONLY_STORIES = ['resume-tool', 'legacy-archive'];
const PUBLIC_BUILD = process.argv.includes('build');
const STORY_FILES = PUBLIC_BUILD
  ? `../src/**/!(${LOCAL_ONLY_STORIES.join('|')}).stories.@(js|jsx|mjs|ts|tsx)`
  : '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    STORY_FILES
  ],
  // Sidebar order. The sidebar is grouped by concept: the two site concepts first, then what they
  // share. Add a new group here when you add one, or it lands at the bottom of its level.
  // Map for people: src/start-here/overview.mdx. Restart Storybook after changing this.
  "storySorts": [
    {
      order: [
        'Start Here',
      'Landing Page',
      ['Page', 'About Page', 'Experience Timeline', 'Avatar Crew','Cheer Word','Confetti Burst','Cascade Text', 'Photo Table', 'Nav', 'Header', 'Photo Fan', 'Logo Grid', 'What I Do', 'Why Grid', 'Quote Pile', 'FAQ', 'Booking Footer', 'Pill Button', 'Step Cards'],
        'Showcase (new base)',
        ['Screens', 'Motion and Scrolling', 'Links and Addresses', 'Phone', 'Drafts', ['Home Page (Klarna layout)', 'Font Candidates', 'About Page', 'About Page (Hairline figures)', 'About Scroll Steps', 'Offering List', 'Type and Wipe Transition']],
        'Scrolling Site (first build)',
        [
          'Home',
          ['Layouts', 'Intro Copy', 'Intro Effects', 'Card Reveals', 'Backgrounds', 'Cover Images'],
          'About',
          ['Page', 'Section and Copy Options'],
          'Resume',
          'Case Studies',
          ['Template', 'Nimbus', 'EventPipe', 'TenFore'],
        ],
        'Shared Parts',
        ['Site Shell', 'Cursor Follower', 'Cover Row', 'Logo Roll', 'App Dock', 'Toolkit', 'Resume Parts', 'Resume PDF (Letter)', 'Resume Sheets (two pages)', 'Resume Preview', 'Media', 'UI'],
        'Tools',
        'Effects Lab',
        'Archive',
      ],
    },
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite"
});
