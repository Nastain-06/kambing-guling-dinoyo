<script setup>
import { reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSiteStore, parsePrice, formatRupiah } from '../composables/useSiteStore'
import HeroSection from '../components/HeroSection.vue'
import OrderEstimate from '../components/OrderEstimate.vue'
import ConsultationSuccessModal from '../components/ConsultationSuccessModal.vue'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import iconCheck from '../assets/figma/icon-check.svg'

const route = useRoute()
const { submitConsultation, getPackageBySlug } = useSiteStore()

const form = reactive({
  nama: '',
  email: '',
  whatsapp: '',
  pesan: '',
  paket: '',
  jumlahPaket: 1,
})

watch(
  () => [route.query.paket, route.query.jumlah],
  ([paket, jumlah]) => {
    if (typeof paket === 'string' && paket) form.paket = paket
    const n = Number(jumlah)
    if (Number.isInteger(n) && n >= 1 && n <= 20) form.jumlahPaket = n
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

const guidelines = [
  'Gunakan nama lengkap agar respons kami lebih akurat.',
  'Masukkan email aktif untuk menerima informasi lanjutan.',
  'Jika memungkinkan, tambahkan nomor WhatsApp untuk komunikasi lebih cepat.',
  'Jelaskan kebutuhan acara Anda agar tim kami dapat memberikan rekomendasi paket yang tepat.',
]

const processSteps = [
  {
    num: '1',
    title: 'Kirim pesan',
    desc: 'Isi formulir dengan data yang lengkap.',
  },
  {
    num: '2',
    title: 'Tim kami meninjau',
    desc: 'Kami memeriksa kebutuhan acara, paket, dan detail logistik.',
  },
  {
    num: '3',
    title: 'Kami kirim informasi',
    desc: 'Kami akan memberikan rekomendasi paket, estimasi, dan langkah selanjutnya.',
  },
]

const faqs = ref([
  {
    q: 'Apakah konsultasi ini gratis?',
    a: 'Ya. Formulir ini digunakan untuk konsultasi awal dan tidak mengikat ke pemesanan.',
    open: true,
  },
  {
    q: 'Data apa yang perlu disiapkan?',
    a: 'Siapkan jenis acara, perkiraan tamu, tanggal, dan preferensi menu agar respons kami lebih akurat.',
    open: true,
  },
  {
    q: 'Bagaimana jika saya ingin paket kustom?',
    a: 'Tentukan kebutuhan Anda di kolom pesan. Tim kami akan membantu menyesuaikan paket dan menu sesuai kebutuhan acara.',
    open: true,
  },
])

function scrollToForm() {
  const el = document.getElementById('form-konsultasi')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function handleSubmit() {
  if (!form.nama.trim() || !form.email.trim() || !form.pesan.trim()) {
    errorMsg.value = 'Mohon lengkapi Nama, Email, dan Pesan kebutuhan acara Anda terlebih dahulu.'
    return
  }

  errorMsg.value = ''
  lastSender.value = form.nama.trim()
  submitConsultation({
    nama: form.nama.trim(),
    email: form.email.trim(),
    whatsapp: form.whatsapp.trim(),
    pesan: form.pesan.trim(),
    ...buildOrderInfo(),
    source: 'Halaman Kontak',
  })

  showSuccessModal.value = true
  form.nama = ''
  form.email = ''
  form.whatsapp = ''
  form.pesan = ''
  form.paket = ''
  form.jumlahPaket = 1
}
</script>

<template>
  <div class="w-full flex flex-col">
    <!-- Hero Kontak -->
    <HeroSection
      eyebrow="HUBUNGI KAMI"
      title="Pemesanan Mudah, Pelayanan Cepat"
      description="Hubungi tim kami untuk informasi paket, harga, dan kebutuhan acara. Kami siap membantu Anda menentukan menu, estimasi tamu, dan detail logistik agar acara berjalan lancar."
      primary-label="Kirim Konsultasi"
      secondary-label="Lihat Paket Menu"
      secondary-to="/paket-menu"
      :chips="['Konsultasi gratis', 'Respon cepat', 'Customizable']"
      :image="imgHero"
      image-alt="Layanan katering Kambing Guling Dinoyo"
      @primary-click="scrollToForm"
    />

    <!-- Kirim Pesan & Proses Konsultasi -->
    <section id="form-konsultasi" class="w-full bg-[#fff7e8] border-t border-[#eae3d9]/60">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Left Column: Kirim Pesan + Form + Panduan -->
        <div class="lg:col-span-6 flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <h2 class="font-heading font-bold text-[#3e2723] text-[34px] sm:text-[40px] leading-[1.15]">
              Kirim Pesan
            </h2>
            <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
              Isi formulir di bawah untuk konsultasi paket, menu, jadwal, atau detail logistik acara
              Anda. Kami akan merespons dengan informasi yang relevan.
            </p>
          </div>

          <!-- Form Card -->
          <div class="bg-white border border-[#eae3d9] rounded-[24px] p-6 sm:p-8 shadow-sm">
            <h3 class="font-heading font-bold text-[#3e2723] text-[24px] mb-5">
              Form Konsultasi
            </h3>

            <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                  <label for="kontak-nama" class="text-[13px] font-semibold text-[#3e2723]">
                    Nama
                  </label>
                  <input
                    id="kontak-nama"
                    v-model="form.nama"
                    type="text"
                    placeholder="Nama lengkap Anda"
                    class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333]"
                  />
                </div>

                <div class="flex flex-col gap-1.5">
                  <label for="kontak-email" class="text-[13px] font-semibold text-[#3e2723]">
                    Email
                  </label>
                  <input
                    id="kontak-email"
                    v-model="form.email"
                    type="email"
                    placeholder="email@contoh.com"
                    class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333]"
                  />
                </div>
              </div>

              <div class="flex flex-col gap-1.5">
                <label for="kontak-wa" class="text-[13px] font-semibold text-[#3e2723]">
                  Nomor WhatsApp (opsional)
                </label>
                <input
                  id="kontak-wa"
                  v-model="form.whatsapp"
                  type="tel"
                  placeholder="Contoh: 0812 3456 7890"
                  class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333]"
                />
              </div>

              <OrderEstimate
                v-model:slug="form.paket"
                v-model:qty="form.jumlahPaket"
                id-prefix="kontak"
              />

              <div class="flex flex-col gap-1.5">
                <label for="kontak-pesan" class="text-[13px] font-semibold text-[#3e2723]">
                  Pesan
                </label>
                <textarea
                  id="kontak-pesan"
                  v-model="form.pesan"
                  rows="4"
                  placeholder="Ceritakan jenis acara, perkiraan tamu, tanggal, dan kebutuhan menu Anda..."
                  class="w-full bg-[#f7f7f7] border border-[#eae3d9] focus:border-[#25d366] focus:bg-white focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333] resize-y"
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

              <p class="text-[12px] text-[#828282]">
                Data yang dikirimkan akan diproses oleh tim konsultasi untuk memberikan informasi
                yang relevan.
              </p>
            </form>
          </div>

          <!-- Panduan Pengisian -->
          <div class="bg-[#fff7e8] border border-[#eae3d9] rounded-[20px] p-6 flex flex-col gap-3.5">
            <h3 class="font-heading font-bold text-[#3e2723] text-[22px]">
              Panduan pengisian
            </h3>
            <ul class="flex flex-col gap-2.5">
              <li
                v-for="guide in guidelines"
                :key="guide"
                class="flex items-start gap-2.5 text-[14px] text-[#3e2723] leading-[1.5]"
              >
                <img :src="iconCheck" alt="" class="w-4 h-4 mt-1 shrink-0" />
                <span>{{ guide }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right Column: Proses Konsultasi + FAQ -->
        <div class="lg:col-span-6 flex flex-col gap-6 lg:pt-2">
          <!-- Proses Konsultasi -->
          <div class="bg-white border border-[#eae3d9] rounded-[24px] p-6 sm:p-8 flex flex-col gap-5">
            <h3 class="font-heading font-bold text-[#3e2723] text-[26px]">
              Proses Konsultasi
            </h3>

            <ol class="flex flex-col gap-4">
              <li
                v-for="step in processSteps"
                :key="step.num"
                class="flex items-start gap-3.5"
              >
                <span class="w-7 h-7 rounded-full bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] text-[13px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {{ step.num }}
                </span>
                <div class="flex flex-col gap-0.5">
                  <p class="text-[15px] font-semibold text-[#3e2723]">
                    {{ step.title }}
                  </p>
                  <p class="text-[14px] text-[#555555] leading-[1.55]">
                    {{ step.desc }}
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <!-- FAQ Konsultasi -->
          <div class="bg-white border border-[#eae3d9] rounded-[24px] p-6 sm:p-8 flex flex-col gap-4">
            <h3 class="font-heading font-bold text-[#3e2723] text-[26px]">
              FAQ Konsultasi
            </h3>

            <div class="flex flex-col gap-3">
              <div
                v-for="(faq, idx) in faqs"
                :key="faq.q"
                class="bg-[#f7f7f7] border border-[#eae3d9] rounded-[16px] overflow-hidden"
              >
                <button
                  type="button"
                  @click="faqs[idx].open = !faqs[idx].open"
                  class="w-full p-4 sm:p-5 text-left grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start cursor-pointer hover:bg-[#fff7e8]/60 transition-colors"
                >
                  <span class="sm:col-span-5 text-[14px] font-semibold text-[#3e2723] leading-[1.45]">
                    {{ faq.q }}
                  </span>
                  <span
                    v-if="faq.open"
                    class="sm:col-span-7 text-[13px] sm:text-[14px] text-[#555555] leading-[1.55]"
                  >
                    {{ faq.a }}
                  </span>
                  <span
                    v-else
                    class="sm:col-span-7 text-[12px] text-[#77716c] italic"
                  >
                    Klik untuk melihat jawaban →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Success Modal ("Pesan terkirim") -->
    <ConsultationSuccessModal
      :open="showSuccessModal"
      :sender-name="lastSender"
      @close="showSuccessModal = false"
    />
  </div>
</template>
