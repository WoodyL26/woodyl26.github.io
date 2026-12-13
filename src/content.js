// All the words on the site live in this file.
// Edit text here; you should not need to touch the components.
// Search for "TODO" to find everything you still need to fill in.

import lattePhoto from './assets/latte.webp'
import portrait1 from './assets/portrait-1.webp'
import portrait2 from './assets/portrait-2.webp'
import portrait3 from './assets/portrait-3.webp'
import portrait4 from './assets/portrait-4.webp'
import notesCover from './assets/projects/notes.webp'
import notesMobile from './assets/projects/mobile-dark.webp'
import cqVideo from './assets/projects/cq-demo.mp4'
import cqPoster from './assets/projects/cq-demo-poster.webp'
import cqCover from './assets/projects/cq-cover.webp'
import cqPhone from './assets/projects/cq-phone.webp'
import fspCover from './assets/projects/fsp-cover.webp'
import fspPhone from './assets/projects/fsp-phone.webp'
import fspVideo from './assets/projects/fsp-demo.mp4'
import fspPoster from './assets/projects/fsp-demo-poster.webp'
import notesVideo from './assets/projects/notes-demo.mp4'
import notesPoster from './assets/projects/notes-demo-poster.webp'

export const site = {
  name: 'Lim Wei Sheng',
  nickname: 'Wilson',
  headline: 'I make good coffee and reliable software.',
  intro:
    'Software Engineering student at Asia Pacific University. I build web apps that are secure, tested and easy to use, from the database to the screen.',
  // Change this after your internship is confirmed or finished.
  availability: 'Open to an internship from 4 Jan to 25 Apr 2027. Dates are flexible.',
  location: 'Kuala Lumpur, Malaysia',
  email: 'limw1343@gmail.com',
  github: 'https://github.com/WoodyL26',
  githubHandle: 'WoodyL26',
  // The picture on the right of the hero. Set photo: null to show text only.
  photo: { src: lattePhoto, alt: 'A swan in latte art that I poured at the café' },
  // Photos of me in About me; they slide automatically in this order.
  portraits: [
    { src: portrait1, alt: 'Portrait of Wilson in soft light' },
    { src: portrait2, alt: 'Wilson at home' },
    { src: portrait3, alt: 'Wilson taking a selfie' },
    { src: portrait4, alt: 'Wilson on a waterfront at night' },
  ],
  linkedin: 'https://www.linkedin.com/in/lim-wei-sheng-21009625b/',
  cv: './LIM_WEI_SHENG_CV.pdf', // the file in public/
  source: 'https://github.com/WoodyL26/woodyl26.github.io',
}

// The café-style order ticket that sits on the corner of the hero photo.
// Change the lines after your internship is confirmed.
export const ticket = {
  number: 'Order no. 2027',
  item: '1 × Software engineering intern',
  lines: [
    { label: 'Available', value: '4 Jan to 25 Apr 2027' },
    { label: 'Made with', value: 'Vue, Node.js, MySQL, Socket.io' },
    { label: 'Extra shot', value: 'QA testing and bug hunting' },
  ],
  status: 'Ready to start',
  note: 'Dates are flexible',
}

export const about = [
  "I'm a Software Engineering student at APU who enjoys turning ideas into working web apps. I care about the details: clean interfaces, secure code, and testing things properly before they ship. Hunting bugs is one of my favourite parts of the job.",
  'Outside of code, I supervise a café team part-time, where I learned to stay calm under pressure and keep a team moving during the rush. I have also played the erhu in the APU Chinese Orchestra since 2023.',
]

export const facts = [
  { label: 'Based in', value: 'Kuala Lumpur' },
  { label: 'Graduating', value: '2028' },
  { label: 'Languages', value: 'English, Chinese, Malay (fair)' },
]

export const projects = [
  {
    id: 'codequest',
    title: 'CodeQuest: Control Flow Race',
    summary:
      'A phygital board game that teaches Python control flow. Players roll the dice in the app and move their token on a real board, then scan a QR code to unlock the question for the space they land on.',
    role: 'My part: the web app half of the game, from the MySQL database and REST API to the student, teacher and admin screens.',
    tech: ['Node.js', 'Express 5', 'MySQL 8', 'Socket.io', 'qrcode', 'jsQR'],
    highlights: [
      'Live updates on every screen through Socket.io, with catch-up after a phone reconnects.',
      'Game rooms with join codes for 1 to 4 players, turn order and an optional turn timer.',
      'Teachers build question sets and see the percentage of correct answers for every card.',
      'Each answer is checked on the server inside one locked MySQL transaction, so scores stay correct.',
      'Security from the start: bcrypt, role-based access, parameterised SQL, a strict CSP, CSRF checks and rate limits.',
    ],
    // Each project shows a big screenshot with a phone on top. If `video` is set,
    // clicking the screenshot or "Watch the demo" opens the video in a pop-up player.
    media: {
      cover: { src: cqCover, alt: "Teacher's live view: the current card, the answer and a feed of every scan and move" },
      phone: { src: cqPhone, alt: 'Student phone showing Your turn, the Roll dice button and the board' },
      video: cqVideo,
      poster: cqPoster,
    },
    links: [
      { label: 'View code on GitHub', href: 'https://github.com/WoodyL26/codequest-webapp' },
    ],
    caseStudy: {
      problem:
        'Control flow is where many new Python learners get stuck, and worksheets make it feel dry. The game turns it into a race around a physical board, and the web app runs the game: rooms, turns, questions, answers and scores.',
      built:
        'An Express 5 REST API with MySQL 8 and Socket.io for live updates. After a roll, the QR code for the landing space pops up on the teacher screen, and the player scans it with the in-app jsQR scanner. Teachers manage rooms and question sets; an admin manages accounts.',
      challenges: [
        {
          title: 'Keeping scores correct when everyone is tapping at once',
          text: 'Each answer runs in one MySQL transaction that locks the room and the player row, checks it is really their turn and card, then awards points and passes the turn. Two taps at the same moment cannot count twice.',
        },
        {
          title: 'Stopping players from opening cards early',
          text: 'Every turn gets a new one-time code inside the QR. The server only shows a question to the player whose turn it is, for the space they rolled, with this turn\'s code, and it never sends the answer to the phone.',
        },
        {
          title: 'Security for an app students use',
          text: 'Passwords are hashed with bcrypt, every route checks the role, all SQL is parameterised, a strict Content Security Policy limits what pages can load, and rate limits slow down guessing and spam.',
        },
      ],
      result:
        'A complete classroom game with six built-in question sets (180 questions, every answer checked in Python), game history with answer review, and automated tests with Node\'s built-in test runner.',
      learned:
        'With several phones playing at once, the server has to be the one source of truth: it decides whose turn it is, checks every answer and locks the data while it does. I also learned to plan security from the first day, because adding it at the end is much harder.',
    },
  },
  {
    id: 'notes',
    title: 'Notes, a full-stack notes app',
    summary:
      'A responsive notes app with rich text, checklists, search and dark mode. It is deployed live, and the README documents how I built it with AI.',
    role: 'Built solo, from the database to the interface.',
    tech: ['Vue 3', 'Vite', 'Tiptap', 'Express 5', 'SQLite', 'Railway'],
    highlights: [
      'REST API with full create, read, update and delete.',
      'Rich text is sanitised on the server and again in the browser to stop stored XSS.',
      'Works on phone and desktop, with a full-screen editor on small screens.',
      'Keyboard shortcuts: Ctrl+Enter saves, Esc closes the editor.',
    ],
    media: {
      cover: { src: notesCover, alt: 'Notes app on desktop: four notes with bold text, a checklist and a bullet list' },
      phone: { src: notesMobile, alt: 'Notes app on a phone in dark mode' },
      video: notesVideo,
      poster: notesPoster,
    },
    links: [
      { label: 'Open the live app', href: 'https://notes-app-production-ba52210a.up.railway.app', note: 'The server sleeps when idle, so the first load can take a few seconds.' },
      { label: 'View code on GitHub', href: 'https://github.com/WoodyL26/notes-app' },
    ],
    caseStudy: {
      problem:
        'I wanted a notes app that is pleasant on any screen and safe to put on the public internet, not only a demo that works on my laptop.',
      built:
        'A Vue 3 frontend with a Tiptap editor, an Express 5 REST API and SQLite, deployed on Railway as one service with a persistent volume for the database.',
      challenges: [
        {
          title: 'Rich text opened a stored XSS hole',
          text: 'Notes are stored as HTML, so anyone calling the API directly could save a script. I added a server-side allow-list with sanitize-html, then DOMPurify in the browser as a second layer, and tested it by posting malicious notes.',
        },
        {
          title: 'The database would have been wiped on every deploy',
          text: 'Without a volume, Railway resets the container disk on redeploy. I attached a volume, stored SQLite there, and added a startup log line so the problem can never be silent again.',
        },
        {
          title: 'A failed save lost what the user typed',
          text: 'The form cleared itself before the server answered. Now it only clears after a successful save, and a network failure shows a clear message while keeping the text.',
        },
      ],
      result:
        'A live app with safe rich text, data that survives redeploys, and a README that records every step of the process.',
      learned:
        'The client is never a security boundary, unhappy paths are where the real bugs hide, and a silent failure should always be made visible.',
    },
  },
  {
    id: 'fluffed',
    title: 'Fluffed Sri Petaling: menu and WhatsApp ordering',
    summary:
      'The online menu for the café where I work. Customers browse the menu with photos, build their order and send it to the cashier on WhatsApp. No app to install, no payment system and no server.',
    role: 'Built solo for the Sri Petaling outlet, and live on GitHub Pages. Staff update prices, sold-out items and specials in a single file.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'WhatsApp click-to-chat'],
    highlights: [
      'A blind box that shuffles the menu like a slot machine and picks a combo, plus a Shuffle button for every section.',
      'An order sheet with add-ons, takeaway box fees and an automatic pint bundle discount.',
      'A separate whole-cake page: size, postcard message, candles, and pick-up or delivery time slots.',
      'Ordering opens and closes with the café hours in Malaysia time, and seasonal items and news banners appear and disappear by date.',
    ],
    media: {
      cover: { src: fspCover, alt: 'Fluffed Sri Petaling menu on desktop: Christmas specials and the Let Fluffed pick button' },
      phone: { src: fspPhone, alt: 'Blind box result on a phone: a waffle and a drink picked for the customer' },
      video: fspVideo,
      poster: fspPoster,
    },
    links: [
      { label: 'Open the live menu', href: 'https://woodyl26.github.io/fluffed-sp/' },
      { label: 'View code on GitHub', href: 'https://github.com/WoodyL26/fluffed-sp' },
    ],
    caseStudy: {
      problem:
        'The café takes orders on WhatsApp. The menu needed to turn a customer\'s picks into one clear, correctly priced message, work well on any phone, and be easy for staff to update without touching code.',
      built:
        'A static site in plain HTML, CSS and JavaScript. Everything about the menu (items, prices, add-ons, opening hours, news and seasonal dates) lives in menu.js. Pressing Send opens WhatsApp with the order already typed and addressed to the cashier.',
      challenges: [
        {
          title: 'Knowing the time without a server',
          text: 'Ordering is only switched on between opening and last order in Malaysia time, whatever time zone the phone is set to. Seasonal items, the Christmas section and the news banner use from and until dates, so they appear and disappear by themselves.',
        },
        {
          title: 'Making the blind box fun but fair',
          text: 'The cards spin and slow down like a wheel before revealing the pick. It never picks seasonal items, whole cakes, dine-in only or sold-out items, so every result can be ordered straight away.',
        },
        {
          title: 'Cake orders work differently',
          text: 'Whole cakes have their own page and order, so they never mix with café orders. Each cake gets its own date and time; slots run every 30 minutes, and today\'s slots start at least an hour ahead.',
        },
      ],
      result: '',
      // TODO: check this in your own words.
      learned:
        'Building for staff who do not code taught me that clear instructions and keeping every change in one file matter as much as the features customers see.',
    },
  },
]

// "How I work with AI": one real story from the Notes app, told in three steps.
// In code lines, mark: 'del' shows a risky line in red, 'add' shows my fix in green.
export const ai = {
  title: 'How I work with AI',
  body: 'I use Claude as a pair programmer, not a replacement. I write the prompts, review every change, test the result, and record what I kept, what I changed, and why. One example from my Notes app:',
  steps: [
    {
      title: 'My prompt',
      quote: 'The user can add a checklist, and add bold, italic and underline.',
      text: 'I wanted rich text in Notes, so I asked for a visual editor.',
    },
    {
      title: 'What the AI wrote',
      file: 'NoteCard.vue (simplified)',
      code: [
        { line: '<!-- notes are now saved as HTML -->' },
        { line: '<div class="card-body"' },
        { line: '     v-html="note.content" />', mark: 'del' },
      ],
      text: 'The editor worked, but anyone can call the API directly and save a note like <img onerror="...">. It would run in every visitor\'s browser: a stored XSS hole.',
    },
    {
      title: 'What I changed',
      file: 'server/src/sanitize.js and NoteCard.vue',
      code: [
        { line: "allowedTags: ['p', 'strong', 'em', 'u',", mark: 'add' },
        { line: "  'ul', 'li', 'input'],", mark: 'add' },
        { line: "exclusiveFilter: (f) => f.tag === 'input'", mark: 'add' },
        { line: "  && f.attribs.type !== 'checkbox',", mark: 'add' },
        { line: '' },
        { line: 'const html = computed(() =>' },
        { line: '  DOMPurify.sanitize(props.note.content))', mark: 'add' },
        { line: '<div class="card-body" v-html="html" />' },
      ],
      text: 'An allow-list on the server, then DOMPurify in the browser as a second layer. I tested it by posting <script>, onerror and javascript: notes until every one was stripped.',
    },
  ],
  link: { label: 'Read the full development log', href: 'https://github.com/WoodyL26/notes-app#development-process' },
}

// "What I work with", set out like a café menu. Each item lists where I used it.
// `where` names must match the `places` list exactly, so the highlight buttons work.
export const places = ['CodeQuest', 'Notes', 'Fluffed menu', 'DagangAsia', 'Portfolio']
export const skills = [
  {
    area: 'Frontend',
    items: [
      { name: 'HTML and CSS', where: ['CodeQuest', 'Notes', 'Fluffed menu', 'Portfolio'] },
      { name: 'JavaScript', where: ['CodeQuest', 'Notes', 'Fluffed menu', 'Portfolio'] },
      { name: 'Vue 3', where: ['Notes', 'DagangAsia', 'Portfolio'] },
      { name: 'Quasar', where: ['DagangAsia'] },
    ],
  },
  {
    area: 'Backend',
    items: [
      { name: 'Node.js', where: ['CodeQuest', 'Notes'] },
      { name: 'Express 5', where: ['CodeQuest', 'Notes'] },
      { name: '.NET Core (C#)', where: ['DagangAsia'] },
    ],
  },
  {
    area: 'Database',
    items: [
      { name: 'MySQL', where: ['CodeQuest'] },
      { name: 'PostgreSQL', where: ['DagangAsia'] },
      { name: 'SQLite', where: ['Notes'] },
    ],
  },
  {
    area: 'Real-time and security',
    items: [
      { name: 'Socket.io', where: ['CodeQuest'] },
      { name: 'bcrypt, CSP, CSRF checks', where: ['CodeQuest'] },
      { name: 'XSS sanitising', where: ['Notes'] },
    ],
  },
  {
    area: 'Testing',
    items: [
      { name: 'QA and bug reports', where: ['DagangAsia'] },
      { name: 'Node test runner', where: ['CodeQuest'] },
    ],
  },
  {
    area: 'Tools',
    items: [
      { name: 'Git and GitHub', where: ['CodeQuest', 'Notes', 'Fluffed menu', 'Portfolio'] },
      { name: 'GitHub Pages', where: ['Fluffed menu', 'Portfolio'] },
      { name: 'Azure DevOps', where: ['DagangAsia'] },
      { name: 'Railway', where: ['Notes'] },
      { name: 'Claude', where: ['Notes', 'Portfolio'] },
      { name: 'Figma', where: [] },
    ],
  },
]

// Most recent first. Dates are shown as written.
export const experience = [
  {
    when: 'Oct 2025 to now',
    role: 'Supervisor and barista (part-time)',
    org: 'Fluffed Cafe, Sri Petaling',
    text: 'Run daily operations: staff schedules, task delegation, stock and supplier orders. Make coffee with latte art, waffles and drinks to a consistent standard, and keep things moving in the rush.',
  },
  {
    when: 'Jun to Aug 2025',
    role: 'Software development intern',
    org: 'DagangAsia Network Holding',
    text: 'Built a proof-of-concept image-to-text converter with .NET Core C#, Vue.js, PostgreSQL and the DeepSeek OCR API. Ran end-to-end QA on the HIAS enterprise system, wrote bug reports, improved its UI with Quasar, and tracked work in Azure DevOps.',
  },
  {
    when: 'Jan to Jun 2022',
    role: 'General affairs and hostel admin officer',
    org: 'Poi Lam High School',
    text: 'Main contact for more than 200 students and parents, handling 10 to 15 enquiries a day, and ran hostel records and logistics.',
  },
]

// Set showCgpa to true if you decide to show your CGPA.
export const showCgpa = false
export const education = [
  { title: 'BSc (Hons) Software Engineering', org: 'Asia Pacific University', when: 'Feb 2026 to present', cgpa: '2.71' },
  { title: 'Diploma in ICT (Software Engineering)', org: 'Asia Pacific University', when: 'Nov 2023 to Sep 2025', cgpa: '3.11' },
  { title: 'Certificate in ICT', org: 'Asia Pacific University', when: 'Aug 2022 to Oct 2023', cgpa: '3.74' },
]

// "Beyond code" albums. Each album shows every photo and video in
// src/assets/album/<folder>/, in file-name order. See README.md for naming.
export const albums = [
  { folder: '1-erhu', title: 'Erhu and the orchestra', text: 'Performing with the APU Chinese Orchestra since 2023.' },
  { folder: '2-coffee', title: 'Coffee and waffles', text: 'Latte art and waffles from my shifts at the café.' },
  { folder: '3-photography', title: 'Photography', text: 'Places and small moments I like to catch.' },
]
