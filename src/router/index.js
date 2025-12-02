import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/forum',
    name: 'ForumMain',
    component: () => import('@/views/ForumView.vue')
  },
  {
    path: '/forum/:category',
    name: 'ForumCategory',
    component: () => import('@/views/ForumCategory.vue'),
    props: true
  },
  {
    path: '/catalog',
    name: 'Catalog',
    component: () => import('@/views/CatalogView.vue')
  },
  {
    path: '/manga/:id',
    name: 'Manga',
    component: () => import('@/views/MangaView.vue'),
    props: true
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/RegisterView.vue')
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/ProfileView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
