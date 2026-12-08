<script setup>
// Photos of me in About me. They cross-fade every few seconds.
// Auto-play stops while the pointer or keyboard focus is on the slideshow, when it is
// off screen, when the visitor presses Pause, and never starts for visitors who turn off motion.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  photos: { type: Array, required: true },
  interval: { type: Number, default: 4000 },
})

const index = ref(0)
const paused = ref(false) // the visitor pressed Pause
const hovering = ref(false)
const visible = ref(true)
const reducedMotion = ref(false)
const rootEl = ref(null)
let timer = null
let observer = null

const playing = computed(() => !paused.value && !reducedMotion.value)

function show(i) {
  index.value = (i + props.photos.length) % props.photos.length
}

function tick() {
  if (playing.value && !hovering.value && visible.value && !document.hidden) show(index.value + 1)
}

onMounted(() => {
  try {
    reducedMotion.value = matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    /* older browsers: keep auto-play */
  }
  timer = setInterval(tick, props.interval)
  observer = new IntersectionObserver(([e]) => (visible.value = e.isIntersecting), { threshold: 0.3 })
  observer.observe(rootEl.value)
})

onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
})
</script>

<template>
  <div
    ref="rootEl"
    class="slides"
    role="group"
    aria-roledescription="slideshow"
    aria-label="Photos of me"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
    @focusin="hovering = true"
    @focusout="hovering = false"
  >
    <div class="frame">
      <img
        v-for="(photo, i) in photos"
        :key="photo.src"
        :src="photo.src"
        :alt="photo.alt"
        :class="{ active: i === index }"
        :aria-hidden="i !== index"
        :loading="i === 0 ? 'eager' : 'lazy'"
      />
    </div>

    <div class="controls">
      <div class="dots">
        <button
          v-for="(photo, i) in photos"
          :key="photo.src"
          type="button"
          class="dot"
          :class="{ on: i === index }"
          :aria-label="`Show photo ${i + 1} of ${photos.length}`"
          :aria-current="i === index"
          @click="show(i)"
        ></button>
      </div>
      <button v-if="!reducedMotion" type="button" class="pause" @click="paused = !paused">
        {{ paused ? 'Play' : 'Pause' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.slides {
  width: 100%;
  max-width: 18rem;
}

.frame {
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: 14px;
  overflow: hidden;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.03);
  transition: opacity 0.9s ease, transform 4.5s ease-out;
}

.frame img.active {
  opacity: 1;
  transform: scale(1);
}

.controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.75rem;
}

.dots {
  display: flex;
  gap: 0.15rem;
}

/* 28px tap area around an 8px dot */
.dot {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.dot::before {
  content: '';
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--line);
  transition: background-color 0.2s, width 0.2s;
}

.dot.on::before {
  width: 1.25rem;
  border-radius: 999px;
  background: var(--green);
}

.pause {
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}

.pause:hover {
  color: var(--ink);
  border-color: var(--ink);
}
</style>
