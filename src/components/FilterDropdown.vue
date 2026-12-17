<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import iconChevronDown from '../assets/figma/icon-chevron-down.svg'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  modelValue: { type: String, required: true },
  options: { type: Array, required: true }, // Array of strings or { value, label }
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)
const wrapperRef = ref(null)

const normalizedOptions = computed(() =>
  props.options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  )
)

const selectedLabel = computed(() => {
  const match = normalizedOptions.value.find((o) => o.value === props.modelValue)
  return match ? match.label : props.modelValue
})

function selectOption(val) {
  emit('update:modelValue', val)
  isOpen.value = false
}

function handleOutsideClick(e) {
  if (wrapperRef.value && !wrapperRef.value.contains(e.target)) {
    isOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape') isOpen.value = false
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="wrapperRef" class="flex flex-col gap-2 relative">
    <label :for="id" class="text-[14px] font-medium text-[#3e2723]">
      {{ label }}
    </label>

    <button
      :id="id"
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="isOpen = !isOpen"
      class="w-full bg-white border border-[#eae3d9] hover:border-[#d4a843] focus:border-[#25d366] focus:outline-none rounded-[12px] px-4 py-3 text-[14px] font-medium text-[#333333] flex items-center justify-between gap-2 cursor-pointer transition-colors text-left"
    >
      <span class="truncate">{{ selectedLabel }}</span>
      <img
        :src="iconChevronDown"
        alt=""
        class="w-4 h-4 shrink-0 transition-transform duration-150"
        :class="isOpen ? 'rotate-180' : ''"
      />
    </button>

    <ul
      v-if="isOpen"
      role="listbox"
      :aria-labelledby="id"
      class="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white border border-[#eae3d9] rounded-[12px] shadow-lg py-1.5 flex flex-col overflow-hidden"
    >
      <li
        v-for="opt in normalizedOptions"
        :key="opt.value"
        role="option"
        :aria-selected="opt.value === modelValue"
      >
        <button
          type="button"
          @click="selectOption(opt.value)"
          class="w-full px-4 py-2.5 text-left text-[14px] transition-colors cursor-pointer"
          :class="
            opt.value === modelValue
              ? 'bg-[#eaf9ef] text-[#167841] font-semibold'
              : 'text-[#333333] hover:bg-[#fff7e8]'
          "
        >
          {{ opt.label }}
        </button>
      </li>
    </ul>
  </div>
</template>
