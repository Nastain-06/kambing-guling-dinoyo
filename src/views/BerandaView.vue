<script setup>
import { computed } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import HeroSection from '../components/HeroSection.vue'
import PackageCard from '../components/PackageCard.vue'
import GalleryCard from '../components/GalleryCard.vue'
import TestimonialCard from '../components/TestimonialCard.vue'
import ConsultationFormSection from '../components/ConsultationFormSection.vue'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import imgChefOutdoor from '../assets/figma/gallery-chef-outdoor.png'

const { visiblePackages, visibleGallery, visibleTestimonials } = useSiteStore()

const highlights = [
  { icon: '🔥', title: 'Dipanggang di lokasi', desc: 'Bara api langsung, tetap hangat saat disajikan' },
  { icon: '✅', title: 'Halal & fresh', desc: 'Kambing pilihan, disembelih sesuai syariat' },
  { icon: '🍽️', title: '30–120 porsi', desc: 'Paket keluarga sampai acara perusahaan' },
]

const homeGallery = computed(() =>
  visibleGallery.value.slice(0, 3).map((item) => ({
    ...item,
    description: item.shortHomeDesc || item.description,
  }))
)
</script>

<template>
  <div class="w-full flex flex-col">
    <!-- Hero -->
    <HeroSection
      eyebrow="CATERING PROFESIONAL UNTUK EVENT ANDA"
      title="Kambing Guling Premium untuk Event & Gathering Anda"
      description="Layanan katering kambing guling profesional untuk acara corporate, family gathering, wedding & aqiqah. Fresh, halal, dan dimasak langsung di lokasi Anda."
      primary-label="Lihat Paket Menu →"
      primary-to="/paket-menu"
      secondary-label="Konsultasi Event"
      secondary-to="/#form-konsultasi"
      :chips="['Masak langsung di lokasi', 'Halal & fresh', 'Layanan profesional']"
      :image="imgHero"
      image-alt="Kambing guling utuh dipanggang di atas bara api"
    />

    <!-- Pita keunggulan (aksen hangat) -->
    <section class="w-full bg-[#3e2723] text-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div v-for="h in highlights" :key="h.title" class="flex items-center gap-3">
          <span class="w-11 h-11 rounded-full bg-[#d4a843] text-[#3e2723] flex items-center justify-center text-[20px] shrink-0" aria-hidden="true">{{ h.icon }}</span>
          <div>
            <p class="text-[15px] font-semibold text-[#f5d58a]">{{ h.title }}</p>
            <p class="text-[13px] text-white/75">{{ h.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Menu & Paket -->
    <section class="w-full bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] flex flex-col gap-10">
        <div class="flex flex-col gap-3 max-w-[700px]">
          <span class="text-[12px] font-bold uppercase tracking-wider text-[#a05a2c]">
            MENU &amp; PAKET
          </span>
          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[40px] leading-[1.15]">
            Pilih paket yang sesuai untuk acara Anda
          </h2>
          <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
            Detail Paket dapat diakses dari kartu masing-masing untuk melihat rincian menu, porsi,
            dan kebutuhan event.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PackageCard
            v-for="pkg in visiblePackages"
            :key="pkg.id"
            :pkg="pkg"
          />
        </div>
      </div>
    </section>

    <!-- Tentang Kami -->
    <section class="w-full bg-[#fff7e8]">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 w-full">
          <div class="w-full aspect-[16/11] rounded-[24px] overflow-hidden shadow-md bg-[#1f1310]">
            <img
              :src="imgChefOutdoor"
              alt="Proses pemanggangan dan penyajian kambing guling langsung di lokasi"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col items-start gap-5">
          <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[12px] font-semibold uppercase tracking-wide px-3.5 py-1.5 rounded-full">
            TENTANG KAMI
          </span>

          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[40px] leading-[1.15]">
            Profesional, halal, dan siap mendukung acara Anda
          </h2>

          <p class="text-[15px] text-[#444444] leading-[1.65]">
            Kambing Guling Dinoyo menyediakan layanan katering yang terstruktur, mulai dari
            konsultasi menu, persiapan logistik, hingga eksekusi masak langsung di lokasi. Kami
            fokus pada kualitas bahan, kebersihan, dan pelayanan yang konsisten agar acara Anda
            berjalan lancar.
          </p>

          <div class="flex flex-wrap gap-2.5 pt-1">
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Tim profesional
            </span>
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Bahan fresh
            </span>
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Masak di lokasi
            </span>
          </div>

          <RouterLink
            to="/tentang"
            class="mt-1 text-[14px] font-semibold text-[#3e2723] hover:text-[#25d366] transition-colors inline-flex items-center gap-1"
          >
            Pelajari lebih lanjut tentang kami →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Galeri Event -->
    <section class="w-full bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] flex flex-col gap-10">
        <div class="flex flex-col gap-3 max-w-[700px]">
          <span class="text-[12px] font-bold uppercase tracking-wider text-[#a05a2c]">
            GALERI EVENT
          </span>
          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[40px] leading-[1.15]">
            Beberapa momen acara yang telah kami dukung
          </h2>
          <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
            Contoh visualisasi galeri untuk kebutuhan desain; bukan dokumentasi acara pelanggan.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <GalleryCard
            v-for="item in homeGallery"
            :key="item.id"
            :item="item"
            action-text="Lihat Galeri →"
            :show-footer-label="false"
            to="/galeri-event"
          />
        </div>
      </div>
    </section>

    <!-- Testimoni -->
    <section class="w-full bg-[#fff7e8]">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] flex flex-col gap-10">
        <div class="flex flex-col gap-3 max-w-[700px]">
          <span class="text-[12px] font-bold uppercase tracking-wider text-[#a05a2c]">
            TESTIMONI
          </span>
          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[40px] leading-[1.15]">
            Cerita dari acara yang telah kami dukung
          </h2>
          <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
            Contoh tampilan testimoni — bukan ulasan pelanggan asli.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TestimonialCard
            v-for="t in visibleTestimonials.slice(0, 3)"
            :key="t.id"
            :testimonial="t"
            variant="home"
          />
        </div>
      </div>
    </section>

    <!-- Form Konsultasi Gelap -->
    <ConsultationFormSection />
  </div>
</template>
