<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { Phase } from '../../../team/history'
import TeamPhaseCard from './TeamPhaseCard.vue'

const props = defineProps<{ phases: Phase[] }>()

const STEP = 360 / props.phases.length
const N = props.phases.length
const CARD_H = 440
const STAGE_H = 560

const stageEl = ref<HTMLElement | null>(null)
const index = ref(0)
const rot = ref(0)
const ready = ref(false)
const reduced = ref(false)
const stageW = ref(0)

const cardW = computed(() =>
  stageW.value ? Math.min(340, Math.max(220, Math.round(stageW.value * 0.72))) : 320,
)
const R = computed(() => Math.max(120, Math.round(stageW.value * 0.45)))

// 视觉位置只随最近转角变化：避免 4→0 这类跨越 360° 的长转动画
watch(index, (v) => {
  const target = -v * STEP
  let d = (target - rot.value) % 360
  if (d > 180) d -= 360
  if (d < -180) d += 360
  rot.value += d
})

const carsStyle = computed(() => ({
  transform: `translateZ(${-R.value}px) rotateY(${rot.value}deg)`,
}))

function cardStyle(i: number) {
  return {
    width: `${cardW.value}px`,
    height: `${CARD_H}px`,
    marginLeft: `${-cardW.value / 2}px`,
    transform: `rotateY(${i * STEP}deg) translateZ(${R.value}px)`,
  }
}

function noOf(i: number): string {
  return String(i + 1).padStart(2, '0')
}

function goNext() {
  index.value = (index.value + 1) % N
}
function goPrev() {
  index.value = (index.value + N - 1) % N
}
function goTo(i: number) {
  index.value = i
}

let startX = 0
let startY = 0
function onTouchStart(e: TouchEvent) {
  startX = e.touches[0].clientX
  startY = e.touches[0].clientY
}
function onTouchEnd(e: TouchEvent) {
  const dx = e.changedTouches[0].clientX - startX
  const dy = e.changedTouches[0].clientY - startY
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
    dx > 0 ? goPrev() : goNext()
  }
}

let mq: MediaQueryList | null = null
let ro: ResizeObserver | null = null

onMounted(() => {
  mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.value = mq.matches
  mq.addEventListener('change', onChange)

  if (stageEl.value) {
    stageW.value = stageEl.value.clientWidth
    ro = new ResizeObserver((entries) => {
      for (const entry of entries) stageW.value = entry.contentRect.width
    })
    ro.observe(stageEl.value)
  }

  requestAnimationFrame(() => {
    ready.value = true
  })
})

function onChange() {
  if (mq) reduced.value = mq.matches
}

onUnmounted(() => {
  mq?.removeEventListener('change', onChange)
  ro?.disconnect()
})
</script>

<template>
  <div class="tc" :class="{ 'is-reduced': reduced }">
    <div
      ref="stageEl"
      class="tc-stage"
      :style="{ height: STAGE_H + 'px' }"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <div class="tc-bg" aria-hidden="true">
        <div
          v-for="(p, i) in phases"
          :key="p.id"
          class="tc-bg-layer"
          :style="{ backgroundImage: p.bg, opacity: i === index ? 1 : 0 }"
        />
      </div>

      <div v-if="!reduced" class="tc-scene">
        <div class="tc-cars" :class="{ 'is-ready': ready }" :style="carsStyle">
          <article
            v-for="(p, i) in phases"
            :key="p.id"
            class="tc-card"
            :class="{ active: i === index }"
            :style="cardStyle(i)"
            :aria-hidden="i !== index"
          >
            <TeamPhaseCard :p="p" :no="noOf(i)" />
          </article>
        </div>
      </div>
      <div v-else class="tc-flat">
        <TeamPhaseCard :p="phases[index]" :no="noOf(index)" />
      </div>

      <div class="tc-nav">
        <button type="button" class="tc-arrow" aria-label="上一阶段" @click="goPrev">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        <div class="tc-dots" role="group" aria-label="选择阶段">
          <button
            v-for="(p, i) in phases"
            :key="p.id"
            type="button"
            class="tc-dot"
            :class="{ active: i === index }"
            :aria-label="`前往第 ${i + 1} 阶段：${p.title}`"
            :aria-current="i === index ? 'true' : undefined"
            @click="goTo(i)"
          />
        </div>
        <button type="button" class="tc-arrow" aria-label="下一阶段" @click="goNext">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </div>

      <p class="tc-sr-live" aria-live="polite">
        {{ index + 1 }}/{{ N }} 阶段：{{ phases[index].title }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.tc {
  width: 100%;
}

.tc-stage {
  position: relative;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  user-select: none;
  touch-action: pan-y;
}

.tc-bg {
  position: absolute;
  inset: 0;
}

.tc-bg-layer {
  position: absolute;
  inset: 0;
  transition: opacity 0.7s ease;
}

.tc-scene {
  position: absolute;
  inset: 0;
  perspective: 1200px;
}

/* 默认无转场：首帧测量宽度修正布局时不应播放动画，就绪后再开启 */
.tc-cars {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  will-change: transform;
}

.tc-cars.is-ready {
  transition: transform 0.85s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.tc-card {
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -220px;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
  opacity: 0.45;
  pointer-events: none;
}

.tc-card.active {
  opacity: 1;
}

/* reduced-motion：扁平模式由 v-if 切换，此处仅确保残留过渡清零 */
.is-reduced .tc-cars,
.is-reduced .tc-bg-layer {
  transition: none;
}

.tc-flat {
  position: absolute;
  inset: 3.2rem 1.1rem 2.8rem;
  border-radius: 14px;
  overflow: hidden;
}

.tc-nav {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  z-index: 3;
}

.tc-arrow {
  appearance: none;
  border: none;
  cursor: pointer;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(255, 255, 255, 0.16);
  transition: background-color 0.2s;
}

.tc-arrow:hover {
  background: rgba(255, 255, 255, 0.32);
}

.tc-arrow:focus-visible,
.tc-dot:focus-visible,
.tc-nav .tc-dot:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.tc-dots {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.tc-dot {
  appearance: none;
  border: none;
  cursor: pointer;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  padding: 0;
  background: rgba(255, 255, 255, 0.45);
  transition:
    width 0.25s ease,
    background-color 0.25s ease;
}

.tc-dot.active {
  width: 26px;
  background: #fff;
}

.tc-sr-live {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
</style>
