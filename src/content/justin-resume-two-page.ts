/**
 * The two-page resume, as the GJ Resume Agent cut and marked it (Resume-Master/resume-two-page-2026-12-03.md),
 * copied by script from the JSON block at the end of that file. Do not edit wording here: change that
 * file, then copy again. Bullets carry marks, `[[kind|words]]` (action, tool, soft, metric, win; `win`
 * wraps the result and may hold the others); with the marks taken out, each is its master bullet.
 */
export const RESUME_TWO_PAGE = {
  "sections": [
    "Summary",
    "Work Experience",
    "Education",
    "Skills"
  ],
  "summary": "Product Designer who builds design systems as working code, so teams can review an idea before anything is built. Over a decade in design and technology, focused on user-centered design. Supported five departments as EventPipe's only designer in a cross-functional role, where working prototypes took design feedback from weeks to hours, and cut ticket processing time 95% at Fusion Worldwide. Runs usability testing and works with AI agents in Claude Code, pairing building agents with review agents that check each other, and reviews every screen himself before anyone sees it.",
  "topSkills": [
    "Design systems",
    "Prototyping in code",
    "Interaction design",
    "Figma and design tokens",
    "Storybook and React",
    "AI-assisted design and development (Claude Code)"
  ],
  "experience": [
    {
      "company": "Self-employed",
      "location": "Remote",
      "title": "Freelance Designer and Developer",
      "dates": "2026 – Present",
      "links": [
        {
          "label": "merakispainc.com",
          "url": "https://www.merakispainc.com/"
        },
        {
          "label": "rollinasiarestaurant.com",
          "url": "https://rollinasiarestaurant.com/"
        }
      ],
      "about": "Client websites, started alongside EventPipe and Nimbus; a Meraki Spa inventory app is in progress.",
      "bullets": [
        "[[win|[[action|Launched]] websites for [[metric|two]] clients, Meraki Spa (merakispainc.com) and the new restaurant Rollin' Asia]], by designing and building each site with [[tool|SEO]], [[soft|user interviews]] and testing, and creating Rollin' Asia's brand and marketing from the owner's logo."
      ]
    },
    {
      "company": "Nimbus",
      "links": [
        {
          "label": "Product design system",
          "url": "https://girardjustin1.github.io/nimbus-v1/"
        },
        {
          "label": "Blog design system",
          "url": "https://girardjustin1.github.io/nimbus-webflow/"
        }
      ],
      "location": "Remote",
      "title": "Design Systems Lead (Contract)",
      "dates": "Jul 2026 – Dec 2026",
      "about": "Concurrent contract; publisher ad platform, design systems for its product and blog, both in daily use.",
      "bullets": [
        "[[win|[[action|Delivered]] [[metric|19]] base components, [[metric|23]] application UI components and [[metric|17]] app screens for nimbus.co]] by building the Nimbus [[tool|design system]] in [[tool|React 19]], [[tool|TypeScript]], [[tool|Tailwind CSS v4]], [[tool|React Aria]], [[tool|Recharts]] and [[tool|Storybook 10]].",
        "[[win|[[action|Took]] Nimbus's Deal Activation System from a five-step wizard to a one-page setup, which Nimbus released]], over [[metric|six]] review rounds of clickable prototypes with search as the one way into every picker.",
        "[[win|[[action|Turned]] Nimbus design feedback around in [[metric|hours, down from days and weeks]]]], by sharing clickable, high-fidelity prototypes of the full application, [[metric|92]] screens built on the Nimbus system.",
        "[[win|[[action|Launched]] the Nimbus blog at nimbus.co/news]] by doing all of its design and [[tool|Webflow]] development, from an [[metric|11-template]] [[tool|design system]].",
        "[[win|[[action|Met]] the Nimbus content team's need for on-brand [[tool|Webflow CMS]] articles]] by building a [[tool|Rich Text Editor]] kit and [[tool|Content Style Guide]].",
        "[[win|[[action|Put]] design and code on one set of values]] by theming the entire system from a [[tool|Figma token export]]."
      ]
    },
    {
      "company": "EventPipe",
      "location": "Remote",
      "title": "Lead Product Designer",
      "dates": "Feb 2024 – Dec 2026",
      "about": "Full-time; event hotel booking platform. Its design systems for the core back-end app and the Presto white-label booking engine are both in daily use; a Presto ticketing feature was designed but not built.",
      "bullets": [
        "[[win|[[action|Supported]] [[metric|five]] departments]] [[soft|as the only designer]] by setting up [[metric|five]] [[tool|design systems]] as working code [[soft|that product and engineering built from]].",
        "[[win|[[action|Turned]] design feedback around in [[metric|hours, down from weeks]]]], by [[tool|prototyping in code]] and sharing working [[tool|Storybook]] links [[soft|with product owners and developers]] in place of static designs.",
        "[[win|[[action|Shipped]] [[metric|two]] admin features to production]], GB Reminder Controls and most of Teams Management Communications, by designing them as working [[tool|Storybook]] prototypes [[soft|that engineering built from]].",
        "[[win|[[action|Drove]] adoption of EventPipe's design systems across [[metric|five]] teams and [[metric|eight]] engineers]] by writing [[tool|Storybook]] usage docs for the components and [[tool|interaction patterns]] and [[soft|reviewing their builds against the designs]].",
        "[[win|[[action|Gave]] EventPipe a single source of truth for UI and style]] by building EventPipe Design System v2, a shared [[tool|TypeScript]] library of [[tool|reusable components]].",
        "[[win|[[action|Prototyped]] [[metric|three]] high-fidelity booking flows]] by building the Presto 2026 [[tool|design system]] in [[tool|Vue 3]], [[tool|Quasar]] and [[tool|Storybook]].",
        "[[win|[[action|Gave]] sales a way to demo branded booking pages]] by building Presto Brand Studio, an [[tool|AI]] page creator that builds them from a user's prompt.",
        "[[win|[[action|Produced]] [[metric|33]] slide templates that export to editable [[tool|Google Slides]]]] by building a slide [[tool|design system]] with [[tool|brand tokens]] and slide components.",
        "[[win|[[action|Mapped]] [[metric|33]] [[tool|WCAG 2.1 AA]] accessibility issues]], grouped in [[metric|six]] epics, to proposed fixes for the EventPipe [[tool|design system]] and [[tool|Storybook]]."
      ]
    },
    {
      "company": "Fusion Worldwide",
      "location": "Remote",
      "title": "Freelance Product Designer",
      "dates": "May 2023 – Feb 2024",
      "about": "Electronic components distributor for OEMs and contract manufacturers, with sister brands Rocketchips and Prosemi.",
      "bullets": [
        "[[win|[[action|Cut]] ticket processing time [[metric|95%]]]] by streamlining the ticket process [[soft|with project managers]] and setting weekly review cycles.",
        "[[win|[[action|Built]] a scalable [[tool|Figma]] design foundation]] by converting [[metric|1,000+]] assets from [[tool|Sketch]] and creating a [[tool|style guide]] for Fusion Worldwide.",
        "[[win|[[action|Unified]] the Fusion Worldwide, Rocketchips and Prosemi websites under one brand identity]] by establishing a single [[tool|design system]].",
        "[[win|[[action|Delivered]] the Fusion Worldwide rebrand]] [[soft|in partnership with the creative lead at the agency Big Human]].",
        "[[win|[[action|Improved]] the design system behind Rocketchips' B2B e-commerce site and sister websites]] while overseeing [[tool|e-commerce design]].",
        "[[win|[[action|Shortened]] the feedback loop from [[metric|weeks to days]]]] by [[soft|partnering with product owners]] to ideate on in-scope solutions in the [[tool|design system]], then handing them off [[soft|to developers]]."
      ]
    },
    {
      "company": "Mondo (Addison Group)",
      "location": "Remote",
      "title": "Freelance Product Designer",
      "dates": "Apr 2020 – Apr 2023",
      "about": "Agency placing freelance product designers with enterprise and agency clients.",
      "bullets": [
        "[[action|Designed]] for [[metric|10]] enterprise and agency clients over [[metric|three years]], including Korn Ferry, Prudential Financial Retirement Services, Scholastic Corporation, WebMD Corporation, Medscape Live Events, Havas Health, Dentsu Aegis Network, Church Pension Group, Smith Commerce and Nuts.com.",
        "[[win|[[action|Upgraded]] clients' visual design]] by producing [[tool|brand identities]], [[tool|style guides]] and [[tool|component libraries]].",
        "[[action|Matched]] designs to each client's requirements by [[tool|rapid prototyping]] in [[tool|Figma]], [[tool|Sketch]] and [[tool|Adobe XD]], from [[tool|user flows]] to [[tool|wireframes]]."
      ]
    },
    {
      "company": "Pawlicy Advisor",
      "location": "New York, NY",
      "title": "Principal Designer",
      "dates": "Aug 2019 – Apr 2020",
      "about": "Consumer pet insurance marketplace, joined as employee number three.",
      "bullets": [
        "[[win|[[action|Contributed]] to a [[metric|$6.5M]] Series A]] by [[soft|partnering directly with the CEO and CTO]] on [[tool|product strategy]].",
        "[[win|[[action|Shipped]] a redesigned purchase flow to production within [[metric|three]] months]], with the full working flow designed in one, as one of two people doing the work.",
        "[[action|Owned]] the end-to-end user experience of the marketplace, from [[tool|user flows]] and [[tool|information architecture]] to [[tool|wireframes]] and [[tool|visual design]], and [[soft|ran the design reviews, stakeholder workshops and design sprints]] behind it.",
        "[[win|[[action|Built out]] the veterinary channel]], a growth driver identified in [[tool|customer surveys]], with marketing materials and a YouTube series."
      ]
    },
    {
      "company": "TowerIQ",
      "location": "Remote",
      "title": "Principal Designer (Freelance)",
      "dates": "Dec 2017 – Nov 2018",
      "about": "Freelance, alongside Barstool; insurance brokerage, acquired by ReSource Pro in 2022.",
      "bullets": [
        "[[win|[[action|Equipped]] the founders for partner and venture capital pitches]] by creating a new [[tool|brand identity]], [[tool|marketing website]] and [[tool|sales pitch decks]].",
        "[[win|[[action|Contributed]] to TowerIQ's [[metric|$2M]] seed round]], from investors including Hyperplane and Vestigo Ventures, by overhauling the first version of its commercial insurance brokerage app [[soft|as interim design partner]]."
      ]
    },
    {
      "company": "Barstool Sports",
      "location": "New York, NY",
      "title": "Interdisciplinary Art Director",
      "dates": "Dec 2017 – Aug 2019",
      "about": "Sports media company; the One Bite iOS app, incubator projects and e-commerce.",
      "bullets": [
        "[[action|Directed]] production design and art for Rough N' Rowdy, Kite Battery and the Barstool Sports e-commerce redesign.",
        "[[win|[[action|Reached]] [[metric|175,000]] downloads and [[metric|10,000+]] pizza orders in One Bite's first few months, with sponsorship deals from Slice and Frank's RedHot]].",
        "[[win|[[action|Launched]] the One Bite [[tool|iOS]] app in [[metric|six weeks]]]] by [[soft|acting as both lead product designer and product manager]], [[soft|working with Erika Nardini, Dave Portnoy and the CTO]]."
      ]
    },
    {
      "company": "DraftKings, Inc.",
      "location": "Boston, MA",
      "title": "Senior Product Designer",
      "dates": "Jun 2017 – Dec 2017",
      "about": "Fantasy sports company; the new Android Fantasy Sports app, on-site in Boston.",
      "bullets": [
        "[[win|[[action|Unified]] the Android app with iOS and desktop]] by developing its [[tool|visual design language]] and [[tool|component library]] on [[tool|Material Design]].",
        "[[action|Delivered]] high-fidelity UIs and prototypes [[soft|to the web and Android teams]] using [[tool|Abstract]], [[tool|InVision]] and [[tool|Jira]]."
      ]
    },
    {
      "company": "Tablelist",
      "location": "Boston, MA",
      "title": "Principal Designer",
      "dates": "Oct 2014 – Jan 2017",
      "about": "Event and venue discovery platform for bottle service, ticketing and reservations.",
      "bullets": [
        "[[win|[[action|Grew]] organic search traffic [[metric|2,100%]] and delivered a [[metric|400%]] return on investment in [[metric|six months]]]] by leading a full redesign of the event and venue discovery platform.",
        "[[action|Redesigned]] the [[tool|iOS]] and [[tool|Android]] promoter apps, bottle service, ticketing and reservations as part of that overhaul.",
        "[[action|Laid the groundwork]] for integration with [[tool|NightPro]] venue management software."
      ]
    }
  ],
  "education": {
    "school": "The New England Institute of Art",
    "location": "Brookline, MA",
    "degree": "Associate degree, Radio and Television Broadcasting Technology",
    "dates": "Dec 2007"
  },
  "skills": [
    {
      "label": "Strategy and research",
      "items": "Product strategy, User research, User interviews, Personas, Workshop facilitation, Design sprints, Design reviews, Agile, SEO"
    },
    {
      "label": "Design",
      "items": "UX and UI design, Design systems, Design tokens, Component libraries, Interaction design, Wireframes, Prototyping and usability testing, Visual design, Mobile design (iOS and Android), Brand identity, Accessibility (WCAG AA)"
    },
    {
      "label": "Build and tools",
      "items": "Figma, Storybook, React, TypeScript, Vue, Tailwind CSS, Webflow, HTML and CSS, Claude Code, Jira"
    }
  ]
} as const;
