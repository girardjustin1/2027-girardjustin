import { expect, fn, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ABOUT_ANGLES, ABOUT_PAGE, ABOUT_REST_B } from '@/content/about-page';
import { JUSTIN_RESUME } from '@/content/justin-resume';

import { AboutPage, forgetCheer } from './about-page';
import { ABOUT_SECTIONS, aboutSectionElement } from './about-sections';
import { roleSlug } from './experience-timeline';

/**
 * The About page, as it runs at the prototype's `#/about`, in the landing page's type and frame:
 * a very large headline; photos; an introduction; what he is like to work with, on a dark sheet;
 * a block for each kind of reader; his work history from the resume, as a timeline; personal projects;
 * and the booking calendar (a block on life outside work can be given too; the site's page has none). The words are the GJ Copywriter Agent's; the opening comes in more than one
 * angle (see the angle stories), so they can be compared.
 */
const meta = preview.meta({
  title: 'Landing Page/About Page',
  component: AboutPage,
  parameters: { layout: 'fullscreen' },
  args: ABOUT_PAGE,
});

/** The whole page, with the angle that is on the site. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement, args }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: args.hero.title })).toBeVisible();
    // Sections in order.
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual(['about-intro', 'about-values', 'about-readers', 'about-experience', 'about-projects', 'about-booking']);
    // No "Away from work" block (Justin took it off the page).
    await expect(canvas.queryByText('Away from work')).toBeNull();
    // The dark sheet is titled "Convictions": five, each with a drawing.
    const sheet = within(canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-values"]')!);
    await expect(sheet.getByRole('heading', { level: 2, name: 'Convictions' })).toBeInTheDocument();
    await expect(sheet.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    await expect(canvasElement.querySelectorAll('section[aria-labelledby="about-values"] li svg')).toHaveLength(5);
    // Each conviction's name and its line fade in word by word as its row comes into view, the name first.
    const rows = [...canvasElement.querySelectorAll<HTMLElement>('section[aria-labelledby="about-values"] li')];
    for (const row of rows) await expect(row.querySelectorAll('[data-cascade]')).toHaveLength(2);
    rows[0].scrollIntoView({ block: 'center' });
    await waitFor(() => expect(rows[0].querySelectorAll('[data-cascade][data-in]')).toHaveLength(2), { timeout: 4000 });
    const [name, line] = [...rows[0].querySelectorAll<HTMLElement>('[data-cascade]')];
    await expect(parseFloat(getComputedStyle(line.querySelector('span')!).transitionDelay)).toBeGreaterThan(parseFloat(getComputedStyle(name.querySelector('span')!).transitionDelay));
    // Above the headline: his avatar with four friends, as one picture for a screen reader.
    await expect(canvas.getByRole('img', { name: /avatar with four friends/ })).toBeInTheDocument();
    // The photos' block is centred on the page like the other sections, however wide the window.
    const figure = canvasElement.querySelector<HTMLElement>('[data-about-photos]')!;
    await expect(getComputedStyle(figure).marginLeft).toBe(getComputedStyle(figure).marginRight);
    await expect(getComputedStyle(figure).maxWidth).toBe('1600px');
    // At the top: six prints on a table, each movable and each described, with small things scattered
    // round them on the page (decoration: hidden from screen readers).
    const prints = canvasElement.querySelectorAll<HTMLImageElement>('[data-about-photos] [data-table-print] img');
    await expect(prints).toHaveLength(args.photos!.length);
    for (const print of prints) await expect(print.alt.length).toBeGreaterThan(10);
    const things = canvasElement.querySelectorAll('[data-about-photos] [data-table-object]');
    await expect(things.length).toBeGreaterThanOrEqual(10);
    for (const thing of things) await expect(thing).toHaveAttribute('aria-hidden', 'true');
    // The bar stays at the top, with About among its links.
    const bar = canvasElement.querySelector<HTMLElement>('[data-landing-nav]')!;
    await expect(within(bar).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#/about');
    // The work history is a timeline with everything in view: the resume's roles, his freelance work first,
    // then EventPipe (Dec 8 2026), and TenFore Golf left off, as Justin asked.
    const roles = [...canvasElement.querySelectorAll('[data-experience-timeline] > li h3')].map((row) => row.textContent ?? '');
    await expect(roles[0]).toContain('Self-employed');
    await expect(roles[1]).toContain('EventPipe');
    await expect(roles.some((row) => row.includes('TenFore Golf'))).toBe(false);
    // The timeline shows every role in the resume data.
    await expect(roles).toHaveLength(JUSTIN_RESUME.experience.length);
    await expect(within(canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-experience"]')!).queryAllByRole('button')).toHaveLength(0);
    // Nimbus links the live blog and the Storybook of the blog design kit built for their Webflow site.
    const nimbus = within(canvasElement.querySelector<HTMLElement>('#role-nimbus')!);
    await expect(nimbus.getByRole('link', { name: 'Visit blog' })).toHaveAttribute('href', 'https://www.nimbus.co/news');
    await expect(nimbus.getByRole('link', { name: 'View Storybook' })).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-webflow/?path=/docs/overview--docs');
    // The two blocks for readers each open with a drawing, which draws itself in when they come into view.
    const blocks = canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-readers"]')!;
    await expect(blocks.querySelectorAll('li svg[data-reader-icon]')).toHaveLength(2);
    for (const drawing of blocks.querySelectorAll('svg[data-reader-icon]')) await expect(drawing).toHaveAttribute('aria-hidden', 'true');
    blocks.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(blocks).toHaveAttribute('data-in'), { timeout: 3000 });
    // Roles link to where the work can be seen: live sites and hosted Storybooks, opening in a new tab, never code.
    const role = (slug: string) => within(canvasElement.querySelector<HTMLElement>(`#role-${slug}`)!);
    await expect(role('eventpipe').getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      'https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/start-here-overview--docs',
    ]);
    await expect(role('fusion-worldwide').getByRole('link', { name: 'Visit site' })).toHaveAttribute('href', 'https://www.fusionww.com/');
    await expect(role('pawlicy-advisor').getByRole('link', { name: 'Visit site' })).toHaveAttribute('href', 'https://www.pawlicy.com/');
    await expect(role('tablelist').getByRole('link', { name: 'Download Tablelist App' })).toHaveAttribute('href', 'https://apps.apple.com/us/app/tablelist/id634444177');
    await expect(within(canvasElement.querySelector<HTMLElement>('[id^="role-draftkings"]')!).getByRole('link', { name: 'Visit site' })).toHaveAttribute('href', 'https://draftkings.com/');
    await expect(role('barstool-sports').getByRole('link', { name: 'Download One Bite App' })).toHaveAttribute('href', 'https://apps.apple.com/us/app/one-bite-by-barstool-sports/id1356660515');
    // (The timeline's own links; the View Resume button above it stays on the site.)
    for (const link of canvasElement.querySelectorAll('[data-experience-timeline] a')) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link.getAttribute('href')).not.toMatch(/github\.com/);
    }
    // Education carries the school's logo beside its name.
    await expect(within(canvasElement.querySelector<HTMLElement>('[data-school-logo]')!).getByRole('img', { name: /New England Institute of Art logo/ })).toBeInTheDocument();
    // Under the section's opening line, a button leads to the resume's pages.
    await expect(within(canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-experience"]')!).getByRole('link', { name: 'View Resume' })).toHaveAttribute('href', '#/resume');
    // Skills and tools come in three groups, strategy first.
    const history = within(canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-experience"]')!);
    await expect(history.getAllByRole('heading', { level: 4 }).map((name) => name.textContent)).toEqual(['Strategy and research', 'Design', 'Build and AI']);
    const groups = [...canvasElement.querySelectorAll('[data-skill-group]')];
    await expect(within(groups[0] as HTMLElement).getByText('Workshop facilitation')).toBeInTheDocument();
    for (const group of groups) await expect(group.querySelectorAll('li').length).toBeGreaterThanOrEqual(8);
    // No result bullets here (Q16b): each role has its one-line company description, and no digit of a result shows.
    await expect(args.experience.roles.flatMap((role) => role.bullets)).toHaveLength(0);
    await expect(args.experience.roles.every((role) => Boolean(role.about))).toBe(true);
    const timeline = canvasElement.querySelector<HTMLElement>('[data-experience-timeline]')!.textContent ?? '';
    await expect(timeline).not.toMatch(/%|\$\d|\d,\d{3}|Portnoy|Nardini/);
    // Personal Projects: a card each, with one link, to the case study in its Storybook, that opens in a new tab.
    const projects = within(canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-projects"]')!);
    await expect(projects.getAllByRole('heading', { level: 3 }).map((name) => name.textContent)).toEqual(['SEA Cup 2026', 'ROAR', 'MA Ticket Winners']);
    // Each card carries its project's logo: the event's own badge, and two marks in the text colour.
    await expect(projects.getByRole('img', { name: /SEA Cup 2026 logo/ })).toBeInTheDocument();
    // Each card links only the case study in its Storybook (no site, no code).
    await expect(projects.getByRole('heading', { level: 2, name: 'Personal Projects' })).toBeInTheDocument();
    await expect(projects.queryAllByRole('link', { name: 'View code' })).toHaveLength(0);
    await expect(projects.getAllByRole('link', { name: 'Read the case study' })).toHaveLength(3);
    for (const link of projects.getAllByRole('link', { name: 'Read the case study' })) await expect(link.getAttribute('href')).toMatch(/\?path=\/docs\/case-study-/);
    await expect(projects.queryAllByRole('link', { name: 'Visit site' })).toHaveLength(0);
  },
});

/**
 * Each section has a name for an address (me, convictions, fit, experience, projects, away,
 * contact). As the page scrolls, `onSection` reports the section in view, and `null` above the
 * first: the prototype puts that in the address bar (`#/about/experience`), and scrolls to a
 * section, or to a role in the work history (`#/about/experience/pawlicy-advisor`), it is given.
 */
export const ReportsTheSectionInView = meta.story({
  args: { onSection: fn() },
  play: async ({ args, canvasElement }) => {
    // Every section has its address; "away" is for a block the site's page no longer has.
    for (const { slug } of ABOUT_SECTIONS) {
      if (slug === 'away') await expect(aboutSectionElement(slug, canvasElement)).toBeNull();
      else await expect(aboutSectionElement(slug, canvasElement)).not.toBeNull();
    }
    aboutSectionElement('experience', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('experience'), { timeout: 4000 });
    window.scrollTo(0, document.documentElement.scrollHeight);
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('contact'), { timeout: 4000 });
    window.scrollTo(0, 0);
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith(null), { timeout: 4000 });
    // Every role in the timeline can be led to by its own address.
    for (const role of args.experience.roles) await expect(canvasElement.querySelector(`#role-${roleSlug(role.company)}`)).not.toBeNull();
  },
});

/**
 * The pointer comes onto "team" in the headline: the colours of the four avatars above it run
 * through the word, all five jump, and confetti in their colours is thrown over the window. That
 * happens once for each time the page is loaded; after that the word still shimmers, and no more.
 * (With reduced motion the word only takes the colours.)
 */
export const TeamCelebratesOnce = meta.story({
  // Angle 1 carries the cheer on "team"; the page opens on angle 3 since Dec 14 2026.
  args: { hero: { ...ABOUT_ANGLES[0].hero, crew: ABOUT_PAGE.hero.crew, cheer: { word: 'team' } }, intro: ABOUT_ANGLES[0].intro },
  play: async ({ canvas, canvasElement, userEvent }) => {
    forgetCheer();
    const page = canvasElement.ownerDocument;
    const word = canvasElement.querySelector<HTMLElement>('h1 [data-cheer-word]')!;
    await expect(word).toHaveTextContent('team');
    // The headline still reads as one sentence.
    await expect(canvas.getByRole('heading', { level: 1, name: 'The whole team on the same page' })).toBeVisible();
    const crew = canvas.getByRole('img', { name: /avatar with four friends/ });
    await waitFor(() => expect(crew.querySelectorAll('[data-crew-friend]')).toHaveLength(4), { timeout: 3000 });

    await userEvent.hover(word);
    await expect(word).toHaveAttribute('data-shimmering');
    await waitFor(() => expect(crew).toHaveAttribute('data-leaping'), { timeout: 2000 });
    await waitFor(() => expect(page.querySelector('[data-confetti-burst] canvas')).not.toBeNull(), { timeout: 4000 });
    await expect(page.querySelectorAll('[data-confetti-burst]')).toHaveLength(1);
    // The band running through the word is made of the four friends' colours.
    const band = getComputedStyle(word).backgroundImage;
    await expect((band.match(/rgb\(/g) ?? []).length).toBeGreaterThanOrEqual(4);

    // It ends: the word is ink again and the five are back in their places.
    await userEvent.unhover(word);
    await waitFor(() => expect(word).not.toHaveAttribute('data-shimmering'), { timeout: 4000 });
    await waitFor(() => expect(crew).not.toHaveAttribute('data-leaping'), { timeout: 5000 });

    // A second visit of the pointer: the shimmer, and nothing else.
    await userEvent.hover(word);
    await expect(word).toHaveAttribute('data-shimmering');
    await new Promise((resolve) => setTimeout(resolve, 500));
    await expect(crew).not.toHaveAttribute('data-leaping');
    await expect(page.querySelectorAll('[data-confetti-burst]').length).toBeLessThanOrEqual(1);
  },
});

/** The other angles on the opening (headline, the sentence under it and the introduction), one story each. Angle 3 is the page's own since Dec 14 2026. */
export const AngleOne = meta.story({
  args: { hero: { ...ABOUT_ANGLES[0].hero, crew: ABOUT_PAGE.hero.crew, cheer: { word: 'team' } }, intro: ABOUT_ANGLES[0].intro },
});

export const AngleTwo = meta.story({
  args: ABOUT_ANGLES[1] ? { hero: { ...ABOUT_ANGLES[1].hero, crew: ABOUT_PAGE.hero.crew }, intro: ABOUT_ANGLES[1].intro } : {},
});

export const AngleThree = meta.story({
  args: ABOUT_ANGLES[2] ? { hero: { ...ABOUT_ANGLES[2].hero, crew: ABOUT_PAGE.hero.crew }, intro: ABOUT_ANGLES[2].intro } : {},
});

/**
 * The page's own opening since Dec 14 2026: "I love making things", where "making things" runs the crew's rainbow
 * through its letters by itself as the line loads, and the crew jump and throw confetti once.
 */
export const MakingThingsCelebratesOnLoad = meta.story({
  play: async ({ canvas, canvasElement }) => {
    forgetCheer();
    await expect(canvas.getByRole('heading', { level: 1, name: 'I love making things' })).toBeVisible();
    const word = canvasElement.querySelector<HTMLElement>('h1 [data-cheer-word]')!;
    await expect(word).toHaveTextContent('making things');
    // With no pointer anywhere near it, the band runs through by itself.
    await waitFor(() => expect(word).toHaveAttribute('data-shimmering'), { timeout: 5000 });
  },
});

/** Without the blocks for each reader and without the photos: the page still holds together. */
export const Bare = meta.story({
  args: { readers: [], photos: [], outside: undefined, projects: undefined },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-about-photos]')).toBeNull();
    await expect(canvasElement.querySelector('section[aria-labelledby="about-outside"]')).toBeNull();
  },
});

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      // The transform keeps the page's fixed bar inside this frame (it then scrolls away with the page, here only).
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
});

/** Draft for Justin to compare (Dec 14 2026): the rest of the page with option B. The page itself uses option A (Default). */
export const RestOfPageOptionB = meta.story({
  name: 'Rest of page, option B',
  args: {
    ...ABOUT_PAGE,
    values: {
      ...ABOUT_PAGE.values!,
      items: ABOUT_PAGE.values!.items.map((item) =>
        item.name === 'Say it plainly' ? { ...item, text: ABOUT_REST_B.plainly } : item.name === 'Build to learn' ? { ...item, text: ABOUT_REST_B.learn } : item,
      ),
    },
    readers: ABOUT_PAGE.readers!.map((reader, i) => ({ ...reader, text: i === 0 ? ABOUT_REST_B.team : ABOUT_REST_B.partner })),
    projects: { ...ABOUT_PAGE.projects!, text: ABOUT_REST_B.projects },
  },
  play: async ({ canvasElement }) => {
    // The convictions' words may be split across elements, so check the page's text as a whole.
    const text = (canvasElement.textContent ?? '').replace(/\s+/g, ' ');
    await expect(text).toContain('I label a prototype as a prototype');
    await expect(text).toContain('Ideas I wanted to try');
  },
});
