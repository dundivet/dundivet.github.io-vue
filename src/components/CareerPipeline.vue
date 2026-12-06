<script setup>
defineProps({
  stages: { type: Array, required: true },
  currentLabel: { type: String, required: true },
  doneLabel: { type: String, required: true },
})
</script>

<template>
  <ol class="pipeline">
    <li v-for="stage in stages" :key="stage.when" class="stage" :class="{ 'is-current': stage.current }">
      <span class="node" aria-hidden="true"></span>
      <p class="when">
        {{ stage.when }}
        <span class="status">{{ stage.current ? currentLabel : doneLabel }}</span>
      </p>
      <h3>{{ stage.role }}</h3>
      <p class="where">{{ stage.where }}</p>
      <p class="what">{{ stage.text }}</p>
    </li>
  </ol>
</template>

<style scoped>
.pipeline {
  list-style: none;
  margin: 0;
  padding: 0;
}
.stage {
  position: relative;
  padding: 0 0 2.25rem 2.5rem;
}
/* The rail that joins one stage to the next, like jobs in a CI pipeline. */
.stage::before {
  content: '';
  position: absolute;
  left: 0.5rem;
  top: 0.6rem;
  bottom: -0.6rem;
  width: 2px;
  background: var(--pass);
}
.stage:last-child {
  padding-bottom: 0;
}
.stage:last-child::before {
  display: none;
}
.node {
  position: absolute;
  left: 0;
  top: 0.3rem;
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 50%;
  background: var(--pass);
  box-shadow: 0 0 0 4px var(--mist);
}
.is-current .node {
  background: var(--run);
}
.is-current .node::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--run);
  animation: running 2.4s ease-out infinite;
}
@keyframes running {
  from { transform: scale(1); opacity: 0.9; }
  to { transform: scale(2.4); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .is-current .node::after { animation: none; opacity: 0; }
}
.when {
  margin: 0 0 0.25rem;
  font-size: 0.875rem;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.status {
  margin-left: 0.5rem;
  padding: 0.05rem 0.5rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.75rem;
  color: var(--pass-ink);
  background: var(--pass-soft);
}
.is-current .status {
  color: var(--run-ink);
  background: var(--run-soft);
}
h3 {
  margin: 0;
  font-family: var(--display);
  font-size: 1.3125rem;
  font-weight: 650;
  line-height: 1.25;
}
.where {
  margin: 0.15rem 0 0.4rem;
  font-weight: 500;
}
.what {
  margin: 0;
  color: var(--muted);
  max-width: 62ch;
}
</style>
