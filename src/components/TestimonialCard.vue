<script setup>
import { computed } from 'vue'

const props = defineProps({
  testimonial: {
    type: Object,
    required: true,
  },
  variant: {
    type: String,
    default: 'home', // 'home' | 'page'
  },
})

const isExample = computed(() => props.testimonial.isExample !== false)
const displayName = computed(() => {
  if (props.variant === 'page' && isExample.value) {
    return 'Contoh pelanggan'
  }
  return props.testimonial.name
})
const displaySubtitle = computed(() =>
  props.variant === 'page'
    ? props.testimonial.eventLabel || props.testimonial.homeSubtitle
    : props.testimonial.homeSubtitle || props.testimonial.eventLabel
)
const starString = computed(() => '★'.repeat(Math.max(1, Math.min(5, props.testimonial.rating || 5))))
</script>

<template>
  <article class="bg-white border border-[#eae3d9] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0px_2px_10px_rgba(62,39,35,0.03)]">
    <div class="flex flex-col gap-4">
      <!-- Badge row for Testimoni Page variant -->
      <div v-if="variant === 'page'" class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2.5">
          <span
            class="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full"
            :class="
              isExample
                ? 'bg-[#fff7e8] text-[#3e2723]'
                : 'bg-[#eaf9ef] text-[#167841]'
            "
          >
            {{ isExample ? 'CONTOH TAMPILAN' : 'ULASAN PELANGGAN' }}
          </span>
          <span v-if="isExample" class="text-[12px] text-[#828282]">
            Contoh review — bukan ulasan asli
          </span>
        </div>

        <span v-if="!isExample" class="text-[#d4a843] text-[13px] tracking-wider">
          {{ starString }}
        </span>
      </div>

      <p class="text-[15px] sm:text-[16px] font-medium text-[#3e2723] leading-[1.65]">
        “{{ testimonial.quote }}”
      </p>
    </div>

    <!-- Author Row -->
    <div class="flex items-center gap-3.5 pt-2">
      <img
        v-if="variant === 'home' && testimonial.avatar"
        :src="testimonial.avatar"
        :alt="testimonial.name"
        class="w-11 h-11 rounded-full object-cover border border-[#eae3d9] shrink-0"
      />
      <div
        v-else
        class="w-11 h-11 rounded-full bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] font-bold text-[13px] flex items-center justify-center shrink-0"
      >
        {{ testimonial.initials }}
      </div>

      <div class="flex flex-col">
        <span class="text-[14px] font-semibold text-[#3e2723]">
          {{ displayName }}
        </span>
        <span class="text-[12px] sm:text-[13px] text-[#77716c]">
          {{ displaySubtitle }}
        </span>
      </div>
    </div>
  </article>
</template>
