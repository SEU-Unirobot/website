<script setup lang="ts">
import type { Phase } from '../../../team/history'

defineProps<{
  p: Phase
  no: string
}>()
</script>

<template>
  <div class="pc" :style="{ backgroundImage: p.bg }">
    <header class="pc-head">
      <span class="pc-no">{{ no }}</span>
      <h3 class="pc-title">{{ p.title }}</h3>
      <p class="pc-motto">{{ p.motto }}</p>
      <p class="pc-period">{{ p.period }} · {{ p.subtitle }}</p>
    </header>
    <ul class="pc-events">
      <li v-for="e in p.events" :key="e.year + e.text" class="pc-ev">
        <span class="pc-year">{{ e.year }}</span>
        <span class="pc-text">{{ e.text }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.pc {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: #fff;
}

.pc-head {
  flex: none;
  padding: 1.1rem 1.3rem 0.9rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.16);
}

.pc-no {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 800;
  line-height: 1.6;
  padding: 0 0.6rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  letter-spacing: 0.08em;
}

.pc-title {
  margin: 0.55rem 0 0.25rem;
  color: #fff;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.02em;
}

.pc-motto {
  margin: 0;
  font-size: 0.93rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.94);
}

.pc-period {
  margin: 0.2rem 0 0;
  font-size: 0.78rem;
  line-height: 1.4;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.72);
}

.pc-events {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 0.8rem 1.3rem 1rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

.pc-events::-webkit-scrollbar {
  width: 6px;
}

.pc-events::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.pc-ev {
  display: grid;
  grid-template-columns: 5.8em 1fr;
  gap: 0.7em;
  font-size: 0.9rem;
  line-height: 1.55;
}

.pc-ev + .pc-ev {
  margin-top: 0.55rem;
  padding-top: 0.55rem;
  border-top: 1px dashed rgba(255, 255, 255, 0.18);
}

.pc-year {
  padding-top: 0.12rem;
  font-size: 0.8rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.9);
}

.pc-text {
  color: rgba(255, 255, 255, 0.96);
}

@media (max-width: 480px) {
  .pc-ev {
    grid-template-columns: 1fr;
    gap: 0.1rem;
  }
}
</style>
