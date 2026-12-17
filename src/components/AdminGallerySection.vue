<script setup>
import { computed, reactive, ref } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import iconUpload from '../assets/figma/icon-upload.svg'
import iconPencil from '../assets/figma/icon-pencil.svg'
import iconTrash from '../assets/figma/icon-trash.svg'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import imgBuffet from '../assets/figma/gallery-buffet.png'
import imgChef from '../assets/figma/gallery-chef-outdoor.png'
import imgCorporate from '../assets/images/corporate-gathering.jpg'
import imgFamily from '../assets/images/family-gathering.jpg'
import imgWedding from '../assets/images/wedding-aqiqah.jpg'
import imgDetailPenyajian from '../assets/images/detail-penyajian.jpg'

const { state, saveGalleryItem, deleteGalleryItem } = useSiteStore()

const showEditor = ref(false)
const editForm = reactive({
  id: null,
  title: '',
  category: 'Corporate',
  description: '',
  image: imgBuffet,
  visible: true,
})

const presetImages = [
  { label: 'Kambing Guling', src: imgHero },
  { label: 'Corporate Gathering', src: imgCorporate },
  { label: 'Family Gathering', src: imgFamily },
  { label: 'Wedding & Aqiqah', src: imgWedding },
  { label: 'Penataan Buffet', src: imgBuffet },
  { label: 'Chef di Lokasi', src: imgChef },
  { label: 'Detail Penyajian', src: imgDetailPenyajian },
]

const adminGalleryCards = computed(() =>
  state.galleryItems.filter((g) => g.showInAdmin !== false)
)

function isCardVisible(item) {
  return item.adminVisible !== undefined ? item.adminVisible : item.visible
}

function openCreate() {
  editForm.id = null
  editForm.title = ''
  editForm.category = 'Corporate'
  editForm.description = ''
  editForm.image = imgBuffet
  editForm.visible = true
  showEditor.value = true
}

function openEdit(item) {
  editForm.id = item.id
  editForm.title = item.adminTitle || item.title
  editForm.category = item.category || 'Detail Penataan'
  editForm.description = item.description || ''
  editForm.image = item.image
  editForm.visible = isCardVisible(item)
  showEditor.value = true
}

function handleFileSelect(event) {
  const file = event.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      editForm.image = reader.result
    }
  }
  reader.readAsDataURL(file)
}

function handleSave() {
  if (!editForm.title.trim()) return
  saveGalleryItem({
    id: editForm.id,
    title: editForm.title.trim(),
    adminTitle: editForm.title.trim(),
    category: editForm.category,
    description:
      editForm.description.trim() ||
      'Dokumentasi penataan hidangan dan layanan katering di lokasi acara.',
    image: editForm.image,
    visible: editForm.visible,
    adminVisible: editForm.visible,
    showInAdmin: true,
  })
  showEditor.value = false
}
</script>

<template>
  <section
    id="admin-galeri"
    class="bg-white border border-[#eae3d9] rounded-[20px] p-5 sm:p-7 flex flex-col gap-6"
  >
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h2 class="font-heading font-bold text-[#3e2723] text-[22px] sm:text-[26px] leading-[1.2]">
          Kelola Galeri Dokumentasi
        </h2>
        <p class="text-[13px] text-[#77716c]">
          Atur foto, judul, kategori, dan visibilitas dokumentasi.
        </p>
      </div>

      <button
        type="button"
        @click="openCreate"
        class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[13px] font-medium px-4 py-2.5 rounded-[10px] flex items-center gap-2 cursor-pointer shrink-0"
      >
        <img :src="iconUpload" alt="" class="w-4 h-4 shrink-0" />
        <span>Unggah foto</span>
      </button>
    </div>

    <!-- Inline Upload / Edit Form -->
    <form
      v-if="showEditor"
      @submit.prevent="handleSave"
      class="bg-[#fff7e8] border border-[#eae3d9] rounded-[16px] p-5 flex flex-col gap-4"
    >
      <div class="flex items-center justify-between">
        <h3 class="font-sans text-[14px] font-bold text-[#3e2723]">
          {{ editForm.id ? 'Edit Detail Dokumentasi' : 'Unggah Foto Dokumentasi Baru' }}
        </h3>
        <button
          type="button"
          @click="showEditor = false"
          class="text-[12px] text-[#77716c] hover:text-[#3e2723] cursor-pointer"
        >
          Tutup ✕
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5">
          <label class="text-[12px] font-semibold text-[#3e2723]">Judul foto</label>
          <input
            v-model="editForm.title"
            type="text"
            placeholder="Contoh: Penataan hidangan acara"
            required
            class="bg-white border border-[#eae3d9] rounded-[10px] px-3.5 py-2.5 text-[13px]"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-[12px] font-semibold text-[#3e2723]">Kategori</label>
          <select
            v-model="editForm.category"
            class="bg-white border border-[#eae3d9] rounded-[10px] px-3.5 py-2.5 text-[13px]"
          >
            <option>Corporate</option>
            <option>Family Gathering</option>
            <option>Wedding &amp; Aqiqah</option>
            <option>Detail Penataan</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div class="flex flex-col gap-2">
          <span class="text-[12px] font-semibold text-[#3e2723]">Pilih foto preset atau unggah berkas</span>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="preset in presetImages"
              :key="preset.label"
              type="button"
              @click="editForm.image = preset.src"
              class="px-3 py-1.5 rounded-[8px] text-[12px] border cursor-pointer"
              :class="
                editForm.image === preset.src
                  ? 'bg-[#3e2723] text-white border-[#3e2723]'
                  : 'bg-white text-[#3e2723] border-[#eae3d9]'
              "
            >
              {{ preset.label }}
            </button>
          </div>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            @change="handleFileSelect"
            class="text-[12px] text-[#555555] file:mr-3 file:py-1.5 file:px-3 file:rounded-[8px] file:border-0 file:bg-white file:text-[#3e2723] file:font-medium cursor-pointer"
          />
        </div>

        <div class="flex items-center justify-between bg-white border border-[#eae3d9] rounded-[12px] px-4 py-3">
          <span class="text-[13px] font-medium text-[#3e2723]">Status publikasi (Tampil)</span>
          <button
            type="button"
            role="switch"
            :aria-checked="editForm.visible"
            @click="editForm.visible = !editForm.visible"
            class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex items-center"
            :class="editForm.visible ? 'bg-[#25d366] justify-end' : 'bg-[#d9d0c7] justify-start'"
          >
            <span class="w-5 h-5 rounded-full bg-white shadow block" />
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2.5">
        <button
          type="submit"
          class="bg-[#25d366] hover:bg-[#1ebe5c] text-white text-[13px] font-semibold px-4 py-2.5 rounded-[10px] cursor-pointer"
        >
          Simpan dokumentasi
        </button>
        <button
          type="button"
          @click="showEditor = false"
          class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-medium px-4 py-2.5 rounded-[10px] cursor-pointer"
        >
          Batal
        </button>
      </div>
    </form>

    <!-- 3-Column Photo Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article
        v-for="item in adminGalleryCards"
        :key="item.id"
        class="flex flex-col gap-3"
      >
        <div class="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#1f1310]">
          <img
            :src="item.image"
            :alt="item.adminTitle || item.title"
            class="w-full h-full object-cover"
          />
          <span
            class="absolute top-2.5 right-2.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm"
            :class="
              isCardVisible(item)
                ? 'bg-[#eaf9ef] text-[#167841]'
                : 'bg-[#fff7e8] text-[#3e2723]'
            "
          >
            {{ isCardVisible(item) ? 'Tampil' : 'Draf' }}
          </span>
        </div>

        <div class="flex flex-col gap-0.5">
          <p class="text-[14px] font-semibold text-[#3e2723]">
            {{ item.adminTitle || item.title }}
          </p>
          <p class="text-[12px] text-[#77716c]">
            {{ item.meta || `${item.category} · Ilustrasi contoh` }}
          </p>
        </div>

        <div class="flex items-center gap-4 text-[12px] font-medium pt-0.5">
          <button
            type="button"
            @click="openEdit(item)"
            class="flex items-center gap-1.5 text-[#3e2723] hover:text-[#25d366] cursor-pointer"
          >
            <img :src="iconPencil" alt="" class="w-3.5 h-3.5" />
            <span>Edit detail</span>
          </button>
          <button
            type="button"
            @click="deleteGalleryItem(item.id)"
            class="flex items-center gap-1.5 text-[#aa4439] hover:opacity-75 cursor-pointer"
          >
            <img :src="iconTrash" alt="" class="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      </article>
    </div>

    <p class="text-[11px] text-[#828282]">
      JPG atau PNG, maksimal 5 MB per foto. Ilustrasi contoh bukan dokumentasi pelanggan.
    </p>
  </section>
</template>
