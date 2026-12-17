<script setup>
import { computed } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import TestimonialCard from '../components/TestimonialCard.vue'
import GoldCtaBanner from '../components/GoldCtaBanner.vue'
import iconQuote from '../assets/figma/icon-quote.svg'

const { visibleTestimonials } = useSiteStore()
const verifiedCount = computed(
  () => visibleTestimonials.value.filter((t) => t.isExample === false).length
)

const reviewSteps = [
  { num: '1', text: 'Pelanggan memberikan feedback setelah acara selesai.' },
  { num: '2', text: 'Tim kami meninjau dan mengelompokkan ulasan berdasarkan jenis acara.' },
  { num: '3', text: 'Ulasan asli dipublikasikan di halaman ini untuk membantu calon klien memahami kualitas layanan kami.' },
]
</script>

<template>
  <div class="w-full flex flex-col bg-white">
    <!-- Terracotta Banner Header -->
    <section class="w-full bg-[#a05a2c] text-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-12 sm:py-16 lg:py-[72px] flex flex-col items-start gap-4">
        <p class="font-mono-label text-[14px] sm:text-[16px] text-white/90 tracking-wide">
          Kambing Guling Dinoyo
        </p>

        <h1 class="font-heading font-normal text-white text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.1]">
          Testimoni
        </h1>

        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-[13px] text-white/85">
          <RouterLink to="/" class="hover:text-white underline-offset-4 hover:underline">
            Beranda
          </RouterLink>
          <span>&gt;</span>
          <span class="font-medium text-white">Testimoni</span>
        </nav>

        <p class="font-heading font-bold text-white text-[24px] sm:text-[30px] pt-2">
          Kepercayaan Anda, Motivasi Kami
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="w-full bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-12 sm:py-16 flex flex-col gap-10">
        <!-- Intro -->
        <div class="flex flex-col items-start gap-3">
          <span class="bg-[#fff7e8] text-[#3e2723] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
            TENTANG TESTIMONI
          </span>
          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[42px] leading-[1.15]">
            Ruang untuk cerita pelanggan
          </h2>
          <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6] max-w-[780px]">
            Halaman ini menampilkan contoh tata letak ulasan, bukan umpan balik pelanggan asli.
            Ganti konten contoh dengan ulasan berizin sebelum website dipublikasikan.
          </p>
        </div>

        <!-- Example Reviews Subheading + Cards -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <span class="text-[12px] font-bold uppercase tracking-wider text-[#25d366]">
              CONTOH TAMPILAN ULASAN
            </span>
            <h3 class="font-heading font-bold text-[#3e2723] text-[26px] sm:text-[32px] leading-[1.2]">
              Contoh tampilan ulasan — bukan ulasan pelanggan asli
            </h3>
            <p class="text-[14px] text-[#555555] leading-[1.6] max-w-[880px]">
              Kami menampilkan contoh struktur review untuk memberikan gambaran bagaimana feedback
              akan ditampilkan di halaman ini. Saat pelanggan mulai memberikan ulasan, konten asli
              akan menggantikan placeholder ini.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard
              v-for="item in visibleTestimonials"
              :key="item.id"
              :testimonial="item"
              variant="page"
            />
          </div>
        </div>

        <!-- Belum Ada Ulasan Asli (PENDING) Card -->
        <div class="bg-[#f7f7f7] border border-[#eae3d9] rounded-[24px] p-6 sm:p-8 flex flex-col gap-6">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="flex flex-col gap-1.5">
              <h3 class="font-heading font-bold text-[#3e2723] text-[24px] sm:text-[28px]">
                {{ verifiedCount > 0 ? `${verifiedCount} ulasan pelanggan telah dipublikasikan` : 'Belum ada ulasan asli' }}
              </h3>
              <p class="text-[14px] text-[#555555] leading-[1.6]">
                {{
                  verifiedCount > 0
                    ? 'Ulasan terverifikasi yang ditambahkan melalui Panel Admin sudah tampil pada daftar di atas.'
                    : 'Saat ini halaman ini menampilkan contoh tampilan ulasan. Setelah pelanggan memberikan feedback, ulasan asli akan ditampilkan di sini.'
                }}
              </p>
            </div>

            <span
              class="text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shrink-0 border"
              :class="
                verifiedCount > 0
                  ? 'bg-[#eaf9ef] border-[#25d366]/40 text-[#167841]'
                  : 'bg-white border-[#eae3d9] text-[#3e2723]'
              "
            >
              {{ verifiedCount > 0 ? `TERVERIFIKASI (${verifiedCount})` : 'PENDING' }}
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <!-- Quote Illustration Box -->
            <div class="md:col-span-4 bg-white border border-[#eae3d9] rounded-[18px] min-h-[168px] flex items-center justify-center p-6">
              <div class="w-14 h-14 rounded-full bg-[#fff7e8] flex items-center justify-center">
                <img :src="iconQuote" alt="" class="w-6 h-6" />
              </div>
            </div>

            <!-- 3-Step Verification Flow -->
            <div class="md:col-span-8 flex flex-col gap-4">
              <p class="text-[14px] sm:text-[15px] text-[#444444] leading-[1.6]">
                Kami mengumpulkan feedback dari pelanggan setelah acara selesai untuk memastikan
                ulasan yang ditampilkan adalah asli dan bermanfaat bagi calon klien.
              </p>

              <ol class="flex flex-col gap-3">
                <li
                  v-for="step in reviewSteps"
                  :key="step.num"
                  class="flex items-start gap-3 text-[14px] text-[#333333] font-medium"
                >
                  <span class="w-6 h-6 rounded-full bg-[#25d366] text-white text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {{ step.num }}
                  </span>
                  <span>{{ step.text }}</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gold CTA Banner -->
    <GoldCtaBanner
      title="Butuh paket kustom untuk event skala besar?"
      description=""
      button-label="Konsultasi Gratis via WhatsApp"
      :light-text="true"
    />
  </div>
</template>
