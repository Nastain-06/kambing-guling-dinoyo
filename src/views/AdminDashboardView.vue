<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import AdminSidebar from '../components/AdminSidebar.vue'
import AdminPackageSection from '../components/AdminPackageSection.vue'
import AdminGallerySection from '../components/AdminGallerySection.vue'
import AdminTestimonialSection from '../components/AdminTestimonialSection.vue'
import AdminContactSection from '../components/AdminContactSection.vue'
import AdminConsultationSection from '../components/AdminConsultationSection.vue'
import iconDashboard from '../assets/figma/icon-layout-dashboard.svg'
import iconLogOut from '../assets/figma/icon-log-out.svg'
import iconInfo from '../assets/figma/icon-info.svg'

const router = useRouter()
const { state, logoutAdmin } = useSiteStore()

const activeSection = ref('ringkasan')
const mobileSidebarOpen = ref(false)

function handleSidebarNav(sectionId) {
  activeSection.value = sectionId
  const map = {
    ringkasan: 'admin-top',
    paket: 'admin-paket',
    galeri: 'admin-galeri',
    testimoni: 'admin-testimoni',
    kontak: 'admin-kontak',
    konsultasi: 'admin-konsultasi',
  }
  const el = document.getElementById(map[sectionId])
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function handleLogout() {
  logoutAdmin()
  router.push('/admin/login')
}
</script>

<template>
  <div id="admin-top" class="min-h-screen w-full bg-[#f7f7f7] flex">
    <!-- Left Sidebar -->
    <AdminSidebar
      :active-section="activeSection"
      :mobile-open="mobileSidebarOpen"
      @navigate="handleSidebarNav"
      @close-mobile="mobileSidebarOpen = false"
    />

    <!-- Right Main Panel -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Top Bar -->
      <header class="sticky top-0 z-30 bg-white border-b border-[#eae3d9] px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button
            type="button"
            @click="mobileSidebarOpen = true"
            aria-label="Buka menu admin"
            class="lg:hidden w-9 h-9 rounded-[10px] border border-[#eae3d9] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <span class="w-4 h-0.5 bg-[#3e2723]" />
            <span class="w-4 h-0.5 bg-[#3e2723]" />
            <span class="w-4 h-0.5 bg-[#3e2723]" />
          </button>

          <div class="flex items-center gap-2 text-[13px] text-[#77716c]">
            <img :src="iconDashboard" alt="" class="w-4 h-4 shrink-0" />
            <span>Admin</span>
            <span>/</span>
            <span class="text-[#3e2723] font-medium">Pengelolaan website</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-full bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] text-[12px] font-bold flex items-center justify-center">
              {{ (state.adminUser || 'A')[0].toUpperCase() }}
            </span>
            <span class="hidden sm:inline text-[13px] font-medium text-[#3e2723]">
              {{ state.adminUser || 'Admin' }}
            </span>
          </div>

          <button
            type="button"
            @click="handleLogout"
            class="bg-white hover:bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] text-[13px] font-medium px-3.5 py-2 rounded-[10px] flex items-center gap-2 transition-colors cursor-pointer"
          >
            <img :src="iconLogOut" alt="" class="w-4 h-4 shrink-0" />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      <!-- Workspace Body -->
      <main class="flex-1 w-full max-w-[1160px] mx-auto px-5 sm:px-8 py-7 sm:py-9 flex flex-col gap-6">
        <!-- Page Title -->
        <div class="flex flex-col gap-1.5">
          <span class="text-[11px] font-bold uppercase tracking-wider text-[#167841]">
            PANEL ADMIN
          </span>
          <h1 class="font-heading font-bold text-[#3e2723] text-[30px] sm:text-[36px] leading-[1.15]">
            Pengelolaan website
          </h1>
          <p class="text-[14px] text-[#77716c]">
            Kelola semua informasi utama Kambing Guling Dinoyo dalam satu halaman.
          </p>
        </div>

        <!-- Mode Info Notice -->
        <div class="bg-[#fff7e8] border border-[#eae3d9] rounded-[14px] px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 text-[12px] sm:text-[13px] text-[#3e2723]">
            <img :src="iconInfo" alt="" class="w-4 h-4 shrink-0" />
            <span>
              Pratinjau pengelolaan konten. Data bertanda “contoh” bukan data bisnis resmi;
              perubahan langsung tersinkron ke tampilan website.
            </span>
          </div>
          <span class="text-[11px] font-semibold text-[#3e2723] bg-white/80 border border-[#eae3d9] px-3 py-1 rounded-full shrink-0">
            Mode interaktif
          </span>
        </div>

        <!-- 5 Management Sections -->
        <AdminPackageSection />
        <AdminGallerySection />
        <AdminTestimonialSection />
        <AdminContactSection />
        <AdminConsultationSection />

        <!-- Bottom Footer -->
        <footer class="pt-4 pb-6 border-t border-[#eae3d9] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#77716c]">
          <span>© 2026 Kambing Guling Dinoyo · Panel Admin</span>
          <span>Data tersimpan di browser (localStorage)</span>
        </footer>
      </main>
    </div>
  </div>
</template>
