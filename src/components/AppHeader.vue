<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import logoDinoyo from '../assets/figma/logo-dinoyo.png'
import iconWhatsapp from '../assets/figma/icon-whatsapp.png'
import iconLock from '../assets/figma/icon-lock.svg'

const route = useRoute()
const router = useRouter()
const { state, buildWhatsAppUrl } = useSiteStore()

const mobileMenuOpen = ref(false)

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'Paket Menu', to: '/paket-menu' },
  { label: 'Galeri Event', to: '/galeri-event' },
  { label: 'Testimoni', to: '/testimoni' },
  { label: 'Kontak', to: '/kontak' },
]

const ctaLabel = computed(() =>
  route.name === 'testimoni' ? 'Hubungi Kami' : 'Konsultasi'
)

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function handleConsultClick() {
  const waUrl = buildWhatsAppUrl()
  if (waUrl) {
    window.open(waUrl, '_blank', 'noopener')
  } else {
    router.push('/kontak#form-konsultasi')
  }
  mobileMenuOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  }
)
</script>

<template>
  <header class="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-[#eae3d9]">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-3 sm:py-4 lg:py-5 flex items-center justify-between gap-4">
      <!-- Brand -->
      <RouterLink to="/" class="flex items-center gap-3 sm:gap-4 shrink-0 group">
        <div class="relative w-[64px] h-[57px] sm:w-[82px] sm:h-[73px] lg:w-[96px] lg:h-[85px] shadow-[0px_2px_8px_rgba(0,0,0,0.2)] overflow-hidden shrink-0">
          <img
            :src="logoDinoyo"
            alt="Logo Kambing Guling Dinoyo"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-[#d4a843]/20 pointer-events-none" />
        </div>
        <div class="font-brand text-[#3e2723] text-[13px] sm:text-[15px] lg:text-[17px] leading-[1.45] tracking-tight">
          <p class="m-0">KAMBING GULING</p>
          <p class="m-0">DINOYO</p>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center gap-5 xl:gap-7">
        <nav aria-label="Navigasi utama" class="flex items-center gap-5 xl:gap-6">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="text-[15px] font-medium leading-[1.5] transition-colors whitespace-nowrap"
            :class="
              isActive(item.to)
                ? 'text-[#25d366] font-semibold'
                : 'text-[#333333] hover:text-[#25d366]'
            "
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="flex items-center gap-3 pl-2 border-l border-[#eae3d9]">
          <button
            type="button"
            @click="handleConsultClick"
            class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[14px] xl:text-[15px] font-medium px-4 xl:px-5 py-2.5 xl:py-3 rounded-[12px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
          >
            <img
              :src="iconWhatsapp"
              alt="WhatsApp"
              class="w-5 h-5 rounded-full object-cover shrink-0"
            />
            <span>{{ ctaLabel }}</span>
          </button>

          <RouterLink
            :to="state.isAdminLoggedIn ? '/admin' : '/admin/login'"
            class="bg-[#fff7e8] hover:bg-[#f2e6d8] border border-[#eae3d9] text-[#3e2723] text-[13px] xl:text-[14px] font-medium px-3.5 py-2.5 xl:py-3 rounded-[12px] flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <img :src="iconLock" alt="" class="w-4 h-4 shrink-0" />
            <span>{{ state.isAdminLoggedIn ? 'Panel Admin' : 'Login Admin' }}</span>
          </RouterLink>
        </div>
      </div>

      <!-- Mobile / Tablet Right Actions -->
      <div class="flex lg:hidden items-center gap-2.5">
        <button
          type="button"
          @click="handleConsultClick"
          class="bg-[#25d366] hover:bg-[#1ebe5c] text-white text-[13px] font-medium px-3.5 py-2 rounded-[10px] flex items-center gap-1.5 cursor-pointer"
        >
          <img
            :src="iconWhatsapp"
            alt="WhatsApp"
            class="w-4 h-4 rounded-full object-cover shrink-0"
          />
          <span class="hidden sm:inline">{{ ctaLabel }}</span>
        </button>

        <button
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle menu navigasi"
          class="w-10 h-10 rounded-[10px] border border-[#eae3d9] bg-white hover:bg-[#fff7e8] flex flex-col items-center justify-center gap-1.5 cursor-pointer"
        >
          <span
            class="w-5 h-0.5 bg-[#3e2723] rounded-full transition-transform duration-200"
            :class="mobileMenuOpen ? 'translate-y-2 rotate-45' : ''"
          />
          <span
            class="w-5 h-0.5 bg-[#3e2723] rounded-full transition-opacity duration-200"
            :class="mobileMenuOpen ? 'opacity-0' : ''"
          />
          <span
            class="w-5 h-0.5 bg-[#3e2723] rounded-full transition-transform duration-200"
            :class="mobileMenuOpen ? '-translate-y-2 -rotate-45' : ''"
          />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="lg:hidden border-t border-[#eae3d9] bg-white px-5 sm:px-8 py-5 flex flex-col gap-3 shadow-lg"
    >
      <nav aria-label="Navigasi mobile" class="flex flex-col gap-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="px-3.5 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-[#eaf9ef] text-[#167841] font-semibold'
              : 'text-[#333333] hover:bg-[#f7f7f7]'
          "
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="pt-3 border-t border-[#eae3d9] flex flex-col sm:flex-row gap-2.5">
        <button
          type="button"
          @click="handleConsultClick"
          class="flex-1 bg-[#25d366] text-white text-[14px] font-medium px-4 py-3 rounded-[12px] flex items-center justify-center gap-2 cursor-pointer"
        >
          <img :src="iconWhatsapp" alt="" class="w-4 h-4 rounded-full object-cover" />
          <span>Konsultasi via WhatsApp</span>
        </button>
        <RouterLink
          :to="state.isAdminLoggedIn ? '/admin' : '/admin/login'"
          class="flex-1 bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] text-[14px] font-medium px-4 py-3 rounded-[12px] flex items-center justify-center gap-2"
        >
          <img :src="iconLock" alt="" class="w-4 h-4" />
          <span>{{ state.isAdminLoggedIn ? 'Panel Admin' : 'Login Admin' }}</span>
        </RouterLink>
      </div>
    </div>
  </header>
</template>
