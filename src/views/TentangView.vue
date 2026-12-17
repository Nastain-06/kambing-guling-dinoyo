<script setup>
import HeroSection from '../components/HeroSection.vue'
import GoldCtaBanner from '../components/GoldCtaBanner.vue'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import iconLeaf from '../assets/figma/icon-leaf.svg'
import iconFlame from '../assets/figma/icon-flame.svg'
import iconHandshake from '../assets/figma/icon-handshake.svg'

const pillars = [
  {
    icon: iconLeaf,
    title: 'Kualitas bahan',
    description:
      'Bahan fresh dan kebersihan menjadi fokus dalam persiapan hidangan untuk acara Anda.',
  },
  {
    icon: iconFlame,
    title: 'Masak di lokasi',
    description:
      'Eksekusi kambing guling langsung di lokasi acara, dengan persiapan logistik yang terstruktur.',
  },
  {
    icon: iconHandshake,
    title: 'Pelayanan konsisten',
    description:
      'Konsultasi menu hingga pelaksanaan acara ditangani dengan layanan yang profesional.',
  },
]

const workflowSteps = [
  {
    num: '1',
    title: 'Konsultasi menu',
    description: 'Diskusikan jenis acara, pilihan paket, dan kebutuhan tamu Anda.',
  },
  {
    num: '2',
    title: 'Persiapan logistik',
    description: 'Koordinasikan jadwal, lokasi, dan kebutuhan pelaksanaan acara.',
  },
  {
    num: '3',
    title: 'Masak langsung di lokasi',
    description: 'Tim menyiapkan dan memasak hidangan di lokasi acara Anda.',
  },
]
</script>

<template>
  <div class="w-full flex flex-col">
    <!-- Hero Tentang -->
    <HeroSection
      eyebrow="TENTANG KAMI"
      title="Profesional, halal, dan siap mendukung acara Anda"
      description="Kambing Guling Dinoyo menyediakan layanan katering yang terstruktur, mulai dari konsultasi menu, persiapan logistik, hingga eksekusi masak langsung di lokasi. Kami fokus pada kualitas bahan, kebersihan, dan pelayanan yang konsisten agar acara Anda berjalan lancar."
      primary-label="Konsultasi Event"
      primary-to="/kontak#form-konsultasi"
      :chips="['Tim profesional', 'Bahan fresh', 'Masak di lokasi']"
      :chips-above-cta="true"
      :show-whats-app-overlay="false"
      :image="imgHero"
      image-alt="Kambing Guling Dinoyo disiapkan profesional"
    />

    <!-- Visi & Tujuan Layanan -->
    <section class="w-full bg-[#f7f7f7]">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] flex flex-col gap-8">
        <div class="flex flex-col gap-2.5">
          <span class="text-[12px] font-bold uppercase tracking-wider text-[#25d366]">
            VISI &amp; TUJUAN LAYANAN
          </span>
          <h2 class="font-heading font-bold text-[#3e2723] text-[30px] sm:text-[38px] leading-[1.15]">
            Mendukung acara Anda, dari menu hingga penyajian
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white border border-[#eae3d9] rounded-[20px] p-6 sm:p-8 flex flex-col gap-3">
            <h3 class="font-heading font-bold text-[#3e2723] text-[24px]">
              Visi layanan
            </h3>
            <p class="text-[15px] text-[#444444] leading-[1.65]">
              Menghadirkan layanan katering kambing guling yang profesional, dengan fokus pada
              kualitas bahan, kebersihan, dan pelayanan yang konsisten.
            </p>
          </div>

          <div class="bg-white border border-[#eae3d9] rounded-[20px] p-6 sm:p-8 flex flex-col gap-3">
            <h3 class="font-heading font-bold text-[#3e2723] text-[24px]">
              Tujuan kami
            </h3>
            <p class="text-[15px] text-[#444444] leading-[1.65]">
              Membantu Anda menentukan menu dan kebutuhan logistik agar acara corporate, family
              gathering, wedding &amp; aqiqah berjalan lancar.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Layanan Terstruktur -->
    <section class="w-full bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] flex flex-col gap-8">
        <h2 class="font-heading font-bold text-[#3e2723] text-[30px] sm:text-[38px] leading-[1.15]">
          Layanan yang terstruktur untuk setiap acara
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article
            v-for="pillar in pillars"
            :key="pillar.title"
            class="bg-white border border-[#eae3d9] rounded-[20px] p-6 sm:p-7 flex flex-col items-start gap-4"
          >
            <div class="w-11 h-11 rounded-full bg-[#fff7e8] flex items-center justify-center shrink-0">
              <img :src="pillar.icon" alt="" class="w-5 h-5" />
            </div>
            <h3 class="font-heading font-bold text-[#3e2723] text-[22px]">
              {{ pillar.title }}
            </h3>
            <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
              {{ pillar.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Untuk Acara Anda (Steps) -->
    <section class="w-full bg-[#f7f7f7]">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div class="lg:col-span-6 flex flex-col items-start gap-4">
          <span class="bg-[#fff7e8] text-[#3e2723] text-[12px] font-semibold uppercase tracking-wide px-3.5 py-1.5 rounded-full">
            UNTUK ACARA ANDA
          </span>
          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[40px] leading-[1.15]">
            Satu layanan, beragam momen kebersamaan
          </h2>
          <p class="text-[15px] text-[#444444] leading-[1.65] max-w-[520px]">
            Layanan katering untuk acara corporate, family gathering, wedding &amp; aqiqah,
            disiapkan langsung di lokasi Anda.
          </p>

          <div class="flex flex-wrap gap-2.5 pt-2">
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Corporate
            </span>
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Family gathering
            </span>
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Wedding &amp; aqiqah
            </span>
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col gap-6">
          <div
            v-for="step in workflowSteps"
            :key="step.num"
            class="flex items-start gap-4"
          >
            <div class="w-8 h-8 rounded-full bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] font-bold text-[14px] flex items-center justify-center shrink-0 mt-0.5">
              {{ step.num }}
            </div>
            <div class="flex flex-col gap-1">
              <h3 class="font-heading font-bold text-[#3e2723] text-[22px] leading-[1.2]">
                {{ step.title }}
              </h3>
              <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
                {{ step.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gold CTA Banner -->
    <GoldCtaBanner
      title="Butuh konsultasi untuk acara Anda?"
      description="Tim kami siap membantu Anda menentukan paket, menu, dan detail logistik agar acara berjalan lancar."
      button-label="Konsultasi via WhatsApp"
    />
  </div>
</template>
