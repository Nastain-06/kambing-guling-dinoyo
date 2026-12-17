import { createRouter, createWebHistory } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import BerandaView from '../views/BerandaView.vue'
import TentangView from '../views/TentangView.vue'
import PaketMenuView from '../views/PaketMenuView.vue'
import DetailPaketView from '../views/DetailPaketView.vue'
import GaleriEventView from '../views/GaleriEventView.vue'
import TestimoniView from '../views/TestimoniView.vue'
import KontakView from '../views/KontakView.vue'
import LoginAdminView from '../views/LoginAdminView.vue'
import AdminDashboardView from '../views/AdminDashboardView.vue'

const routes = [
  {
    path: '/',
    name: 'beranda',
    component: BerandaView,
    meta: { title: 'Beranda — Kambing Guling Dinoyo' },
  },
  {
    path: '/tentang',
    name: 'tentang',
    component: TentangView,
    meta: { title: 'Tentang Kami — Kambing Guling Dinoyo' },
  },
  {
    path: '/paket-menu',
    name: 'paket-menu',
    component: PaketMenuView,
    meta: { title: 'Paket Menu — Kambing Guling Dinoyo' },
  },
  {
    path: '/paket-menu/:slug',
    name: 'detail-paket',
    component: DetailPaketView,
    meta: { title: 'Detail Paket — Kambing Guling Dinoyo' },
  },
  {
    path: '/galeri-event',
    name: 'galeri-event',
    component: GaleriEventView,
    meta: { title: 'Galeri Event — Kambing Guling Dinoyo' },
  },
  {
    path: '/testimoni',
    name: 'testimoni',
    component: TestimoniView,
    meta: { title: 'Testimoni — Kambing Guling Dinoyo' },
  },
  {
    path: '/kontak',
    name: 'kontak',
    component: KontakView,
    meta: { title: 'Kontak — Kambing Guling Dinoyo' },
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: LoginAdminView,
    meta: { title: 'Login Admin — Kambing Guling Dinoyo', hideChrome: true },
  },
  {
    path: '/admin',
    name: 'admin-dashboard',
    component: AdminDashboardView,
    meta: {
      title: 'Pengelolaan Admin — Kambing Guling Dinoyo',
      hideChrome: true,
      requiresAuth: true,
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const { state } = useSiteStore()

  if (to.meta?.requiresAuth && !state.isAdminLoggedIn) {
    return {
      name: 'admin-login',
      query: { redirect: to.fullPath },
    }
  }

  if (to.name === 'admin-login' && state.isAdminLoggedIn) {
    return { name: 'admin-dashboard' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
