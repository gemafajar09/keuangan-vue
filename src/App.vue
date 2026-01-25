<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useDarkMode } from '@/composables/useDarkMode'

const { initDarkMode } = useDarkMode()
initDarkMode()
</script>

<template>
  <RouterView />
</template>
