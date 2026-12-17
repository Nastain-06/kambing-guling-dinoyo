<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import iconCheck from '../assets/figma/icon-check.svg'

const props = defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])
const router = useRouter()

const categories = [
  {
    name: 'Side Dish',
    items: [
      'Gulai Kambing Hangat',
      'Lontong & Nasi Putih Pulen',
      'Bumbu Kecap Rawit & Bawang Merah',
      'Acar Nanas & Mentimun Segar',
      'Kerupuk Udang & Emping Melinjo',
    ],
  },
  {
    name: 'Minuman',
    items: [
      'Es Teh Manis / Lemon Tea',
      'Infused Water Segar',
      'Air Mineral Gelas / Botol',
      'Wedang Jahe Rempah (opsional malam)',
    ],
  },
  {
    name: 'Dessert',
    items: [
      'Buah Potong Segar Musiman',
      'Puding Vla Cokelat / Mangga',
      'Aneka Kue Tradisional Tampah',
    ],
  },
]

function goConsult() {
  emit('close')
  router.push('/kontak#form-konsultasi')
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open) emit('close')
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
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 sm:p-6"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-[780px] max-h-[90vh] overflow-y-auto bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl border border-[#eae3d9] flex flex-col gap-6">
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1.5">
            <span class="bg-[#fff7e8] text-[#3e2723] text-[12px] font-semibold px-3 py-1 rounded-full w-fit">
              MENU PELENGKAP
            </span>
            <h3 class="font-heading font-bold text-[#3e2723] text-[26px] sm:text-[30px] leading-[1.2]">
              Daftar Pilihan Menu Pelengkap
            </h3>
            <p class="text-[14px] text-[#555555]">
              Semua pilihan menu pelengkap dapat disesuaikan dengan tema dan jumlah tamu acara Anda.
            </p>
          </div>
          <button
            type="button"
            @click="emit('close')"
            aria-label="Tutup modal menu pelengkap"
            class="w-9 h-9 rounded-full bg-[#f7f7f7] hover:bg-[#eae3d9] text-[#3e2723] font-bold flex items-center justify-center shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            v-for="cat in categories"
            :key="cat.name"
            class="bg-[#f7f7f7] border border-[#eae3d9] rounded-[16px] p-5 flex flex-col gap-3"
          >
            <h4 class="font-heading font-bold text-[#3e2723] text-[20px]">
              {{ cat.name }}
            </h4>
            <ul class="flex flex-col gap-2">
              <li
                v-for="item in cat.items"
                :key="item"
                class="flex items-start gap-2 text-[13px] text-[#333333] leading-[1.45]"
              >
                <img :src="iconCheck" alt="" class="w-4 h-4 mt-0.5 shrink-0" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#eae3d9]">
          <button
            type="button"
            @click="emit('close')"
            class="px-5 py-2.5 rounded-[12px] border border-[#eae3d9] text-[#3e2723] text-[14px] font-medium hover:bg-[#f7f7f7] cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            @click="goConsult"
            class="bg-[#25d366] hover:bg-[#1ebe5c] text-white text-[14px] font-medium px-5 py-2.5 rounded-[12px] cursor-pointer"
          >
            Konsultasi Menu Pelengkap
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
