<script setup>
import { reactive, ref } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import iconPlus from '../assets/figma/icon-plus.svg'
import iconPencil from '../assets/figma/icon-pencil.svg'
import iconPencilEdit from '../assets/figma/icon-pencil-edit.svg'
import iconTrash from '../assets/figma/icon-trash.svg'

const { state, saveAdminPromo, deleteAdminPromo } = useSiteStore()

const isCreating = ref(false)
const feedback = ref('')

const firstItem = state.adminPromoList[0] || {
  id: null,
  name: 'Paket Premium',
  subtitle: 'Kambing guling utuh · side dish lengkap',
  priceText: 'Hubungi untuk penawaran',
  visible: true,
}

const editForm = reactive({
  id: firstItem.id,
  linkedSlug: firstItem.linkedSlug || null,
  name: firstItem.name,
  subtitle: firstItem.subtitle,
  priceText: firstItem.priceText,
  visible: firstItem.visible,
})

function startEdit(item) {
  isCreating.value = false
  editForm.id = item.id
  editForm.linkedSlug = item.linkedSlug || null
  editForm.name = item.name
  editForm.subtitle = item.subtitle
  editForm.priceText = item.priceText
  editForm.visible = item.visible
  feedback.value = ''
}

function startCreate() {
  isCreating.value = true
  editForm.id = null
  editForm.linkedSlug = null
  editForm.name = ''
  editForm.subtitle = ''
  editForm.priceText = 'Hubungi untuk penawaran'
  editForm.visible = true
  feedback.value = ''
}

function handleSave() {
  if (!editForm.name.trim()) {
    feedback.value = 'Nama paket wajib diisi.'
    return
  }
  saveAdminPromo({
    id: editForm.id,
    linkedSlug: editForm.linkedSlug,
    name: editForm.name.trim(),
    subtitle: editForm.subtitle.trim() || 'Paket katering · detail via konsultasi',
    priceText: editForm.priceText.trim() || 'Hubungi untuk penawaran',
    visible: editForm.visible,
  })
  feedback.value = isCreating.value
    ? 'Paket baru berhasil ditambahkan!'
    : 'Perubahan paket berhasil disimpan!'
  isCreating.value = false
}

function handleCancel() {
  const current = state.adminPromoList[0]
  if (current) startEdit(current)
}

function handleDelete(id) {
  deleteAdminPromo(id)
  if (editForm.id === id && state.adminPromoList.length) {
    startEdit(state.adminPromoList[0])
  }
}
</script>

<template>
  <section
    id="admin-paket"
    class="bg-white border border-[#eae3d9] rounded-[20px] p-5 sm:p-7 flex flex-col gap-6"
  >
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h2 class="font-heading font-bold text-[#3e2723] text-[22px] sm:text-[26px] leading-[1.2]">
          Kelola Paket Promo &amp; Harga
        </h2>
        <p class="text-[13px] text-[#77716c]">
          Perbarui paket, penawaran, dan harga yang tampil di website.
        </p>
      </div>

      <button
        type="button"
        @click="startCreate"
        class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[13px] font-medium px-4 py-2.5 rounded-[10px] flex items-center gap-2 cursor-pointer shrink-0"
      >
        <img :src="iconPlus" alt="" class="w-4 h-4 shrink-0" />
        <span>Tambah paket / promo</span>
      </button>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div class="xl:col-span-7 flex flex-col">
        <div class="grid grid-cols-12 pb-3 border-b border-[#eae3d9] text-[11px] font-semibold uppercase tracking-wider text-[#77716c]">
          <span class="col-span-8">PAKET / PROMO</span>
          <span class="col-span-4 text-right">STATUS</span>
        </div>

        <div class="divide-y divide-[#eae3d9]">
          <div
            v-for="item in state.adminPromoList"
            :key="item.id"
            class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors rounded-[10px] px-2 -mx-2"
            :class="editForm.id === item.id && !isCreating ? 'bg-[#fff7e8]/60' : ''"
          >
            <div class="flex flex-col gap-1">
              <p class="text-[14px] font-semibold text-[#3e2723]">
                {{ item.name }}
              </p>
              <p class="text-[12px] text-[#77716c]">
                {{ item.subtitle }}
              </p>
              <p class="text-[13px] font-medium text-[#3e2723] pt-0.5">
                {{ item.priceText }}
              </p>
            </div>

            <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 shrink-0">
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

              <div class="flex items-center gap-3 text-[12px] font-medium">
                <button
                  type="button"
                  @click="startEdit(item)"
                  class="flex items-center gap-1 text-[#3e2723] hover:text-[#25d366] cursor-pointer"
                >
                  <img :src="iconPencil" alt="" class="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  @click="handleDelete(item.id)"
                  class="flex items-center gap-1 text-[#aa4439] hover:opacity-75 cursor-pointer"
                >
                  <img :src="iconTrash" alt="" class="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <p class="text-[11px] text-[#828282] pt-4">
          Paket keluarga &amp; promo adalah contoh data desain.
        </p>
      </div>

      <div class="xl:col-span-5 bg-[#fff7e8] border border-[#eae3d9] rounded-[16px] p-5 flex flex-col gap-4">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-sans text-[14px] font-bold text-[#3e2723]">
            {{ isCreating ? 'Tambah Paket / Promo Baru' : `Edit ${editForm.name || 'Paket'}` }}
          </h3>
          <img :src="iconPencilEdit" alt="" class="w-4 h-4 shrink-0" />
        </div>

        <form @submit.prevent="handleSave" class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <label for="adm-pkg-name" class="text-[12px] font-semibold text-[#3e2723]">
              Nama paket
            </label>
            <input
              id="adm-pkg-name"
              v-model="editForm.name"
              type="text"
              placeholder="Contoh: Paket Premium"
              class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#333333]"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="adm-pkg-sub" class="text-[12px] font-semibold text-[#3e2723]">
              Ringkasan menu
            </label>
            <input
              id="adm-pkg-sub"
              v-model="editForm.subtitle"
              type="text"
              placeholder="Contoh: Kambing guling utuh · side dish lengkap"
              class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#333333]"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="adm-pkg-price" class="text-[12px] font-semibold text-[#3e2723]">
              Harga / teks penawaran
            </label>
            <input
              id="adm-pkg-price"
              v-model="editForm.priceText"
              type="text"
              placeholder="Hubungi untuk penawaran"
              class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#333333]"
            />
          </div>

          <div class="flex items-center justify-between pt-1">
            <span class="text-[12px] font-medium text-[#3e2723]">Tampilkan di website</span>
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

          <p v-if="feedback" class="text-[12px] font-medium text-[#167841]">
            {{ feedback }}
          </p>

          <div class="flex items-center gap-2.5 pt-1">
            <button
              type="submit"
              class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[13px] font-semibold px-4 py-2.5 rounded-[10px] cursor-pointer"
            >
              Simpan perubahan
            </button>
            <button
              type="button"
              @click="handleCancel"
              class="bg-white hover:bg-[#f7f7f7] border border-[#eae3d9] text-[#3e2723] text-[13px] font-medium px-4 py-2.5 rounded-[10px] cursor-pointer"
            >
              Batal
            </button>
          </div>

          <p class="text-[11px] text-[#77716c]">
            Isi harga resmi hanya setelah dikonfirmasi oleh pengelola.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
