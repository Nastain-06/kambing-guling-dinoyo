<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const route = useRoute()
const showChrome = computed(() => !route.meta?.hideChrome)
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-[#333333]">
    <AppHeader v-if="showChrome" />
    <component :is="showChrome ? 'main' : 'div'" class="flex-1 flex flex-col">
      <RouterView />
    </component>
    <AppFooter v-if="showChrome" />
  </div>
</template>
