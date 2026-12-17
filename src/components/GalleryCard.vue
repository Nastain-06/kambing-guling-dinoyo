<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
  actionText: {
    type: String,
    default: 'Lihat Detail →',
  },
  footerLabel: {
    type: String,
    default: 'Contoh visualisasi',
  },
  showFooterLabel: {
    type: Boolean,
    default: true,
  },
  to: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['select'])
</script>

<template>
  <article class="bg-white border border-[#eae3d9] rounded-[20px] overflow-hidden flex flex-col justify-between shadow-[0px_2px_10px_rgba(62,39,35,0.03)] hover:shadow-[0px_10px_24px_rgba(62,39,35,0.09)] transition-all group">
    <div class="flex flex-col">
      <div class="w-full aspect-[16/10] overflow-hidden bg-[#1f1310]">
        <img
          :src="item.image"
          :alt="item.title"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div class="p-5 sm:p-6 flex flex-col gap-2.5">
        <h3 class="font-heading font-bold text-[#3e2723] text-[20px] sm:text-[22px] leading-[1.25]">
          {{ item.title }}
        </h3>
        <p class="text-[14px] text-[#555555] leading-[1.6]">
          {{ item.description }}
        </p>
      </div>
    </div>

    <div class="px-5 sm:px-6 pb-5 pt-3 border-t border-[#eae3d9]/70 flex items-center justify-between gap-2">
      <span v-if="showFooterLabel" class="text-[12px] text-[#828282] font-medium">
        {{ footerLabel }}
      </span>
      <RouterLink
        v-if="to"
        :to="to"
        class="text-[13px] sm:text-[14px] font-semibold text-[#3e2723] hover:text-[#25d366] transition-colors"
      >
        {{ actionText }}
      </RouterLink>
      <button
        v-else
        type="button"
        @click="emit('select', item)"
        class="text-[13px] sm:text-[14px] font-semibold text-[#3e2723] hover:text-[#25d366] transition-colors cursor-pointer"
      >
        {{ actionText }}
      </button>
    </div>
  </article>
</template>
