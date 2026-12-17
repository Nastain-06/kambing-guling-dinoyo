<script setup>
import { useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import imgHeroDefault from '../assets/figma/kambing-guling-hero.png'
import iconWhatsapp from '../assets/figma/icon-whatsapp.png'

const props = defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  primaryLabel: { type: String, default: '' },
  primaryTo: { type: String, default: '' },
  secondaryLabel: { type: String, default: '' },
  secondaryTo: { type: String, default: '' },
  chips: { type: Array, default: () => [] },
  image: { type: String, default: imgHeroDefault },
  imageAlt: { type: String, default: 'Kambing Guling Dinoyo' },
  showWhatsAppOverlay: { type: Boolean, default: true },
  overlayCaption: {
    type: String,
    default: 'Butuh konsultasi menu, jadwal, atau detail event? Tim kami siap membantu.',
  },
  chipsAboveCta: { type: Boolean, default: false },
})

const emit = defineEmits(['primary-click', 'secondary-click'])
const router = useRouter()
const { buildWhatsAppUrl } = useSiteStore()

function onPrimary() {
  if (props.primaryTo) {
    router.push(props.primaryTo)
  } else {
    emit('primary-click')
  }
}

function onSecondary() {
  if (props.secondaryTo) {
    router.push(props.secondaryTo)
  } else {
    emit('secondary-click')
  }
}

function openWhatsApp() {
  const url = buildWhatsAppUrl()
  if (url) {
    window.open(url, '_blank', 'noopener')
  } else {
    router.push('/kontak#form-konsultasi')
  }
}
</script>

<template>
  <section class="relative w-full overflow-hidden bg-gradient-to-br from-[#fff7e8] via-[#fbead0] to-[#f3d9b1]">
    <div aria-hidden="true" class="pointer-events-none absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full bg-[#d4a843]/25 blur-3xl" />
    <div aria-hidden="true" class="pointer-events-none absolute -bottom-32 -left-24 w-[320px] h-[320px] rounded-full bg-[#a05a2c]/15 blur-3xl" />
    <div class="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-10 sm:py-14 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <!-- Copy Column -->
      <div class="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6">
        <span class="bg-[#3e2723] text-[#f5d58a] text-[12px] sm:text-[13px] font-semibold tracking-wide px-3.5 py-2 rounded-full">
          {{ eyebrow }}
        </span>

        <h1 class="font-heading font-bold text-[#3e2723] text-[36px] sm:text-[48px] xl:text-[60px] leading-[1.1] tracking-[-0.02em]">
          {{ title }}
        </h1>

        <p class="text-[15px] font-medium leading-[1.6] text-[#333333] max-w-[560px]">
          {{ description }}
        </p>

        <!-- Chips Above CTA (Tentang variant) -->
        <div v-if="chipsAboveCta && chips.length" class="flex flex-wrap gap-2.5">
          <span
            v-for="chip in chips"
            :key="chip"
            class="bg-white/80 border border-[#e8cf9f] text-[#3e2723] text-[13px] font-semibold px-3 py-2 rounded-full"
          >
            {{ chip }}
          </span>
        </div>

        <!-- CTA Buttons -->
        <div v-if="primaryLabel || secondaryLabel" class="flex flex-wrap items-center gap-3.5">
          <button
            v-if="primaryLabel"
            type="button"
            @click="onPrimary"
            class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[15px] font-medium px-6 py-3.5 rounded-[12px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] cursor-pointer"
          >
            {{ primaryLabel }}
          </button>

          <button
            v-if="secondaryLabel"
            type="button"
            @click="onSecondary"
            class="bg-white hover:bg-[#fff7e8] transition-colors border border-[#eae3d9] text-[#3e2723] text-[15px] font-medium px-6 py-3.5 rounded-[12px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] cursor-pointer"
          >
            {{ secondaryLabel }}
          </button>
        </div>

        <!-- Chips Below CTA (Default variant) -->
        <div v-if="!chipsAboveCta && chips.length" class="flex flex-wrap gap-2.5 pt-1">
          <span
            v-for="chip in chips"
            :key="chip"
            class="bg-white/80 border border-[#e8cf9f] text-[#3e2723] text-[13px] font-semibold px-3 py-2 rounded-full"
          >
            {{ chip }}
          </span>
        </div>
      </div>

      <!-- Visual Column -->
      <div class="lg:col-span-6 w-full">
        <div class="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[6/5] rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(62,39,35,0.25)] ring-4 ring-white/70 bg-[#1f1310]">
          <img
            :src="image"
            :alt="imageAlt"
            class="w-full h-full object-cover"
          />

          <div
            v-if="showWhatsAppOverlay"
            class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6 flex flex-col items-start gap-2.5"
          >
            <button
              type="button"
              @click="openWhatsApp"
              class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[14px] sm:text-[15px] font-medium px-4 py-2.5 rounded-[12px] shadow flex items-center gap-2.5 cursor-pointer"
            >
              <img :src="iconWhatsapp" alt="" class="w-5 h-5 rounded-full object-cover" />
              <span>Pesan via WhatsApp</span>
            </button>
            <p class="text-[12px] sm:text-[13px] text-white/90 leading-[1.45]">
              {{ overlayCaption }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
