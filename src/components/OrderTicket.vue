<script setup>
// The café-style order ticket. Its text lives in content.js (`ticket`).
import { ticket } from '../content.js'

defineProps({
  animate: Boolean, // slide in once when the page loads (used in the hero)
  tilt: { type: String, default: '-3deg' },
})
</script>

<template>
  <aside class="ticket" :class="{ animate }" :style="{ '--tilt': tilt }" aria-label="Internship availability">
    <p class="ticket-no">{{ ticket.number }}</p>
    <p class="ticket-item">{{ ticket.item }}</p>
    <dl>
      <div v-for="l in ticket.lines" :key="l.label">
        <dt>{{ l.label }}</dt>
        <dd>{{ l.value }}</dd>
      </div>
    </dl>
    <p class="ticket-status"><span class="dot" aria-hidden="true"></span>{{ ticket.status }}</p>
    <p class="ticket-note">{{ ticket.note }}</p>
  </aside>
</template>

<style scoped>
/* The order ticket: thermal-receipt paper with a torn bottom edge. */
.ticket {
  width: min(19rem, 100%);
  padding: 1.1rem 1.2rem 1.6rem;
  background: #fffdf8;
  color: #2b1d16;
  font-family: var(--mono);
  font-size: 0.8rem;
  line-height: 1.45;
  transform: rotate(var(--tilt));
  box-shadow: 0 18px 40px -16px rgba(43, 29, 22, 0.5);
  -webkit-mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 14px 100%;
  mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 14px 100%;
}

.ticket-no {
  color: #6b5c53;
  padding-bottom: 0.6rem;
  border-bottom: 1.5px dashed #cbbfb6;
}

.ticket-item {
  margin: 0.7rem 0;
  font-weight: 600;
}

.ticket dl {
  margin: 0;
  display: grid;
  gap: 0.3rem;
  padding-bottom: 0.7rem;
  border-bottom: 1.5px dashed #cbbfb6;
}

.ticket dl div {
  display: grid;
  grid-template-columns: 6.5rem 1fr;
  gap: 0.5rem;
}

.ticket dt {
  color: #6b5c53;
}

.ticket dd {
  margin: 0;
}

.ticket-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.7rem;
  font-weight: 600;
  color: #1d6b4e;
}

.ticket-status .dot {
  background: #1d6b4e;
  box-shadow: 0 0 0 4px rgba(29, 107, 78, 0.2);
}

.ticket-note {
  color: #6b5c53;
}

@keyframes print {
  from {
    opacity: 0;
    transform: rotate(var(--tilt)) translateY(-18px);
  }
}

.ticket.animate {
  animation: print 0.6s 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

.dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
}
</style>
