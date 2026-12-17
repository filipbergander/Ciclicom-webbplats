import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import StorageView from '../views/StorageView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import UserView from '../views/UserView.vue'
import CategoryView from '../views/CategoryView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/inlogg',
      name: 'inlogg',
      component: LoginView,
    },
    {
      path: '/',
      name: 'lager',
      component: StorageView,
    },
    {
      path: '/anvandare',
      name: 'anvandare',
      component: UserView,
    },
    {
      path: '/kategorier',
      name: 'kategorier',
      component: CategoryView,
    },
    {
      path: '/404',
      name: 'not-found',
      component: NotFoundView,
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFoundView,
      //redirect: '/404',
    },
  ],
})

export default router
