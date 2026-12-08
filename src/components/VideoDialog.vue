<script setup>
// A pop-up player for a project's demo video. The video only loads when the dialog opens.
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  open: Boolean,
  src: { type: String, required: true },
  poster: { type: String, default: '' },
  title: { type: String, default: 'Demo video' },
})
const emit = defineEmits(['close'])

const dialogEl = ref(null)
const videoEl = ref(null)

watch(
  () => props.open,
  async (isOpen) => {
    await nextTick()
    const dialog = dialogEl.value
    if (!dialog) return
    if (isOpen && !dialog.open) {
      dialog.showModal()
      videoEl.value?.play().catch(() => {
        /* autoplay can be blocked; the controls are still there */
      })
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  },
)

function onClose() {
  videoEl.value?.pause()
  emit('close')
}

// Clicking the dark area around the player closes it.
function onBackdrop(e) {
  if (e.target === dialogEl.value) dialogEl.value.close()
}
</script>

<template>
  <dialog ref="dialogEl" class="player" :aria-label="title" @close="onClose" @click="onBackdrop">
    <div class="frame">
      <div class="bar">
        <h2>{{ title }}</h2>
        <button type="button" class="close" @click="dialogEl.close()">Close</button>
      </div>
      <video
        ref="videoEl"
        :src="open ? src : undefined"
        :poster="poster"
        controls
        playsinline
        preload="none"
      ></video>
    </div>
  </dialog>
</template>

<style scoped>
.player {
  width: min(100vw - 2rem, 70rem);
  max-height: calc(100vh - 2rem);
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: #16110e;
  color: #efe8e2;
  box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.6);
}

.player::backdrop {
  background: rgba(22, 17, 14, 0.7);
}

.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 1rem;
}

h2 {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0;
}

.close {
  min-height: 2.25rem;
  padding: 0.3rem 0.9rem;
  border: 1px solid #3a2f29;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
}

.close:hover {
  border-color: #74c7a0;
  color: #74c7a0;
}

video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
}
</style>
