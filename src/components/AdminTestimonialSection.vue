<script setup>
import { reactive, ref } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import iconPlus from '../assets/figma/icon-plus.svg'
import iconUserRound from '../assets/figma/icon-user-round.svg'
import iconPencil from '../assets/figma/icon-pencil.svg'
import iconTrash from '../assets/figma/icon-trash.svg'

const { state, saveAdminTestimonial, deleteAdminTestimonial } = useSiteStore()

const showForm = ref(false)
const form = reactive({
  id: null,
  name: '',
  meta: '',
  rating: 5,
  quote: '',
  visible: true,
})

function openCreate() {
  form.id = null
  form.name = ''
  form.meta = ''
  form.rating = 5
  form.quote = ''
  form.visible = true
  showForm.value = true
}

function openEdit(item) {
  form.id = item.id
  form.name = item.name
  form.meta = item.meta
  form.rating = item.rating
  form.quote = item.quote
  form.visible = item.visible
  showForm.value = true
}

function handleSave() {
  if (!form.name.trim() || !form.quote.trim()) return
  saveAdminTestimonial({
    id: form.id,
    name: form.name.trim(),
    meta: form.meta.trim() || 'Acara pelanggan · Terverifikasi',
    rating: Number(form.rating) || 5,
    quote: form.quote.trim(),
    visible: form.visible,
  })
  showForm.value = false
}

function renderStars(count) {
  return '★'.repeat(Math.max(1, Math.min(5, count || 5)))
}
</script>

<template>
  <section
    id="admin-testimoni"
    class="bg-white border border-[#eae3d9] rounded-[20px] p-5 sm:p-7 flex flex-col gap-6"
  >
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h2 class="font-heading font-bold text-[#3e2723] text-[22px] sm:text-[26px] leading-[1.2]">
          Kelola Testimoni
        </h2>
        <p class="text-[13px] text-[#77716c]">
          Tambah, edit, atau sembunyikan ulasan sebelum ditampilkan.
        </p>
      </div>

      <button
        type="button"
        @click="openCreate"
        class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[13px] font-medium px-4 py-2.5 rounded-[10px] flex items-center gap-2 cursor-pointer shrink-0"
      >
        <img :src="iconPlus" alt="" class="w-4 h-4 shrink-0" />
        <span>Tambah testimoni</span>
      </button>
    </div>

    <!-- Inline Add / Edit Testimonial Form -->
    <form
      v-if="showForm"
      @submit.prevent="handleSave"
      class="bg-[#fff7e8] border border-[#eae3d9] rounded-[16px] p-5 flex flex-col gap-4"
    >
      <div class="flex items-center justify-between">
        <h3 class="font-sans text-[14px] font-bold text-[#3e2723]">
          {{ form.id ? 'Edit Testimoni' : 'Tambah Testimoni Baru' }}
        </h3>
        <button
          type="button"
          @click="showForm = false"
          class="text-[12px] text-[#77716c] hover:text-[#3e2723] cursor-pointer"
        >
          Tutup ✕
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div class="flex flex-col gap-1">
          <label class="text-[12px] font-semibold text-[#3e2723]">Nama pelanggan</label>
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="Contoh: Ibu Siti Rahmawati"
            class="bg-white border border-[#eae3d9] rounded-[10px] px-3 py-2 text-[13px]"
          />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-[12px] font-semibold text-[#3e2723]">Jenis acara</label>
          <input
            v-model="form.meta"
            type="text"
            placeholder="Contoh: Acara keluarga · Malang"
            class="bg-white border border-[#eae3d9] rounded-[10px] px-3 py-2 text-[13px]"
          />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-[12px] font-semibold text-[#3e2723]">Rating</label>
          <select
            v-model="form.rating"
            class="bg-white border border-[#eae3d9] rounded-[10px] px-3 py-2 text-[13px]"
          >
            <option :value="5">5 Bintang (★★★★★)</option>
            <option :value="4">4 Bintang (★★★★)</option>
            <option :value="3">3 Bintang (★★★)</option>
          </select>
        </div>
      </div>

      <div class="flex flex-col gap-1">
        <label class="text-[12px] font-semibold text-[#3e2723]">Isi ulasan</label>
        <textarea
          v-model="form.quote"
          rows="2"
          required
          placeholder="Tulis kutipan ulasan pelanggan..."
          class="bg-white border border-[#eae3d9] rounded-[10px] px-3 py-2 text-[13px]"
        />
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <label class="flex items-center gap-2 text-[13px] text-[#3e2723] font-medium cursor-pointer">
          <input v-model="form.visible" type="checkbox" class="accent-[#25d366] w-4 h-4" />
          <span>Tampilkan langsung di website</span>
        </label>

        <div class="flex items-center gap-2">
          <button
            type="submit"
            class="bg-[#25d366] hover:bg-[#1ebe5c] text-white text-[13px] font-semibold px-4 py-2 rounded-[10px] cursor-pointer"
          >
            Simpan testimoni
          </button>
          <button
            type="button"
            @click="showForm = false"
            class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-medium px-4 py-2 rounded-[10px] cursor-pointer"
          >
            Batal
          </button>
        </div>
      </div>
    </form>

    <!-- Testimonial Rows -->
    <div class="flex flex-col gap-3">
      <div
        v-for="item in state.adminTestimonials"
        :key="item.id"
        class="bg-[#f7f7f7] border border-[#eae3d9]/80 rounded-[14px] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
      >
        <!-- Author -->
        <div class="lg:col-span-3 flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-[#fff7e8] border border-[#eae3d9] flex items-center justify-center shrink-0">
            <img :src="iconUserRound" alt="" class="w-4 h-4" />
          </div>
          <div class="flex flex-col">
            <p class="text-[13px] font-semibold text-[#3e2723]">{{ item.name }}</p>
            <p class="text-[11px] text-[#77716c]">{{ item.meta }}</p>
          </div>
        </div>

        <!-- Rating & Quote -->
        <div class="lg:col-span-6 flex flex-col gap-1">
          <span class="text-[#d4a843] text-[13px] tracking-wider leading-none">
            {{ renderStars(item.rating) }}
          </span>
          <p class="text-[13px] text-[#333333] leading-[1.5]">
            “{{ item.quote }}”
          </p>
        </div>

        <!-- Status & Actions -->
        <div class="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-3">
          <span
            class="text-[11px] font-semibold px-3 py-1 rounded-full"
            :class="
              item.visible
                ? 'bg-[#eaf9ef] text-[#167841]'
                : 'bg-[#fff7e8] text-[#3e2723]'
            "
          >
            {{ item.visible ? 'Tampil' : 'Draf' }}
          </span>

          <button
            type="button"
            @click="openEdit(item)"
            class="flex items-center gap-1 text-[12px] font-medium text-[#3e2723] hover:text-[#25d366] cursor-pointer"
          >
            <img :src="iconPencil" alt="" class="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            @click="deleteAdminTestimonial(item.id)"
            class="flex items-center gap-1 text-[12px] font-medium text-[#aa4439] hover:opacity-75 cursor-pointer"
          >
            <img :src="iconTrash" alt="" class="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      </div>
    </div>

    <p class="text-[11px] text-[#828282]">
      Nama, rating, dan ulasan di atas adalah contoh desain, bukan testimoni pelanggan asli.
    </p>
  </section>
</template>
