import type { CaseStudy } from './work'

/*
  Branding projects. These render with BrandPage (not the case-study template): each page wears the brand it presents.
  Hex values, fonts and logo drawings are the ones shipped in the two products, not presentation-only versions.

  Add another brand: write a Brand below, give it a `world` (see BrandArt.tsx for the hero and signature scenes),
  put its files in /public/work/<slug>, and add it to `brands`.
  Swap a launch film: replace the files named in `film`, update `length`, and redo the stills in `story`.
*/

export type Swatch = {
  name: string
  hex: string
  /** where it is used, in a few words */
  role: string
  /** relative width in the palette: how much of the brand it covers */
  share: number
}

export type Brand = {
  world: 'kuralio' | 'vizhabook'
  /** one sentence under the logo in the hero */
  line: string
  /** the launch film in stills; `at` is the second it plays from */
  story: { title: string; body: string; frames: { src: string; at: number; note: string; big?: boolean }[] }
  idea: { title: string; body: string; parts: { title: string; body: string }[] }
  /** `sum`: the pieces the symbol is made of, then the symbol. `size` is height in % of the tile */
  logo: { title: string; body: string; mark: string; mono: string; icon: string; clear: string; min: string; sum: { name: string; src: string; size: number }[] }
  palette: { title: string; body: string; swatches: Swatch[]; pairs: { ground: string; text: string; words: string; use: string }[] }
  type: {
    title: string
    body: string
    display: { name: string; note: string; sample: string }
    text: { name: string; note: string; sample: string }
    scripts?: { lang: string; name: string; word: string }[]
  }
  signature: { title: string; body: string }
  people?: { title: string; body: string; cast: { who: 'founder' | 'mother' | 'daughter' | 'worker'; title: string; after: string }[] }
  /** Google Play artwork */
  store?: { title: string; body: string; icon: string; feature: string; shots: { src: string; alt: string }[] }
  use: { title: string; body: string }
  voice: { title: string; pairs: { say: string; not: string }[] }
}

const K = '/work/kuralio-brand'
const V = '/work/vizhabook-brand'

export const brands: CaseStudy[] = [
  {
    slug: 'vizhabook-brand',
    name: 'VizhaBook',
    title: 'VizhaBook: a *festival* in an account book',
    kicker: 'Brand identity · Launch film',
    category: 'Branding',
    status: 'Complete',
    year: '2026',
    summary: 'Identity for a function rental app: a tent that is also an open account book, wedding plum, lamp gold, a launch film and the Google Play set.',
    intro: 'The brand behind the app for tent houses and function rental shops.',
    tags: ['Logo', 'Launch film', 'Google Play'],
    meta: [
      { label: 'Role', value: 'Identity, art direction, film' },
      { label: 'For', value: 'Tent houses and function rental shops' },
      { label: 'Year', value: '2026' },
    ],
    cover: { kind: 'image', src: `${V}/cover.jpg`, alt: 'VizhaBook logo in gold on pleated plum cloth' },
    tone: ['#2a0716', '#7a1440'],
    film: {
      title: 'VizhaBook launch film',
      kicker: 'Launch film',
      desktop: { src: `${V}/film.mp4`, poster: `${V}/film-poster.jpg`, length: '1:29' },
    },
    facts: {
      problem: 'Rental shops run on paper, and most software for them looks like software.',
      built: 'Logo, colour, type, motifs, characters, a launch film and the Google Play set.',
      outcome: 'One identity across the app, the website, the bills and the film.',
      highlights: [
        { value: '6', label: 'languages in one type system' },
        { value: '1', label: 'drawing behind every logo file' },
      ],
      primary: { label: 'Visit VizhaBook', href: 'https://vizhabook.sivaus-builds.workers.dev/' },
    },
    chapters: [],
    brand: {
      world: 'vizhabook',
      line: 'Everything you rent out, accounted for.',
      story: {
        title: 'The promise is a warm dinner.',
        body: 'The film is told by a son or daughter watching their father. The app only appears halfway. First you see what the paperwork costs him, and at the end, what he gets back.',
        frames: [
          { src: `${V}/story/4.webp`, at: 34, note: 'His dinner goes cold.', big: true },
          { src: `${V}/story/8.webp`, at: 80, note: 'My father eats with us.', big: true },
          { src: `${V}/story/1.webp`, at: 1, note: 'The guests go home, happy.' },
          { src: `${V}/story/2.webp`, at: 7, note: 'But his night has just started.' },
          { src: `${V}/story/3.webp`, at: 22, note: 'What is missing? He does not know.' },
          { src: `${V}/story/5.webp`, at: 42, note: 'One app, easy for every age.' },
          { src: `${V}/story/6.webp`, at: 54, note: 'Every item is tracked.' },
          { src: `${V}/story/7.webp`, at: 74, note: 'Tonight, no checking.' },
        ],
      },
      idea: {
        title: 'The tent and the ledger are the same shape.',
        body: 'Vizha is Tamil for festival. The shops behind every festival run on two things: the tent they put up and the book they write it all down in. Open the book, stand it on its edge, and it becomes the tent.',
        parts: [
          { title: 'The lamp', body: 'Lit before the guests arrive. It is the one point of light the whole mark hangs from.' },
          { title: 'The roof', body: 'Four pages, two in cream and two in gold, folded from one ridge.' },
          { title: 'The open book', body: 'The lower edge is a page turning. It holds everything above it.' },
        ],
      },
      logo: {
        title: 'Drawn once, used everywhere.',
        body: 'The app icon, the Android themed icon, the alert symbol and the film all come from a single drawing. Change it once and every file follows.',
        mark: `${V}/mark.svg`,
        mono: `${V}/mark-mono.svg`,
        icon: `${V}/icon.svg`,
        clear: 'Keep the width of one roof page clear on every side.',
        min: 'Never smaller than 20 px. Below that, use one colour.',
        sum: [
          { name: 'Lamp', src: `${V}/part-lamp.svg`, size: 26 },
          { name: 'Tent', src: `${V}/part-roof.svg`, size: 44 },
          { name: 'Account book', src: `${V}/part-book.svg`, size: 17 },
          { name: 'VizhaBook', src: `${V}/mark.svg`, size: 58 },
        ],
      },
      palette: {
        title: 'Wedding plum, lit by gold.',
        body: 'Plum is the cloth. Gold is only for what is chosen, and for money. That restraint is what keeps it rich instead of loud.',
        swatches: [
          { name: 'Plum', hex: '#7A1440', role: 'Main actions, bill headers', share: 5 },
          { name: 'Night', hex: '#1D0510', role: 'Tent interiors, film', share: 3.4 },
          { name: 'Deep plum', hex: '#5C0D2F', role: 'Pressed states, shade', share: 1.8 },
          { name: 'Lamp gold', hex: '#EDC574', role: 'What is chosen, and money', share: 2.2 },
          { name: 'Brass', hex: '#D9A441', role: 'Lines and charts', share: 1.2 },
          { name: 'Table cloth', hex: '#F7F5F2', role: 'Every working screen', share: 3.4 },
        ],
        pairs: [
          { ground: '#1D0510', text: '#EDC574', words: 'Function', use: 'Film and covers' },
          { ground: '#7A1440', text: '#FFFFFF', words: 'Booking', use: 'Buttons' },
          { ground: '#EDC574', text: '#3D0A20', words: '₹7,750', use: 'Money' },
          { ground: '#F7F5F2', text: '#7A1440', words: 'Returns', use: 'Links' },
        ],
      },
      type: {
        title: 'One voice, six scripts.',
        body: 'Geist is set tight and large for headlines, and plain for work. The Indian scripts are Noto Sans at the same weight, so a Tamil screen looks as considered as an English one.',
        display: { name: 'Geist Medium', note: 'Headlines · tracking −4.5% · leading 1.03', sample: 'Your name goes home with every bill.' },
        text: { name: 'Geist Regular', note: 'Everything else · 17 px and up, for older eyes', sample: 'Choose the date. You see how many are free that day.' },
        scripts: [
          { lang: 'en', name: 'English', word: 'Bookings' },
          { lang: 'hi', name: 'Hindi', word: 'बुकिंग' },
          { lang: 'ta', name: 'Tamil', word: 'பதிவுகள்' },
          { lang: 'te', name: 'Telugu', word: 'బుకింగ్‌లు' },
          { lang: 'kn', name: 'Kannada', word: 'ಬುಕಿಂಗ್‌ಗಳು' },
          { lang: 'ml', name: 'Malayalam', word: 'ബുക്കിംഗ്' },
        ],
      },
      signature: {
        title: 'The inside of the tent, at night.',
        body: 'Pleated cloth falling from one point, and strings of lamps that come on one by one. It opens the website, runs through the film and sits behind the logo.',
      },
      people: {
        title: 'One shop. Every age.',
        body: 'Four people run the shop, so four people carry the brand. Each stands in a wedding arch, drawn flat and calm, and the same faces appear in the film, on the website and in the store.',
        cast: [
          { who: 'founder', title: 'Father runs the shop.', after: 'His evening is free.' },
          { who: 'mother', title: 'Mother collects the money.', after: 'Money comes with fewer calls.' },
          { who: 'daughter', title: 'Daughter takes orders from anywhere.', after: 'She books it on the same call.' },
          { who: 'worker', title: 'The driver brings the items back.', after: 'He counts on his phone.' },
        ],
      },
      store: {
        title: 'One promise on every screen.',
        body: 'The Google Play set moves between plum, gold and table cloth, so the row reads as one piece. Every headline is something a shop owner would say out loud.',
        icon: `${V}/icon.svg`,
        feature: `${V}/store/feature.webp`,
        shots: [
          { src: `${V}/store/1.webp`, alt: 'Every item. Every rupee. In one app.' },
          { src: `${V}/store/2.webp`, alt: 'No need to call and ask. One person writes it. Everyone sees it.' },
          { src: `${V}/store/3.webp`, alt: 'See what is free before you say yes.' },
          { src: `${V}/store/4.webp`, alt: 'Know what is missing, same day.' },
          { src: `${V}/store/5.webp`, alt: 'Send the bill on WhatsApp.' },
          { src: `${V}/store/6.webp`, alt: 'Take the money. Send the paid bill.' },
          { src: `${V}/store/7.webp`, alt: 'Big letters, easy for elders.' },
          { src: `${V}/store/8.webp`, alt: 'Use it in your own language. Tamil, Hindi, Telugu, Kannada, Malayalam, English.' },
        ],
      },
      use: { title: 'From the phone to the front door.', body: 'The bill is the real product. The banner, the arch and the card are proposals that show how far the identity stretches.' },
      voice: {
        title: 'Say it the way the shop would.',
        pairs: [
          { say: 'Say yes while they are still on the phone.', not: 'Real-time inventory availability' },
          { say: '2 are missing, and you know who has them.', not: 'Discrepancy report generated' },
          { say: 'No adding up at night.', not: 'Automated revenue analytics' },
        ],
      },
    },
  },
  {
    slug: 'kuralio-brand',
    name: 'Kuralio',
    title: 'Kuralio: a brand you can *hear*',
    kicker: 'Brand identity · Launch film',
    category: 'Branding',
    status: 'Complete',
    year: '2026',
    summary: 'Identity for a voice survey product: a K folded around a sound wave, warm ember colour, and a living orb that listens.',
    intro: 'The brand behind voice surveys for research and product teams.',
    tags: ['Logo', 'Colour & type', 'Launch film'],
    meta: [
      { label: 'Role', value: 'Identity, art direction, film' },
      { label: 'For', value: 'Research and product teams' },
      { label: 'Year', value: '2026' },
    ],
    cover: { kind: 'image', src: `${K}/cover.jpg`, alt: 'Kuralio logo above a glowing orange orb' },
    tone: ['#170a04', '#c2410c'],
    film: {
      title: 'Kuralio launch film',
      kicker: 'Launch film',
      desktop: { src: '/work/kuralio/launch.mp4', poster: '/work/kuralio/launch-poster.jpg', length: '1:10' },
      mobile: { src: '/work/kuralio/launch-tall.mp4', poster: '/work/kuralio/launch-tall-poster.jpg', length: '0:30' },
    },
    facts: {
      problem: 'Survey tools look cold, and this one asks people to talk.',
      built: 'Logo, colour, type, a living orb and a launch film.',
      outcome: 'One identity across the product, the website and the film.',
      highlights: [
        { value: '1', label: 'accent colour in the interface' },
        { value: '2', label: 'typefaces, each with one job' },
      ],
      primary: { label: 'Visit Kuralio', href: 'https://kuralio.vercel.app' },
    },
    chapters: [],
    brand: {
      world: 'kuralio',
      line: 'Know the *why* behind every customer answer.',
      story: {
        title: 'Fine tells you nothing.',
        body: 'The film starts cold and empty, with typed answers that say nothing. When the orb arrives, colour and voices come with it, and the same question finally gets a real answer.',
        frames: [
          { src: `${K}/story/2.webp`, at: 7, note: 'Typed: fine, okay, it was fine.', big: true },
          { src: `${K}/story/7.webp`, at: 47, note: 'Spoken: what is good, and what to fix.', big: true },
          { src: `${K}/story/1.webp`, at: 0, note: 'Your score just dropped.' },
          { src: `${K}/story/3.webp`, at: 16, note: 'People don’t type the why.' },
          { src: `${K}/story/4.webp`, at: 22, note: 'The orb fills the screen.' },
          { src: `${K}/story/5.webp`, at: 32, note: 'Your customer taps, and talks.' },
          { src: `${K}/story/6.webp`, at: 35, note: 'It listens in real time.' },
          { src: `${K}/story/8.webp`, at: 64, note: 'Know the why.' },
        ],
      },
      idea: {
        title: 'Survey tools look like forms. This one had to sound like a person.',
        body: 'People open up to someone who listens. So the identity is built from warmth and voice: a letter with a sound wave inside it, colour taken from an ember, and an orb that moves when somebody speaks.',
        parts: [
          { title: 'The wave', body: 'Five bars, cut clean through the letter. The voice is inside the name.' },
          { title: 'The fold', body: 'Three soft ribbons make the K, lit from amber at the top to red at the foot.' },
          { title: 'The dot', body: 'The i carries the one spot of orange in the wordmark, like a recording light.' },
        ],
      },
      logo: {
        title: 'A letter that speaks.',
        body: 'The symbol works without the name: in a browser tab, on a phone, or as a single-colour stamp. The wordmark follows the background, and the dot stays orange.',
        mark: `${K}/mark.svg`,
        mono: `${K}/mark-mono.svg`,
        icon: `${K}/mark.svg`,
        clear: 'Keep the height of the wave clear on every side.',
        min: 'Never smaller than 16 px. In print, 5 mm.',
        sum: [
          { name: 'Voice', src: `${K}/part-wave.svg`, size: 30 },
          { name: 'Letter', src: `${K}/part-k.svg`, size: 48 },
          { name: 'Kuralio', src: `${K}/mark.svg`, size: 48 },
        ],
      },
      palette: {
        title: 'Ember, on warm paper.',
        body: 'Orange is the only accent. Green and red are reserved for meaning: praise and problems. They never decorate.',
        swatches: [
          { name: 'Ember', hex: '#C2410C', role: 'Actions and key words', share: 4.4 },
          { name: 'Flame', hex: '#EA580C', role: 'Highlights, the orb', share: 2.6 },
          { name: 'Amber', hex: '#FFA309', role: 'Top light of the logo', share: 1.6 },
          { name: 'Warm paper', hex: '#FFFAF5', role: 'Every hero and canvas', share: 4 },
          { name: 'Ink', hex: '#14161A', role: 'Words', share: 2.6 },
          { name: 'Praise', hex: '#0B5D4B', role: 'What people liked', share: 1.6 },
          { name: 'Problem', hex: '#B3261E', role: 'What to fix', share: 1.6 },
        ],
        pairs: [
          { ground: '#FFFAF5', text: '#C2410C', words: 'Why', use: 'The word that matters' },
          { ground: '#C2410C', text: '#FFFFFF', words: 'Speak', use: 'Buttons' },
          { ground: '#E3F1EC', text: '#0B5D4B', words: 'Clear', use: 'Praise' },
          { ground: '#FBE9E7', text: '#B3261E', words: 'Missing', use: 'Problems' },
        ],
      },
      type: {
        title: 'A serif to ask, a sans to answer.',
        body: 'Instrument Serif carries the questions and the feeling, and its italic is saved for the one word that matters. Inter does the work. The serif never appears below 22 px.',
        display: { name: 'Instrument Serif', note: 'Titles only · 22 px and up · italic for one word', sample: 'Your customer taps, and talks.' },
        text: { name: 'Inter', note: 'Interface and reading · 400 to 600', sample: 'They answer in whatever language they think in. You read every answer in English.' },
      },
      signature: {
        title: 'The orb is the one who listens.',
        body: 'Liquid light in a glass skin, drawn live by a small shader in the product. It swells when someone speaks and settles when they stop. Move across the wave to wake it.',
      },
      use: { title: 'Warm at every size.', body: 'The phone shows the real product. The card and the billboard are proposals that show how far the identity stretches.' },
      voice: {
        title: 'Plain words, always.',
        pairs: [
          { say: 'Speak your answer', not: 'Record audio input' },
          { say: 'Needs improvement', not: 'Negative aspect' },
          { say: 'Tone', not: 'Sentiment score' },
        ],
      },
    },
  },
]
