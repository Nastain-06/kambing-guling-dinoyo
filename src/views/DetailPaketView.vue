<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import GoldCtaBanner from '../components/GoldCtaBanner.vue'
import iconCheck from '../assets/figma/icon-check.svg'
import iconWhatsapp from '../assets/figma/icon-whatsapp.png'

const route = useRoute()
const router = useRouter()
const { getPackageBySlug, buildWhatsAppUrl } = useSiteStore()

const pkg = computed(() => getPackageBySlug(route.params.slug))

const prepChecklist = [
  'Jenis acara dan tanggal pelaksanaan',
  'Perkiraan jumlah tamu',
  'Lokasi dan area masak yang tersedia',
  'Preferensi menu dan kebutuhan khusus',
]

function handleConsultPackage() {
  const url = buildWhatsAppUrl(
    `Halo Kambing Guling Dinoyo, saya ingin konsultasi mengenai ${pkg.value.name}.`
  )
  if (url) {
    window.open(url, '_blank', 'noopener')
  } else {
    router.push('/kontak#form-konsultasi')
  }
}
</script>

<template>
  <div class="w-full flex flex-col bg-white">
    <div class="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-8 sm:py-10 flex flex-col gap-10">
      <!-- Top Breadcrumb Bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 text-[13px] sm:text-[14px]">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-[#77716c]">
          <RouterLink to="/" class="hover:text-[#3e2723]">Beranda</RouterLink>
          <span>/</span>
          <RouterLink to="/paket-menu" class="hover:text-[#3e2723]">Paket Menu</RouterLink>
          <span>/</span>
          <span class="text-[#3e2723] font-medium">{{ pkg.name }}</span>
        </nav>

        <RouterLink
          to="/paket-menu"
          class="text-[#3e2723] hover:text-[#25d366] font-semibold transition-colors"
        >
          ← Kembali ke Paket Menu
        </RouterLink>
      </div>

      <!-- Main Detail 2-Column Hero -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Photo -->
        <div class="lg:col-span-6 flex flex-col gap-2.5">
          <div class="w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[12/10] rounded-[24px] overflow-hidden shadow-md bg-[#1f1310]">
            <img
              :src="pkg.image"
              :alt="pkg.name"
              class="w-full h-full object-cover"
            />
          </div>
          <p class="text-[12px] text-[#828282]">
            Foto menu dari website Kambing Guling Dinoyo.
          </p>
        </div>

        <!-- Info Column -->
        <div class="lg:col-span-6 flex flex-col items-start gap-4 sm:gap-5">
          <span class="bg-[#fff7e8] text-[#3e2723] text-[12px] font-semibold px-3.5 py-1.5 rounded-full">
            {{ pkg.badge }}
          </span>

          <h1 class="font-heading font-bold text-[#3e2723] text-[38px] sm:text-[48px] leading-[1.1]">
            {{ pkg.name }}
          </h1>

          <p class="text-[15px] text-[#444444] leading-[1.65]">
            {{ pkg.description }}
          </p>

          <div class="pt-1 flex flex-col gap-1.5">
            <h2 class="font-heading font-bold text-[#3e2723] text-[24px] sm:text-[26px]">
              {{ pkg.priceText || 'Hubungi untuk penawaran' }}
            </h2>
            <p class="text-[14px] text-[#666666] leading-[1.6]">
              Menu, porsi, dan kebutuhan logistik disesuaikan melalui konsultasi dengan tim kami.
            </p>
          </div>

          <ul class="flex flex-col gap-2.5 pt-1">
            <li
              v-for="feat in pkg.features"
              :key="feat"
              class="flex items-center gap-2.5 text-[14px] sm:text-[15px] font-medium text-[#333333]"
            >
              <img :src="iconCheck" alt="" class="w-4 h-4 shrink-0" />
              <span>{{ feat }}</span>
            </li>
          </ul>

          <button
            type="button"
            @click="handleConsultPackage"
            class="mt-2 bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[15px] font-medium px-6 py-3.5 rounded-[12px] shadow-sm flex items-center gap-2.5 cursor-pointer"
          >
            <img :src="iconWhatsapp" alt="" class="w-5 h-5 rounded-full object-cover shrink-0" />
            <span>Konsultasi {{ pkg.name }}</span>
          </button>
        </div>
      </section>

      <!-- Cream Disclaimer Notice -->
      <div class="bg-[#fff7e8] border border-[#eae3d9] rounded-[16px] px-5 sm:px-6 py-4 flex flex-col gap-1">
        <p class="text-[14px] font-semibold text-[#3e2723]">
          Contoh detail paket — bukan spesifikasi penawaran final
        </p>
        <p class="text-[13px] sm:text-[14px] text-[#555555] leading-[1.55]">
          Rincian di bawah adalah contoh penyajian informasi untuk desain. Pilihan menu, porsi,
          jadwal, dan kebutuhan lokasi perlu dikonfirmasi saat konsultasi.
        </p>
      </div>

      <!-- Inclusions + Preparation Sidebar -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-8">
        <!-- Left: Yang termasuk dalam paket -->
        <div class="lg:col-span-7 flex flex-col gap-5">
          <h2 class="font-heading font-bold text-[#3e2723] text-[30px] sm:text-[34px] leading-[1.2]">
            Yang termasuk dalam paket
          </h2>

          <div class="flex flex-col gap-4">
            <article
              v-for="inc in pkg.inclusions"
              :key="inc.title"
              class="bg-white border border-[#eae3d9] rounded-[18px] p-5 sm:p-6 flex flex-col gap-2"
            >
              <h3 class="font-heading font-bold text-[#3e2723] text-[22px]">
                {{ inc.title }}
              </h3>
              <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
                {{ inc.description }}
              </p>
            </article>
          </div>
        </div>

        <!-- Right: Persiapan Konsultasi -->
        <aside class="lg:col-span-5 bg-[#f7f7f7] border border-[#eae3d9] rounded-[24px] p-6 sm:p-8 flex flex-col items-start gap-5">
          <span class="bg-[#fff7e8] text-[#3e2723] text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            PERSIAPAN KONSULTASI
          </span>

          <h3 class="font-heading font-bold text-[#3e2723] text-[28px] sm:text-[30px] leading-[1.2]">
            Ceritakan kebutuhan acara Anda
          </h3>

          <p class="text-[14px] text-[#555555] leading-[1.6]">
            Siapkan informasi berikut agar rekomendasi paket dan logistik lebih sesuai.
          </p>

          <ul class="flex flex-col gap-3 w-full">
            <li
              v-for="item in prepChecklist"
              :key="item"
              class="flex items-start gap-2.5 text-[14px] text-[#333333] font-medium"
            >
              <img :src="iconCheck" alt="" class="w-4 h-4 mt-0.5 shrink-0" />
              <span>{{ item }}</span>
            </li>
          </ul>

          <p class="text-[12px] text-[#828282] leading-[1.5]">
            Porsi dan kebutuhan teknis dikonfirmasi bersama tim; belum ditetapkan dalam contoh ini.
          </p>

          <button
            type="button"
            @click="handleConsultPackage"
            class="w-full bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[15px] font-semibold py-3.5 rounded-[12px] shadow-sm cursor-pointer"
          >
            Konsultasi Event
          </button>
        </aside>
      </section>
    </div>

    <!-- Gold CTA Banner -->
    <GoldCtaBanner
      title="Butuh konsultasi untuk acara Anda?"
      description="Tim kami siap membantu Anda menentukan paket, menu, dan detail logistik agar acara berjalan lancar."
      button-label="Konsultasi via WhatsApp"
    />
  </div>
</template>
