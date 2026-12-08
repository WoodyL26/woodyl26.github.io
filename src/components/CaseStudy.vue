<script setup>
defineProps({ study: { type: Object, required: true } })
</script>

<template>
  <details class="case">
    <summary>Read how I built it</summary>
    <div class="body">
      <section v-if="study.problem">
        <h4>The problem</h4>
        <p>{{ study.problem }}</p>
      </section>
      <section v-if="study.built">
        <h4>What I built</h4>
        <p>{{ study.built }}</p>
      </section>
      <section v-if="study.challenges?.length">
        <h4>Challenges and how I solved them</h4>
        <dl>
          <template v-for="c in study.challenges" :key="c.title">
            <dt>{{ c.title }}</dt>
            <dd>{{ c.text }}</dd>
          </template>
        </dl>
      </section>
      <section v-if="study.result">
        <h4>Result</h4>
        <p>{{ study.result }}</p>
      </section>
      <section v-if="study.learned">
        <h4>What I learned</h4>
        <p>{{ study.learned }}</p>
      </section>
    </div>
  </details>
</template>

<style scoped>
.case {
  margin-top: 1.75rem;
  border-top: 1px solid var(--line);
}

summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 1rem;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

summary::after {
  content: '+';
  font-size: 1.4rem;
  line-height: 1;
  color: var(--green);
  transition: transform 0.2s;
}

.case[open] summary::after {
  transform: rotate(45deg);
}

.body {
  display: grid;
  gap: 1.4rem;
  padding-bottom: 1rem;
}

h4 {
  font-size: var(--step-0);
  color: var(--green);
  margin-bottom: 0.35rem;
}

p,
dd {
  color: var(--muted);
  max-width: 62ch;
}

dl {
  margin: 0;
  display: grid;
  gap: 0.25rem;
}

dt {
  font-weight: 600;
  margin-top: 0.6rem;
}

dd {
  margin: 0;
}
</style>
