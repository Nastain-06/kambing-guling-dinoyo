<script setup>
import { useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import iconWhatsapp from '../assets/figma/icon-whatsapp.png'

const props = defineProps({
  title: {
    type: String,
    default: 'Butuh konsultasi untuk acara Anda?',
  },
  description: {
    type: String,
    default:
      'Tim kami siap membantu Anda menentukan paket, menu, dan detail logistik agar acara berjalan lancar.',
  },
  buttonLabel: {
    type: String,
    default: 'Konsultasi via WhatsApp',
  },
  lightText: {
    type: Boolean,
    default: false,
  },
})

const router = useRouter()
const { buildWhatsAppUrl } = useSiteStore()

function handleClick() {
  const url = buildWhatsAppUrl(`Halo Kambing Guling Dinoyo, saya ingin bertanya tentang: ${props.title}`)
  if (url) {
    window.open(url, '_blank', 'noopener')
  } else {
    router.push('/kontak#form-konsultasi')
  }
}
</script>

<template>
  <section class="w-full bg-[#d4a843]">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div class="flex flex-col gap-2 max-w-[740px]">
        <h2
          class="font-heading font-bold text-[26px] sm:text-[32px] leading-[1.2]"
          :class="lightText ? 'text-white' : 'text-[#3e2723]'"
        >
          {{ title }}
        </h2>
        <p
          v-if="description"
          class="text-[14px] sm:text-[15px] leading-[1.55]"
          :class="lightText ? 'text-white/90' : 'text-[#3e2723]/85'"
        >
          {{ description }}
        </p>
      </div>

      <button
        type="button"
        @click="handleClick"
        class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[14px] sm:text-[15px] font-medium px-5 py-3.5 rounded-[12px] shadow-sm flex items-center gap-2.5 cursor-pointer shrink-0"
      >
        <img :src="iconWhatsapp" alt="WhatsApp" class="w-5 h-5 rounded-full object-cover shrink-0" />
        <span>{{ buttonLabel }}</span>
      </button>
    </div>
  </section>
</template>
