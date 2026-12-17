<script setup>
import { onMounted, onUnmounted } from 'vue'
import iconCheckModal from '../assets/figma/icon-check-modal.svg'

const props = defineProps({
  open: { type: Boolean, default: false },
  senderName: { type: String, default: '' },
})

const emit = defineEmits(['close'])

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-pesan-terkirim-title"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4 sm:p-6"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-[520px] bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl border border-[#eae3d9] flex flex-col gap-5">
        <!-- Check Badge -->
        <div class="w-12 h-12 rounded-full bg-[#fff7e8] flex items-center justify-center shrink-0">
          <img :src="iconCheckModal" alt="" class="w-6 h-6" />
        </div>

        <div class="flex flex-col gap-2">
          <h3
            id="modal-pesan-terkirim-title"
            class="font-heading font-bold text-[#3e2723] text-[28px] sm:text-[32px] leading-[1.2]"
          >
            Pesan terkirim
          </h3>
          <p class="text-[14px] sm:text-[15px] text-[#333333] leading-[1.6]">
            Terima kasih{{ senderName ? `, ${senderName},` : '' }} telah menghubungi kami. Tim
            konsultasi akan segera memeriksa data Anda dan memberikan informasi lanjutan.
          </p>
        </div>

        <div class="bg-[#f7f7f7] rounded-[16px] p-4 sm:p-5 flex flex-col gap-1.5 border border-[#eae3d9]/60">
          <p class="text-[14px] font-semibold text-[#3e2723]">
            Apa yang terjadi selanjutnya?
          </p>
          <p class="text-[13px] sm:text-[14px] text-[#555555] leading-[1.6]">
            Kami akan memeriksa kebutuhan acara Anda, kemudian mengirimkan rekomendasi paket,
            estimasi, dan langkah selanjutnya melalui email atau WhatsApp yang Anda berikan.
          </p>
        </div>

        <div class="pt-1 flex justify-center">
          <button
            type="button"
            @click="emit('close')"
            class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[15px] font-medium px-8 py-3 rounded-[12px] shadow-sm cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
