<script setup>
// "Beyond code": one photo stack per album. Clicking a stack opens a full-screen album
// that you can swipe, scroll or step through with the arrow keys.
//
// Photos and videos are picked up automatically from src/assets/album/<folder>/.
// The file name becomes the image's alt text for screen readers (it is not shown):
// "03-waffle-with-ice-cream.webp" reads as "Waffle with ice cream". The number only sets the order.
// For a video, add "<same name>.poster.webp" as its still picture.
import { ref, computed, nextTick, onBeforeUnmount } from 'vue'
import { albums } from '../content.js'

const files = import.meta.glob('../assets/album/*/*.{webp,jpg,jpeg,png,mp4}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function captionFrom(stem) {
  const words = stem.replace(/^\d+-/, '').replace(/-/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const albumList = computed(() =>
  albums.map((album) => {
    const prefix = `../assets/album/${album.folder}/`
    const paths = Object.keys(files)
      .filter((p) => p.startsWith(prefix) && !p.includes('.poster.'))
      .sort()
    const items = paths.map((p) => {
      const name = p.slice(prefix.length)
      const stem = name.replace(/\.[^.]+$/, '')
      const isVideo = name.endsWith('.mp4')
      const poster = isVideo ? files[`${prefix}${stem}.poster.webp`] || '' : ''
      return { url: files[p], isVideo, poster, still: isVideo ? poster : files[p], caption: captionFrom(stem) }
    })
    const photos = items.filter((i) => !i.isVideo).length
    const videos = items.length - photos
    const count = [photos && `${photos} photo${photos > 1 ? 's' : ''}`, videos && `${videos} video${videos > 1 ? 's' : ''}`]
      .filter(Boolean)
      .join(', ')
    return { ...album, items, count, cover: items.filter((i) => i.still).slice(0, 3) }
  }),
)

// Viewer
const dialogEl = ref(null)
const trackEl = ref(null)
const active = ref(null)
const index = ref(0)
let observer = null

async function openAlbum(album) {
  active.value = album
  index.value = 0
  await nextTick()
  dialogEl.value.showModal()
  trackEl.value.scrollLeft = 0
  watchSlides()
}

function watchSlides() {
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting && e.intersectionRatio > 0.6) {
          index.value = Number(e.target.dataset.index)
          pauseOthers()
        }
      }
    },
    { root: trackEl.value, threshold: [0.6] },
  )
  trackEl.value.querySelectorAll('.slide').forEach((s) => observer.observe(s))
}

function pauseOthers() {
  trackEl.value?.querySelectorAll('video').forEach((v) => {
    if (v.closest('.slide')?.dataset.index !== String(index.value)) v.pause()
  })
}

function go(step) {
  const next = Math.min(Math.max(index.value + step, 0), active.value.items.length - 1)
  trackEl.value.querySelectorAll('.slide')[next]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
}

function onKey(e) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    go(1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    go(-1)
  }
}

function onClose() {
  trackEl.value?.querySelectorAll('video').forEach((v) => v.pause())
  observer?.disconnect()
  active.value = null
}

function onBackdrop(e) {
  if (e.target === dialogEl.value) dialogEl.value.close()
}

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="albums">
    <button v-for="album in albumList" :key="album.folder" type="button" class="album" @click="openAlbum(album)">
      <span class="stack" aria-hidden="true">
        <img v-for="(item, i) in album.cover" :key="item.still" :src="item.still" alt="" loading="lazy" :class="`p${i}`" />
      </span>
      <span class="album-title">{{ album.title }}</span>
      <span class="album-text">{{ album.text }}</span>
      <span class="album-count">Open album: {{ album.count }}</span>
    </button>
  </div>

  <dialog ref="dialogEl" class="viewer" :aria-label="active ? `${active.title} album` : 'Album'" @close="onClose" @click="onBackdrop" @keydown="onKey">
    <template v-if="active">
      <header class="viewer-bar">
        <h2>{{ active.title }}</h2>
        <p class="counter" aria-live="polite">{{ index + 1 }} of {{ active.items.length }}</p>
        <button type="button" class="viewer-btn" @click="dialogEl.close()">Close</button>
      </header>

      <div ref="trackEl" class="track">
        <figure v-for="(item, i) in active.items" :key="item.url" class="slide" :data-index="i">
          <video v-if="item.isVideo" :src="item.url" :poster="item.poster" controls playsinline preload="none"></video>
          <img v-else :src="item.url" :alt="item.caption" loading="lazy" />
        </figure>
      </div>

      <div class="viewer-nav">
        <button type="button" class="viewer-btn" :disabled="index === 0" @click="go(-1)">Previous</button>
        <button type="button" class="viewer-btn" :disabled="index === active.items.length - 1" @click="go(1)">Next</button>
      </div>
    </template>
  </dialog>
</template>

<style scoped>
.albums {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 3rem);
}

.album {
  display: grid;
  align-content: start;
  gap: 0.3rem;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.stack {
  position: relative;
  display: block;
  aspect-ratio: 4 / 4.4;
  margin-bottom: 1.1rem;
}

.stack img {
  position: absolute;
  inset: 6% 8%;
  width: 84%;
  height: 88%;
  object-fit: cover;
  border: 6px solid var(--surface);
  border-radius: 6px;
  box-shadow: var(--shadow);
  transition: transform 0.25s cubic-bezier(0.2, 0.7, 0.2, 1);
}

/* The first photo sits on top; the two behind it peek out at an angle. */
.stack .p0 {
  z-index: 3;
  transform: rotate(-1.5deg);
}
.stack .p1 {
  z-index: 2;
  transform: rotate(5deg) translate(5%, -2%);
}
.stack .p2 {
  z-index: 1;
  transform: rotate(-7deg) translate(-6%, 1%);
}

@media (hover: hover) {
  .album:hover .p1 {
    transform: rotate(9deg) translate(12%, -3%);
  }
  .album:hover .p2 {
    transform: rotate(-11deg) translate(-12%, 2%);
  }
}

.album-title {
  font-size: var(--step-1);
  font-weight: 700;
}

.album-text {
  color: var(--muted);
}

.album-count {
  margin-top: 0.3rem;
  font-size: var(--step--1);
  font-weight: 600;
  color: var(--green);
}

.album:hover .album-count {
  text-decoration: underline;
}

/* Full-screen viewer */
.viewer {
  width: 100vw;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: #120e0c;
  color: #efe8e2;
}

.viewer[open] {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
}

.viewer::backdrop {
  background: #120e0c;
}

.viewer-bar,
.viewer-nav {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem clamp(1rem, 3vw, 2rem);
}

.viewer-bar h2 {
  font-size: var(--step-0);
  font-weight: 600;
  letter-spacing: 0;
}

.counter {
  margin-left: auto;
  font-size: var(--step--1);
  color: #b0a399;
}

.viewer-nav {
  justify-content: center;
}

.viewer-btn {
  min-height: 2.75rem;
  padding: 0.4rem 1.1rem;
  border: 1px solid #3a2f29;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: var(--step--1);
  font-weight: 600;
  cursor: pointer;
}

.viewer-btn:hover:not(:disabled) {
  border-color: #74c7a0;
  color: #74c7a0;
}

.viewer-btn:disabled {
  opacity: 0.35;
  cursor: default;
}

.track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

.slide {
  flex: 0 0 100%;
  min-width: 0;
  margin: 0;
  display: grid;
  grid-template-rows: minmax(0, 1fr);
  justify-items: center;
  padding: 0 clamp(0.75rem, 3vw, 2rem);
  scroll-snap-align: start;
}

.slide img,
.slide video {
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  object-fit: contain;
  border-radius: 8px;
  align-self: center;
}

.slide video {
  width: auto;
  height: 100%;
  background: #000;
}

@media (max-width: 760px) {
  .albums {
    grid-template-columns: 1fr;
    max-width: 24rem;
  }
}
</style>
