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
  <article class="bg-white border border-[#eae3d9] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0px_2px_10px_rgba(62,39,35,0.03)] hover:shadow-[0px_8px_24px_rgba(62,39,35,0.08)] hover:border-[#d4a843]/70 transition-all">
    <div class="flex flex-col items-start gap-4">
      <span class="bg-[#fff7e8] text-[#3e2723] text-[12px] font-semibold px-3 py-1.5 rounded-full">
        {{ pkg.badge }}
      </span>

      <h3 class="font-heading font-bold text-[#3e2723] text-[24px] sm:text-[26px] leading-[1.2]">
        {{ pkg.name }}
      </h3>

      <p class="text-[14px] sm:text-[15px] text-[#555555] leading-[1.6]">
        {{ pkg.description }}
      </p>

      <ul class="flex flex-col gap-2.5 pt-1 w-full">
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

    <div class="pt-4 border-t border-[#eae3d9] flex items-center justify-between gap-3">
      <span class="text-[13px] text-[#828282] font-medium">
        Detail paket
      </span>
      <RouterLink
        :to="`/paket-menu/${pkg.slug}`"
        class="text-[14px] font-semibold text-[#3e2723] hover:text-[#25d366] transition-colors inline-flex items-center gap-1"
      >
        <span>Lihat Detail →</span>
      </RouterLink>
    </div>
  </article>
</template>
