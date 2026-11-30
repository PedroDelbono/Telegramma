import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import AboutView from './views/AboutView.vue'
import TrichogrammaView from './views/TrichogrammaView.vue'
import EphestiaView from './views/EphestiaView.vue'
import ContactView from './views/ContactView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior: (to) => (to.hash ? { el: to.hash, behavior: 'smooth' } : { top: 0 }),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/quem-somos', name: 'about', component: AboutView },
    { path: '/produtos', redirect: { path: '/', hash: '#produtos' } },
    {
      path: '/produtos/trichogramma-pretiosum',
      name: 'trichogramma',
      component: TrichogrammaView,
    },
    {
      path: '/produtos/ovos-de-ephestia',
      name: 'ephestia',
      component: EphestiaView,
    },
    { path: '/contato', name: 'contact', component: ContactView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
