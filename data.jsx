// All content for Ruby Quickstart
// Tool surfaces: Gemini (general), NotebookLM (synthesis), Claude (Cowork — productivity)
// + Ruby Flow kept as research-preview local agent

const TOOLS = [
  {
    id: 'gemini',
    name: 'Gemini',
    tagline: 'For brainstorming and research',
    blurb: 'General-purpose AI. Chat, web search, image and video generation — routed through NAB.',
    swatch: 'swatch-gemini',
    cta: 'Open Gemini',
    icon: 'send',
    surfacedAs: 'Ruby Chat (Gemini)',
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    tagline: 'For synthesis and chat-with-docs',
    blurb: 'AI grounded in your own sources. Drop in PDFs, decks or shared links and ask across them with citations.',
    swatch: 'swatch-notebook',
    cta: 'Open NotebookLM',
    icon: 'doc',
    surfacedAs: 'Ruby Synthesis (NotebookLM)',
  },
  {
    id: 'claude',
    name: 'Claude (Cowork)',
    tagline: 'PowerPoint · Word · Excel',
    blurb: 'Side-panel inside the Office app you\u2019re in for drafting, editing and analysing in place \u2014 without leaving the app.',
    swatch: 'swatch-claude',
    cta: 'Open Claude',
    icon: 'edit',
    surfacedAs: 'Ruby for Office (Claude Cowork)',
  },
];

const QUICK_PROMPTS = [
  'Summarise a 30-page report',
  'Draft a customer-friendly email',
  'Extract action items from a meeting',
  'Explain a NAB policy in plain English',
  'Brainstorm a campaign concept',
  'Rewrite copy for accessibility',
  'Compare two options with trade-offs',
  'Translate technical jargon',
  'Turn notes into a 6-slide update',
];

// Start page — Before you start
const BEFORE_CARDS = [
  {
    title: "What's enabled",
    badges: [['Live now','green'],['Coming soon','blue']],
    desc: "Gemini, NotebookLM and Claude (Cowork) are live now. Outlook side-panel and SharePoint connector are next.",
  },
  {
    title: "Data you can put in",
    badges: [['OK to use','green']],
    desc: "Public info, NAB-internal up to Highly Confidential, aggregated / de-identified / synthetic data, your own drafts.",
  },
  {
    title: "No-fly zones",
    badges: [["Don't",'orange']],
    desc: "Twelve don'ts during the production pilot. No customer data, no PII, no privileged content.",
  },
];

// Capabilities
const CAPABILITIES = [
  { name:'Brainstorming', tags:[['gemini','Gemini']], desc:"Generate options fast. Diverge before you converge, then narrow with Ruby's help." },
  { name:'Research', tags:[['gemini','Gemini'],['notebook','NotebookLM']], desc:"Pull together what's known about a topic from public sources or your own materials." },
  { name:'Multi-modal output', tags:[['gemini','Gemini']], desc:"Generate images and short video alongside text where they help land the message." },
  { name:'Synthesis', tags:[['notebook','NotebookLM']], desc:"Reduce many sources to one clear view. Ground every claim in something you uploaded." },
  { name:'Chat with documents', tags:[['notebook','NotebookLM']], desc:"Ask questions of a single document or a folder of them, with citations." },
  { name:'Create & edit PowerPoint', tags:[['claude','Claude · PowerPoint']], desc:"Side-panel inside PowerPoint. Outline a deck, generate slides, tighten copy." },
  { name:'Create & edit Word', tags:[['claude','Claude · Word']], desc:"Draft, rewrite, summarise and structure long-form documents in place." },
  { name:'Create & edit Excel', tags:[['claude','Claude · Excel']], desc:"Generate formulas, explain pivot tables, turn data into a structured summary." },
  { name:'Draft in Outlook', tags:[['claude','Claude · Outlook'],['coming','Coming soon']], desc:"Triage your inbox, draft replies, and convert long threads into clear summaries." },
];

const WHICH_SURFACE = [
  { name:'Gemini', icon:'send', desc:"Use when the task is open-ended or you're starting from a blank page. General-purpose." },
  { name:'NotebookLM', icon:'doc', desc:'Use when you already have the documents — PDFs, decks or links — and want answers grounded in them.' },
  { name:'Claude (Cowork)', icon:'edit', desc:"Use when you're already in PowerPoint, Word or Excel and don't want to leave the app." },
];

// Personas + prompts
const PERSONAS = [
  { id:'po', name:'Product Owner', blurb:'Owns the backlog, writes the stories, runs the iteration.' },
  { id:'ba', name:'Business Analyst', blurb:'Requirements, processes, current and future state.' },
  { id:'pm', name:'Product Manager', blurb:'Product managers across digital, channels and propositions.' },
  { id:'risk', name:'Risk', blurb:'Risk officers, compliance professionals, internal audit, controls.' },
  { id:'mkt', name:'Marketing & Comms', blurb:'Brand, marketing, internal comms, content and PR.' },
  { id:'str', name:'Strategy', blurb:'Group Strategy, business strategy, market and competitive analysis.' },
  { id:'em', name:'Executive Manager', blurb:'Senior leaders running functions, chapters and teams.' },
  { id:'banker', name:'Frontline Banker', blurb:'Branch and contact-centre bankers serving customers daily.' },
];

const PROMPTS = [
  // Product Owner
  { persona:'po', title:'Draft a user story', surface:'gemini', body:
`Turn this raw idea into a user story with acceptance criteria, a sentence on why it matters, and risks for refinement.

Raw idea:
[paste idea]

Format the output as:
- User story (As a … I want … so that …)
- 3-5 acceptance criteria (Given/When/Then)
- Why it matters (1 sentence, business outcome)
- Risks for refinement (3 bullets)` },
  { persona:'po', title:'Sprint review note', surface:'notebooklm', body:
`Across the uploaded demo recordings and notes, draft a 200-word sprint review note for stakeholders.
- Call out the three biggest shipped changes with one screenshot reference each
- Flag what slipped and why, in plain English
- End with two open questions for the stakeholder forum

Cite every claim with the source name.` },
  { persona:'po', title:'Backlog tidy-up', surface:'gemini', body:
`Review this backlog of 47 tickets pasted below and group them by theme.
- Flag duplicates with the IDs to merge
- Flag stale items older than 90 days
- Surface anything that looks like it should be a defect, not a story

Output: a markdown table — theme | tickets | recommended action.` },

  // BA
  { persona:'ba', title:'Current vs future state', surface:'notebooklm', body:
`From this interview transcript, extract:
1. Current state — what happens today, step by step
2. Future state — what the interviewee said they want
3. Gaps between the two, ordered by how often they came up

Quote the transcript for each gap.` },
  { persona:'ba', title:'Process flow narrative', surface:'gemini', body:
`Turn this BPMN diagram description into a clear walk-through.
- One paragraph per swim-lane
- Call out every decision point and who owns it
- End with the one place a human always needs to be in the loop

BPMN description:
[paste]` },

  // PM
  { persona:'pm', title:'Opportunity brief', surface:'notebooklm', body:
`From this set of customer research notes, draft a one-page opportunity brief covering:
- Jobs-to-be-done (top 3, with the verbatim that supports each)
- Target segments (with sizing if it appears in the notes)
- Key risks and unknowns we still need to validate

Don't invent numbers — quote what's in the notes.` },
  { persona:'pm', title:'Competitor scan', surface:'gemini', body:
`Pull together what these three competitors say about their savings products on their public sites.
- Differences only — don't tell me what they have in common
- Rates, fees, eligibility, hero claims
- Note the page you got each from

Competitors: [name 1], [name 2], [name 3]` },

  // Risk
  { persona:'risk', title:'Control narrative', surface:'notebooklm', body:
`Turn this control description and evidence pack into an audit-ready narrative.
- Plain English, NAB tone, no jargon
- Cite each piece of evidence inline
- Call out any gaps where the evidence doesn't cover the control

End with a 3-line "what's left" list for the control owner.` },
  { persona:'risk', title:'Regulator update summary', surface:'claude', body:
`Summarise APRA's latest guidance attached and call out what changes for the second-line testing programme.
- What's new vs the previous version
- Which tests are impacted, in priority order
- Suggested updates to the test scripts (track-changes style)` },

  // Marketing
  { persona:'mkt', title:'Internal comms draft', surface:'claude', body:
`Draft a 300-word colleague update on this change, written for a busy frontline audience.
- Plain, direct, NAB tone — no filler
- Lead with what changes for them on Monday
- One line on why, one line on where to get help

Change: [describe]` },
  { persona:'mkt', title:'Campaign concepts', surface:'gemini', body:
`From this single-line brief, give me five distinct campaign angles — not five wordings of the same one.
Each angle as:
- Hero line (under 8 words)
- Audience
- Core message
- Channel rationale

Brief: [paste]` },

  // Strategy
  { persona:'str', title:'Synthesis pack', surface:'notebooklm', body:
`From these 12 sources, draft a synthesis pack with:
- Our point of view (one paragraph)
- The evidence behind it (cite each source by name and page)
- The so-what for NAB's retail channels in FY27

If sources disagree, show me where and how — don't paper over it.` },
  { persona:'str', title:'Two-by-two', surface:'gemini', body:
`Help me pick the right two axes for a strategic 2x2 of these options. Show three candidate framings.

For each framing:
- What the two axes are and why
- Where each option sits and a one-line rationale
- The strongest argument against that framing

Options: [paste list]` },

  // Executive Manager
  { persona:'em', title:'Pre-read summary', surface:'notebooklm', body:
`Summarise this 40-page pre-read into a 1-page brief:
- Situation (3 bullets)
- Options on the table (table format)
- Recommendation and why
- Risks I'd want to ask about in the room

Keep it neutral — don't editorialise.` },
  { persona:'em', title:'All-hands script', surface:'gemini', body:
`Draft a 5-minute all-hands script from these talking points.
- Direct tone, one clear ask at the end
- One personal-sounding sentence I can adapt
- Pause cues marked [pause]

Talking points: [paste]` },

  // Frontline Banker
  { persona:'banker', title:'Explain a product in plain English', surface:'gemini', body:
`Explain [product] to a customer who has never heard of it. Target a Year 8 reading level.
- One-sentence definition
- Three things to know before they decide
- Where to find the PDS

Don't quote rates or fees — those change. Point to the live page instead.` },
  { persona:'banker', title:'Coach me on a tough conversation', surface:'gemini', body:
`I'm about to call a customer about [situation]. Coach me through:
- How to open without sounding scripted
- Three things to listen for that change my next step
- Two phrases that work if they're upset
- What I should NOT say (compliance angle)

Then role-play the first 90 seconds with me.` },
];

// Examples
const EXAMPLES = [
  { id:'chat',
    surface:'gemini', surfaceLabel:'Gemini',
    title:'Turn a complaint into a structured response',
    sub:'First-line case officer drafting an empathetic reply to a written complaint.',
    prompt:
`Below is a complaint a customer has written. Draft a calm, empathetic response that:
1. Acknowledges the issue in their own words.
2. Lists the policy considerations that apply.
3. Recommends three next steps, in order of effort.
Keep it under 250 words. Plain, direct, NAB tone.

Customer message:
[paste complaint here]`,
    output:
`Thanks for taking the time to write to us — I understand how frustrating it is when a fee is applied without warning. I've looked at your account and want to walk you through what happened and what we can do.

What applies here:
• The fee was triggered under the Personal Account Schedule, section 4.2.
• Goodwill reversals are at the manager's discretion when an account has been in good standing for 12+ months.
• We can also waive future occurrences if you switch to alerts.

Three options:
1. We refund the fee as a one-off — fastest, I can action today.
2. We set up a low-balance alert at $50 so this doesn't recur — 2 minutes online or I can do it for you.
3. You move to a fee-free transaction account — bigger change, but eliminates the issue entirely.`,
    watch:[
      "Output is empathetic but doesn't make commitments outside policy.",
      "Doesn't quote a specific fee amount — fee amounts change, so the AI shouldn't invent them.",
      "You still need to check the customer's actual standing before promising the goodwill reversal.",
    ]
  },
  { id:'synth',
    surface:'notebooklm', surfaceLabel:'NotebookLM',
    title:'Synthesise seven PDFs into one view',
    sub:'Strategy lead has dropped seven analyst reports into NotebookLM and needs a synthesis pack.',
    prompt:
`Across the uploaded documents, draft a synthesis pack covering:
• The shared point of view on Open Banking in Australia
• Where the documents disagree, with the specific quote and source
• So-what for NAB's retail channels in FY27

Cite every claim with the document name and page.`,
    output:
`Synthesis (7 sources, all 2025–2026):

Shared POV — Open Banking adoption is plateauing at ~12% of eligible consumers. CDR fatigue (3 of 7 reports) and value-prop ambiguity (5 of 7) are the named causes.

Where they disagree —
• EY 2026 forecasts a re-acceleration in FY27 driven by Action Initiation; Deloitte 2025 sees no acceleration through FY28.
• All 7 agree retention beats acquisition in unit economics.

So-what for NAB retail FY27 —
1. Re-frame consent UX (cited p.14 EY 2026)
2. Bundle CDR with new-to-bank flows
3. Defer broad Action Initiation rollout until mid-FY27`,
    watch:[
      "Every claim is cited — that's the point of using NotebookLM over Gemini for source-grounded work.",
      "The 'shared POV' and 'disagree' framing is generic — tighten with your house framing before sharing.",
      "Don't paste this into a regulator response without legal review.",
    ]
  },
  { id:'office',
    surface:'claude', surfaceLabel:'Claude · PowerPoint',
    title:'From a brain-dump to a 6-slide leadership update',
    sub:'Chapter lead has rough notes from a fortnight of work and needs a deck for the LT meeting.',
    prompt:
`I'm pasting my fortnight's notes. Generate a 6-slide leadership update with this structure:
1. Title slide — period and team
2. What changed this fortnight (3 bullets)
3. Numbers (one chart placeholder, one stat)
4. What's blocked (3 bullets, owner per bullet)
5. Decisions needed at LT (1–2 asks, with options)
6. Next fortnight (3 bullets)

Keep each bullet under 10 words. Add concise speaker notes.`,
    output:
`PowerPoint generates slides 1–6 in place, with speaker notes drafted per slide. Decisions slide includes the asks as bullets with sub-bullets for options.

Slide 5 example —
Asks at LT:
• Approve hiring two senior engineers — Option A 8-month contract, Option B perm
• Decision on Q3 OKR scope — Option A keep all 4, Option B drop OKR #3 to ship #1 sooner`,
    watch:[
      "Speaker notes are a draft — read them aloud once before the meeting.",
      "Chart placeholder is a placeholder, not a chart. Paste the actual number in before you present.",
      "If you ask Claude to add a chart, double-check the numbers against your source.",
    ]
  },
  { id:'flow',
    surface:'flow', surfaceLabel:'Ruby Flow',
    title:'Run a weekly metrics pull and tidy the folder',
    sub:"Product manager wants every Monday to start with the previous week's metrics already collated.",
    prompt:
`Every Monday at 7:00am AEST:
1. Pull last week's CSVs from ~/Downloads/metrics/
2. Summarise the top-3 movements in plain English
3. Save the summary as a dated .md in ~/Documents/Weekly Reads/
4. Move the source CSVs into ~/Downloads/metrics/archive/<week>/`,
    output:
`Flow runs locally on the colleague's Mac. Output appears as a new file in ~/Documents/Weekly Reads/ with three movement bullets, and the source CSVs move to the dated archive folder.

Example summary —
• Funnel conversion +3.2pp WoW, driven by mobile onboarding step 4 (variant B at 100%)
• Day-7 retention −0.4pp, mostly in NSW; need to check whether bushfire SMS suppression is in play
• Card activation NPS held flat at +42 but variance widened — worth a deeper look next week`,
    watch:[
      "Flow runs against your local files — keep customer data out of those folders.",
      "The summary is a draft; re-read it before forwarding.",
      "If a CSV is malformed Flow will note it in the output rather than fail silently — check for those flags.",
    ]
  },
];

// Use it safely
const NO_FLY = [
  { group:'Customers & process', items:[
    "No customer data — not to be processed, ingested or used in the tools",
    "No outputs used in a live conversation with a customer",
    "No straight-through processing — always human in the loop to review AI output",
    "No generation of synthetic humans in externally-facing material",
  ]},
  { group:'Sensitive data', items:[
    "No personally identifiable information of customers or colleagues",
    "No PCI / cardholder data — card numbers, CVVs",
    "No account numbers",
    "No secure authentication material — passwords, tokens, keys, secrets",
  ]},
  { group:'Sensitive content', items:[
    "No legally privileged content — check with Legal first",
    "No security-sensitive material — cryptography implementations, security findings, vulnerability reports",
    "No incident response playbooks",
    "No employee performance review information",
  ]},
];

const OK_TO_USE = [
  "Public information — web pages, published research, regulator releases",
  "NAB-internal content up to and including Highly Confidential",
  "Aggregated, de-identified or synthetic data",
  "Your own drafts, notes and internal working material",
];

Object.assign(window, {
  TOOLS, QUICK_PROMPTS, BEFORE_CARDS, CAPABILITIES, WHICH_SURFACE,
  PERSONAS, PROMPTS, EXAMPLES, NO_FLY, OK_TO_USE
});
