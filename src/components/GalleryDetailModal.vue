<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import iconWhatsapp from '../assets/figma/icon-whatsapp.png'
import { useSiteStore } from '../composables/useSiteStore'

const props = defineProps({
  item: { type: Object, default: null },
})

const emit = defineEmits(['close'])
const router = useRouter()
const { buildWhatsAppUrl } = useSiteStore()

function handleConsult() {
  const url = buildWhatsAppUrl(
    `Halo Kambing Guling Dinoyo, saya tertarik dengan penataan seperti "${props.item?.title || 'Galeri Event'}".`
  )
  emit('close')
  if (url) {
    window.open(url, '_blank', 'noopener')
  } else {
    router.push('/kontak#form-konsultasi')
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.item) emit('close')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="item"
      role="dialog"
      aria-modal="true"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:p-6"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-[680px] bg-white rounded-[24px] overflow-hidden shadow-2xl border border-[#eae3d9] flex flex-col">
        <div class="relative w-full aspect-[16/10] bg-[#1f1310]">
          <img :src="item.image" :alt="item.title" class="w-full h-full object-cover" />
          <span class="absolute top-4 left-4 bg-[#fff7e8] text-[#3e2723] text-[12px] font-semibold px-3 py-1 rounded-full shadow">
            {{ item.category }}
          </span>
          <button
            type="button"
            @click="emit('close')"
            aria-label="Tutup modal"
            class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white font-bold flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div class="p-6 sm:p-7 flex flex-col gap-4">
          <div class="flex flex-col gap-1.5">
            <h3 class="font-heading font-bold text-[#3e2723] text-[26px] leading-[1.2]">
              {{ item.title }}
            </h3>
            <p class="text-[12px] text-[#77716c]">{{ item.meta || 'Contoh visualisasi galeri acara' }}</p>
          </div>

          <p class="text-[15px] text-[#444444] leading-[1.65]">
            {{ item.description }}
          </p>

          <div class="bg-[#fff7e8] border border-[#eae3d9] rounded-[14px] p-4 text-[13px] text-[#3e2723] leading-[1.55]">
            Penataan meja, peralatan pemanggangan, dan komposisi side dish dapat disesuaikan dengan
            lokasi indoor maupun outdoor acara Anda.
          </div>

          <div class="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              @click="emit('close')"
              class="px-5 py-2.5 rounded-[12px] border border-[#eae3d9] text-[#3e2723] text-[14px] font-medium hover:bg-[#f7f7f7] cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              @click="handleConsult"
              class="bg-[#25d366] hover:bg-[#1ebe5c] text-white text-[14px] font-medium px-5 py-2.5 rounded-[12px] flex items-center gap-2 cursor-pointer"
            >
              <img :src="iconWhatsapp" alt="" class="w-4 h-4 rounded-full object-cover" />
              <span>Konsultasikan Penataan Ini</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
