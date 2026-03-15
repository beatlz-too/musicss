import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import GetStartedView from '@/views/GetStartedView.vue'
import ComponentsLayout from '@/views/ComponentsLayout.vue'
import QuickStartPage from '@/pages/settings/QuickStartPage.vue'
import ColorsPage from '@/pages/settings/ColorsPage.vue'
import MusicPage from '@/pages/settings/MusicPage.vue'
import FontsPage from '@/pages/settings/FontsPage.vue'
import GridPage from '@/pages/GridPage.vue'
import MagicPage from '@/pages/MagicPage.vue'
import CardsPage from '@/pages/CardsPage.vue'
import ModalsPage from '@/pages/ModalsPage.vue'
import ButtonsPage from '@/pages/ButtonsPage.vue'
import TypographyPage from '@/pages/TypographyPage.vue'
import WackyTextPage from '@/pages/WackyTextPage.vue'
import MusicBoxPage from '@/pages/MusicBoxPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomeView,
    },
    {
      path: '/get-started',
      component: ComponentsLayout,
      children: [{ path: '', component: GetStartedView }],
    },
    {
      path: '/settings',
      component: ComponentsLayout,
      redirect: '/settings/quick-start',
      children: [
        { path: 'quick-start', component: QuickStartPage },
        { path: 'colors',      component: ColorsPage },
        { path: 'music',       component: MusicPage },
        { path: 'fonts',       component: FontsPage },
      ],
    },
    {
      path: '/components',
      component: ComponentsLayout,
      redirect: '/components/grid',
      children: [
        { path: 'grid',       component: GridPage },
        { path: 'magic',      component: MagicPage },
        { path: 'cards',      component: CardsPage },
        { path: 'modals',     component: ModalsPage },
        { path: 'buttons',    component: ButtonsPage },
        { path: 'typography', component: TypographyPage },
        { path: 'wacky-text', component: WackyTextPage },
        { path: 'music-box',  component: MusicBoxPage },
      ],
    },
  ],
})

export default router
