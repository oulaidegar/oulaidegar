export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  category:
    | "Democracy & Civic AI"
    | "AI Ethics & Audits"
    | "Creative Tech & Interfaces"
    | "Cultural Data"
    | "Community & Ecosystem";
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  /** Honest public state of the project. */
  status: "Live" | "Prototype" | "In development";
  metrics?: string;
  highlights?: string[];
  /** Evidence-first write-up: Problem → What I did → Evidence → Governance lesson. */
  caseStudy?: CaseStudy;
}

export interface CaseStudy {
  problem: string;
  whatIDid: string;
  evidence: string[];
  lesson: string;
}

export const projects: Project[] = [
  {
    id: "techinmena",
    status: "Live",
    title: "Tech in MENA",
    tagline:
      "Find your next tech event across the Middle East and North Africa in under 15 seconds",
    description:
      "Tech in MENA is an open directory of technology events across the Middle East and North Africa, built as a regional public utility. It aggregates and curates meetups, workshops, hackathons, talks and conferences in Beirut, Cairo, Amman, Dubai, Riyadh, Tunis, Casablanca and neighboring hubs, putting grassroots meetups, student clubs and civic tech collectives alongside large commercial summits. Every listing links straight to the organizer: no accounts, no ticketing fees, no ad trackers. Each city and category is also published as a standard iCalendar feed, so anyone can subscribe from their own calendar or build on the data.",
    year: "2026",
    category: "Community & Ecosystem",
    tags: [
      "Public Utility",
      "Tech Ecosystem",
      "Events",
      "iCalendar Feeds",
      "Accessibility",
      "Privacy-by-Design",
      "Multilingual",
      "MENA",
    ],
    demo: "https://techinmena.org/",
    featured: true,
    metrics: "Public iCalendar feeds by city and category",
    caseStudy: {
      problem:
        "Tech events across the Middle East and North Africa are scattered across social media, ticketing platforms and group chats, so grassroots meetups and student clubs are hard to find next to large commercial summits.",
      whatIDid:
        "Designed and built an open directory that lists events by city, date, topic and format, links each one straight to its organizer, and publishes every city and category as a standard iCalendar feed. No accounts, no trackers, no ticketing fees; English, Arabic and French.",
      evidence: [
        "Live at techinmena.org",
        "Public iCalendar (RFC 5545) feeds per city and category",
        "Free organizer submissions, reviewed within 24 hours",
      ],
      lesson:
        "Open standards are a governance choice. Publishing listings as open feeds instead of locking them inside an app lets anyone reuse the data, the same principle I argue public institutions should apply to their own records.",
    },
    highlights: [
      "Designed around a single test: anyone should find a relevant event in less than 15 seconds.",
      "Lists meetups, workshops, hackathons, talks, summits and more, filterable by city, date, topic, price and format.",
      "Links every event directly to its organizer, with no intermediary ticketing, captive accounts or registration walls.",
      "Publishes standards-compliant iCalendar (RFC 5545) feeds per city and category for Apple Calendar, Google Calendar and Outlook.",
      "Handles regional detail properly: IANA timezones, local currencies, and English, Arabic and French.",
      "Built without trackers or advertising scripts; outbound clicks are counted anonymously to show organizers their reach.",
      "Accepts free event submissions from organizers, reviewed within 24 hours.",
    ],
  },
  {
    id: "matlaa",
    status: "Live",
    title: "MATLAA | مَطْلَع",
    tagline:
      "Public-interest technology and intelligence directory for the Middle East",
    description:
      "MATLAA (مَطْلَع) is an open-access public-interest technology directory and knowledge graph cataloging digital tools, open datasets, satellite observation platforms, and civic intelligence initiatives across the Middle East and North Africa. Built to serve investigative journalists, human rights researchers, activists, and humanitarian responders working under conditions of conflict, crisis, or state surveillance, the platform indexes resources across environmental hazard tracking, satellite damage assessment, conflict monitoring, and open-source investigation (OSINT). Each tool undergoes structured evaluation covering security posture, privacy safeguards, censorship resilience, Arabic localization quality, and maintenance health, alongside documented threat models and identified regional data gaps.",
    year: "October 2026",
    category: "Democracy & Civic AI",
    tags: [
      "Public Interest Tech",
      "Civic Intelligence",
      "Crisis Mapping",
      "Open Data",
      "OSINT",
      "Threat Modeling",
      "Digital Rights",
      "MENA",
      "TypeScript",
      "React",
    ],
    demo: "https://matlaa.org/",
    featured: true,
    metrics: "48 audited tools & datasets · 12 country dossiers",
    caseStudy: {
      problem:
        "Journalists, human rights researchers and humanitarian responders in the region rely on digital tools while working under conflict and surveillance, with no shared way to judge which tools are safe, maintained and usable in Arabic.",
      whatIDid:
        "Researched, designed and built a bilingual directory in which every tool is assessed on security posture, privacy safeguards, censorship resilience, Arabic localisation and maintenance health, with a documented threat model, plus country dossiers that map where data and tools are missing.",
      evidence: [
        "48 audited tools and datasets",
        "12 country dossiers, including Lebanon, Palestine, Syria, Sudan and Yemen",
        "Live at matlaa.org",
      ],
      lesson:
        "Choosing a tool is a risk decision that depends on who uses it and where. Judging systems by their context of use rather than their feature list is the same logic behind risk-based regulation such as the EU AI Act.",
    },
    highlights: [
      "Audited and cataloged open-source tools, datasets, and platforms across conflict monitoring, satellite damage assessment, environmental hazards, and humanitarian response.",
      "Developed structured threat-model assessments for each tool, scoring security posture, privacy risks, censorship resilience, and offline viability.",
      "Mapped civic technology tools and documented intelligence gaps across 12 countries, including Lebanon, Palestine, Syria, Sudan, and Yemen.",
      "Designed bilingual (Arabic / English) exploratory interfaces with granular filtering by target audience, deployment platform, and verification status.",
      "Independently designed, researched, and deployed the platform as a public-good resource for investigative journalists, researchers, and civil society.",
    ],
  },
  {
    id: "lebanese-official-gazette",
    status: "Prototype",
    title: "Rebuilding the Lebanese Official Gazette",
    tagline:
      "Reclaiming public access to Lebanon's legal and institutional memory",
    description:
      "An independent civic technology initiative to reconstruct Lebanon's Official Gazette, the state's authoritative record of laws, decrees, and administrative decisions. Despite its public importance, the archive remains constrained by paywalls, fragmented digital infrastructure, and largely unsearchable Arabic-language documents. The project uses AI-assisted development, web scraping, Arabic OCR, and multilingual semantic search to transform scanned legal records into accessible, searchable public information. Initially developed as the empirical foundation of my Master's thesis at the University of Amsterdam, the project also investigates the structural dependencies of AI-driven civic technology, including corporate infrastructure, linguistic sovereignty, and democratic agency. The initial research prototype demonstrated key technical capabilities, while the broader public-facing platform remains under development.",
    year: "2026 — Present",
    category: "Democracy & Civic AI",
    tags: [
      "Civic Technology",
      "Public Information",
      "AI Ethics",
      "Arabic OCR",
      "Semantic Search",
      "Digital Sovereignty",
      "Python",
      "Supabase",
    ],
    demo: "https://gazette-reader.vercel.app/",
    featured: true,
    metrics: "816 archival issues · 14.52 GB research corpus",
    caseStudy: {
      problem:
        "Lebanon's Official Gazette, the state's record of laws and decrees, sits behind a paywall and is published as scanned images, so citizens, journalists and researchers cannot search their own laws.",
      whatIDid:
        "Collected the full 2014–2025 archive and built an AI-assisted pipeline (scraping, Arabic OCR, splitting texts into legal units, multilingual embeddings and hybrid search) behind a citizen-facing interface, documenting every decision and failure as the method of my MA thesis.",
      evidence: [
        "816 issues, 149,094 pages, 14.52 GB collected",
        "All of 2025 (79 issues, 15,540 pages) searchable in the prototype",
        "Public research reader at gazette-reader.vercel.app",
      ],
      lesson:
        "When a commercial API's billing threshold cut off Arabic search, an economic dependency became a barrier to access. Public-interest technology built on proprietary infrastructure inherits its owners' terms, which is why public records need open, machine-readable access at the source.",
    },
    highlights: [
      "Collected a research corpus covering 2014–2025, comprising 816 Gazette issues and 149,094 scanned images.",
      "Developed an experimental pipeline for extracting, processing, and searching Arabic legal documents, with testing focused on a 2025 subset.",
      "Designed a citizen-oriented interface to make legislation and administrative records more accessible to journalists, researchers, civil society, and the Lebanese public.",
      "Investigated how commercial AI dependencies, algorithmic opacity, and Arabic-language limitations constrain technological and civic agency.",
      "Explored the geopolitical trade-offs of relying on Western AI providers versus regional, including GCC-backed, models, particularly regarding sovereignty, surveillance, and accountability.",
      "The linked research reader documents the project; the full civic platform remains a work in progress.",
    ],
  },

  {
    id: "documentary-nakba-maps",
    status: "Live",
    title: "Mapping the Documentary Nakba",
    tagline:
      "Damage maps for a report on what the war destroyed in South Lebanon's libraries and archives",
    description:
      "Maps produced for The Documentary Nakba (النكبة الوثائقية), a 164-page Arabic report on the impact of Israeli aggression on libraries and archives in South Lebanon (Jabal Amel). The report is the outcome of a two-year collective project, South Lebanon: Mapping Memory and Reclaiming Homeland, supported by the University of Amsterdam's Decolonial Seed Fund. It was launched on 27 November 2026 at the National Library of Lebanon, organized by the Lebanese Library Association (LLA) and the Archives and Digital Media Lab (ADML) in partnership with Biladi, under the patronage of the Lebanese Ministry of Culture. My contribution was the maps that accompany the field survey led by Ibrahim Issa, placing the surveyed institutions and their recorded damage against the geography of Israeli military presence.",
    year: "November 2026",
    category: "Cultural Data",
    tags: [
      "Cultural Heritage",
      "Archives",
      "Libraries",
      "Damage Mapping",
      "Documentation",
      "South Lebanon",
      "Arabic",
    ],
    featured: true,
    metrics: "402 institutions surveyed · 111 recorded as totally destroyed",
    caseStudy: {
      problem:
        "A field survey of 402 library and archival institutions in South Lebanon found that almost half had been damaged during the Israeli aggression, and 111 completely destroyed. As a table of numbers, that loss is hard to read as a pattern.",
      whatIDid:
        "Made the maps for the report's survey section, turning the survey records into a geographic view of where libraries and archives were damaged or destroyed, set against the extent of Israeli military presence.",
      evidence: [
        "Credited in the report's introduction for the maps accompanying the survey section",
        "The maps show damage concentrated most heavily along the so-called \"Yellow Line\"",
        "Launched at the National Library of Lebanon, 27 November 2026",
      ],
      lesson:
        "Documentation is a form of protection. Without an accurate record of what existed and where, cultural heritage disappears twice: once when it is destroyed, and again when the knowledge of what was lost is gone. Mapping makes the pattern of that loss visible and harder to deny.",
    },
    highlights: [
      "Produced the maps accompanying Part One of the report, the needs assessment and field survey led by Ibrahim Issa.",
      "The report's introduction notes that the maps show a clear relationship between the extent of Israeli military presence and the scale of destruction.",
      "Also listed among the report's contributors, alongside librarians, archivists, academics and the field survey team.",
      "Part of a collective project with the ICA Palestine Archives Task Force, the archives advocacy group of the Middle East Librarians Association (MELA), and Just Archives.",
    ],
  },

  {
    id: "who-knew",
    status: "Prototype",
    title: "Who Knew? | مين كان بيعرف؟",
    tagline:
      "Tracing how warnings about the Beirut port explosion moved through the Lebanese state",
    description:
      "Who Knew? (مين كان بيعرف؟) is a trilingual reading tool built around the judicial indictment in the Beirut port explosion of 4 August 2020. It is designed to follow each warning about Warehouse 12 from office to office, show where it waited and where the trail stops, and link every claim back to the Arabic page it comes from. The public version is a working prototype: background facts about the ship and the cargo come from Human Rights Watch's published investigation, while the archive records, offices and people shown are fictional training examples used to test the method. No real indictment data has been published in it yet. The prototype is currently being reviewed by various journalists who have worked on the case.",
    year: "December 2026",
    category: "Democracy & Civic AI",
    tags: [
      "Accountability",
      "Beirut Port Explosion",
      "Judicial Documents",
      "Document Verification",
      "Data Journalism",
      "Arabic",
      "Multilingual",
      "Lebanon",
    ],
    demo: "https://electric-greenyellow-rail-12.hostingersite.com/ar",
    featured: true,
    metrics: "Arabic, English and French · demo records are fictional",
    caseStudy: {
      problem:
        "The question many people in Lebanon still ask about 4 August 2020 is who knew, and what they did about it. The answer sits in long Arabic legal documents, where it is hard to follow a single warning across institutions or to tell a documented fact from testimony or an accusation.",
      whatIDid:
        "Designed and built a prototype that turns such a file into a traceable path: a timeline of each warning from desk to desk, a dossier comparing what was requested with what was documented, and a search that leads back to the Arabic page behind each claim. It runs on fictional records until real pages have been reviewed.",
      evidence: [
        "Working prototype online in Arabic, English and French",
        "Currently being reviewed by various journalists who have worked on the case",
        "Each claim carries its type (documentary record, testimony, denial), its date and its source passage",
        "Published methodology, public corrections log and right-of-reply form",
      ],
      lesson:
        "Accountability tools have to be as careful as the claims they carry. A stamp proves that a letter reached an office, not that anyone read it, and an indictment does not establish guilt. Those limits belong in the data model and the interface, not in a footnote.",
    },
    highlights: [
      "Draws the 2,750 tonnes of ammonium nitrate unloaded in 2014 to scale on the warehouse floor, against the FBI's estimate of 552 tonnes that exploded, as reported by Human Rights Watch.",
      "Shows gaps openly: unknown dates, missing replies and conflicting accounts are marked as such, and no waiting time is calculated when a date is uncertain.",
      "Sets a rule that every named allegation needs two human reviewers before publication.",
      "Treats the Arabic original as the primary reference, with translations labelled as reviewed or unofficial.",
      "Does not log reader searches or load third-party tracking scripts.",
      "Independent project, with no endorsement implied by any court, victims' families or organization.",
    ],
  },

  {
    id: "dotfocus",
    status: "Live",
    title: "DotFocus",
    tagline:
      "Attention training with eye tracking that runs on your device: no video leaves the browser",
    description:
      "DotFocus is an independent web application exploring how digital technology can help people strengthen their attention rather than compete for it. Built around visual fixation exercises, gaze tracking, and minimalist interactions, the application enables users to practice sustained concentration and explore their focus patterns over time. Face and gaze tracking run entirely on the device, so no video ever leaves the browser. DotFocus challenges the conventions of productivity software and the attention economy. The project brings together experimental human-computer interaction, creative technology, behavioral self-observation, and independent product development.",
    year: "2025 — Present",
    category: "Creative Tech & Interfaces",
    tags: [
      "Creative Technology",
      "Attention Training",
      "Computer Vision",
      "Eye Tracking",
      "Human-Computer Interaction",
      "Privacy-by-Design",
      "React",
      "TypeScript",
    ],
    demo: "https://dotfocus.app/",
    featured: true,
    metrics: "Live web application",
    caseStudy: {
      problem:
        "Most attention apps are built to capture attention, and eye tracking usually means streaming camera video to someone else's server.",
      whatIDid:
        "Built a web app for attention training with fixation and eye-movement exercises. Face and gaze tracking runs on the device, inside the browser, and turns each session into a Focus Score.",
      evidence: [
        "Live at dotfocus.app",
        "Tracking runs on the device; no video leaves the browser",
      ],
      lesson:
        "Privacy by design is an architecture decision. Processing sensitive data on the device leaves nothing to store, secure or hand over: data minimisation, as the GDPR requires, is built in rather than promised.",
    },
    highlights: [
      "Designed visual fixation and eye-movement exercises to help users practice sustained attention.",
      "Implemented browser-based face and gaze tracking to generate session-level focus metrics.",
      "Developed a Focus Score combining gaze dispersion, blink behavior, attention breaks, and head movement.",
      "Explored feedback mechanisms that encourage consistent practice without relying on conventional attention-capturing design patterns.",
      "Prioritized minimal interfaces, privacy-conscious processing, and user control over personal attention data.",
      "Independently designed, developed, and deployed the application as an ongoing experimental product.",
    ],
  },

  {
    id: "manaratan",
    status: "In development",
    title: "Manaratan",
    tagline:
      "Connecting civil society's digital presence to its real-world impact",
    description:
      "Manaratan is a civic intelligence and impact-monitoring platform under development for civil society organizations, independent media, and public-interest initiatives. The project aims to bridge the gap between online visibility and meaningful societal change by combining social media listening, organizational monitoring, and structured impact documentation. Beyond tracking conversations, campaigns, and public engagement, Manaratan is designed to help organizations examine how their work relates to real-world developments, including legislative changes, policy discussions, institutional responses, public awareness, and civic mobilization. By organizing evidence of activities and outcomes, the platform also aims to support impact reporting, institutional accountability, grant applications, and donor communications. The underlying premise is that reach and engagement alone are insufficient measures of public-interest impact.",
    year: "2026 — Present",
    category: "Democracy & Civic AI",
    tags: [
      "Civic Intelligence",
      "Social Media Listening",
      "Impact Measurement",
      "Civil Society",
      "Media Monitoring",
      "Policy Tracking",
      "Grant Reporting",
      "Data Analytics",
    ],
    featured: false,
    metrics: "In development · Civic impact intelligence",
    highlights: [
      "Developing social listening capabilities to track public conversations, media coverage, and campaign visibility across digital platforms.",
      "Designing an impact-tracking framework that connects organizational activities with documented policy, legislative, and institutional developments.",
      "Exploring methods for identifying the influence of journalism, advocacy, and civil society initiatives beyond conventional engagement metrics.",
      "Envisioning evidence-based impact timelines linking publications, campaigns, institutional responses, and subsequent public developments.",
      "Planning reporting tools that help organizations document achievements, communicate outcomes to funders, and prepare grant applications.",
      "Distinguishing measurable engagement, documented contributions, and verified outcomes rather than treating correlation as proof of causal impact.",
      "Currently in development; proposed capabilities are not presented as completed or validated features.",
    ],
  },

  {
    id: "mena-ai-observatory",
    status: "In development",
    title: "MENA AI Observatory",
    tagline:
      "Mapping the technologies, policies, people, and money shaping the digital future of the Middle East and North Africa",
    description:
      "MENA AI Observatory is an independent research and data visualization platform in early development, designed to map and compare the technological and regulatory landscapes of countries across the Middle East and North Africa. The project brings together digital rights, privacy legislation, AI governance, cybersecurity, technological infrastructure, and investment into a searchable, interconnected knowledge system. A comparative country index uses Iceland as an initial reference point for examining digital rights and institutional protections, while accounting for differences in regional political and legal contexts. Beyond country-level assessments, the platform aims to document the people and institutions shaping technological development, trace publicly documented relationships between governments, investors, corporations, and research institutions, and provide access to important AI governance documents, proposed legislation, academic research, and critical responses. Inspired by networked knowledge tools such as Obsidian, the project seeks to make the relationships between technology, capital, law, and political power more transparent and accessible to researchers, journalists, policymakers, and the public.",
    year: "2026 — Present",
    category: "AI Ethics & Audits",
    tags: [
      "AI Governance",
      "Digital Rights",
      "MENA",
      "Policy Research",
      "Comparative Index",
      "Privacy & Surveillance",
      "Knowledge Graphs",
      "Network Visualization",
      "Investment Tracking",
      "Open Knowledge",
    ],
    featured: false,
    metrics: "In development · MENA digital governance atlas",
    highlights: [
      "Developing a comparative country index assessing digital rights, privacy protections, AI regulation, cybersecurity governance, and technological development across MENA countries.",
      "Using Iceland as an initial comparative benchmark for digital rights and institutional safeguards, while developing transparent criteria that account for differences in regional governance and legal systems.",
      "Creating country profiles that document national AI strategies, existing and proposed legislation, regulatory institutions, digital infrastructure, and relevant technological initiatives.",
      "Mapping key public figures, policymakers, researchers, investors, technology executives, and institutions involved in shaping AI development and digital governance across the region.",
      "Designing an interconnected, Obsidian-inspired knowledge graph to trace publicly documented investments, funding relationships, institutional partnerships, and flows of capital between governments, corporations, sovereign wealth funds, and research institutions.",
      "Building a searchable policy and research archive containing major governance documents, including the EU AI Act, national AI strategies, legislative proposals, critical responses, academic papers, and alternative approaches to AI governance.",
      "Developing a glossary of technical, legal, and political concepts to make complex discussions around AI, digital sovereignty, surveillance, and regulation accessible to non-specialist audiences.",
      "Exploring how Western technology dependencies and emerging GCC-backed AI ecosystems create different challenges involving technological sovereignty, corporate concentration, state surveillance, freedom of expression, and democratic accountability.",
      "Planning interactive visualizations connecting countries, individuals, institutions, laws, investments, and technologies, with source attribution and documented relationships.",
      "Aiming to provide journalists, researchers, civil society organizations, and policymakers with a navigable, evidence-based resource for understanding the political economy of AI in MENA.",
      "Currently in the research and development stage; comparative rankings, mapped relationships, and policy assessments are proposed features rather than completed evaluations.",
    ],
  },
];
