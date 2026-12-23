import type { CaseStudy } from './work'

/*
  Kuralio — own product, told from the product designer and product manager seat. Every number here comes from the Kuralio PRD,
  the model decision log (AI_MODELS.md) or the live site. Targets are labelled as targets.

  Open items (not rendered — fill in when ready):
    · first real numbers: forms created, responses, share of voice answers, voice vs typed length
    · design-partner quotes (the 20 real answers that go into the eval set)
    · app screens (builder, results summary, responses inbox) from a demo workspace
*/

const K = '/work/kuralio'

export const kuralio: CaseStudy = {
  slug: 'kuralio',
  name: 'Kuralio',
  title: 'Kuralio: know the *why* behind every answer',
  kicker: 'Own product · Product design & management · Live SaaS',
  category: 'Product',
  status: 'Complete',
  year: '2026',
  summary:
    'I took one research finding, that people barely type into open-ended questions, and designed a product around it: voice-first forms with AI findings, taken from PRD to live paid plans.',
  intro:
    'Open-ended questions are where the “why” lives, and almost nobody answers them properly. I turned that finding into a product: respondents speak instead of type, and teams get tone, themes and the exact phrases that matter, next to their scores. I own all of it: research, strategy, pricing, design and the build.',
  tags: ['0 to 1', 'Product Strategy', 'Pricing & Unit Economics', 'AI Product'],
  meta: [
    { label: 'Role', value: 'Product designer & product manager, end to end' },
    { label: 'Type', value: 'Own product · B2B SaaS · 0 to 1' },
    { label: 'Scope', value: 'Research, PRD, UX, UI, pricing and build' },
    { label: 'Status', value: 'Live, free plan open' },
    { label: 'Period', value: 'Dec 2026' },
  ],
  cover: { kind: 'video', src: `${K}/hero.mp4` },
  film: {
    title: 'Kuralio launch film',
    kicker: 'Launch film',
    desktop: { src: `${K}/launch.mp4`, poster: `${K}/launch-poster.jpg`, length: '1:10' },
    mobile: { src: `${K}/launch-tall.mp4`, poster: `${K}/launch-tall-poster.jpg`, length: '0:30' },
    preview: `${K}/launch-preview.mp4`,
  },
  tone: ['#f6e7dc', '#c2410c'],
  facts: {
    problem: 'Typed open answers come back as “ok” or blank, and someone still has to read and tag every one by hand.',
    built: 'Voice-first forms: respondents speak in any language, and each answer arrives with tone, praise, problems and themes.',
    outcome: 'Live SaaS with a free plan and paid tiers, about $0.006 of AI cost per voice answer, priced for ~78% gross margin on Pro.',
    highlights: [
      { value: '0 → 1', label: 'research to live SaaS, end to end' },
      { value: '$0.006', label: 'AI cost per voice answer' },
      { value: '~78%', label: 'gross margin at full use, Pro' },
    ],
    primary: { label: 'Try Kuralio', href: 'https://kuralio.vercel.app' },
  },
  chapters: [
    {
      id: 'origin',
      kicker: 'The origin',
      title: 'A research finding I *couldn’t let go of.*',
      blocks: [
        {
          type: 'p',
          text: 'It started with my Google Forms study. Respondents ==give short answers to open-ended questions without guidance==, so the people reading them decide on thin evidence. The usual next step is a feature proposal for someone else’s roadmap.',
        },
        {
          type: 'p',
          text: 'I asked a bigger question instead: ==is this painful enough to be its own product?== Research and product teams run surveys every week, the scores tell them **what** happened, and the open answers that should tell them **why** are the part nobody reads. So I treated it as a product, not a proposal: I wrote the PRD, designed every screen and built it end to end.',
        },
        {
          type: 'goal',
          text: 'Turn the open answer from the **weakest** part of a survey into the **most useful** one, without asking respondents to work any harder.',
        },
      ],
    },
    {
      id: 'problem',
      kicker: 'The problem',
      title: 'Scores say *what.* Nobody has time for *why.*',
      blocks: [
        {
          type: 'p',
          text: 'On a phone, typing a paragraph is a chore. People answer “ok”, “good” or skip. Research teams then ==spend hours tagging thin answers== and still can’t explain their numbers. I broke the problem into four frictions, one for each step from question to decision.',
        },
        {
          type: 'journey',
          steps: [
            { stage: 'Ask', question: 'Typing a paragraph on a phone is a chore', fix: 'Tap once and speak' },
            { stage: 'Answer', question: 'Answers come back as “ok”, “good” or blank', fix: 'Speaking runs longer, in any language' },
            { stage: 'Read', question: 'Someone reads and tags every answer by hand', fix: 'Tone, emotion and themes on arrival' },
            { stage: 'Decide', question: 'Praise and complaints blur into one average', fix: 'Praise in green, problems in red, counted' },
          ],
          extra: 'Each fix became a section of the product’s own story, so the marketing site argues the same case the product solves.',
        },
        {
          type: 'feature',
          frame: 'browser',
          url: 'kuralio.vercel.app',
          src: `${K}/pain.mp4`,
          steps: [
            { title: 'Scores tell you what, not why', body: 'A 3 out of 5 is easy to count. The reason sits in a box that almost nobody fills in.', at: 0 },
            { title: 'Reading hundreds takes weeks', body: 'With Kuralio, themes and the quotes behind them are ready as responses arrive.', at: 3 },
            { title: 'Typed answers stay short', body: 'Speaking gives people room to explain what happened and why.', at: 5.5 },
            { title: 'Praise and complaints blur', body: 'One answer can hold both. Kuralio marks them apart, so good news never hides the fix.', at: 7.5 },
          ],
        },
      ],
    },
    {
      id: 'users',
      kicker: 'Who it’s for',
      title: 'Three people, *one job to be done.*',
      blocks: [
        {
          type: 'table',
          rows: [
            ['Product researcher', 'PM, designer or UX researcher at a 10–500 person B2C or SaaS company. Success: three findings with quotes in the sprint review, the same day.'],
            ['Agency researcher', 'Runs studies for clients, often multilingual. Success: richer answers per paid respondent, and a report to hand over.'],
            ['Respondent', 'Usually on a phone. Success: finished in under 3 minutes without typing a paragraph.'],
            ['Not in v1', 'Enterprise CX suites, academic ethics-board workflows, HR engagement surveys, AI-moderated live interviews.'],
          ],
        },
        {
          type: 'why',
          text: 'Writing down ==who it is not for== mattered as much as who it is for. Every “no” on that list kept the scope focused on the one job the product has to do well.',
        },
        {
          type: 'feature',
          frame: 'browser',
          url: 'kuralio.vercel.app · use cases',
          src: `${K}/usecases.mp4`,
          steps: [
            { title: 'You ask', body: '“What almost stopped you from finishing checkout?”', at: 0 },
            { title: 'They speak', body: 'Praise and problems light up in the transcript as it arrives.', at: 1.2 },
            { title: 'You decide', body: 'Themes with a share of answers: “Fix the coupon box before the next release.”', at: 3.5 },
            { title: 'Every team, its own story', body: 'PMs, UX researchers, CX, HR, events and educators each get a worked example.', at: 8 },
          ],
        },
      ],
    },
    {
      id: 'market',
      kicker: 'Positioning',
      title: 'Voice was a *premium add-on.* I made it the default.',
      blocks: [
        {
          type: 'p',
          text: 'I mapped what a small research team could actually buy. Voice answers existed, but ==behind high tiers or low response caps==. The AI-interview tools that do understand answers start around **$89 a month**. That left a clear gap: voice and analysis on every plan, priced for a team that runs a study every week.',
        },
        {
          type: 'versus',
          options: [
            { name: 'Typeform', verdict: 'Voice paywalled', points: ['Audio answers only on Growth plans, $266/mo and up', 'Basic plan: 100 responses a month'] },
            { name: 'Voiceform', verdict: 'Low volume', points: ['Voice-first, but Pro is $45 for 250 submissions', 'Volume runs out fast for a weekly study'] },
            { name: 'Tally', verdict: 'No voice', points: ['$29 Pro', 'Open answers are typed only'] },
            { name: 'Kuralio', verdict: 'The bet', chosen: true, points: ['Voice answers on every plan, Free included', 'Tone, praise and problems on every answer', 'More responses than both voice tools, for less money'] },
          ],
        },
      ],
    },
    {
      id: 'product',
      kicker: 'The product',
      title: 'From a spoken answer to *a finding, on its own.*',
      blocks: [
        {
          type: 'flow',
          labels: ['A typed survey', 'With Kuralio'],
          without: [
            { t: 'Send the form' }, { t: 'Rating answered' }, { t: 'Open box: “ok”', kind: 'bad' }, { t: 'Or left blank', kind: 'bad' },
            { t: 'Export to a sheet' }, { t: 'Read and tag by hand', kind: 'break' }, { t: 'Weeks later' }, { t: 'A guess at why', kind: 'bad' },
          ],
          with: [
            { t: 'Send the form' }, { t: 'Rating answered' }, { t: 'Tap and speak' }, { t: 'Words appear live' },
            { t: 'Tone, praise, problems', kind: 'ai' }, { t: 'Themes across answers', kind: 'ai' }, { t: 'Three written findings', kind: 'ai' }, { t: 'Decision with quotes', kind: 'ok' },
          ],
          withoutResult: 'The team has a score, a pile of thin answers and no time to read them, so the “why” is a guess.',
          withResult: 'Every answer is already sorted by the time the team opens the form, with the quote that proves each finding.',
        },
        {
          type: 'feature',
          frame: 'browser',
          url: 'kuralio.vercel.app',
          src: `${K}/hero.mp4`,
          steps: [
            { title: 'The promise', body: 'Know the why behind every customer answer. One line, one primary action.', at: 0 },
            { title: 'Ask one open question', body: 'Voice is turned on per question. Respondents open a link: no app, no account.', at: 5 },
            { title: 'They just talk', body: 'In whatever language they think in. Owners read every answer in English.', at: 9.5 },
            { title: 'Kuralio hears the meaning', body: 'A clean transcript, tone, emotion and the exact phrases people praise or want fixed.', at: 11.5 },
            { title: 'You see what matters', body: 'Findings written for you, counted and backed by quotes.', at: 13.5 },
          ],
        },
        {
          type: 'p',
          text: 'I put the product on the marketing page. Visitors ==answer like a customer and see the result instantly==, so the value is felt in ten seconds, before any sign-up.',
        },
        {
          type: 'feature',
          frame: 'browser',
          url: 'kuralio.vercel.app · try it',
          src: `${K}/try.mp4`,
          steps: [
            { title: 'Answer like a customer', body: 'Speak or type. Nothing is stored: the preview runs on the page.', at: 0 },
            { title: 'Praise and problems separate', body: '“simple” and “love” in green, “confusing” and “slow” in red, with an overall tone.', at: 4.6 },
            { title: 'No idea what to say?', body: 'One tap on an example shows the same result, so nobody bounces on a blank box.', at: 9.2 },
          ],
        },
        {
          type: 'feature',
          frame: 'phone',
          src: `${K}/mobile-try.mp4`,
          steps: [
            { title: 'Respondent first', body: 'One calm column, big targets, built for a phone before a desktop.', at: 0 },
            { title: 'Typing is always there', body: 'Voice is an invitation, never a gate. Deny the mic and nothing breaks.', at: 1.5 },
            { title: 'Understood on arrival', body: 'Tone, praise and what to improve, the moment the answer is in.', at: 8 },
          ],
        },
        {
          type: 'image',
          frame: 'browser',
          url: 'kuralio.vercel.app · features',
          src: `${K}/features.jpg`,
          alt: 'Kuralio feature grid: they just speak, any language in English out, words appear as they speak, findings written for you, goes where you work, track tone over time',
        },
      ],
    },
    {
      id: 'decisions',
      kicker: 'Key decisions',
      title: 'The calls *that shaped the product.*',
      blocks: [
        {
          type: 'p',
          text: 'Every product decision here is a trade-off between ==what respondents feel, what teams pay for and what the product can sustain==. These are the ones I’d defend in any review.',
        },
        {
          type: 'table',
          rows: [
            ['Typing is never taken away', 'Voice is offered, not forced. No mic, a denied permission or a quiet office: the respondent types and the form still works.'],
            ['Any language in, English out', 'Customers answer in the language they think in, Tamil, Hindi, Hinglish or Spanish. Owners read every answer in English, with no language setting to configure.'],
            ['The same AI on every plan', 'Every answer is classified by the same model, Free included, so a free user judges the real product. The costlier model only writes form-level findings.'],
            ['Free forever, not a trial', 'I removed the 14-day Pro trial. Every workspace starts on Free with no card, and upgrades when it hits a real limit.'],
            ['Pay for responses, not seats', 'Value grows with the answers a team hears, not the logins it buys. Seats would punish a team for sharing findings.'],
            ['Show, don’t block', 'Locked features stay visible with a PRO chip and link straight to the plan that unlocks them. The server still enforces every limit.'],
            ['Transcript-only by default', 'Audio is deleted right after transcription unless a Business workspace turns retention on.'],
          ],
        },
        {
          type: 'p',
          text: 'The hardest call was transcription. ==Every wrong word corrupts the sentiment downstream==, so accuracy is the product. I tested the options on accented and code-mixed speech before choosing.',
        },
        {
          type: 'versus',
          options: [
            { name: 'Cheapest models', verdict: 'Rejected', points: ['Whisper-class, $0.15–0.18 an hour', 'More errors on accented and code-mixed speech'] },
            { name: 'Premium realtime', verdict: 'Rejected', points: ['$0.45 an hour and up', 'Little gain for 1–3 minute answers from one speaker'] },
            { name: 'Sarvam alone', verdict: 'Indian languages only', points: ['Best on Tamil, Hindi, Tanglish and Hinglish', 'In my tests it invented sentences on Japanese and Indonesian, so it never detects language'] },
            { name: 'Scribe v3 + Sarvam', verdict: 'Chosen', chosen: true, points: ['Scribe detects and transcribes 90+ languages at $0.22 an hour', 'Indian and code-mixed speech goes to Sarvam for English', 'If translation fails, the answer is kept, never lost'] },
          ],
        },
        {
          type: 'image',
          src: `${K}/languages.jpg`,
          alt: 'Customers answer in the language they think in: English, Hindi, Hinglish, Tamil, Telugu, Kannada, Malayalam, Bengali and more',
        },
      ],
    },
    {
      id: 'economics',
      kicker: 'Unit economics',
      title: 'Priced up from *the cost of one answer.*',
      blocks: [
        {
          type: 'p',
          text: 'Before setting a price, I costed a single response with about a minute of speech. Then I set plan limits so that ==even a customer who uses every response stays profitable==.',
        },
        {
          type: 'kpis',
          items: [
            { value: '$0.006', label: 'AI cost per voice answer' },
            { value: '78%', label: 'Gross margin, Pro at full use' },
            { value: '67%', label: 'Gross margin, Business at full use' },
            { value: '$46', label: 'Running cost a month before revenue' },
          ],
          note: 'Modelled in Dec 2026 from vendor prices, after payment fees. Running cost covers hosting and the database; AI stays under $10 a month until about 1,500 responses.',
        },
        {
          type: 'table',
          rows: [
            ['Transcription', '$0.0037 · about a minute of speech'],
            ['Answer analysis', '$0.0002 · tone, emotion, praise and problems'],
            ['Findings', '~$0.002 · its share of the form-level summary'],
            ['Guardrail', 'AI budget per workspace = plan price × 0.25. Above it, findings refresh pauses; transcription and analysis never do.'],
          ],
        },
        {
          type: 'feature',
          frame: 'browser',
          url: 'kuralio.vercel.app · pricing',
          src: `${K}/pricing.mp4`,
          steps: [
            { title: 'Start from volume', body: '“How many responses do you expect each month?” A slider, not a feature grid.', at: 0 },
            { title: 'Small study, free plan', body: 'At 20 responses the Free plan lights up as the best fit. No card needed.', at: 1.8 },
            { title: 'The plan grows with the study', body: 'Slide up and Pro, then Enterprise, take over. You pay for responses, not seats.', at: 5.5 },
          ],
        },
      ],
    },
    {
      id: 'build',
      kicker: 'The build',
      title: 'Built *alone,* held to a team’s bar.',
      blocks: [
        {
          type: 'p',
          text: 'I wrote the ==PRD, architecture, UX guide and test plan before the first screen==, then broke the build into eleven phases, each with acceptance checks that had to pass before the next one started. Being a team of one is not a reason to skip the reviews a team would do.',
        },
        {
          type: 'table',
          rows: [
            ['App', 'Next.js, TypeScript, Tailwind'],
            ['Data and auth', 'Supabase Postgres with row-level security on every table, email and Google sign-in'],
            ['Voice', 'ElevenLabs Scribe v3, Sarvam for Indian languages'],
            ['Analysis', 'A fast model per answer, a larger one for findings, output validated as data'],
            ['Billing', 'Merchant-of-record checkout, customer portal and webhooks'],
            ['Quality', 'Unit and end-to-end tests, plus a sentiment eval on 60 hand-labelled answers'],
            ['Ops', 'Vercel, Sentry for errors, PostHog for funnels, with consent'],
          ],
        },
        {
          type: 'stats',
          items: [
            { value: '85%', label: 'classifier agreement with human labels, the ship bar for any prompt or model change' },
            { value: '3s', label: 'to the final transcript after Stop, for a 60-second answer' },
            { value: '99.5%', label: 'submission success; a failed AI call never blocks a submit' },
          ],
        },
        {
          type: 'why',
          text: 'Five rules I never bend: **plan limits are enforced on the server**, **every request is validated**, **AI output is treated as data** (parse, retry once, else flag for review), **respondents never lose an answer** (drafts autosave, failed submits retry) and **WCAG 2.2 AA is part of done**.',
        },
      ],
    },
    {
      id: 'metrics',
      kicker: 'Success metrics',
      title: 'What I’m *measuring,* and the bar for each.',
      blocks: [
        {
          type: 'p',
          text: 'Kuralio is live and early. These are the bars I set in the PRD ==before launch==, so the first 90 days are judged against them, not against whatever looks good afterwards.',
        },
        {
          type: 'metrics',
          items: [
            { metric: 'Useful open answers a week', why: 'North star. An open answer of 15 words or more, the unit of “why” a team can act on.' },
            { metric: 'Voice answers 3× longer', why: 'Against typed answers to the same question. The core bet, measured directly.' },
            { metric: '35% choose voice', why: 'Of respondents offered it. Below that, voice is a feature, not the product.' },
            { metric: '85% classifier agreement', why: 'With human labels. Wrong tone is worse than no tone.' },
            { metric: 'Under 3 minutes to finish', why: 'For the respondent, on a phone, without typing a paragraph.' },
            { metric: 'Free to paid', why: 'Reset after removing the trial. I set the target once there is a baseline, not before.' },
          ],
        },
      ],
    },
    {
      id: 'outcome',
      kicker: 'The outcome',
      title: 'A research finding, *now a product anyone can use.*',
      blocks: [
        {
          type: 'p',
          text: 'Kuralio is ==live with a free plan and paid tiers==. A respondent can answer in their own language on a phone, and a team reads the tone, the praise, the problems and the themes without tagging a single answer by hand.',
        },
        {
          type: 'image',
          frame: 'browser',
          url: 'kuralio.vercel.app · pricing',
          src: `${K}/pricing.jpg`,
          alt: 'Kuralio pricing: Free, Pro, Team and Enterprise plans, with a slider that recommends a plan from monthly responses',
        },
        {
          type: 'p',
          text: '**What I learned.** The research told me ==what was broken==, but the product decisions came from somewhere else: costing one answer before pricing, testing models on real accents before trusting a benchmark, and writing down what Kuralio would not do. That is the PM work. The code is how it reached people.',
        },
        {
          type: 'p',
          text: '**What’s next.** Live streaming transcription with single-use tokens, real design-partner answers added to the eval set, Slack and Google Sheets integrations, and the first 90-day read against the metrics above.',
        },
        {
          type: 'links',
          items: [
            { kind: 'Live product', title: 'Kuralio', body: 'Start free, no card needed.', href: 'https://kuralio.vercel.app', cta: 'Open' },
            { kind: 'Try it', title: 'Answer like a customer', body: 'Speak an answer and see what Kuralio picks out.', href: 'https://kuralio.vercel.app/#try', cta: 'Try' },
            { kind: 'Pricing', title: 'Pay for responses, not seats', body: 'Plans and the response slider.', href: 'https://kuralio.vercel.app/#pricing', cta: 'View' },
            { kind: 'The research', title: 'Where it started', body: 'My Google Forms study on open-ended answers.', href: '/work/google-forms', cta: 'Read' },
          ],
        },
      ],
    },
  ],
}
