import { createRouter, createWebHistory } from 'vue-router'
import BooksList from '../components/BooksList.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: BooksList,
    },
  ],
})

export default router
