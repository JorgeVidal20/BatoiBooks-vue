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
    {
      path: '/books',
      name: 'books',
      component: BooksList,
    },
    {
      path: '/add-book',
      name: 'add-book',
      component: () => import('../components/BookForm.vue'),
    },
    {
      path: '/edit-book/:id',
      name: 'edit-book',
      component: () => import('../components/BookForm.vue'),
      props: true
    },
    { // Cart
      path: '/cart',
      name: 'cart',
      component: () => import('../components/Cart.vue')
    },
    { // About
      path: '/about',
      name: 'about',
      component: () => import('../components/AppAbout.vue')
    }
  ],
})

export default router
