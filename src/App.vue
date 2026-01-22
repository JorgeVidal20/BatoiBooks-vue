<script setup>
import { RouterView } from 'vue-router'
import AppMenu from './components/AppMenu.vue'
import AppMessages from './components/AppMessages.vue'
</script>

<template>
  <header>
    <AppMenu />
  </header>

  <main>
    <AppMessages />
    
    <RouterView />
  </main>
  <footer>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    <p>Jorge Vidal</p>
  </footer>
</template>

<style>
/* Global styles */
/* Ensure Bootstrap is loaded via index.html or npm */
</style>
