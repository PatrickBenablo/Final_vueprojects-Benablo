<template>
  <div v-if="player">
    <h2>{{ player.name }}</h2>
    <p><strong>Age:</strong> {{ player.age }}</p>
    <p><strong>Handed:</strong> {{ player.handed }}</p>
    <p><strong>Level:</strong> {{ player.level }}</p>
    <p><strong>Notes:</strong> {{ player.notes }}</p>

    <div class="mb-3">
      <button class="btn btn-outline-primary me-2" @click="editing = !editing">
        {{ editing ? 'Cancel edit' : 'Quick Edit' }}
      </button>
      <button class="btn btn-danger" @click="deletePlayer">Delete</button>
    </div>

    <div v-if="editing">
      <h5>Quick Edit</h5>
      <div class="card p-3">
        <input class="form-control mb-2" v-model="local.name" />
        <div class="d-flex gap-2 mb-2">
          <input type="number" class="form-control" v-model.number="local.age" />
          <select class="form-select" v-model="local.level">
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
        <div class="d-flex justify-content-end">
          <button class="btn btn-success" @click="saveQuick">Save</button>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="alert alert-warning">Player not found.</div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const STORAGE_KEY = 'badminton_players_v1'
const route = useRoute()
const router = useRouter()
const id = route.params.id

const player = ref(null)
const editing = ref(false)
const local = reactive({ name: '', age: null, level: '' })

function load() {
  const raw = localStorage.getItem(STORAGE_KEY)
  const data = raw ? JSON.parse(raw) : []
  player.value = data.find(p => p.id === id) || null
  if (player.value) Object.assign(local, player.value)
}

function deletePlayer() {
  if (!confirm('Delete this player?')) return
  const raw = localStorage.getItem(STORAGE_KEY)
  const data = raw ? JSON.parse(raw) : []
  const filtered = data.filter(p => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  router.push('/players')
}

function saveQuick() {
  const raw = localStorage.getItem(STORAGE_KEY)
  const data = raw ? JSON.parse(raw) : []
  const idx = data.findIndex(p => p.id === id)
  if (idx !== -1) {
    data[idx] = { ...data[idx], name: local.name, age: local.age, level: local.level }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    load()
    editing.value = false
  }
}

onMounted(load)
</script>
