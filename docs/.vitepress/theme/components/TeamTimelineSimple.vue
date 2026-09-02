<script setup lang="ts">
import type { Phase } from '../../../team/history'

defineProps<{ phases: Phase[] }>()

function pad(i: number): string {
  return String(i + 1).padStart(2, '0')
}
</script>

<template>
  <ol class="tl">
    <li v-for="(p, i) in phases" :key="p.id" class="tl-item">
      <div class="tl-rail" aria-hidden="true">
        <span class="tl-dot" />
      </div>

      <article class="tl-card">
        <header class="tl-head" :style="{ backgroundImage: p.bg }">
          <span class="tl-no">{{ pad(i) }}</span>
          <h3>{{ p.title }}</h3>
          <div class="tl-period">{{ p.period }} · {{ p.subtitle }}</div>
        </header>

        <div class="tl-body">
          <p class="tl-motto">{{ p.motto }}</p>
          <ul class="tl-events">
            <li v-for="e in p.events" :key="e.year + e.text" class="ev">
              <span class="ev-year">{{ e.year }}</span>
              <span class="ev-text">{{ e.text }}</span>
            </li>
          </ul>
        </div>
      </article>
    </li>
  </ol>
</template>

<style scoped>
.tl {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.tl-item {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.tl-item:last-child {
  margin-bottom: 0;
}

.tl-rail {
  position: relative;
  flex: 0 0 22px;
}

.tl-rail::before,
.tl-rail::after {
  content: '';
  position: absolute;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  background: var(--vp-c-divider);
}

/* 段 A：从块顶到圆点（首块省略） */
.tl-rail::before {
  top: 0;
  bottom: calc(100% - 1.5rem);
}

.tl-item:first-child .tl-rail::before {
  display: none;
}

/* 段 B：从圆点到块底，向下延伸跨过间距（末块不延伸） */
.tl-rail::after {
  top: 1.5rem;
  bottom: -1.5rem;
}

.tl-item:last-child .tl-rail::after {
  bottom: 0;
}

.tl-dot {
  position: absolute;
  top: 0.55rem;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--vp-c-bg);
  display: grid;
  place-items: center;
  z-index: 1;
}

.tl-dot::before {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--vp-c-brand);
}

.tl-card {
  flex: 1 1 auto;
  min-width: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.tl-head {
  position: relative;
  padding: 1rem 1.25rem 0.95rem;
  color: #fff;
  overflow: hidden;
}

.tl-no {
  position: absolute;
  right: 0.9rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 2.6rem;
  font-weight: 800;
  line-height: 1;
  color: rgba(255, 255, 255, 0.18);
  user-select: none;
}

.tl-head h3 {
  margin: 0;
  color: #fff;
  font-size: 1.2rem;
  line-height: 1.4;
  letter-spacing: 0.02em;
}

.tl-period {
  margin-top: 0.15rem;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.8);
}

.tl-body {
  padding: 1rem 1.25rem 1.1rem;
}

.tl-motto {
  margin: 0 0 0.9rem;
  padding: 0.35rem 0.7rem;
  border-left: 3px solid var(--vp-c-brand);
  background: color-mix(in srgb, var(--vp-c-brand) 10%, transparent);
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.5;
}

.tl-events {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ev {
  display: grid;
  grid-template-columns: 6.4em 1fr;
  gap: 0.75em;
}

.ev + .ev {
  margin-top: 0.6rem;
  padding-top: 0.6rem;
  border-top: 1px dashed var(--vp-c-divider);
}

.ev-year {
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.6;
  color: var(--vp-c-brand);
  font-variant-numeric: tabular-nums;
  padding-top: 0.08rem;
}

.ev-text {
  font-size: 0.93rem;
  line-height: 1.65;
  color: var(--vp-c-text-1);
}

@media (max-width: 480px) {
  .ev {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
}
</style>
