import DefaultTheme from 'vitepress/theme'
import TeamHistory from './components/TeamHistory.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('TeamHistory', TeamHistory)
  },
}
