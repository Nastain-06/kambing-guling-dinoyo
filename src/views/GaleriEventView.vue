<script setup>
import { ref, computed } from 'vue'
import { useSiteStore } from '../composables/useSiteStore'
import GalleryCard from '../components/GalleryCard.vue'
import GalleryDetailModal from '../components/GalleryDetailModal.vue'
import GoldCtaBanner from '../components/GoldCtaBanner.vue'

const { visibleGallery } = useSiteStore()

const categories = [
  'Semua',
  'Corporate',
  'Family Gathering',
  'Wedding & Aqiqah',
  'Detail Penataan',
]

const activeCategory = ref('Semua')
const selectedGalleryItem = ref(null)

const filteredGallery = computed(() => {
  if (activeCategory.value === 'Semua') return visibleGallery.value
  return visibleGallery.value.filter((item) => item.category === activeCategory.value)
})
</script>

<template>
  <div class="w-full flex flex-col">
    <!-- Top Header Section -->
    <section class="w-full bg-[#fff7e8] border-b border-[#eae3d9]/60">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-12 sm:py-16 flex flex-col items-start gap-4">
        <span class="bg-[#fff7e8] text-[#3e2723] text-[12px] font-semibold uppercase tracking-wide px-3.5 py-1.5 rounded-full">
          GALERI EVENT
        </span>

        <h1 class="font-heading font-bold text-[#3e2723] text-[36px] sm:text-[48px] leading-[1.12] max-w-[780px]">
          Galeri Event — Contoh Penataan &amp; Visualisasi Menu
        </h1>

        <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6] max-w-[680px]">
          Berikut adalah contoh visualisasi galeri acara, penataan menu, dan suasana event yang
          dapat kami dukung. Semua keterangan di bawah ini bersifat ilustratif dan bukan merupakan
          acara pelanggan nyata.
        </p>

        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-[13px] pt-1">
          <RouterLink to="/" class="text-[#77716c] hover:text-[#3e2723]">Beranda</RouterLink>
          <span class="text-[#77716c]">&gt;</span>
          <span class="text-[#3e2723] font-semibold">Galeri Event</span>
        </nav>
      </div>
    </section>

    <!-- Category Filters & Grid -->
    <section class="w-full bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-10 sm:py-14 flex flex-col gap-8">
        <!-- Category Pills -->
        <div class="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter kategori galeri">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat"
            @click="activeCategory = cat"
            class="px-4 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-colors cursor-pointer"
            :class="
              activeCategory === cat
                ? 'bg-[#25d366] text-white shadow-sm'
                : 'bg-white border border-[#eae3d9] text-[#3e2723] hover:bg-[#fff7e8]'
            "
          >
            {{ cat }}
          </button>
        </div>

        <!-- Gallery Grid -->
        <div
          v-if="filteredGallery.length"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <GalleryCard
            v-for="item in filteredGallery"
            :key="item.id"
            :item="item"
            action-text="Lihat Detail →"
            footer-label="Contoh visualisasi"
            @select="selectedGalleryItem = $event"
          />
        </div>

        <div
          v-else
          class="bg-[#f7f7f7] border border-[#eae3d9] rounded-[20px] p-10 text-center flex flex-col items-center gap-3"
        >
          <p class="font-heading font-bold text-[#3e2723] text-[22px]">
            Belum ada dokumentasi untuk kategori ini
          </p>
          <button
            type="button"
            @click="activeCategory = 'Semua'"
            class="bg-[#25d366] text-white text-[14px] font-medium px-5 py-2.5 rounded-[12px] cursor-pointer"
          >
            Tampilkan Semua Galeri
          </button>
        </div>
      </div>
    </section>

    <!-- Gold CTA Banner -->
    <GoldCtaBanner
      title="Butuh paket kustom untuk event skala besar?"
      description="Tim kami siap membantu Anda menentukan paket, menu, dan detail logistik agar acara berjalan lancar."
      button-label="Konsultasi Gratis via WhatsApp"
      :light-text="true"
    />

    <!-- Detail Modal -->
    <GalleryDetailModal
      :item="selectedGalleryItem"
      @close="selectedGalleryItem = null"
    />
  </div>
</template>
