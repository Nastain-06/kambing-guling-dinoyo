<script setup>
import { ref, computed } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import HeroSection from '../components/HeroSection.vue'
import PackageCard from '../components/PackageCard.vue'
import ConsultationFormSection from '../components/ConsultationFormSection.vue'
import SideDishModal from '../components/SideDishModal.vue'
import FilterDropdown from '../components/FilterDropdown.vue'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import imgDetailPenyajian from '../assets/images/detail-penyajian.jpg'

const { visiblePackages } = useSiteStore()

const selectedSize = ref('Semua')
const selectedPortion = ref('Semua')
const sortBy = ref('harga-terendah')
const showSideDishModal = ref(false)

const sizeOptions = ['Semua', 'Kecil', 'Sedang', 'Besar']
const portionOptions = ['Semua', 'Kecil (30–50)', 'Sedang (50–80)', 'Besar (>80)']
const sortOptions = [
  { value: 'harga-terendah', label: 'Harga Terendah' },
  { value: 'populer', label: 'Paling Populer' },
  { value: 'nama-az', label: 'Nama A–Z' },
]

const filteredPackages = computed(() => {
  let list = [...visiblePackages.value]

  if (selectedSize.value !== 'Semua') {
    list = list.filter((p) => p.size === selectedSize.value)
  }

  if (selectedPortion.value !== 'Semua') {
    list = list.filter((p) => p.portionCategory === selectedPortion.value)
  }

  if (sortBy.value === 'harga-terendah') {
    list.sort((a, b) => (a.priceOrder || 0) - (b.priceOrder || 0))
  } else if (sortBy.value === 'populer') {
    list.sort((a, b) => (b.slug === 'paket-premium' ? 1 : 0) - (a.slug === 'paket-premium' ? 1 : 0))
  } else if (sortBy.value === 'nama-az') {
    list.sort((a, b) => a.name.localeCompare(b.name))
  }

  return list
})

function resetFilters() {
  selectedSize.value = 'Semua'
  selectedPortion.value = 'Semua'
  sortBy.value = 'harga-terendah'
}

function scrollToPackages() {
  const el = document.getElementById('daftar-paket')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="w-full flex flex-col">
    <!-- Hero Paket Menu -->
    <HeroSection
      eyebrow="MENU & PAKET"
      title="Pilih paket kambing guling yang sesuai untuk acara Anda"
      description="Kami menyiapkan beberapa paket contoh untuk membantu Anda memilih menu utama, side dish, dan layanan masak langsung sesuai kebutuhan event. Detail porsi, menu, dan kebutuhan logistik dapat dikonsultasikan lebih lanjut."
      primary-label="Lihat Semua Paket →"
      secondary-label="Konsultasi Event"
      secondary-to="/paket-menu#form-konsultasi"
      :chips="['Masak langsung di lokasi', 'Halal & fresh', 'Layanan profesional']"
      :image="imgHero"
      image-alt="Paket Kambing Guling Dinoyo"
      @primary-click="scrollToPackages"
    />

    <!-- Filter & Package Grid -->
    <section id="daftar-paket" class="w-full bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-10 sm:py-14 flex flex-col gap-8">
        <!-- Filter Controls -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <FilterDropdown
            id="filter-ukuran"
            v-model="selectedSize"
            label="Ukuran Kambing"
            :options="sizeOptions"
          />

          <FilterDropdown
            id="filter-porsi"
            v-model="selectedPortion"
            label="Jumlah Porsi"
            :options="portionOptions"
          />

          <FilterDropdown
            id="filter-urutkan"
            v-model="sortBy"
            label="Urutkan"
            :options="sortOptions"
          />
        </div>

        <!-- Filtered Packages Grid -->
        <div
          v-if="filteredPackages.length"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <PackageCard
            v-for="pkg in filteredPackages"
            :key="pkg.id"
            :pkg="pkg"
          />
        </div>

        <!-- Empty Filter State -->
        <div
          v-else
          class="bg-[#f7f7f7] border border-[#eae3d9] rounded-[20px] p-10 text-center flex flex-col items-center gap-3"
        >
          <p class="font-heading font-bold text-[#3e2723] text-[22px]">
            Tidak ada paket yang cocok dengan filter ini
          </p>
          <p class="text-[14px] text-[#555555]">
            Coba reset filter atau hubungi tim kami untuk paket kustom sesuai kebutuhan acara Anda.
          </p>
          <button
            type="button"
            @click="resetFilters"
            class="mt-2 bg-[#25d366] hover:bg-[#1ebe5c] text-white text-[14px] font-medium px-5 py-2.5 rounded-[12px] cursor-pointer"
          >
            Tampilkan Semua Paket
          </button>
        </div>
      </div>
    </section>

    <!-- Menu Pelengkap Section -->
    <section class="w-full bg-[#fff7e8]">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-14 sm:py-16 lg:py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 w-full">
          <div class="w-full aspect-[16/11] rounded-[24px] overflow-hidden shadow-md bg-[#1f1310]">
            <img
              :src="imgDetailPenyajian"
              alt="Menu pelengkap katering Kambing Guling Dinoyo — gulai, lontong, sambal kecap, dan acar"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col items-start gap-5">
          <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[12px] font-semibold uppercase tracking-wide px-3.5 py-1.5 rounded-full">
            MENU PELENGKAP
          </span>

          <h2 class="font-heading font-bold text-[#3e2723] text-[32px] sm:text-[40px] leading-[1.15]">
            Menu pelengkap untuk melengkapi acara Anda
          </h2>

          <p class="text-[15px] text-[#444444] leading-[1.65]">
            Selain paket utama, kami juga menawarkan menu pelengkap untuk menambah variasi hidangan
            dan suasana acara. Pilihan ini dapat disesuaikan dengan tema, jumlah tamu, dan
            preferensi menu Anda.
          </p>

          <div class="flex flex-wrap gap-2.5">
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Side dish
            </span>
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Minuman
            </span>
            <span class="bg-white border border-[#eae3d9] text-[#3e2723] text-[13px] font-semibold px-3.5 py-1.5 rounded-full">
              Dessert
            </span>
          </div>

          <div class="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              @click="showSideDishModal = true"
              class="bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[14px] sm:text-[15px] font-medium px-5 py-3.5 rounded-[12px] shadow-sm cursor-pointer"
            >
              Lihat Menu Pelengkap
            </button>
            <RouterLink
              to="/kontak#form-konsultasi"
              class="bg-white hover:bg-[#fff7e8] transition-colors border border-[#eae3d9] text-[#3e2723] text-[14px] sm:text-[15px] font-medium px-5 py-3.5 rounded-[12px]"
            >
              Konsultasi Menu
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Form Konsultasi Gelap -->
    <ConsultationFormSection />

    <!-- Modal Daftar Menu Pelengkap -->
    <SideDishModal :open="showSideDishModal" @close="showSideDishModal = false" />
  </div>
</template>
