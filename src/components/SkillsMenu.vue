<script setup>
// Skills set out like a café menu: each item, a dotted leader, then where I used it.
// The buttons above highlight every skill used in one project.
import { ref } from 'vue'
import { skills, places } from '../content.js'

const picked = ref(null)
const toggle = (place) => (picked.value = picked.value === place ? null : place)
const isLit = (item) => !picked.value || item.where.includes(picked.value)
</script>

<template>
  <div class="menu">
    <div class="filter" role="group" aria-label="Highlight the skills used in">
      <span class="filter-label">Show what I used in</span>
      <button
        v-for="place in places"
        :key="place"
        type="button"
        class="pick"
        :aria-pressed="picked === place"
        @click="toggle(place)"
      >
        {{ place }}
      </button>
    </div>

    <div class="board" :class="{ filtering: picked }">
      <section v-for="group in skills" :key="group.area" class="group">
        <h3>{{ group.area }}</h3>
        <ul>
          <li v-for="item in group.items" :key="item.name" :class="{ lit: picked && isLit(item), dim: !isLit(item) }">
            <span class="name">{{ item.name }}</span>
            <span v-if="item.where.length" class="leader" aria-hidden="true"></span>
            <span v-if="item.where.length" class="where">{{ item.where.join(', ') }}</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2.25rem;
}

.filter-label {
  margin-right: 0.35rem;
  font-size: var(--step--1);
  color: var(--muted);
}

.pick {
  min-height: 2.5rem;
  padding: 0.35rem 0.95rem;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: var(--step--1);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}

.pick:hover {
  border-color: var(--green);
}

.pick[aria-pressed='true'] {
  background: var(--green);
  border-color: var(--green);
  color: var(--green-ink);
}

.board {
  columns: 3 17rem;
  column-gap: clamp(2rem, 5vw, 4rem);
}

.group {
  break-inside: avoid;
  margin-bottom: 2.25rem;
}

h3 {
  font-size: var(--step-1);
  letter-spacing: -0.01em;
  padding-bottom: 0.5rem;
  margin-bottom: 0.6rem;
  border-bottom: 2px solid var(--ink);
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  padding-block: 0.4rem;
  transition: opacity 0.2s, color 0.2s;
}

.name {
  font-weight: 600;
  flex: none;
}

.leader {
  flex: 1 1 1.5rem;
  min-width: 1.5rem;
  border-bottom: 2px dotted var(--line);
  transform: translateY(-0.3em);
}

.where {
  flex: 0 1 auto;
  min-width: 0;
  font-size: var(--step--1);
  color: var(--muted);
  text-align: right;
}

li.dim {
  opacity: 0.28;
}

li.lit .name {
  color: var(--green);
}

li.lit .leader {
  border-color: var(--green);
}
</style>
