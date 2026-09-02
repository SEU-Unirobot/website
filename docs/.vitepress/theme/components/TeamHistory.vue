<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { phases } from '../../../team/history'
import TeamTimelineSimple from './TeamTimelineSimple.vue'
import TeamTimelineShowcase from './TeamTimelineShowcase.vue'

type Mode = 'simple' | 'showcase'

const STORAGE_KEY = 'team-history-mode'

const mode = ref<Mode>('simple')

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'simple' || saved === 'showcase') mode.value = saved
  } catch {
    // 隐私模式等场景下 localStorage 不可用，保持默认简洁模式
  }
})

function select(m: Mode) {
  mode.value = m
  try {
    localStorage.setItem(STORAGE_KEY, m)
  } catch {
    // ignore
  }
}

</script>

<template>
  <section class="team-history" aria-label="发展历程">
    <div class="th-switch" role="group" aria-label="切换发展历程显示模式">
      <button
        type="button"
        class="th-mode-btn"
        :class="{ active: mode === 'simple' }"
        :aria-pressed="mode === 'simple'"
        @click="select('simple')"
      >
        简洁
      </button>
      <button
        type="button"
        class="th-mode-btn"
        :class="{ active: mode === 'showcase' }"
        :aria-pressed="mode === 'showcase'"
        @click="select('showcase')"
      >
        精美 3D
      </button>
    </div>

    <TeamTimelineSimple v-if="mode === 'simple'" :phases="phases" />
    <TeamTimelineShowcase v-else :phases="phases" />
  </section>
</template>

<style scoped>
.team-history {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.th-switch {
  align-self: flex-end;
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--vp-c-border);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
}

.th-mode-btn {
  appearance: none;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
  line-height: 1;
  padding: 0.42rem 0.9rem;
  border-radius: 999px;
  color: var(--vp-c-text-2);
  background: transparent;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.th-mode-btn:hover {
  color: var(--vp-c-text-1);
}

.th-mode-btn.active {
  color: #fff;
  background: var(--vp-c-brand);
}
</style>
