<script setup>
import { ref } from 'vue'
import Icon from './Icon.vue'
import CaseStudy from './CaseStudy.vue'
import VideoDialog from './VideoDialog.vue'

defineProps({
  project: { type: Object, required: true },
  flip: { type: Boolean, default: false },
})

const videoOpen = ref(false)
</script>

<template>
  <article class="project" :class="{ flip }" :id="project.id">
    <div class="media">
      <div class="stack">
        <component
          :is="project.media.video ? 'button' : 'div'"
          class="cover-wrap"
          :type="project.media.video ? 'button' : undefined"
          :aria-label="project.media.video ? `Watch the ${project.title} demo` : undefined"
          @click="project.media.video && (videoOpen = true)"
        >
          <img class="cover" :src="project.media.cover.src" :alt="project.media.cover.alt" loading="lazy" />
          <span v-if="project.media.video" class="play-badge"><Icon name="play" />Watch the demo</span>
        </component>
        <img v-if="project.media.phone" class="phone" :src="project.media.phone.src" :alt="project.media.phone.alt" loading="lazy" />
      </div>
    </div>

    <div class="text">
      <h3>{{ project.title }}</h3>
      <p class="summary">{{ project.summary }}</p>
      <p class="role">{{ project.role }}</p>

      <ul class="highlights">
        <li v-for="h in project.highlights" :key="h">{{ h }}</li>
      </ul>

      <ul class="chips" aria-label="Built with">
        <li v-for="t in project.tech" :key="t">{{ t }}</li>
      </ul>

      <div class="btn-row actions">
        <button v-if="project.media.video" type="button" class="btn btn-primary" @click="videoOpen = true">
          <Icon name="play" />Watch the demo
        </button>
        <a v-for="l in project.links" :key="l.label" class="btn" :href="l.href" target="_blank" rel="noopener">
          <Icon :name="l.href.includes('github.com') ? 'github' : 'external'" />
          {{ l.label }}
        </a>
      </div>
      <p v-for="l in project.links.filter((x) => x.note)" :key="l.note" class="note">{{ l.note }}</p>

      <CaseStudy :study="project.caseStudy" />
    </div>

    <VideoDialog
      v-if="project.media.video"
      :open="videoOpen"
      :src="project.media.video"
      :poster="project.media.poster"
      :title="`${project.title}: demo`"
      @close="videoOpen = false"
    />
  </article>
</template>

<style scoped>
.project {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;
}

.project + .project {
  margin-top: clamp(4.5rem, 10vw, 7.5rem);
}

.flip .media {
  order: 2;
}

.media {
  position: sticky;
  top: 6rem;
  display: grid;
  gap: 1rem;
}

.stack {
  position: relative;
  padding-bottom: 3rem;
}

.cover-wrap {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
  border-radius: 14px;
}

button.cover-wrap {
  cursor: pointer;
}

.cover {
  width: 100%;
  border-radius: 14px;
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
}

.play-badge {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.1rem;
  border-radius: 999px;
  background: var(--green);
  color: var(--green-ink);
  font-size: var(--step--1);
  font-weight: 600;
  box-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.45);
  transition: transform 0.15s;
}

.play-badge svg,
.actions .btn-primary svg {
  fill: currentColor;
}

.play-badge svg {
  width: 1rem;
  height: 1rem;
}

button.cover-wrap:hover .play-badge {
  transform: scale(1.05);
}

.phone {
  position: absolute;
  right: -0.5rem;
  bottom: 0;
  width: 24%;
  border-radius: 18px;
  border: 5px solid var(--ink);
  box-shadow: var(--shadow);
}

h3 {
  font-size: var(--step-2);
  margin-bottom: 0.9rem;
}

.summary {
  font-size: var(--step-1);
  line-height: 1.45;
  margin-bottom: 0.9rem;
}

.role {
  color: var(--muted);
  padding-left: 0.9rem;
  border-left: 3px solid var(--green);
  margin-bottom: 1.4rem;
}

.highlights {
  margin: 0 0 1.4rem;
  padding-left: 1.1rem;
  display: grid;
  gap: 0.45rem;
}

.highlights li::marker {
  color: var(--green);
}

.actions {
  margin-top: 1.6rem;
}

.note {
  margin-top: 0.6rem;
  font-size: var(--step--1);
  color: var(--muted);
}

@media (max-width: 860px) {
  .project {
    grid-template-columns: 1fr;
  }
  .flip .media {
    order: 0;
  }
  .media {
    position: static;
  }
  .phone {
    right: 0.5rem;
    width: 26%;
  }
}
</style>
