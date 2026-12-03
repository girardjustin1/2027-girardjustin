import { useEffect, useMemo, useState } from 'react';

import { ABOUT_BACKDROP_CLEARANCE, AboutPageBackdrop } from '@/components/about/about-page-backdrop';
import { AboutSection } from '@/components/about/about-section';
import { AboutSummary } from '@/components/about-summary/about-summary';
import { Toolkit } from '@/components/app-dock/toolkit';
import { CaseStudyPage } from '@/components/case-study/case-study';
import { HomePage } from '@/components/home/home-page';
import { LogoRoll } from '@/components/logos/logo-roll';
import { ResumePage } from '@/components/resume/resume-page';
import { pageContainer, SiteFooter, SiteNav } from '@/components/site/site-shell';
import { aboutWithOption } from '@/content/about-options';
import { EVENTPIPE_CASE_STUDY } from '@/content/case-studies/eventpipe';
import { NIMBUS_CASE_STUDY } from '@/content/case-studies/nimbus';
import { TENFORE_CASE_STUDY } from '@/content/case-studies/tenfore';
import { HOME_DRAFT } from '@/content/home-draft';
import { HOME_MOTION, HOME_PROPS } from '@/content/home-props';
import { JUSTIN_RESUME } from '@/content/justin-resume';
import { ROLL_LOGOS } from '@/content/logos';
import { withSuggestedCovers } from '@/content/project-covers';
import { FEATURED_PROJECTS } from '@/content/projects';
import { SAMPLE_CASE_STUDY } from '@/content/sample-case-study';
import { Showcase } from '@/components/showcase/showcase';
import { SHOWCASE_HOME, parseShowcasePath, showcasePath, type ShowcaseLocation } from '@/components/showcase/showcase-location';
import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

/**
 * Composed site prototype: every section from Storybook assembled into clickable pages.
 * Hash routes keep it a single static page: #/ (the long home page)  #/work/<id>  #/about  #/resume
 * the first build's home: #/first-build
 * and the showcase with its deep links: #/showcase  #/showcase/<project>  #/showcase/<project>/<picture>  #/showcase/about
 */
function useRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => {
      const next = read();
      setRoute(next);
      // The showcase is one fixed screen; moving inside it must not jump the page.
      if (!parseShowcasePath(next)) window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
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

function Work({ id }: { id: string }) {
  if (id === 'nimbus') return <CaseStudyPage study={NIMBUS_CASE_STUDY} workHref="#/" topBar={workBar} />;
  if (id === 'eventpipe') return <CaseStudyPage study={EVENTPIPE_CASE_STUDY} workHref="#/" topBar={workBar} />;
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

/** Puts the visitor's place in the showcase into the address bar. */
function goShowcase(location: ShowcaseLocation, mode: 'push' | 'replace') {
  const hash = `#${showcasePath(location)}`;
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

function ShowcaseRoute({ route }: { route: string }) {
  const location = useMemo(() => parseShowcasePath(route) ?? SHOWCASE_HOME, [route]);
  return <Showcase {...LEGACY_SHOWCASE} location={location} onLocationChange={goShowcase} />;
}

export default function App() {
  const route = useRoute();
  if (route.startsWith('/work/')) return <Work id={route.slice('/work/'.length)} />;
  if (route === '/about') return <About />;
  // New base under review: the one-screen showcase, filled with the old-site work.
  if (parseShowcasePath(route)) return <ShowcaseRoute route={route} />;
  if (route === '/resume') return <Resume />;
  // The first build's scrolling home, kept for comparison.
  if (route === '/first-build') return <Home />;
  // The home page (Justin, Dec 3 2026). `/home-draft` is its old address.
  return <AboutSummary {...HOME_DRAFT} />;
}
