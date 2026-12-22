import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotAvatar } from 'bot-avatars';
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';

import { ABOUT_BACKDROP_CLEARANCE, AboutPageBackdrop } from '@/components/about/about-page-backdrop';
import { AboutSection } from '@/components/about/about-section';
import { Toolkit } from '@/components/app-dock/toolkit';
import { CaseStudyPage } from '@/components/case-study/case-study';
import { CursorFollower } from '@/components/cursor/cursor-follower';
import { HomePage } from '@/components/home/home-page';
import { AboutPage } from '@/components/landing/about-page';
import { aboutSectionElement, isAboutSection, type AboutSection as AboutPageSection } from '@/components/landing/about-sections';
import { LandingNav } from '@/components/landing/landing-nav';
import { LandingPage } from '@/components/landing/landing-page';
import { isLandingSection, landingSectionElement, type LandingSection } from '@/components/landing/landing-sections';
import { LogoRoll } from '@/components/logos/logo-roll';
import { ResumePage } from '@/components/resume/resume-page';
import { ResumeAvatar, ResumeSheets } from '@/components/resume-document/resume-sheets';
import { PageWipe, runWipe } from '@/components/site/page-wipe';
import { pageContainer, SiteFooter, SiteNav } from '@/components/site/site-shell';
import { aboutWithOption } from '@/content/about-options';
import { NIMBUS_CASE_STUDY } from '@/content/case-studies/nimbus';
import { TENFORE_CASE_STUDY } from '@/content/case-studies/tenfore';
import { ABOUT_PAGE } from '@/content/about-page';
import { AVATAR, LANDING } from '@/content/landing';
import { HOME_MOTION, HOME_PROPS } from '@/content/home-props';
import { listenForContactClicks, trackPage } from '@/lib/analytics';
import { JUSTIN_RESUME } from '@/content/justin-resume';
import { JUSTIN_EXPERIENCE_NOTE, JUSTIN_TOP_SKILLS, JUSTIN_RESUME_SHEETS, JUSTIN_PDF_CONTACTS, JUSTIN_SHEET_TITLES, JUSTIN_SKILL_LINES, withTypographicApostrophes, JUSTIN_MORE_ROLES, JUSTIN_MORE_ROLES_AFTER } from '@/content/justin-resume-sheets';
import { ROLL_LOGOS } from '@/content/logos';
import { withSuggestedCovers } from '@/content/project-covers';
import { FEATURED_PROJECTS } from '@/content/projects';
import { SAMPLE_CASE_STUDY } from '@/content/sample-case-study';
import { Showcase } from '@/components/showcase/showcase';
import { SHOWCASE_HOME, parseShowcasePath, showcasePath, type ShowcaseLocation } from '@/components/showcase/showcase-location';
import { SITE_SHOWCASE } from '@/content/showcase-legacy';
import { useScrollLock } from '@/lib/use-scroll-lock';

/**
 * Composed site prototype: every section from Storybook assembled into clickable pages.
 * Hash routes keep it a single static page: #/ (the landing page)  #/about (the About page)  #/resume (the resume's pages, over the landing page)  #/work/<id>  #/first-build/about  #/first-build/resume
 * the landing page's sections: #/work  #/process  #/clients  #/what-i-do  #/why  #/quotes  #/faq  #/contact
 * (each leads to its section, and the address follows the page as it scrolls)
 * the first build's home: #/first-build
 * and the showcase with its deep links: #/showcase/<project>  #/showcase/<project>/<picture>  #/showcase/about
 * (closing any of them returns to the landing page)
 */
/** The landing page's own addresses: its top, and its "Selected work" section. */
/** Justin's resume tool, at an address of its own that nothing on the site links to; fetched only when it is opened. */
/**
 * Local only (Justin, checklist doc Q23, Dec 4 2026: "please take down https://girardjustin.com/#/resume/tool and
 * https://girardjustin.com/#/first-build from production and only keep on my local"): these addresses work
 * on the dev server and nowhere else. A production build leaves them out, and an old link to one of them
 * lands on the home page.
 */
const LOCAL_ONLY = import.meta.env.DEV;
const LOCAL_ONLY_ROUTES = ['/first-build', '/first-build/about', '/first-build/resume', '/resume/tool'];
// Since Dec 15 2026 the tool is also his job-application archive: #/resume/tool/<folder>, #/resume/tool/market.
const ResumeToolPage = LOCAL_ONLY ? lazy(() => import('@/content/applications/archive-page')) : ((() => null) as (props: { route: string }) => null);
const onResumeTool = (route: string) => route === '/resume/tool' || route.startsWith('/resume/tool/');

const HOME_ROUTE = '/';
const WORK_ROUTE = '/work';
/**
 * The resume's address is plain `/resume` (Justin, Dec 3 2026: "within showcase, can we just do resume?"),
 * though the showcase draws it as one of its overlays. `/showcase/resume`, its address until then, still
 * leads there and is put right in the address bar.
 */
const RESUME_ROUTE = '/resume';
/** A site address read as a place in the showcase, or null when it is not one. */
const siteLocation = (route: string): ShowcaseLocation | null => (route === RESUME_ROUTE ? { project: null, shot: null, overlay: 'resume' } : parseShowcasePath(route));
/** The site's address for a place in the showcase. */
const sitePath = (location: ShowcaseLocation) => (location.overlay === 'resume' ? RESUME_ROUTE : showcasePath(location));

/** Where a showcase address leads: a project, a picture or an overlay. The bare covers are the landing page now. */
const inShowcase = (route: string) => {
  const location = siteLocation(route);
  return location != null && (location.project != null || location.overlay != null);
};
/** The About page and its addresses: `/about`, `/about/<section>`, `/about/experience/<role>`. */
const onAbout = (route: string) => route === '/about' || route.startsWith('/about/');
const onLanding = (route: string) => !inShowcase(route) && !onAbout(route) && !route.startsWith('/work/') && !onResumeTool(route) && !['/first-build/resume', '/resume/print', '/first-build', '/first-build/about'].includes(route);
/** Which page an address shows, for the wipe between pages: About, the landing page (with the showcase over it), or another. */
const pageOf = (route: string) => (onAbout(route) ? 'about' : onLanding(route) || inShowcase(route) ? 'landing' : 'other');
/**
 * Whether moving from one address to another wipes (Justin, Dec 14 2026: About to Work "gets stuck and then tries to
 * go back to the top and then scroll down"): between About and the landing page, either way, when motion is wanted.
 */
const wipes = (from: string, to: string) => {
  const a = pageOf(from);
  const b = pageOf(to);
  return a !== b && a !== 'other' && b !== 'other' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

/** The landing page's own address the last time it was in the address bar: where closing the showcase returns to. */
const landingAt = { route: HOME_ROUTE };
/** The landing page's smooth scroller (GSAP ScrollSmoother), while that page is up and motion is wanted. */
const smooth = { current: null as ScrollSmoother | null };

/**
 * The smoother that is running: GSAP's own, when there is one. After a hot reload in development
 * `smooth.current` can point at a different one than GSAP keeps, and a smoother left paused blocks
 * the wheel on the whole page (Dec 8 2026: stuck after closing a project).
 */
const liveSmoother = () => ScrollSmoother.get() ?? smooth.current;

/** Scrolls the page to an element's top, or to the very top: through the smooth scroller when there is one. */
function scrollPageTo(target: HTMLElement | null, glide: boolean, at = 'top top') {
  const smoother = liveSmoother();
  if (smoother) smoother.scrollTo(target ?? 0, glide, at);
  else if (target) target.scrollIntoView({ block: 'start', behavior: glide ? 'smooth' : 'auto' });
  else window.scrollTo({ top: 0, behavior: glide ? 'smooth' : 'auto' });
}

/**
 * Where the visitor is. `nav` counts the moves that came through the address bar, so the same
 * address reached again still counts as a move (the address may have followed the scroll since).
 */
function useRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [at, setAt] = useState(() => ({ route: read(), nav: 0 }));
  useEffect(() => {
    let last = read();
    const on = () => {
      const next = read();
      // The showcase lies over the landing page, so moving between the two, or inside either, must not
      // jump the page: the landing page scrolls itself where it needs to.
      // Nor does moving about inside the About page: it scrolls itself to the section named.
      const stays = ((onLanding(last) || inShowcase(last)) && (onLanding(next) || inShowcase(next))) || (onAbout(last) && onAbout(next));
      // Between About and the landing page the wipe covers the window first, and puts the page at the top under it.
      const wiped = wipes(last, next);
      last = next;
      setAt((was) => ({ route: next, nav: was.nav + 1 }));
      if (!stays && !wiped) window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return at;
}

/**
 * Puts the section the visitor has scrolled into in the address bar: no history entry, no event and
 * nothing drawn again. The page is not told, so scrolling across a section's edge costs nothing.
 */
function followSection(section: LandingSection | null) {
  // Only while the address is the landing page's own: on the way to About (under the wipe) the page may still be
  // up and see itself at the top, and must not write #/ over #/about (Justin, Dec 14 2026: the GJ link then
  // stopped going home).
  if (!onLanding(window.location.hash.replace(/^#/, '') || HOME_ROUTE)) return;
  const route = section ? `/${section}` : HOME_ROUTE;
  if (`#${route}` === (window.location.hash || `#${HOME_ROUTE}`)) return;
  try {
    window.history.replaceState(null, '', `#${route}`);
  } catch {
    // Safari refuses more than 100 history changes in 30 seconds; the address catches up on the next section.
    return;
  }
  landingAt.route = route;
}

/** The landing page's bar. */
const LANDING_NAV = LANDING.nav ?? { brand: { short: 'GJ', full: 'Justin Girard' } };

/**
 * A link in the bar to where the address already is (the address follows the page as it scrolls, so
 * the visitor may be anywhere in that section): the address will not change, so take the page there.
 */
function sameAddress(event: MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute('href') ?? '';
  if (href !== (window.location.hash || `#${HOME_ROUTE}`)) return;
  event.preventDefault();
  const route = href.slice(1);
  if (onAbout(route)) {
    const to = aboutTarget(route);
    scrollPageTo(to.element, true, to.role ? 'top 112px' : 'top top');
    return;
  }
  const slug = href.slice(2);
  scrollPageTo(isLandingSection(slug) ? landingSectionElement(slug) : null, true);
}

/**
 * Smooths the page's scrolling with GSAP's ScrollSmoother: the page glides to where the wheel has
 * sent it instead of stepping there. `held` stops it where it is (while the showcase lies over the
 * page). Without it under reduced motion, and touch screens keep their own scrolling. Anything
 * fixed to the window (the showcase, the cursor) must stay outside this.
 */
function SmoothPage({ held, children }: { held: boolean; children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!wrapper.current || !content.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const smoother = ScrollSmoother.create({ wrapper: wrapper.current, content: content.current, smooth: 0.9, smoothTouch: false, effects: false });
    smooth.current = smoother;
    return () => {
      // Let go of a pause first: a smoother killed while paused leaves the wheel blocked on the page
      // (seen when the app reloads with a project open, Dec 8 2026).
      smoother.paused(false);
      smoother.kill();
      smooth.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    liveSmoother()?.paused(held);
  }, [held]);
  return (
    <div ref={wrapper}>
      <div ref={content}>{children}</div>
    </div>
  );
}

const toggleTheme = () => document.documentElement.classList.toggle('dark');
const YEAR = new Date().getFullYear();

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
  { label: 'GitHub', href: 'https://github.com/girardjustin1' },
];

function topNav(active: 'work' | 'about' | 'resume') {
  return [
    { label: 'Work', href: '#/', active: active === 'work' },
    // The live About and Resume: the first build's own pages are local only.
    { label: 'About', href: '#/about', active: active === 'about' },
    { label: 'Resume', href: '#/resume', active: active === 'resume' },
  ];
}

function Home() {
  return (
    <HomePage
      {...HOME_PROPS}
      {...HOME_MOTION}
      // Suggested covers from Scrolling Site / Home / Cover Images (not final until Justin picks).
      projects={withSuggestedCovers(FEATURED_PROJECTS).map((p) => ({ ...p, href: `#/work/${p.id}` }))}
      nav={topNav('work')}
      homeHref="#/"
      socials={socials}
      onToggleTheme={toggleTheme}
      beforeFooter={
        <div className="relative overflow-hidden bg-black px-6 pt-20 text-white">
          <div className="mx-auto max-w-5xl">
            <LogoRoll logos={ROLL_LOGOS} caption="Companies and projects I have designed for:" />
          </div>
        </div>
      }
    />
  );
}

/** The global bar, sized to the case study container. */
const workBar = (
  <SiteNav
    brand="JG"
    brandName="Justin Girard"
    homeHref="#/"
    links={topNav('work')}
    onToggleTheme={toggleTheme}
    className="max-w-[1100px] px-6 sm:px-6"
  />
);

/**
 * Case studies with pages of their own. EventPipe's came off on Dec 9 2026 (Justin: "ill go with whetever you
 * recommend"): it embedded the epprestodesign Storybooks, which show real names; its public case study now lives at
 * girardjustin1.github.io/eventpipe-design-work-2026, linked from the EventPipe project. #/work/eventpipe goes home.
 * TenFore's came off on Dec 13 2026 (Justin: "Take the route down"): TenFore is off his resume and boards, and no card
 * linked it. #/work/tenfore-golf now goes home in production; it still opens locally.
 */
const CASE_STUDY_IDS = ['nimbus'];
/**
 * A work address with a case study behind it. Only the local first-build home links the other featured
 * projects (their placeholder pages stay on Justin's machine); in production they go home.
 */
const knownWork = (route: string) => CASE_STUDY_IDS.includes(route.slice('/work/'.length));

function Work({ id }: { id: string }) {
  if (id === 'nimbus') return <CaseStudyPage study={NIMBUS_CASE_STUDY} workHref="#/" topBar={workBar} />;
  if (id === 'tenfore-golf') return <CaseStudyPage study={TENFORE_CASE_STUDY} workHref="#/" topBar={workBar} />;
  const project = FEATURED_PROJECTS.find((p) => p.id === id);
  return (
    <CaseStudyPage
      study={{ ...SAMPLE_CASE_STUDY, project: project?.name ?? 'Project', title: `${project?.name ?? 'Project'}: case study coming soon` }}
      workHref="#/"
      topBar={workBar}
    />
  );
}

function About() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <SiteNav brand="JG" brandName="Justin Girard" homeHref="#/" links={topNav('about')} onToggleTheme={toggleTheme} />
      <AboutPageBackdrop>
        <main className={`${pageContainer} flex-1 pt-16 sm:pt-20 ${ABOUT_BACKDROP_CLEARANCE}`}>
          <AboutSection content={aboutWithOption('B')} />
        </main>
      </AboutPageBackdrop>
      <SiteFooter note={`© ${YEAR} Justin Girard`} links={socials} />
    </div>
  );
}

function Resume() {
  return (
    <ResumePage
      data={JUSTIN_RESUME}
      tools={<Toolkit />}
      nav={topNav('resume')}
      homeHref="#/"
      footerLinks={socials}
      onToggleTheme={toggleTheme}
    />
  );
}

/**
 * Puts the visitor's place in the showcase into the address bar. Stepping back out of a project, or
 * closing About or Resume, leads back to the landing page's address as it was (the section the
 * visitor was in): the showcase's own cover screen is no longer part of the site.
 */
function goShowcase(location: ShowcaseLocation, mode: 'push' | 'replace') {
  const leaving = location.project == null && location.overlay == null;
  const hash = leaving ? `#${landingAt.route}` : `#${sitePath(location)}`;
  if (hash === window.location.hash) return;
  try {
    if (mode === 'replace') window.history.replaceState(null, '', hash);
    else window.history.pushState(null, '', hash);
  } catch {
    // Safari refuses more than 100 history changes in 30 seconds; the address catches up on the next move.
    return;
  }
  // pushState and replaceState are silent, so tell the router itself.
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

/**
 * Where a project's card is on the landing page right now, for the showcase to fly its pictures out
 * of and back onto. The page is held still while the showcase is up, so the card is where it was
 * left, in view or not: the page is never moved to show it.
 */
function landingCoverRect(projectId: string) {
  const card = document.querySelector<HTMLElement>(`[data-cover-id="${CSS.escape(projectId)}"]`);
  if (!card) return null;
  const box = card.getBoundingClientRect();
  return { x: box.left, y: box.top, w: box.width, h: box.height, radius: parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0 };
}

/**
 * The showcase, lying over the landing page: a project opens out of its card there and folds back
 * onto it. It stays mounted while it closes, after the address has already moved on.
 */
function ShowcaseOverLanding({ route, animateIn, onClosed }: { route: string; animateIn: boolean; onClosed: () => void }) {
  // The page under it is locked where it is for as long as this is up, and let go when it has closed
  // (it is taken away only once a project's pictures have folded back onto their card).
  useScrollLock(true);
  const location = useMemo(() => (inShowcase(route) ? (siteLocation(route) ?? SHOWCASE_HOME) : SHOWCASE_HOME), [route]);
  const [outside] = useState(() => ({ coverRect: landingCoverRect, animateIn }));
  // The details sheet is in Justin's back pocket for now (Dec 3 2026): an address that names it shows the project.
  useEffect(() => {
    if (location.details) goShowcase({ ...location, details: false }, 'replace');
    // The resume's old address is put right: /showcase/resume becomes /resume.
    else if (location.overlay === 'resume' && route !== RESUME_ROUTE) goShowcase(location, 'replace');
  }, [location, route]);
  return <Showcase {...SITE_SHOWCASE} showDetails={false} fill="fixed" location={location} onLocationChange={goShowcase} outside={{ ...outside, onClosed }} />;
}

/**
 * The landing page. At a section's address (`#/work`, `#/faq`, …) it shows that section: at once on
 * arrival, with a glide when already here (`nav` counts those moves; the address also follows the
 * visitor's own scrolling, which is not a move). While the showcase is over it (`covered`) it holds
 * still, so the card a project folds back onto does not move; `hiddenId` is that card, not drawn
 * while the showcase stands in for it.
 */
function Landing({ route, nav, covered, hiddenId }: { route: string; nav: number; covered: boolean; hiddenId: string | null }) {
  const arrived = useRef(false);
  useLayoutEffect(() => {
    const first = !arrived.current;
    arrived.current = true;
    if (covered && !first) return;
    const slug = route.slice(1);
    if (!isLandingSection(slug)) {
      if (!first) scrollPageTo(null, true);
      return;
    }
    const go = (behavior: ScrollBehavior) => {
      const section = landingSectionElement(slug);
      if (section) scrollPageTo(section, behavior === 'smooth');
    };
    go(first ? 'auto' : 'smooth');
    if (!first) return;
    // On arrival the header is still settling (its headline is sized once the font is in), which moves
    // everything under it. Go again when it has, unless the visitor has started scrolling.
    let moved = false;
    const stop = () => (moved = true);
    window.addEventListener('wheel', stop, { passive: true, once: true });
    window.addEventListener('touchmove', stop, { passive: true, once: true });
    const again = () => !moved && go('auto');
    document.fonts?.ready.then(() => requestAnimationFrame(again)).catch(() => {});
    const late = window.setTimeout(again, 500);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
    };
    // Only a change of address moves the page; being covered or uncovered does not.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [route, nav]);
  // Fetch the small pictures of every project while the page is idle, so a project opens with them ready.
  useEffect(() => {
    const load = () => {
      for (const project of SITE_SHOWCASE.projects) for (const shot of project.shots) new Image().src = shot.thumb;
    };
    const id = window.setTimeout(load, 1200);
    return () => window.clearTimeout(id);
  }, []);
  // The first card is shown grown when the row arrives, to show that the cards answer the pointer (Justin, Dec 3 2026).
  const work = useMemo(() => ({ ...LANDING.work, hiddenId, still: covered, grownOnArrival: 0 }), [hiddenId, covered]);
  // Each arrival at the home address, after the first, plays the headline's entrance again (Dec 14 2026).
  const [arrivals, setArrivals] = useState({ nav, count: 0 });
  if (route === HOME_ROUTE && nav !== arrivals.nav) setArrivals({ nav, count: arrivals.count + 1 });
  const header = useMemo(() => ({ ...LANDING.header, replay: arrivals.count }), [arrivals.count]);
  // The address follows the page as it scrolls, except while the showcase holds it still.
  return <LandingPage {...LANDING} header={header} navOutside work={work} onSection={covered ? null : followSection} />;
}

/** Where the About page's address leads: a section, and in the work history a role. */
function aboutTarget(route: string): { section: AboutPageSection | null; element: HTMLElement | null; role: boolean } {
  const [, , section = '', role = ''] = route.split('/');
  if (!isAboutSection(section)) return { section: null, element: null, role: false };
  const entry = section === 'experience' && role ? document.getElementById(`role-${role}`) : null;
  return { section, element: entry ?? aboutSectionElement(section), role: entry != null };
}

/**
 * Puts the About page's section in view in the address bar as the page scrolls: no history entry,
 * no event and nothing drawn again. An address that names a role is left alone while its section
 * is still the one in view.
 */
function followAbout(section: AboutPageSection | null) {
  const route = section ? `/about/${section}` : '/about';
  const now = window.location.hash.replace(/^#/, '');
  // Only while the address is the About page's own (the same guard as the landing page's).
  if (!onAbout(now)) return;
  if (now === route || (section != null && now.startsWith(`${route}/`))) return;
  try {
    window.history.replaceState(null, '', `#${route}`);
  } catch {
    // Safari refuses more than 100 history changes in 30 seconds; the address catches up on the next section.
  }
}

/**
 * The About page, with the same bar and the same smoothed scrolling as the landing page. At a
 * section's address (`#/about/experience`, `#/about/contact`, …) or a role's
 * (`#/about/experience/pawlicy-advisor`) it shows that: at once on arrival, with a glide when
 * already here. The address also follows the visitor's own scrolling.
 */
function AboutLanding({ route, nav }: { route: string; nav: number }) {
  const { nav: bar, ...page } = ABOUT_PAGE;
  const arrived = useRef(false);
  useLayoutEffect(() => {
    const first = !arrived.current;
    arrived.current = true;
    const go = (glide: boolean) => {
      const to = aboutTarget(route);
      if (to.element) scrollPageTo(to.element, glide, to.role ? 'top 112px' : 'top top');
      else if (!first) scrollPageTo(null, glide);
    };
    go(!first);
    if (!first || !aboutTarget(route).element) return;
    // On arrival the fonts and photos are still settling, which moves what is under them. Go again
    // when they have, unless the visitor has started scrolling.
    let moved = false;
    const stop = () => (moved = true);
    window.addEventListener('wheel', stop, { passive: true, once: true });
    window.addEventListener('touchmove', stop, { passive: true, once: true });
    const again = () => !moved && go(false);
    document.fonts?.ready.then(() => requestAnimationFrame(again)).catch(() => {});
    const late = window.setTimeout(again, 600);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
    };
  }, [route, nav]);
  return (
    <>
      {bar ? <LandingNav {...bar} onLink={sameAddress} /> : null}
      <SmoothPage held={false}>
        <AboutPage {...page} nav={bar} navOutside onSection={followAbout} />
      </SmoothPage>
    </>
  );
}

/**
 * The address the pages show. Between About and the landing page it changes only once the wipe covers the window:
 * the old page stays put while the panel rises, and the new one is placed (at the top, or at its section) out of sight.
 */
function useShownRoute(at: { route: string; nav: number }) {
  const panel = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(at);
  const latest = useRef(at);
  const busy = useRef(false);
  useEffect(() => {
    latest.current = at;
    if (at.route === shown.route && at.nav === shown.nav) return;
    if (busy.current) return;
    if (!wipes(shown.route, at.route)) {
      setShown(at);
      return;
    }
    busy.current = true;
    // The avatar on the page being left, for the wipe's avatar to take off from.
    const leaving = pageOf(shown.route);
    const takeOff = () =>
      document.querySelector<HTMLElement>(leaving === 'about' ? '[data-avatar-crew] [data-crew-lead]' : '#landing-title [data-cursor-home]');
    const home = latest.current.route === HOME_ROUTE;
    const about = onAbout(latest.current.route) && latest.current.route === '/about';
    void runWipe(
      panel.current,
      () => {
        window.scrollTo(0, 0);
        setShown(latest.current);
      },
      // Arriving home, the avatar bounces in the middle and leaves off the left, and the headline makes its own
      // entrance, avatar and all (Justin, Dec 14 2026: "just bounce in the middle and then go left ... I just
      // wanted to leave an exit to the left").
      home
        ? { takeOff, bounce: true, exit: 'left' as const }
        : // Arriving on About, it spins down onto the avatar above the headline.
          about
          ? { takeOff, landOn: () => document.querySelector<HTMLElement>('[data-avatar-crew] [data-crew-lead]'), spin: true, tone: 'light' as const }
          : { takeOff },
    ).finally(() => {
      busy.current = false;
      // A move made while the panel was up is shown now, without another wipe.
      setShown((was) => (was.route === latest.current.route && was.nav === latest.current.nav ? was : latest.current));
    });
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [at.route, at.nav]);
  return { shown, panel };
}

function Pages({ route, nav }: { route: string; nav: number }) {
  // Analytics: one page view each time the visitor moves to another page (not for sections within one).
  useEffect(() => trackPage(route), [route]);
  // Analytics: a click on an email or phone link, anywhere on the site.
  useEffect(() => listenForContactClicks(), []);
  // A local-only address in production goes to the home page, and so does a work address with no
  // project behind it (audit F-48, Dec 6 2026: it drew the placeholder case study).
  useEffect(() => {
    if (!LOCAL_ONLY && (LOCAL_ONLY_ROUTES.includes(route) || onResumeTool(route) || (route.startsWith('/work/') && !knownWork(route)))) window.location.replace('#/');
  }, [route]);
  const inside = inShowcase(route);
  /** The showcase stays up from the moment an address leads into it until it reports that it has closed. */
  const [showcaseUp, setShowcaseUp] = useState(inside);
  if (inside && !showcaseUp) setShowcaseUp(true);
  /** Loaded straight into the showcase: there was no card to fly out of. Every later opening has one. */
  const [flyOut, setFlyOut] = useState(!inside);
  /** The project whose card the showcase is standing in for, kept through the close. */
  const [flightId, setFlightId] = useState<string | null>(null);
  const projectId = inside ? (siteLocation(route)?.project ?? null) : null;
  if (projectId != null && projectId !== flightId) setFlightId(projectId);
  /** The landing page's own address, remembered while the showcase's is in the address bar. */
  const [landingRoute, setLandingRoute] = useState(() => {
    // Loaded straight into a project: its card is in the work section. Into About or Resume: the top.
    if (inside) return siteLocation(route)?.project != null ? WORK_ROUTE : HOME_ROUTE;
    return route === '/showcase' ? WORK_ROUTE : route;
  });
  if (!inside && onLanding(route) && route !== '/showcase' && route !== landingRoute) setLandingRoute(route);
  useEffect(() => {
    landingAt.route = landingRoute;
  }, [landingRoute]);

  if (route.startsWith('/work/') && (LOCAL_ONLY || knownWork(route))) return <Work id={route.slice('/work/'.length)} />;
  // The About page in the landing page's type (Justin, Dec 3 2026). The first build's About keeps an address of its own.
  if (onAbout(route)) return <AboutLanding route={route} nav={nav} />;
  if (LOCAL_ONLY && route === '/first-build/about') return <About />;
  // The first build's resume page, kept for comparison. (`/resume` itself is the resume's pages, over the landing page.)
  if (LOCAL_ONLY && route === '/first-build/resume') return <Resume />;
  // Justin's own resume tool, reached by its address only, on his machine only (see LOCAL_ONLY).
  if (LOCAL_ONLY && onResumeTool(route)) {
    return (
      <Suspense fallback={null}>
        <ResumeToolPage route={route} />
      </Suspense>
    );
  }
  // The resume's two pages alone, as they print: what the downloadable PDF is made from (scripts/resume-pdf.mjs).
  if (route === '/resume/print') return <ResumeSheets moreRoles={JUSTIN_MORE_ROLES} moreRolesAfter={JUSTIN_MORE_ROLES_AFTER} data={withTypographicApostrophes(JUSTIN_RESUME_SHEETS)} contacts={JUSTIN_PDF_CONTACTS} skillLines={withTypographicApostrophes(JUSTIN_SKILL_LINES)} titles={JUSTIN_SHEET_TITLES} mark={<ResumeAvatar />} experienceNote={withTypographicApostrophes(JUSTIN_EXPERIENCE_NOTE)} topSkills={withTypographicApostrophes(JUSTIN_TOP_SKILLS)} className="min-h-svh content-start bg-neutral-200 py-10 print:bg-white print:py-0" />;
  // The first build's scrolling home, kept for comparison.
  if (LOCAL_ONLY && route === '/first-build') return <Home />;
  // The landing page (Justin, Dec 3 2026), with the showcase over it when a project, About or Resume
  // is open. `#/work` is its work section; `#/showcase` on its own and `#/home-draft` lead here too.
  return (
    <>
      {/* The bar stays at the top of the window, so it stands outside the smoothed page; it steps aside for the showcase. */}
      <LandingNav {...LANDING_NAV} hidden={showcaseUp} onLink={sameAddress} />
      <SmoothPage held={showcaseUp}>
        <Landing route={landingRoute} nav={nav} covered={showcaseUp} hiddenId={showcaseUp ? flightId : null} />
      </SmoothPage>
      {showcaseUp ? (
        <ShowcaseOverLanding
          route={route}
          animateIn={flyOut}
          onClosed={() => {
            setShowcaseUp(false);
            setFlightId(null);
            setFlyOut(true);
          }}
        />
      ) : null}
    </>
  );
}

/** Every page, with the dot that follows the pointer over all of them. */
export default function App() {
  const { shown, panel } = useShownRoute(useRoute());
  return (
    <>
      <Pages route={shown.route} nav={shown.nav} />
      {/* The wipe between About and the landing page (Dec 14 2026). */}
      <PageWipe ref={panel} guide={<BotAvatar {...AVATAR} color="#ffffff" ink="#000000" brightness={1} state="default" interactive={false} />} guideLight={<BotAvatar {...AVATAR} state="default" interactive={false} />} />
      {/* The headline's avatar is the dot's other self: it leaves the headline as the dot and returns as the avatar. */}
      <CursorFollower avatar={LANDING.header.stop} />
    </>
  );
}
