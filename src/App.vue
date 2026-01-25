<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useDarkMode } from '@/composables/useDarkMode'

// Initialize dark mode when app loads
const { initDarkMode } = useDarkMode()
initDarkMode()
</script>

<template>
  <RouterView />
</template>
