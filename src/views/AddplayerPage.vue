<template>
  <div>
    <h2>{{ isEdit ? 'Edit Player' : 'Add Player' }}</h2>
    <PlayerForm :initial="player" @save="handleSave" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PlayerForm from '../components/PlayerForm.vue'

const STORAGE_KEY = 'badminton_players_v1'
const route = useRoute()
const router = useRouter()

const isEdit = ref(false)
const player = ref({
  id: null,
  name: '',
  age: null,
  handed: 'Right',
  level: 'Beginner',
  notes: ''
})

onMounted(() => {
  const editId = route.query.editId
  if (editId) {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : []
    const found = data.find(p => p.id === editId)
    if (found) {
      player.value = { ...found } // clone for editing
      isEdit.value = true
    }
  }
})

function handleSave(payload) {
  const raw = localStorage.getItem(STORAGE_KEY)
  const data = raw ? JSON.parse(raw) : []
  if (payload.id) {
    // update
    const idx = data.findIndex(p => p.id === payload.id)
    if (idx !== -1) data[idx] = payload
    else data.push(payload)
  } else {
    // create new id
    payload.id = 'local-' + Date.now()
    data.push(payload)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  router.push('/players')
}
</script>
