<script setup>
import { useSiteStore } from '../composables/useSiteStore'
import logoDinoyo from '../assets/figma/logo-dinoyo.png'
import iconDashboard from '../assets/figma/icon-layout-dashboard.svg'
import iconUtensils from '../assets/figma/icon-utensils.svg'
import iconImages from '../assets/figma/icon-images.svg'
import iconQuote from '../assets/figma/icon-message-square-quote.svg'
import iconContact from '../assets/figma/icon-contact.svg'
import iconMessageCircle from '../assets/figma/icon-message-circle.svg'
import iconExternalLink from '../assets/figma/icon-external-link.svg'
import iconShieldGold from '../assets/figma/icon-shield-check-gold.svg'

defineProps({
  activeSection: { type: String, default: 'ringkasan' },
  mobileOpen: { type: Boolean, default: false },
})

const emit = defineEmits(['navigate', 'close-mobile'])
const { state } = useSiteStore()

const menuItems = [
  { id: 'ringkasan', label: 'Ringkasan pengelolaan', icon: iconDashboard, darkByDefault: true },
  { id: 'paket', label: 'Paket, promo & harga', icon: iconUtensils, darkByDefault: false },
  { id: 'galeri', label: 'Galeri dokumentasi', icon: iconImages, darkByDefault: false },
  { id: 'testimoni', label: 'Testimoni', icon: iconQuote, darkByDefault: false },
  { id: 'kontak', label: 'Kontak & nomor WA', icon: iconContact, darkByDefault: false },
  { id: 'konsultasi', label: 'Pesan konsultasi', icon: iconMessageCircle, darkByDefault: true },
]

function iconClass(item, isActive) {
  if (item.darkByDefault) {
    // SVG stroke is dark (#3E2723 / #77716C): keep dark on light active pill, invert to white on dark sidebar
    return isActive ? 'brightness-0 opacity-90' : 'brightness-0 invert opacity-80'
  }
  // SVG stroke is light (#DBCCC5): darken on light active pill, keep light on dark sidebar
  return isActive ? 'brightness-0 opacity-90' : 'opacity-85'
}

function selectItem(id) {
  emit('navigate', id)
  emit('close-mobile')
}
</script>

<template>
  <div
    v-if="mobileOpen"
    class="fixed inset-0 z-40 bg-black/50 lg:hidden"
    @click="emit('close-mobile')"
  />

  <aside
    class="bg-[#3e2723] text-white w-[248px] shrink-0 px-5 py-7 flex flex-col gap-7 transition-transform duration-200 z-50 fixed inset-y-0 left-0 lg:static lg:translate-x-0"
    :class="mobileOpen ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="flex items-center justify-between gap-2">
      <RouterLink to="/" class="flex items-center gap-2.5">
        <div class="relative w-[48px] h-[43px] shrink-0 overflow-hidden">
          <img :src="logoDinoyo" alt="Logo Dinoyo" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-[#d4a843]/20 pointer-events-none" />
        </div>
        <div class="font-brand text-[10px] leading-[1.6] text-white">
          <p class="m-0">KAMBING GULING</p>
          <p class="m-0">DINOYO</p>
        </div>
      </RouterLink>

      <button
        type="button"
        @click="emit('close-mobile')"
        aria-label="Tutup sidebar"
        class="lg:hidden text-white/80 hover:text-white text-lg px-2 py-1 cursor-pointer"
      >
        ✕
      </button>
    </div>

    <nav aria-label="Navigasi admin" class="flex flex-col gap-2">
      <p class="text-[10px] font-semibold tracking-wider text-[#dbccc5] uppercase px-1 mb-1">
        PENGELOLAAN WEBSITE
      </p>

      <button
        v-for="item in menuItems"
        :key="item.id"
        type="button"
        @click="selectItem(item.id)"
        class="w-full px-3 py-3 rounded-[10px] flex items-center justify-between gap-2 text-left text-[12px] transition-colors cursor-pointer"
        :class="
          activeSection === item.id
            ? 'bg-[#fff7e8] text-[#3e2723] font-semibold'
            : 'bg-transparent text-[#dbccc5] hover:bg-white/10 font-normal'
        "
      >
        <span class="flex items-center gap-2.5 min-w-0">
          <img
            :src="item.icon"
            alt=""
            class="w-[18px] h-[18px] shrink-0 transition"
            :class="iconClass(item, activeSection === item.id)"
          />
          <span class="truncate">{{ item.label }}</span>
        </span>

        <span
          v-if="item.id === 'konsultasi' && state.consultations.length"
          class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
          :class="
            activeSection === item.id
              ? 'bg-[#25d366] text-white'
              : 'bg-[#25d366]/90 text-white'
          "
        >
          {{ state.consultations.length }}
        </span>
      </button>
    </nav>

    <div class="border-t border-[#513630] pt-5 flex flex-col gap-4">
      <RouterLink
        to="/"
        class="px-3 py-2.5 rounded-[10px] flex items-center gap-2.5 text-[12px] text-[#dbccc5] hover:bg-white/10 hover:text-white transition-colors"
      >
        <img :src="iconExternalLink" alt="" class="w-[16px] h-[16px] shrink-0" />
        <span>Lihat website</span>
      </RouterLink>

      <div class="bg-[#513630]/80 border border-white/10 rounded-[12px] p-4 flex flex-col gap-2">
        <img :src="iconShieldGold" alt="" class="w-[18px] h-[18px]" />
        <p class="text-[12px] font-semibold text-white">Area khusus admin</p>
        <p class="text-[11px] text-[#dbccc5] leading-[1.5]">
          Kelola informasi agar konten website tetap jelas dan relevan.
        </p>
      </div>
    </div>
  </aside>
</template>
