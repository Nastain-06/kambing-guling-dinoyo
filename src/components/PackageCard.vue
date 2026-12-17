<script setup>
import iconCheck from '../assets/figma/icon-check.svg'

defineProps({
  pkg: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="group bg-white border border-[#eae3d9] rounded-[20px] overflow-hidden flex flex-col shadow-[0px_2px_10px_rgba(62,39,35,0.05)] hover:shadow-[0px_12px_28px_rgba(62,39,35,0.12)] hover:-translate-y-1 hover:border-[#d4a843]/70 transition-all">
    <!-- Foto menu -->
    <RouterLink :to="`/paket-menu/${pkg.slug}`" class="relative block w-full aspect-[16/10] overflow-hidden bg-[#1f1310]">
      <img
        :src="pkg.image"
        :alt="`Foto ${pkg.name}`"
        loading="lazy"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <span class="absolute top-3 left-3 bg-[#d4a843] text-[#3e2723] text-[12px] font-semibold px-3 py-1.5 rounded-full shadow">
        {{ pkg.badge }}
      </span>
      <span
        v-if="pkg.portions"
        class="absolute bottom-3 right-3 bg-black/60 text-white text-[12px] font-medium px-2.5 py-1 rounded-full"
      >
        {{ pkg.portions }}
      </span>
    </RouterLink>

    <div class="p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
      <div class="flex flex-col items-start gap-3">
        <h3 class="font-heading font-bold text-[#3e2723] text-[22px] sm:text-[24px] leading-[1.2]">
          {{ pkg.name }}
        </h3>

        <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
          {{ pkg.description }}
        </p>

        <ul class="flex flex-col gap-2 pt-1 w-full">
          <li
            v-for="feat in pkg.features"
            :key="feat"
            class="flex items-center gap-2.5 text-[14px] text-[#333333] font-medium"
          >
            <img :src="iconCheck" alt="" class="w-4 h-4 shrink-0" />
            <span>{{ feat }}</span>
          </li>
        </ul>
      </div>

      <div class="pt-4 border-t border-[#eae3d9] flex items-end justify-between gap-3">
        <div class="flex flex-col">
          <span class="text-[12px] text-[#828282] font-medium">Mulai dari</span>
          <span class="text-[18px] sm:text-[20px] font-bold text-[#a05a2c] leading-tight">
            {{ pkg.priceText || 'Hubungi untuk penawaran' }}
          </span>
          <span class="text-[11px] text-[#828282]">per paket</span>
        </div>
        <RouterLink
          :to="`/paket-menu/${pkg.slug}`"
          class="bg-[#3e2723] hover:bg-[#a05a2c] text-white text-[14px] font-semibold px-4 py-2.5 rounded-[12px] transition-colors whitespace-nowrap"
        >
          Lihat Detail →
        </RouterLink>
      </div>
    </div>
  </article>
</template>
