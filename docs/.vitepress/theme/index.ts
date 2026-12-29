import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ChapterQuiz from './components/ChapterQuiz.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ChapterQuiz', ChapterQuiz)
  }
} satisfies Theme
