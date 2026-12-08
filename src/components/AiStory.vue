<script setup>
// "How I work with AI": one real example in three steps (prompt, AI output, my fix).
import Icon from './Icon.vue'
import { ai } from '../content.js'
</script>

<template>
  <div class="ai-head">
    <h2 class="section-title">{{ ai.title }}</h2>
    <p class="ai-body">{{ ai.body }}</p>
  </div>

  <ol class="steps">
    <li v-for="(step, i) in ai.steps" :key="step.title" class="step">
      <p class="step-no" aria-hidden="true">{{ i + 1 }}</p>
      <h3>{{ step.title }}</h3>
      <blockquote v-if="step.quote">“{{ step.quote }}”</blockquote>
      <figure v-if="step.code" class="code">
        <figcaption>{{ step.file }}</figcaption>
        <pre><code><span v-for="(l, j) in step.code" :key="j" class="ln" :class="l.mark"><span class="sign" aria-hidden="true">{{ l.mark === 'del' ? '−' : l.mark === 'add' ? '+' : ' ' }}</span>{{ l.line || ' ' }}</span></code></pre>
      </figure>
      <p class="step-text">{{ step.text }}</p>
    </li>
  </ol>

  <a class="log" :href="ai.link.href" target="_blank" rel="noopener"><Icon name="github" />{{ ai.link.label }}</a>
</template>

<style scoped>
.ai-head {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(1rem, 4vw, 3rem);
  align-items: end;
  margin-bottom: 2.5rem;
}

.ai-head .section-title {
  margin-bottom: 0;
}

.ai-body {
  font-size: var(--step-1);
  line-height: 1.5;
  max-width: 48ch;
}

.steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr) minmax(0, 1.25fr);
  gap: clamp(1rem, 2vw, 1.5rem);
  align-items: stretch;
}

.step {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.step-no {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--green);
  color: var(--green-ink);
  font-weight: 700;
  font-size: var(--step--1);
}

.step h3 {
  font-size: var(--step-1);
}

blockquote {
  margin: 0;
  padding-left: 0.9rem;
  border-left: 3px solid var(--green);
  font-size: var(--step-1);
  line-height: 1.4;
}

.code {
  margin: 0;
  border-radius: 10px;
  overflow: hidden;
  background: #1b1512;
  color: #e9e1da;
}

.code figcaption {
  padding: 0.45rem 0.85rem;
  background: #2a211c;
  color: #b0a399;
  font-size: 0.75rem;
}

pre {
  margin: 0;
  padding: 0.6rem 0;
  overflow-x: auto;
  font-family: var(--mono);
  font-size: 0.78rem;
  line-height: 1.6;
}

.ln {
  display: block;
  padding: 0 0.85rem 0 0.4rem;
  white-space: pre;
}

.sign {
  display: inline-block;
  width: 1.2em;
  color: #8a7d74;
}

.ln.del {
  background: rgba(220, 70, 60, 0.22);
}

.ln.del .sign {
  color: #ff8f84;
}

.ln.add {
  background: rgba(116, 199, 160, 0.18);
}

.ln.add .sign {
  color: #74c7a0;
}

.step-text {
  color: var(--muted);
  font-size: var(--step--1);
  line-height: 1.55;
  margin-top: auto;
}

.log {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.75rem;
  font-weight: 600;
  color: var(--green);
}

.log svg {
  width: 1.1rem;
  height: 1.1rem;
}

@media (max-width: 1000px) {
  .ai-head,
  .steps {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
