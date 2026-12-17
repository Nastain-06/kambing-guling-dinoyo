<script setup>
import { reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSiteStore, parsePrice, formatRupiah } from '../composables/useSiteStore'
import ConsultationSuccessModal from './ConsultationSuccessModal.vue'
import OrderEstimate from './OrderEstimate.vue'

const route = useRoute()
const { submitConsultation, getPackageBySlug } = useSiteStore()

const form = reactive({
  nama: '',
  email: '',
  tanggal: '',
  estimasiTamu: '',
  pesan: '',
  paket: '',
  jumlahPaket: 1,
})

watch(
  () => route.query.paket,
  (val) => {
    if (typeof val === 'string' && val) form.paket = val
  },
  { immediate: true }
)

function buildOrderInfo() {
  if (!form.paket) return {}
  const pkg = getPackageBySlug(form.paket)
  const unit = parsePrice(pkg.priceText)
  return {
    paket: pkg.name,
    jumlahPaket: form.jumlahPaket,
    hargaPaket: pkg.priceText,
    totalEstimasi: unit ? formatRupiah(unit * form.jumlahPaket) : 'Hubungi untuk penawaran',
  }
}

const errorMsg = ref('')
const showSuccessModal = ref(false)
const lastSender = ref('')

function handleSubmit() {
  if (!form.nama.trim() || !form.email.trim() || !form.pesan.trim()) {
    errorMsg.value = 'Mohon lengkapi minimal Nama, Email, dan Pesan kebutuhan acara Anda.'
    return
  }

  errorMsg.value = ''
  lastSender.value = form.nama.trim()
  submitConsultation({
    nama: form.nama.trim(),
    email: form.email.trim(),
    tanggal: form.tanggal,
    estimasiTamu: form.estimasiTamu.trim(),
    pesan: form.pesan.trim(),
    ...buildOrderInfo(),
    source: 'Form Konsultasi Section',
  })

  showSuccessModal.value = true
  form.nama = ''
  form.email = ''
  form.tanggal = ''
  form.estimasiTamu = ''
  form.pesan = ''
  form.paket = ''
  form.jumlahPaket = 1
}
</script>

<template>
  <section id="form-konsultasi" class="w-full bg-[#3e2723]">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[80px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left Copy -->
      <div class="lg:col-span-5 flex flex-col items-start gap-5">
        <h2 class="font-heading font-bold text-white text-[34px] sm:text-[42px] leading-[1.15]">
          Butuh konsultasi untuk acara Anda?
        </h2>

        <p class="text-[15px] text-white/80 leading-[1.6] max-w-[460px]">
          Tim kami siap membantu Anda menentukan paket, menu, dan detail logistik agar acara berjalan
          lancar.
        </p>

        <div class="flex flex-wrap gap-2.5">
          <span class="bg-white/10 border border-white/15 text-white text-[13px] font-medium px-3.5 py-1.5 rounded-full">
            Konsultasi gratis
          </span>
          <span class="bg-white/10 border border-white/15 text-white text-[13px] font-medium px-3.5 py-1.5 rounded-full">
            Respon cepat
          </span>
          <span class="bg-white/10 border border-white/15 text-white text-[13px] font-medium px-3.5 py-1.5 rounded-full">
            Customizable
          </span>
        </div>

        <div class="flex flex-wrap gap-3 pt-2">
          <RouterLink
            to="/kontak"
            class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[14px] sm:text-[15px] font-medium px-5 py-3 rounded-[12px]"
          >
            Konsultasi Sekarang
          </RouterLink>
          <RouterLink
            to="/paket-menu"
            class="bg-white hover:bg-[#fff7e8] transition-colors text-[#3e2723] text-[14px] sm:text-[15px] font-medium px-5 py-3 rounded-[12px]"
          >
            Lihat Paket Menu
          </RouterLink>
        </div>
      </div>

      <!-- Right White Form Card -->
      <div class="lg:col-span-7 bg-white rounded-[24px] p-6 sm:p-8 shadow-xl">
        <h3 class="font-heading font-bold text-[#3e2723] text-[24px] sm:text-[26px] mb-5">
          Form Konsultasi
        </h3>

        <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="flex flex-col gap-1.5">
              <label for="sec-nama" class="text-[13px] font-semibold text-[#3e2723]">
                Nama
              </label>
              <input
                id="sec-nama"
                v-model="form.nama"
                type="text"
                placeholder="Nama Anda"
                class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333] transition-colors"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label for="sec-email" class="text-[13px] font-semibold text-[#3e2723]">
                Email
              </label>
              <input
                id="sec-email"
                v-model="form.email"
                type="email"
                placeholder="email@example.com"
                class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333] transition-colors"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="flex flex-col gap-1.5">
              <label for="sec-tanggal" class="text-[13px] font-semibold text-[#3e2723]">
                Tanggal Acara
              </label>
              <input
                id="sec-tanggal"
                v-model="form.tanggal"
                type="date"
                class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333] transition-colors"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label for="sec-tamu" class="text-[13px] font-semibold text-[#3e2723]">
                Estimasi Tamu
              </label>
              <input
                id="sec-tamu"
                v-model="form.estimasiTamu"
                type="text"
                placeholder="Contoh: 50–100 tamu"
                class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333] transition-colors"
              />
            </div>
          </div>

          <OrderEstimate
            v-model:slug="form.paket"
            v-model:qty="form.jumlahPaket"
            id-prefix="sec"
          />

          <div class="flex flex-col gap-1.5">
            <label for="sec-pesan" class="text-[13px] font-semibold text-[#3e2723]">
              Pesan
            </label>
            <textarea
              id="sec-pesan"
              v-model="form.pesan"
              rows="4"
              placeholder="Ceritakan jenis acara, lokasi, dan kebutuhan menu Anda..."
              class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333] resize-y transition-colors"
            />
          </div>

          <p
            v-if="errorMsg"
            class="text-[13px] font-medium text-[#aa4439] bg-[#aa4439]/10 px-3.5 py-2.5 rounded-[10px]"
          >
            {{ errorMsg }}
          </p>

          <button
            type="submit"
            class="w-full bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[15px] font-semibold py-3.5 rounded-[12px] shadow-sm cursor-pointer"
          >
            Kirim Konsultasi
          </button>

          <p class="text-[12px] text-[#828282] text-center sm:text-left">
            Contoh form — data yang dikirimkan akan diproses oleh tim konsultasi.
          </p>
        </form>
      </div>
    </div>

    <ConsultationSuccessModal
      :open="showSuccessModal"
      :sender-name="lastSender"
      @close="showSuccessModal = false"
    />
  </section>
</template>
