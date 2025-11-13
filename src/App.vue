<template>
  <div>
    <NavBar :brand="'Badminton Tracker'" :links="navLinks"/>
    <div class="container my-4">
      <router-view />
    </div>
    <AppFooter :text="'© ' + year + ' Badminton Club'"/>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'

const year = new Date().getFullYear()
const navLinks = ref([
  { name: 'Home', to: '/' },
  { name: 'Players', to: '/players' },
  { name: 'Add Player', to: '/players/new' }
])
</script>
