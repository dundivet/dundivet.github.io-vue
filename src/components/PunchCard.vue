<script setup>
import { computed } from 'vue'
import { ROWS, punchCard } from '../hollerith.js'

const props = defineProps({
  text: { type: String, required: true },
  label: { type: String, required: true },
})

const columns = computed(() => punchCard(props.text))
</script>

<template>
  <div class="card" role="img" :aria-label="label">
    <div class="grid" aria-hidden="true">
      <div v-for="(column, x) in columns" :key="x" class="column">
        <span class="print">{{ column.char }}</span>
        <span v-for="(row, y) in ROWS" :key="row" :class="{ punched: column.rows.includes(row) }">{{
          y > 1 ? row : ''
        }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  container-type: inline-size;
  aspect-ratio: 7.375 / 3.25;
  background: var(--manila);
  border: 1px solid var(--manila-edge);
  /* The cut corner that told an operator which way up the deck went. */
  clip-path: polygon(3.2% 0, 100% 0, 100% 100%, 0 100%, 0 12%);
}
.grid {
  display: grid;
  grid-template-columns: repeat(80, 1fr);
  height: 100%;
  padding: 2.2cqw 2.4cqw 2.4cqw;
  font-family: var(--mono);
  font-size: 0.82cqw;
  line-height: 1;
}
/* One element per card column: the printed character, then the twelve rows. */
.column {
  display: grid;
  grid-template-rows: 1.25fr repeat(12, 1fr);
  color: var(--manila-print);
}
.column span {
  display: grid;
  place-items: center;
}
.column .print {
  font-weight: 600;
  color: var(--ink-soft);
}
.punched {
  margin: 6% 16%;
  color: transparent;
  background: var(--page);
  box-shadow: inset 0 0.12cqw 0.12cqw #2a251866;
}
</style>
