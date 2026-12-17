<script setup>
import { useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import logoDinoyo from '../assets/figma/logo-dinoyo.png'
import iconWhatsapp from '../assets/figma/icon-whatsapp.png'

const router = useRouter()
const { displayWhatsapp, displayEmail, displayAddress, buildWhatsAppUrl } = useSiteStore()

const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/tentang' },
  { label: 'Paket Menu', to: '/paket-menu' },
  { label: 'Galeri Event', to: '/galeri-event' },
  { label: 'Testimoni', to: '/testimoni' },
  { label: 'Kontak', to: '/kontak' },
]

function handleWhatsApp() {
  const url = buildWhatsAppUrl()
  if (url) {
    window.open(url, '_blank', 'noopener')
  } else {
    router.push('/kontak#form-konsultasi')
  }
}
</script>

<template>
  <footer class="w-full bg-[#3e2723] text-white">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] pt-12 sm:pt-14 pb-8 flex flex-col gap-10">
      <!-- Top Grid -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        <!-- Brand Column -->
        <div class="md:col-span-5 flex flex-col gap-4 items-start">
          <RouterLink to="/" class="relative w-[96px] h-[85px] overflow-hidden shadow-md block">
            <img
              :src="logoDinoyo"
              alt="Logo Kambing Guling Dinoyo"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-[#d4a843]/20 pointer-events-none" />
          </RouterLink>
          <p class="text-[14px] sm:text-[15px] leading-[1.6] text-white/80 max-w-[340px]">
            Kambing Guling Dinoyo menyediakan layanan katering profesional untuk acara corporate,
            family gathering, wedding &amp; aqiqah.
          </p>
        </div>

        <!-- Navigation Column -->
        <div class="md:col-span-3 flex flex-col gap-3">
          <h3 class="font-sans text-[14px] font-bold text-white tracking-wide">
            Navigasi
          </h3>
          <nav aria-label="Navigasi footer" class="flex flex-col gap-2.5">
            <RouterLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="text-[14px] sm:text-[15px] font-medium text-white/80 hover:text-[#25d366] transition-colors w-fit"
            >
              {{ link.label }}
            </RouterLink>
          </nav>
        </div>

        <!-- Contact Column -->
        <div class="md:col-span-4 flex flex-col gap-3">
          <h3 class="font-sans text-[14px] font-bold text-white tracking-wide">
            Kontak
          </h3>
          <div class="flex flex-col gap-2.5 text-[14px] sm:text-[15px] font-medium text-white/80">
            <p>WhatsApp: {{ displayWhatsapp }}</p>
            <p>Email: {{ displayEmail }}</p>
            <p>Lokasi: {{ displayAddress }}</p>
          </div>
          <RouterLink
            to="/admin/login"
            class="mt-2 text-[13px] text-[#dbccc5] hover:text-white underline underline-offset-4 w-fit"
          >
            Masuk Panel Admin →
          </RouterLink>
        </div>
      </div>

      <!-- Bottom Row -->
      <div class="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p class="text-[13px] sm:text-[14px] text-white/75 leading-[1.5]">
          © 2026 Kambing Guling Dinoyo. Contoh desain web — data dan kontak adalah placeholder.
        </p>

        <button
          type="button"
          @click="handleWhatsApp"
          class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[14px] sm:text-[15px] font-medium px-4 py-3 rounded-[12px] shadow-[0px_1px_2px_rgba(0,0,0,0.08)] flex items-center gap-2.5 cursor-pointer shrink-0"
        >
          <img
            :src="iconWhatsapp"
            alt="WhatsApp"
            class="w-5 h-5 rounded-full object-cover shrink-0"
          />
          <span>Konsultasi via WhatsApp</span>
        </button>
      </div>
    </div>
  </footer>
</template>
