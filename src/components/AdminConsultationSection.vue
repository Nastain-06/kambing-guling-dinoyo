<script setup>
import { useSiteStore } from '../composables/useSiteStore'
import iconTrash from '../assets/figma/icon-trash.svg'
import iconMessageCircle from '../assets/figma/icon-message-circle.svg'

const { state, deleteConsultation } = useSiteStore()

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}
</script>

<template>
  <section
    id="admin-konsultasi"
    class="bg-white border border-[#eae3d9] rounded-[20px] p-5 sm:p-7 flex flex-col gap-5"
  >
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2.5">
          <h2 class="font-heading font-bold text-[#3e2723] text-[22px] sm:text-[26px] leading-[1.2]">
            Pesan Konsultasi Masuk
          </h2>
          <span class="bg-[#eaf9ef] text-[#167841] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
            {{ state.consultations.length }} pesan
          </span>
        </div>
        <p class="text-[13px] text-[#77716c]">
          Daftar pertanyaan dan permintaan paket yang dikirim pelanggan melalui Form Konsultasi.
        </p>
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-if="!state.consultations.length"
      class="bg-[#f7f7f7] border border-dashed border-[#d9d0c7] rounded-[16px] p-6 sm:p-8 flex flex-col items-center text-center gap-2.5"
    >
      <div class="w-11 h-11 rounded-full bg-[#fff7e8] border border-[#eae3d9] flex items-center justify-center">
        <img :src="iconMessageCircle" alt="" class="w-5 h-5 opacity-80" />
      </div>
      <p class="text-[14px] font-semibold text-[#3e2723]">
        Belum ada pesan konsultasi masuk
      </p>
      <p class="text-[12px] sm:text-[13px] text-[#77716c] max-w-[460px]">
        Kirim pesan melalui Form Konsultasi di halaman Beranda, Paket Menu, atau Kontak untuk melihat
        data masuk secara langsung di sini.
      </p>
    </div>

    <!-- Incoming Consultation Cards -->
    <div v-else class="flex flex-col gap-3">
      <article
        v-for="msg in state.consultations"
        :key="msg.id"
        class="bg-[#f7f7f7] border border-[#eae3d9] rounded-[14px] p-4 sm:p-5 flex flex-col gap-3"
      >
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div class="flex flex-col gap-0.5">
            <div class="flex flex-wrap items-center gap-2">
              <p class="text-[14px] font-semibold text-[#3e2723]">{{ msg.nama }}</p>
              <span class="bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                {{ msg.source || 'Website' }}
              </span>
            </div>
            <p class="text-[12px] text-[#77716c]">
              {{ msg.email }}
              <template v-if="msg.whatsapp"> · WA: {{ msg.whatsapp }}</template>
              <template v-if="msg.tanggal"> · Tanggal acara: {{ msg.tanggal }}</template>
              <template v-if="msg.estimasiTamu"> · Tamu: {{ msg.estimasiTamu }}</template>
              <template v-if="msg.paket"> · Paket: {{ msg.jumlahPaket }} × {{ msg.paket }} ({{ msg.totalEstimasi }})</template>
            </p>
          </div>

          <div class="flex items-center gap-3">
            <span class="text-[11px] text-[#828282]">
              {{ formatDate(msg.createdAt) }}
            </span>
            <button
              type="button"
              @click="deleteConsultation(msg.id)"
              class="flex items-center gap-1 text-[12px] font-medium text-[#aa4439] hover:opacity-75 cursor-pointer"
            >
              <img :src="iconTrash" alt="" class="w-3.5 h-3.5" />
              <span>Hapus</span>
            </button>
          </div>
        </div>

        <p class="text-[13px] sm:text-[14px] text-[#333333] bg-white border border-[#eae3d9]/80 rounded-[10px] p-3 leading-[1.55]">
          {{ msg.pesan }}
        </p>
      </article>
    </div>
  </section>
</template>
