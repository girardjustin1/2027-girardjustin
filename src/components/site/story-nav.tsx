import { SiteNav, type NavLink } from './site-shell';

/** Where the global nav points inside Storybook, so the pages can be clicked through. */
export const STORY_LINKS = {
  work: '/?path=/story/pages-home--default',
  about: '/?path=/story/pages-about--as-page',
  resume: '/?path=/story/pages-resume--default',
} as const;

export function storyNavLinks(active: keyof typeof STORY_LINKS): NavLink[] {
  return [
    { label: 'Work', href: STORY_LINKS.work, active: active === 'work' },
    { label: 'About', href: STORY_LINKS.about, active: active === 'about' },
    { label: 'Resume', href: STORY_LINKS.resume, active: active === 'resume' },
  ];
}

/** The global nav as stories use it: JG decodes into the name, links open the matching story. */
export function StoryNav({ active, className }: { active: keyof typeof STORY_LINKS; className?: string }) {
  return (
    <SiteNav
      brand="JG"
      brandName="Justin Girard"
      homeHref={STORY_LINKS.work}
      links={storyNavLinks(active)}
      linkTarget="_top"
      onToggleTheme={() => document.documentElement.classList.toggle('dark')}
      className={className}
    />
  );
}

/** Container override that lines the bar up with the case study page. */
export const CASE_STUDY_BAR = 'max-w-[1100px] px-6 sm:px-6';
