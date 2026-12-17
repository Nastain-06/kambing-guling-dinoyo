<script setup>
import { computed } from 'vue'
import { useSiteStore, parsePrice, formatRupiah } from '../composables/useSiteStore'

// Pilih paket + jumlah paket, lalu tampilkan harga per paket dan total estimasi.
const slug = defineModel('slug', { type: String, default: '' })
const qty = defineModel('qty', { type: Number, default: 1 })

const props = defineProps({
  idPrefix: { type: String, default: 'order' },
})

const { visiblePackages } = useSiteStore()

const selected = computed(() => visiblePackages.value.find((p) => p.slug === slug.value) || null)
const unitPrice = computed(() => (selected.value ? parsePrice(selected.value.priceText) : 0))
const total = computed(() => unitPrice.value * (Number(qty.value) || 0))

function changeQty(delta) {
  qty.value = Math.min(20, Math.max(1, (Number(qty.value) || 1) + delta))
}
</script>

<template>
  <div class="flex flex-col gap-3 bg-[#fff7e8] border border-[#eae3d9] rounded-[16px] p-4">
    <div class="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4">
      <div class="flex flex-col gap-1.5">
        <label :for="`${props.idPrefix}-paket`" class="text-[13px] font-semibold text-[#3e2723]">
          Pilih Paket
        </label>
        <select
          :id="`${props.idPrefix}-paket`"
          v-model="slug"
          class="w-full bg-white border border-[#eae3d9] focus:border-[#d4a843] focus:outline-none rounded-[12px] px-4 py-3 text-[14px] text-[#333333]"
        >
          <option value="">Belum memilih paket</option>
          <option v-for="p in visiblePackages" :key="p.slug" :value="p.slug">
            {{ p.name }} — {{ p.priceText }}
          </option>
        </select>
      </div>

      <div class="flex flex-col gap-1.5">
        <span class="text-[13px] font-semibold text-[#3e2723]">Jumlah Paket</span>
        <div class="flex items-center gap-2">
          <button
            type="button"
            aria-label="Kurangi jumlah paket"
            @click="changeQty(-1)"
            class="w-10 h-11 rounded-[10px] bg-white border border-[#eae3d9] text-[#3e2723] font-bold hover:bg-[#f2e6d8] cursor-pointer"
          >−</button>
          <span class="w-8 text-center text-[16px] font-semibold text-[#3e2723]" aria-live="polite">{{ qty }}</span>
          <button
            type="button"
            aria-label="Tambah jumlah paket"
            @click="changeQty(1)"
            class="w-10 h-11 rounded-[10px] bg-white border border-[#eae3d9] text-[#3e2723] font-bold hover:bg-[#f2e6d8] cursor-pointer"
          >+</button>
        </div>
      </div>
    </div>

    <div v-if="selected" class="flex flex-wrap items-end justify-between gap-2 pt-3 border-t border-[#eae3d9]">
      <div class="text-[13px] text-[#555555] leading-[1.5]">
        <p>Harga per paket: <strong class="text-[#3e2723]">{{ unitPrice ? formatRupiah(unitPrice) : selected.priceText }}</strong></p>
        <p>{{ qty }} × {{ selected.name }} ({{ selected.portions }})</p>
      </div>
      <div class="text-right">
        <p class="text-[12px] text-[#828282]">Total estimasi</p>
        <p class="text-[22px] font-bold text-[#a05a2c] leading-tight">
          {{ unitPrice ? formatRupiah(total) : 'Hubungi kami' }}
        </p>
      </div>
    </div>
    <p v-else class="text-[12px] text-[#77716c]">
      Pilih paket untuk melihat harga per paket dan total estimasi.
    </p>
  </div>
</template>
