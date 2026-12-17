<script setup>
import { computed, reactive, ref } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import iconSave from '../assets/figma/icon-save.svg'
import iconMessageCircle from '../assets/figma/icon-message-circle.svg'

const { state, updateContact } = useSiteStore()

const draft = reactive({
  whatsapp: state.contact.whatsapp,
  email: state.contact.email,
  address: state.contact.address,
})

const savedNotice = ref('')

const previewWa = computed(() => draft.whatsapp.trim() || 'Kontak belum diisi')
const previewEmail = computed(() => draft.email.trim() || 'Kontak belum diisi')
const previewAddress = computed(() => draft.address.trim() || 'Alamat belum diisi')
const hasValidWa = computed(() => draft.whatsapp.replace(/[^\d]/g, '').length >= 8)

function handleSave() {
  updateContact({
    whatsapp: draft.whatsapp.trim(),
    email: draft.email.trim(),
    address: draft.address.trim(),
  })
  savedNotice.value = 'Informasi kontak berhasil disimpan dan diperbarui di website!'
  setTimeout(() => {
    savedNotice.value = ''
  }, 4000)
}

function handleReset() {
  draft.whatsapp = state.contact.whatsapp
  draft.email = state.contact.email
  draft.address = state.contact.address
  savedNotice.value = ''
}
</script>

<template>
  <section
    id="admin-kontak"
    class="bg-white border border-[#eae3d9] rounded-[20px] p-5 sm:p-7 flex flex-col gap-6"
  >
    <div class="flex flex-col gap-1">
      <h2 class="font-heading font-bold text-[#3e2723] text-[22px] sm:text-[26px] leading-[1.2]">
        Kelola Kontak &amp; Nomor WA
      </h2>
      <p class="text-[13px] text-[#77716c]">
        Perbarui kontak untuk halaman Kontak dan tombol konsultasi.
      </p>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <!-- Form Column -->
      <form @submit.prevent="handleSave" class="xl:col-span-8 flex flex-col gap-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label for="adm-wa" class="text-[12px] font-semibold text-[#3e2723]">
              Nomor WhatsApp
            </label>
            <input
              id="adm-wa"
              v-model="draft.whatsapp"
              type="text"
              placeholder="Kontak belum diisi"
              class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#333333]"
            />
            <span class="text-[11px] text-[#77716c]">
              Gunakan format 62… tanpa tanda + atau spasi.
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="adm-email" class="text-[12px] font-semibold text-[#3e2723]">
              Email
            </label>
            <input
              id="adm-email"
              v-model="draft.email"
              type="email"
              placeholder="Kontak belum diisi"
              class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#333333]"
            />
            <span class="text-[11px] text-[#77716c]">
              Masukkan email resmi usaha.
            </span>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="adm-address" class="text-[12px] font-semibold text-[#3e2723]">
            Alamat / lokasi
          </label>
          <textarea
            id="adm-address"
            v-model="draft.address"
            rows="3"
            placeholder="Alamat belum diisi"
            class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#333333] resize-y"
          />
        </div>

        <p v-if="savedNotice" class="text-[12px] font-medium text-[#167841]">
          {{ savedNotice }}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[13px] font-semibold px-4 py-2.5 rounded-[10px] flex items-center gap-2 cursor-pointer"
          >
            <img :src="iconSave" alt="" class="w-4 h-4 shrink-0" />
            <span>Simpan kontak</span>
          </button>
          <button
            type="button"
            @click="handleReset"
            class="bg-white hover:bg-[#f7f7f7] border border-[#eae3d9] text-[#3e2723] text-[13px] font-medium px-4 py-2.5 rounded-[10px] cursor-pointer"
          >
            Batalkan
          </button>
        </div>
      </form>

      <!-- Live Website Preview Card -->
      <aside class="xl:col-span-4 bg-[#fff7e8] border border-[#eae3d9] rounded-[16px] p-5 flex flex-col gap-3.5">
        <span class="text-[10px] font-bold uppercase tracking-wider text-[#a67e24]">
          PRATINJAU DI WEBSITE
        </span>

        <h3 class="font-heading font-bold text-[#3e2723] text-[22px] leading-[1.2]">
          Hubungi kami
        </h3>

        <div class="flex flex-col gap-1.5 text-[12px] text-[#3e2723] leading-[1.5]">
          <p><span class="font-medium">WhatsApp:</span> {{ previewWa }}</p>
          <p><span class="font-medium">Email:</span> {{ previewEmail }}</p>
          <p><span class="font-medium">Lokasi:</span> {{ previewAddress }}</p>
        </div>

        <button
          type="button"
          :disabled="!hasValidWa"
          class="mt-1 w-full py-2.5 px-4 rounded-[10px] text-[12px] font-semibold flex items-center justify-center gap-2 transition-colors"
          :class="
            hasValidWa
              ? 'bg-[#25d366] text-white cursor-pointer'
              : 'bg-[#eae3d9] text-[#77716c] cursor-not-allowed'
          "
        >
          <img
            :src="iconMessageCircle"
            alt=""
            class="w-4 h-4 shrink-0"
            :class="hasValidWa ? 'brightness-0 invert' : 'opacity-70'"
          />
          <span>Konsultasi via WhatsApp</span>
        </button>

        <p class="text-[11px] text-[#77716c] leading-[1.45]">
          {{
            hasValidWa
              ? 'Nomor WA aktif — tombol konsultasi siap mengarahkan ke WhatsApp.'
              : 'Lengkapi nomor WA resmi agar tombol konsultasi dapat digunakan.'
          }}
        </p>
      </aside>
    </div>
  </section>
</template>
