import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'
import '@/assets/scss/app.scss'

// Single-page app: vite-ssg pre-renders the one route at build time so
// crawlers and social scrapers receive fully rendered HTML.
export const createApp = ViteSSG(App)
