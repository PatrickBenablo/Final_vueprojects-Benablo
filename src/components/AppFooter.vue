<template>
  <footer class="bg-light py-3 mt-4 fixed-bottom">
    <div class="container text-center text-muted">
      {{ text }}
    </div>
  </footer>
</template>

<script setup>
import { defineProps } from 'vue'

const { text } = defineProps({
  text: { type: String, default: 'Footer' }
})
</script>