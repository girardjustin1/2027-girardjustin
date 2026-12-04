import type { ResumeData } from '@/components/resume/resume';

/**
 * Justin's resume content for the website.
 *
 * Source of truth: Resume-Master/master-experience.md (Dec 1 2026), copied verbatim by script.
 * Do not edit wording here: change master-experience.md first, then re-import.
 * Locations are only set where they are on record; the rest await confirmation.
 */
export const JUSTIN_RESUME: ResumeData = {
  "name": "Justin Girard",
  "headline": "Product Designer",
  "contact": [
    "Greater Boston"
  ],
  "pdfHref": "#",
  "experience": [
    {
      "company": "Nimbus",
      "title": "Design Systems Designer (Contract)",
      "start": "Jul 2026",
      "end": "Present",
      "bullets": [
        "Delivered 19 base components, 23 application UI components and 17 app screens for adsbynimbus.com by building the Nimbus design system in React 19, TypeScript, Tailwind CSS v4, React Aria, Recharts and Storybook 10.",
        "Prototyped a 43-screen Deal Activation System, along with Performance Insights and DAS Studio, as clickable product flows built on the Nimbus system.",
        "Kept design and code on one set of values by theming the entire system from a Figma token export.",
        "Gave the adsbynimbus.com blog a blog directory, case study and news pages, and 11 article templates by redesigning it as a Webflow-ready design system in React, TypeScript and Storybook.",
        "Made Webflow CMS article bodies render on-brand by building a Rich Text Editor kit: a Content Style Guide plus a copy-paste Embed Kit of callouts, tables, checklists and line, bar, pie and radar charts.",
        "Let one edit update all 11 templates by structuring real Nimbus articles as typed content blocks that a single renderer maps to 20+ reusable body components.",
        "Made the blog rebrandable from one theme file by building its foundations: light and dark color tokens, the Proxima Nova type scale, icons, shape, elevation, logos and imagery.",
        "Published both systems on GitHub Pages: the product system with a Netlify mirror (girardjustin1.github.io/nimbus-v1) and the blog system (girardjustin1.github.io/nimbus-webflow)."
      ]
    },
    {
      "company": "TenFore Golf",
      "title": "Design Systems Designer (Contract)",
      "start": "Feb 2025",
      "end": "Present",
      "bullets": [
        "Supported 13+ golf course brands from one system by designing the Crane iPhone design system that ships in TenFore's white-label app.",
        "Covered the TenFore platform, two partner venues (Sagamore Spring Golf Club and FloGolf Lounge) and operator and admin emails with 48 email templates and 58 shared components by building a React and Storybook email design system.",
        "Backed the Birdie POS (register, tee sheet, check-in and payments) with 1,149 stories, 772 unit tests and a working prototype by mapping 18 as-is screens, then building a v2 design system in React 19 and MUI v9.",
        "Mapped five kiosk flows in 118 Storybook flow stories by building the JackRabbit kiosk design system.",
        "Organized 18 back-office screen groups into the Buck design system.",
        "Covered tee-time booking, indoor golf simulator, pro shop and restaurant reservations in one system by building the Fox design system in Untitled UI React and Tailwind v4.",
        "Let the TenFore Grill kitchen display and its live-service prototype run from one component source by building the Goose KDS design system in React and MUI.",
        "Ran a user flow audit of the Fox experience."
      ]
    },
    {
      "company": "EventPipe",
      "title": "Lead Product Designer (Contract)",
      "start": "Feb 2024",
      "end": "Present",
      "bullets": [
        "Supported five departments as a one-person design resource by setting up design systems and automating design work.",
        "Gave EventPipe a single source of truth for UI and style by building EventPipe Design System v2, a shared TypeScript component library.",
        "Prototyped three booking flows (single reservation, group block and multiple reservations) by building the Presto 2026 ticketing design system in Vue 3, Quasar and Storybook.",
        "Gave sales a way to demo branded booking pages by building Presto Brand Studio, an AI-assisted page creator, in Vue 3, Quasar and Storybook.",
        "Produced 33 slide templates that export to editable Google Slides by building a slide design system with brand tokens and slide components.",
        "Shipped the EventPipe blog design system (foundations, editorial components and charts) to Webflow as embeds by authoring it in Storybook.",
        "Fixed WCAG 2.1 AA accessibility issues across the EventPipe design system and Storybook."
      ]
    },
    {
      "company": "Fusion Worldwide",
      "title": "Freelance Product Designer",
      "start": "May 2023",
      "end": "Feb 2024",
      "bullets": [
        "Cut ticket processing time 95% by streamlining the ticket process with project managers and setting weekly review cycles.",
        "Built a scalable Figma design foundation by converting 1,000+ assets from Sketch and creating a style guide for Fusion Worldwide.",
        "Unified the Fusion Worldwide, Rocketchips and Prosemi websites under one brand identity by establishing a single design system across all three sites.",
        "Delivered the Fusion Worldwide rebrand in partnership with the creative lead at the agency Big Human.",
        "Improved the design system behind Rocketchips' B2B e-commerce site and sister websites while overseeing e-commerce design.",
        "Worked with developers on design handoff."
      ]
    },
    {
      "company": "Mondo (Addison Group)",
      "title": "Freelance Product Designer",
      "start": "Apr 2020",
      "end": "Apr 2023",
      "bullets": [
        "Designed for 10 enterprise and agency clients over three years, including Korn Ferry, Prudential Financial Retirement Services, Scholastic Corporation, WebMD Corporation, Medscape Live Events, Havas Health, Dentsu Aegis Network, Church Pension Group, Smith Commerce and Nuts.com.",
        "Upgraded clients' visual design by producing brand identities, style guides and component libraries.",
        "Matched designs to each client's requirements through rapid prototyping with user flows, information architecture, sketches and wireframes in Figma, Sketch, Adobe XD and Adobe Creative Suite."
      ]
    },
    {
      "company": "Pawlicy Advisor",
      "title": "Principal Designer",
      "start": "Aug 2019",
      "end": "Apr 2020",
      "bullets": [
        "Raised conversion from 9% to 22% on the pet insurance comparison flow by redesigning the platform, streamlining the purchase flow and testing design changes iteratively.",
        "Cut paid-ad customer acquisition cost 52.27% on Facebook Ads and 31.81% on Google Ads by designing and A/B testing ad creative.",
        "Contributed to a $6.5M Series A by partnering directly with the CEO and CTO on product strategy.",
        "Owned the end-to-end user experience of the consumer pet insurance marketplace, from user flows and information architecture to wireframes and visual design.",
        "Built out the veterinary channel, which customer surveys identified as a growth driver, by creating marketing materials for veterinarians, an educational YouTube series and lead generation tools."
      ]
    },
    {
      "company": "TowerIQ",
      "title": "Principal Designer (Freelance)",
      "start": "Dec 2017",
      "end": "Nov 2018",
      "bullets": [
        "Helped TowerIQ secure $2M in seed funding from investors including Hyperplane and Vestigo Ventures by overhauling the first version of its commercial insurance brokerage app as interim design partner.",
        "Equipped the founders for partner and venture capital pitches by creating a new brand identity, marketing website and sales pitch decks."
      ]
    },
    {
      "company": "Barstool Sports",
      "title": "Interdisciplinary Art Director",
      "start": "Sep 2017",
      "end": "Aug 2019",
      "bullets": [
        "Launched the One Bite iOS app in six weeks by acting as both lead product designer and product manager, working with Erika Nardini, Dave Portnoy and the CTO.",
        "Reached 175,000 downloads and 10,000+ pizza orders in One Bite's first few months, with sponsorship deals from Slice and Frank's RedHot.",
        "Led product design for the Brick Watch Company project with Dave Portnoy.",
        "Directed production design and art for the incubator projects Rough N' Rowdy and Kite Battery and for the redesign of the Barstool Sports e-commerce platform."
      ]
    },
    {
      "company": "DraftKings, Inc.",
      "title": "Sr. Product Designer",
      "start": "Jun 2017",
      "end": "Dec 2017",
      "location": "Boston, MA",
      "bullets": [
        "Unified the new DraftKings Android Fantasy Sports app with the iOS and desktop apps by developing its visual design language and component library on Material Design.",
        "Delivered high-fidelity UIs and prototypes to the web and Android teams using Abstract, InVision and Jira."
      ]
    },
    {
      "company": "Tablelist",
      "title": "Principal Designer",
      "start": "Oct 2014",
      "end": "Jan 2017",
      "location": "Greater Boston",
      "bullets": [
        "Grew organic search traffic 2,100% and delivered a 400% return on investment in six months by leading a full redesign of the event and venue discovery platform.",
        "Redesigned the iOS and Android promoter apps, bottle service, ticketing and reservations as part of that overhaul.",
        "Laid the groundwork for integration with NightPro venue management software."
      ]
    }
  ],
  // From justin-master-profile.md section 8 (2024 resume list + 2026 repositories), wording kept.
  "skills": [
    "Design systems",
    "UI/UX",
    "Interaction design",
    "Prototyping and testing",
    "User research",
    "Visual design",
    "Figma",
    "Storybook",
    "React 19",
    "TypeScript",
    "Vue 3",
    "Tailwind CSS v4",
    "Design tokens",
    "Accessibility (WCAG AA)",
    "AI-assisted development with Claude Code and OpenAI Codex"
  ],
  // From justin-master-profile.md section 9 [RESUME]. GPA left off (not public on LinkedIn).
  "education": [
    {
      "school": "The New England Institute of Art",
      "credential": "Associate degree, Radio and Television Broadcasting Technology",
      "location": "Brookline, MA",
      "date": "Dec 2007"
    }
  ]
};
