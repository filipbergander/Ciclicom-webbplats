import { createRouter, createWebHistory } from 'vue-router'
import loginView from '../views/loginView.vue'
import storageView from '../views/storageView.vue'
import notFoundView from '../views/notFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/inlogg',
      name: 'inloggning',
      component: loginView,
    },
    {
      path: '/',
      name: 'lager',
      component: storageView,
    },
    {
      path: '/404',
      name: 'not-found',
      component: notFoundView,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
    },
  ],
})

export default router
