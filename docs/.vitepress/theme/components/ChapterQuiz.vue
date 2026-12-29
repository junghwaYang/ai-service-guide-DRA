<script setup lang="ts">
import { computed, ref } from 'vue'
import { quizzes } from '../quizzes'

const props = defineProps<{ chapter: string }>()
const items = quizzes[props.chapter]
const picks = ref<(number | null)[]>(items.map(() => null))

const done = computed(() => picks.value.every((p) => p !== null))
const score = computed(() => picks.value.filter((p, i) => p === items[i].answer).length)

function pick(i: number, o: number) {
  if (picks.value[i] === null) picks.value[i] = o
}
function reset() {
  picks.value = items.map(() => null)
}
function state(i: number, o: number) {
  if (picks.value[i] === null) return ''
  if (o === items[i].answer) return 'right'
  return o === picks.value[i] ? 'wrong' : 'dim'
}
</script>

<template>
  <div class="quiz">
    <div v-for="(item, i) in items" :key="i" class="quiz-item" role="group" :aria-labelledby="`quiz-${chapter}-${i}`">
      <p :id="`quiz-${chapter}-${i}`" class="quiz-q">{{ i + 1 }}. {{ item.q }}</p>
      <button
        v-for="(option, o) in item.options"
        :key="o"
        type="button"
        class="quiz-option"
        :class="state(i, o)"
        :aria-pressed="picks[i] === o"
        :aria-disabled="picks[i] !== null"
        @click="pick(i, o)"
      >
        <span>{{ option }}</span>
        <span v-if="state(i, o) === 'right'" class="quiz-mark">정답</span>
        <span v-else-if="state(i, o) === 'wrong'" class="quiz-mark">내 답</span>
      </button>
      <div aria-live="polite">
        <div v-if="picks[i] !== null" class="quiz-why">
          <p>{{ picks[i] === item.answer ? '맞았습니다.' : '다시 볼 부분입니다.' }} {{ item.why }}</p>
          <p class="quiz-ref">다시 볼 곳: {{ item.ref }}</p>
        </div>
      </div>
    </div>
    <div v-if="done" class="quiz-result" aria-live="polite">
      <span>{{ items.length }}문항 중 {{ score }}개를 맞혔습니다.</span>
      <button type="button" class="quiz-reset" @click="reset">다시 풀기</button>
    </div>
  </div>
</template>

<style scoped>
.quiz-item { margin: 32px 0; }
.quiz-q { margin: 0 0 12px; font-weight: 600; }
.quiz-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: 48px;
  margin-top: 8px;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  color: var(--vp-c-text-1);
  font-size: 16px;
  line-height: 1.5;
  letter-spacing: inherit;
  text-align: left;
}
.quiz-option:not([aria-disabled='true']):hover { border-color: var(--vp-c-brand-1); }
.quiz-option:focus-visible,
.quiz-reset:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.quiz-option[aria-disabled='true'] { cursor: default; }
.quiz-option.right { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.quiz-option.wrong { border-color: var(--vp-c-danger-1); }
.quiz-option.dim { color: var(--vp-c-text-2); }
.quiz-mark { flex-shrink: 0; font-size: 14px; font-weight: 600; }
.right .quiz-mark { color: var(--vp-c-brand-2); }
.wrong .quiz-mark { color: var(--vp-c-danger-1); }
.quiz-why { margin-top: 12px; }
.quiz-why p { margin: 0; }
.quiz-why .quiz-ref { margin-top: 4px; font-size: 14px; color: var(--vp-c-text-2); }
.quiz-result {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  font-weight: 600;
}
.quiz-reset { min-height: 44px; padding: 0 12px; color: var(--vp-c-brand-1); font-weight: 600; }
</style>
