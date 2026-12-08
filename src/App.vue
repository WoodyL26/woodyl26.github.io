<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Icon from './components/Icon.vue'
import ProjectFeature from './components/ProjectFeature.vue'
import PhotoAlbums from './components/PhotoAlbums.vue'
import AiStory from './components/AiStory.vue'
import SkillsMenu from './components/SkillsMenu.vue'
import OrderTicket from './components/OrderTicket.vue'
import PortraitSlides from './components/PortraitSlides.vue'
import TerminalOverlay from './components/TerminalOverlay.vue'
import { site, about, facts, projects, experience, education, showCgpa } from './content.js'

// Theme: follows the system until the visitor picks one, then remembers the choice.
const theme = ref(document.documentElement.dataset.theme || 'light')
function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try {
    localStorage.setItem('theme', theme.value)
  } catch (e) {
    /* storage can be blocked; the toggle still works for this visit */
  }
}

// Terminal: opens with ~ or ` unless the visitor is typing in a field.
const terminalOpen = ref(false)
function onKey(e) {
  const typing = /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable
  if (!typing && (e.key === '~' || e.key === '`')) {
    e.preventDefault()
    terminalOpen.value = true
  }
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('keydown', closeMenuOnEscape)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('keydown', closeMenuOnEscape)
})

const nav = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]
const year = new Date().getFullYear()

// Copy email: uses the clipboard when allowed, otherwise selects the address so it can be copied by hand.
const copied = ref(false)
let copiedTimer = null
async function copyEmail(e) {
  try {
    await navigator.clipboard.writeText(site.email)
  } catch {
    const link = e.currentTarget.parentElement.querySelector('.email')
    const range = document.createRange()
    range.selectNodeContents(link)
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
    return
  }
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = false), 2000)
}

// Section menu for phones (the nav links are hidden below 640px).
const menuOpen = ref(false)
function closeMenuOnEscape(e) {
  if (e.key === 'Escape') menuOpen.value = false
}
</script>

<template>
  <a class="skip" href="#projects">Skip to projects</a>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="#top">{{ site.name }}</a>
      <nav aria-label="Sections">
        <a v-for="n in nav" :key="n.href" :href="n.href">{{ n.label }}</a>
      </nav>
      <button
        class="theme-toggle"
        type="button"
        :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
        @click="toggleTheme"
      >
        <Icon :name="theme === 'dark' ? 'sun' : 'moon'" />
      </button>
      <button
        class="menu-btn"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? 'Close' : 'Menu' }}
      </button>
    </div>
    <nav v-show="menuOpen" id="mobile-menu" class="mobile-menu" aria-label="Sections">
      <a v-for="n in nav" :key="n.href" :href="n.href" @click="menuOpen = false">{{ n.label }}</a>
    </nav>
  </header>

  <main id="top">
    <!-- Hero -->
    <section class="hero wrap" :class="{ 'has-photo': site.photo }">
      <div class="hero-text">
        <h1>
          <span class="hero-name">{{ site.name }} ({{ site.nickname }})</span>
          <span class="hero-headline">{{ site.headline }}</span>
        </h1>
        <p class="hero-intro">{{ site.intro }}</p>
        <p v-if="!site.photo" class="status"><span class="dot" aria-hidden="true"></span>{{ site.availability }}</p>
        <div class="btn-row hero-actions">
          <a class="btn btn-primary" href="#projects">See my projects</a>
          <a class="btn" :href="site.cv" download><Icon name="download" />Download CV</a>
          <a class="btn" :href="site.github" target="_blank" rel="noopener"><Icon name="github" />GitHub</a>
        </div>
      </div>

      <div v-if="site.photo" class="hero-visual">
        <img class="hero-photo" :src="site.photo.src" :alt="site.photo.alt" />
        <OrderTicket animate />
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="section">
      <div class="wrap">
        <h2 class="section-title">Things I have built</h2>
        <ProjectFeature v-for="(p, i) in projects" :key="p.id" :project="p" :flip="i % 2 === 1" />
        <p class="more">
          More experiments live on
          <a :href="site.github" target="_blank" rel="noopener">my GitHub</a>.
        </p>
      </div>
    </section>

    <!-- AI -->
    <section class="section ai">
      <div class="wrap">
        <AiStory />
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section">
      <div class="wrap about-grid">
        <div class="about-side">
          <h2 class="section-title">About me</h2>
          <PortraitSlides v-if="site.portraits?.length" :photos="site.portraits" />
        </div>
        <div class="about-text">
          <p v-for="p in about" :key="p">{{ p }}</p>
        </div>
        <dl class="facts">
          <div v-for="f in facts" :key="f.label">
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Skills -->
    <section class="section">
      <div class="wrap">
        <h2 class="section-title">What I work with</h2>
        <SkillsMenu />
      </div>
    </section>

    <!-- Experience and education -->
    <section id="experience" class="section">
      <div class="wrap exp-grid">
        <div>
          <h2 class="section-title">Experience</h2>
          <ol class="timeline">
            <li v-for="e in experience" :key="e.role">
              <p class="when">{{ e.when }}</p>
              <div>
                <h3>{{ e.role }}, {{ e.org }}</h3>
                <p class="lede">{{ e.text }}</p>
              </div>
            </li>
          </ol>
        </div>
        <div>
          <h2 class="section-title">Education</h2>
          <ul class="edu">
            <li v-for="ed in education" :key="ed.title">
              <h3>{{ ed.title }}</h3>
              <p class="lede">
                {{ ed.org }}, {{ ed.when }}<template v-if="showCgpa && ed.cgpa">. CGPA {{ ed.cgpa }}</template>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Beyond code -->
    <section class="section">
      <div class="wrap">
        <h2 class="section-title">Beyond code</h2>
        <PhotoAlbums />
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section contact">
      <div class="wrap contact-grid">
        <div>
          <h2 class="contact-title">Let's build something together.</h2>
          <p class="lede">Email is the quickest way to reach me.</p>
          <div class="email-row">
            <a class="email" :href="`mailto:${site.email}`">{{ site.email }}</a>
            <button type="button" class="copy-btn" @click="copyEmail">
              <Icon :name="copied ? 'check' : 'copy'" />{{ copied ? 'Copied' : 'Copy email' }}
            </button>
            <span class="visually-hidden" role="status">{{ copied ? 'Email address copied' : '' }}</span>
          </div>
          <div class="btn-row">
            <a class="btn" :href="site.github" target="_blank" rel="noopener"><Icon name="github" />{{ site.githubHandle }}</a>
            <a v-if="site.linkedin" class="btn" :href="site.linkedin" target="_blank" rel="noopener"><Icon name="linkedin" />LinkedIn</a>
            <a class="btn" :href="site.cv" download><Icon name="download" />Download CV</a>
          </div>
        </div>
        <div class="contact-ticket">
          <OrderTicket tilt="2.5deg" />
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <p>
        © {{ year }} {{ site.name }}. Designed and built by me with Vue and Vite.
        <a :href="site.source" target="_blank" rel="noopener">See the code</a>.
      </p>
      <button type="button" class="term-btn" @click="terminalOpen = true">
        <Icon name="terminal" />Prefer typing? Press ~ or open the terminal
      </button>
    </div>
  </footer>

  <TerminalOverlay :open="terminalOpen" @close="terminalOpen = false" />
</template>

<style scoped>
.skip {
  position: absolute;
  left: 1rem;
  top: -3rem;
  z-index: 60;
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  background: var(--green);
  color: var(--green-ink);
}

.skip:focus {
  top: 1rem;
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--paper) 86%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 70%, transparent);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 4rem;
}

.brand {
  font-weight: 700;
  text-decoration: none;
  letter-spacing: -0.01em;
}

.header-inner nav {
  display: flex;
  gap: 1.5rem;
  margin-left: auto;
  font-size: var(--step--1);
}

.header-inner nav a {
  text-decoration: none;
  color: var(--muted);
}

.header-inner nav a:hover {
  color: var(--ink);
}

.theme-toggle {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
}

.theme-toggle svg {
  width: 1.15rem;
  height: 1.15rem;
}

/* Hero: the one big moment on the page */
.hero {
  padding-block: clamp(4.5rem, 12vw, 9rem) clamp(4rem, 9vw, 6.5rem);
}

.hero.has-photo {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: center;
}

.hero-actions {
  margin-top: 2.25rem;
}

.hero-visual {
  position: relative;
  padding: 0 0 3.5rem 2.5rem;
}

.hero-visual :deep(.ticket) {
  position: absolute;
  left: 0;
  bottom: 0;
}

.hero-photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: var(--shadow);
}


.hero h1 {
  display: grid;
  gap: 1.1rem;
}

.hero-name {
  font-size: var(--step-1);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--muted);
}

.hero-headline {
  font-size: var(--step-hero);
  font-weight: 750;
  font-stretch: 82%;
  line-height: 0.98;
  letter-spacing: -0.035em;
  max-width: 13ch;
  text-wrap: balance;
  animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.hero-intro {
  margin-top: 2rem;
  font-size: var(--step-1);
  line-height: 1.5;
  max-width: 46ch;
  animation: rise 0.7s 0.12s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin: 1.5rem 0 2rem;
  padding: 0.45rem 0.9rem;
  border-radius: 1rem;
  background: var(--mint);
  font-size: var(--step--1);
  font-weight: 500;
}

.dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--green) 22%, transparent);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}

.more {
  margin-top: 4rem;
  color: var(--muted);
}

/* AI */
.ai {
  background: var(--mint);
  border-top: 0;
}

/* About */
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr) minmax(0, 3fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
}

.about-text {
  display: grid;
  align-content: start;
  gap: 1rem;
  max-width: 60ch;
}

.about-side {
  display: grid;
  gap: 1.5rem;
  align-content: start;
}

.about-side .section-title {
  margin-bottom: 0;
}

.portrait {
  width: 100%;
  max-width: 18rem;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: var(--shadow);
}

.facts {
  margin: 0;
  display: grid;
  gap: 1rem;
  align-content: start;
}

.facts dt {
  font-size: var(--step--1);
  color: var(--muted);
}

.facts dd {
  margin: 0;
  font-weight: 600;
}

/* Experience and education */
.exp-grid {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: clamp(2.5rem, 6vw, 5rem);
}

.timeline,
.edu {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 2rem;
}

.timeline li {
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: 1.25rem;
  position: relative;
}

.when {
  font-size: var(--step--1);
  font-weight: 600;
  color: var(--green);
  padding-top: 0.15rem;
}

.timeline h3,
.edu h3 {
  font-size: var(--step-1);
  letter-spacing: -0.01em;
  margin-bottom: 0.35rem;
}

/* Contact */
.contact-title {
  font-size: var(--step-hero);
  font-stretch: 82%;
  font-weight: 750;
  line-height: 0.98;
  letter-spacing: -0.035em;
  max-width: 14ch;
  margin-bottom: 1.5rem;
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: center;
}

.contact-ticket {
  display: flex;
  justify-content: center;
}

.email-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1rem;
  margin: 1.5rem 0 2rem;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.5rem;
  padding: 0.35rem 0.9rem;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: var(--step--1);
  font-weight: 600;
  cursor: pointer;
}

.copy-btn:hover {
  border-color: var(--green);
  color: var(--green);
}

.copy-btn svg {
  width: 1rem;
  height: 1rem;
}

.menu-btn {
  display: none;
  min-height: 2.5rem;
  padding: 0.3rem 1rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: var(--step--1);
  font-weight: 600;
  cursor: pointer;
}

.mobile-menu {
  display: grid;
  padding: 0.5rem var(--gutter) 1rem;
  border-top: 1px solid var(--line);
}

.mobile-menu a {
  padding: 0.8rem 0;
  font-size: var(--step-1);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}

.mobile-menu a:last-child {
  border-bottom: 0;
}

.email {
  display: inline-block;
  font-size: var(--step-2);
  font-weight: 600;
  color: var(--green);
  word-break: break-all;
}

/* Footer */
.site-footer {
  border-top: 1px solid var(--line);
  padding-block: 2rem;
  font-size: var(--step--1);
  color: var(--muted);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
}

.term-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}

.term-btn svg {
  width: 1rem;
  height: 1rem;
}

.term-btn:hover {
  border-color: var(--green);
  color: var(--green);
}

/* Smaller screens */
@media (max-width: 960px) {
  .hero.has-photo {
    grid-template-columns: 1fr;
  }
  .hero-visual {
    max-width: 26rem;
    padding: 0;
  }
  .hero-photo {
    aspect-ratio: 1 / 1;
    object-position: center 45%;
  }
  .hero-visual :deep(.ticket) {
    position: relative;
    left: auto;
    bottom: auto;
    width: 88%;
    margin: -2.5rem 0 0 0.75rem;
  }
  .about-grid {
    grid-template-columns: 1fr;
  }
  .about-grid .section-title {
    margin-bottom: 0;
  }
  .facts {
    grid-template-columns: repeat(3, 1fr);
  }
  .exp-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }
  .contact-ticket {
    justify-content: flex-start;
  }
}

@media (min-width: 641px) {
  .mobile-menu {
    display: none !important;
  }
}

@media (max-width: 640px) {
  .header-inner nav {
    display: none;
  }
  .menu-btn {
    display: inline-flex;
    align-items: center;
  }
  .theme-toggle {
    margin-left: auto;
  }
  .timeline li {
    grid-template-columns: 1fr;
    gap: 0.3rem;
  }
  .facts {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
