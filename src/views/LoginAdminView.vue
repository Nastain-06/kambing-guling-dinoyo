<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSiteStore } from '../composables/useSiteStore'
import logoDinoyo from '../assets/figma/logo-dinoyo.png'
import imgHero from '../assets/figma/kambing-guling-hero.png'
import iconArrowLeft from '../assets/figma/icon-arrow-left.svg'
import iconArrowRight from '../assets/figma/icon-arrow-right.svg'
import iconShieldDark from '../assets/figma/icon-shield-check-dark.svg'
import iconLockKeyhole from '../assets/figma/icon-lock-keyhole.svg'
import iconUserInput from '../assets/figma/icon-user-input.svg'
import iconEyeOff from '../assets/figma/icon-eye-off.svg'
import iconInfo from '../assets/figma/icon-info.svg'

const route = useRoute()
const router = useRouter()
const { loginAdmin } = useSiteStore()

const redirectedFromProtected = computed(() => Boolean(route.query?.redirect))

const form = reactive({
  username: '',
  password: '',
  remember: false,
})

const showPassword = ref(false)
const errorMsg = ref('')

function handleLogin() {
  if (!form.username.trim() || !form.password.trim()) {
    errorMsg.value = 'Mohon masukkan username/email dan kata sandi (contoh demo: admin / admin123).'
    return
  }

  errorMsg.value = ''
  loginAdmin(form.username.trim())
  const target = typeof route.query?.redirect === 'string' ? route.query.redirect : '/admin'
  router.push(target)
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-[#333333]">
    <!-- Top Header -->
    <header class="w-full border-b border-[#eae3d9] bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-4 flex items-center justify-between gap-4">
        <RouterLink to="/" class="flex items-center gap-3">
          <div class="relative w-[64px] h-[57px] shadow-[0px_2px_8px_rgba(0,0,0,0.2)] overflow-hidden shrink-0">
            <img :src="logoDinoyo" alt="Logo Dinoyo" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-[#d4a843]/20 pointer-events-none" />
          </div>
          <div class="font-brand text-[#3e2723] text-[13px] sm:text-[15px] leading-[1.45]">
            <p class="m-0">KAMBING GULING</p>
            <p class="m-0">DINOYO</p>
          </div>
        </RouterLink>

        <RouterLink
          to="/"
          class="bg-white hover:bg-[#fff7e8] border border-[#eae3d9] text-[#3e2723] text-[13px] sm:text-[14px] font-medium px-4 py-2.5 rounded-[12px] flex items-center gap-2 transition-colors"
        >
          <img :src="iconArrowLeft" alt="" class="w-4 h-4 shrink-0" />
          <span>Kembali ke website</span>
        </RouterLink>
      </div>
    </header>

    <!-- Main Split Layout -->
    <main class="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <!-- Left Visual Showcase Card -->
      <div class="lg:col-span-6 w-full">
        <div class="relative w-full min-h-[380px] sm:min-h-[520px] lg:min-h-[640px] rounded-[24px] overflow-hidden shadow-lg bg-[#1c100d] flex flex-col justify-between p-6 sm:p-9">
          <img
            :src="imgHero"
            alt="Kambing Guling Dinoyo"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/45" />

          <!-- Top Pill -->
          <div class="relative z-10 bg-[#f2e6d8] text-[#3e2723] text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-full flex items-center gap-2 w-fit">
            <img :src="iconShieldDark" alt="" class="w-4 h-4 shrink-0" />
            <span>RUANG ADMIN</span>
          </div>

          <!-- Bottom Editorial Copy -->
          <div class="relative z-10 flex flex-col gap-3 max-w-[460px]">
            <div class="w-10 h-0.5 bg-[#d4a843]" />
            <h2 class="font-heading font-bold text-white text-[32px] sm:text-[42px] leading-[1.15]">
              Sajian istimewa.<br />Pengelolaan lebih mudah.
            </h2>
            <p class="text-[14px] sm:text-[15px] text-white/85 leading-[1.6]">
              Satu tempat untuk memperbarui paket, dokumentasi acara, testimoni, dan informasi
              kontak website.
            </p>
          </div>
        </div>
      </div>

      <!-- Right Login Form Column -->
      <div class="lg:col-span-6 w-full max-w-[460px] mx-auto lg:mx-0 lg:ml-6 flex flex-col gap-6">
        <div class="w-11 h-11 rounded-[12px] bg-[#fff7e8] border border-[#eae3d9] flex items-center justify-center">
          <img :src="iconLockKeyhole" alt="" class="w-5 h-5" />
        </div>

        <div class="flex flex-col gap-2">
          <h1 class="font-heading font-bold text-[#3e2723] text-[36px] sm:text-[42px] leading-[1.15]">
            Login Admin
          </h1>
          <p class="text-[14px] sm:text-[15px] text-[#77716c] leading-[1.6]">
            Selamat datang kembali. Masuk untuk mengelola konten website Anda.
          </p>
        </div>

        <div
          v-if="redirectedFromProtected"
          class="bg-[#fff7e8] border border-[#d4a843]/60 text-[#3e2723] text-[13px] font-medium px-4 py-3 rounded-[12px]"
        >
          Silakan login terlebih dahulu untuk mengakses Panel Pengelolaan Admin.
        </div>

        <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
          <!-- Username -->
          <div class="flex flex-col gap-1.5">
            <label for="login-username" class="text-[13px] font-semibold text-[#3e2723]">
              Username atau email
            </label>
            <div class="relative">
              <input
                id="login-username"
                v-model="form.username"
                type="text"
                placeholder="Masukkan username atau email"
                class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[12px] pl-4 pr-11 py-3 text-[14px] text-[#333333]"
              />
              <img
                :src="iconUserInput"
                alt=""
                class="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-75"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="flex flex-col gap-1.5">
            <label for="login-password" class="text-[13px] font-semibold text-[#3e2723]">
              Kata sandi
            </label>
            <div class="relative">
              <input
                id="login-password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Masukkan kata sandi"
                class="w-full bg-white border border-[#eae3d9] focus:border-[#25d366] focus:outline-none rounded-[12px] pl-4 pr-11 py-3 text-[14px] text-[#333333]"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
                class="absolute right-3 top-1/2 -translate-y-1/2 p-1 cursor-pointer opacity-75 hover:opacity-100"
              >
                <img :src="iconEyeOff" alt="" class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Remember me -->
          <label class="flex items-center gap-2.5 text-[13px] text-[#3e2723] cursor-pointer pt-0.5">
            <input
              v-model="form.remember"
              type="checkbox"
              class="w-4 h-4 rounded border-[#eae3d9] accent-[#25d366]"
            />
            <span>Ingat saya di perangkat ini</span>
          </label>

          <p
            v-if="errorMsg"
            class="text-[13px] font-medium text-[#aa4439] bg-[#aa4439]/10 px-3.5 py-2.5 rounded-[10px]"
          >
            {{ errorMsg }}
          </p>

          <!-- Submit CTA -->
          <button
            type="submit"
            class="mt-1 w-full bg-[#25d366] hover:bg-[#1ebe5c] transition-colors text-white text-[15px] font-semibold py-3.5 rounded-[12px] shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <img :src="iconArrowRight" alt="" class="w-4 h-4 shrink-0" />
            <span>Masuk ke panel admin</span>
          </button>
        </form>

        <!-- Info Box -->
        <div class="bg-[#fff7e8] border border-[#eae3d9] rounded-[14px] p-4 flex items-start gap-3">
          <img :src="iconInfo" alt="" class="w-4 h-4 mt-0.5 shrink-0" />
          <p class="text-[12px] sm:text-[13px] text-[#555555] leading-[1.55]">
            Akses khusus admin yang berwenang. Jika mengalami kendala masuk, hubungi pengelola
            website.
          </p>
        </div>
      </div>
    </main>

    <!-- Bottom Bar -->
    <footer class="w-full border-t border-[#eae3d9] bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-[80px] py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#77716c]">
        <span>© 2026 Kambing Guling Dinoyo</span>
        <span>Pratinjau desain statis • Mode simulasi panel admin</span>
      </div>
    </footer>
  </div>
</template>
