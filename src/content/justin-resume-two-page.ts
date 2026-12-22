/**
 * The two-page resume, as the GJ Resume Agent cut and marked it (Resume-Master/resume-two-page-2026-12-03.md),
 * copied by script from the JSON block at the end of that file. Do not edit wording here: change that
 * file, then copy again. Bullets carry marks, `[[kind|words]]` (action, tool, soft, metric, win; `win`
 * wraps the result and may hold the others); with the marks taken out, each is its master bullet.
 *
 * Dec 22 2026 (review branch site-true-version-2026-12-22): replaced with the TRUE site resume the GJ Copywriter Agent
 * wrote (Studies/linkedin-designers-2026-12-19/site-resume-true-2026-12-22.json), plain text, no marks yet. Before this
 * merges, Resume-Master/resume-two-page-2026-12-03.md and master-experience.md must carry the same text.
 */
export const RESUME_TWO_PAGE = {
  "sections": [
    "Summary",
    "Work Experience",
    "Projects",
    "Education",
    "Skills"
  ],
  "summary": "Product designer who takes decisions from prototype to release: Nimbus released the single-page Deal Activation System its chief product officer chose, and EventPipe's Presto cart and checkout went live. Builds design systems and prototypes with AI agents, with a human review of every screen, and works with product owners, engineering and executives through working prototypes.",
  "topSkills": [
    "AI-assisted design and prototyping",
    "Human-in-the-loop AI workflows",
    "Design systems and design tokens",
    "Complex B2B workflows",
    "Interaction design and user research",
    "Prototyping in code (React, Storybook)"
  ],
  "experience": [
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
      "about": "Publisher ad platform: foundations, components, complex B2B workflows and AI-agent prototyping.",
      "bullets": [
        "Took Nimbus's Deal Activation System from a five-step wizard to a released single page by designing the concepts the chief product officer chose from.",
        "Let Nimbus's marketing team publish on its own by designing and developing the blog's CMS templates, design system and Rich Text Editor kit."
      ]
    },
    {
      "company": "EventPipe",
      "location": "Remote",
      "title": "Lead Product Designer",
      "dates": "Feb 2024 – Dec 2026",
      "about": "Design systems as working code and AI-agent prototypes for event hotel booking.",
      "bullets": [
        "Drove adoption of EventPipe's design systems across five teams and eight engineers by writing usage docs and reviewing their builds against the designs.",
        "Cleaned up the full Presto design system and designed its cart and checkout, including group-block versions, and those booking screens went live.",
        "Gave sales an AI page creator, Presto Brand Studio, that builds demo-ready branded booking pages from a prompt, reviewed with EventPipe's executive team."
      ]
    },
    {
      "company": "Scholastic (contract via Mondo)",
      "location": "Remote",
      "title": "UX Designer",
      "dates": "Aug 2023 – Feb 2024",
      "about": "Children's publisher: metadata and digital asset tools for its content teams.",
      "bullets": [
        "Designed Scholastic's new metadata tool, built and used by its content teams, by creating its Figma design system library and its taxonomy tagging, metadata form and asset search and browse screens."
      ]
    },
    {
      "company": "Fusion Worldwide",
      "location": "Remote",
      "title": "Freelance Product Designer",
      "dates": "May 2023 – Feb 2024",
      "about": "Electronic components distributor and its sister brands.",
      "bullets": [
        "Delivered a working design system for the lead front-end engineer, the front-end team and the internal CMS by partnering with that engineer.",
        "Put Fusion's redesigned sign-up, sign-in and checkout live for OEM and contract manufacturer buyers by designing the flows inside its design team and translating specs with engineering."
      ]
    },
    {
      "company": "Nuts.com",
      "location": "Remote",
      "title": "UX/UI Designer",
      "dates": "Sep 2022 – Apr 2023",
      "about": "Contract through Mondo, then a direct hire.",
      "bullets": [
        "Got a refined Nuts.com header live after running a recall test where the proposed header more than doubled correct label recall, 27.6% to 59.4%."
      ]
    },
    {
      "company": "Mondo (Addison Group)",
      "location": "Remote",
      "title": "Freelance Product Designer",
      "dates": "Apr 2020 – Aug 2022",
      "about": "Enterprise and agency contracts: component libraries, style guides and brand identities.",
      "bullets": []
    },
    {
      "company": "Pawlicy Advisor",
      "location": "New York, NY",
      "title": "Principal Designer",
      "dates": "Aug 2019 – Apr 2020",
      "about": "Pet insurance marketplace. Role ended in the April 2020 COVID layoffs.",
      "bullets": [
        "Took Pawlicy's redesigned purchase flow into production by putting plan comparison and reviews inside the quote flow to build trust before paying.",
        "Contributed to Pawlicy's $6.5M Series A as employee number three by working out product strategy with the CEO and CTO."
      ]
    },
    {
      "company": "DraftKings",
      "location": "Boston, MA",
      "title": "Senior Product Designer",
      "dates": "Jun 2017 – Dec 2017",
      "about": "Fantasy sports app.",
      "bullets": [
        "Designed the NFL and MLB Live Scoring overhaul on Material patterns and a GameCenter refresh, both released in DraftKings' Android 3.0 and 3.1."
      ]
    }
  ],
  "moreRolesAfter": "Pawlicy Advisor",
  "projects": [
    {
      "company": "Meraki Spa",
      "title": "Freelance Designer and Developer",
      "dates": "Nov 2026 – Dec 2026",
      "location": "Remote",
      "links": [
        {
          "label": "merakispainc.com",
          "url": "https://www.merakispainc.com/"
        }
      ],
      "about": "Spa and nail salon.",
      "bullets": [
        "Lifted Meraki Spa's daily Google search impressions 85% by rebuilding its site on its own design system to a mobile PageSpeed score of 100."
      ]
    },
    {
      "company": "SEA Cup 2026 (personal project)",
      "title": "Designer and Developer",
      "dates": "Oct 2026",
      "links": [
        {
          "label": "seacup2026.com",
          "url": "https://seacup2026.com/"
        }
      ],
      "bullets": [
        "Took the SEA Cup off pen and paper for all 45 players by designing its apps and directing the AI agents that built them."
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
      "label": "Design",
      "items": "design systems, design tokens, component libraries, interaction design, prototyping, visual design, brand identity"
    },
    {
      "label": "Research",
      "items": "user research, user interviews, usability testing, design reviews"
    },
    {
      "label": "Build",
      "items": "AI-assisted design and development (Claude Code), React, TypeScript, Storybook, Figma, HTML and CSS"
    }
  ]
} as const;
