<template>
  <div>
    <h2 class="mb-3">PlayersPage</h2>

    <div class="mb-3 d-flex gap-2">
      <input v-model="query" placeholder="Search by name or level" class="form-control w-50" />
      <select v-model="filterLevel" class="form-select w-25">
        <option value="">All levels</option>
        <option v-for="lvl in levels" :key="lvl">{{ lvl }}</option>
      </select>
      <button class="btn btn-outline-secondary" @click="seedFromAPI">Seed from API</button>
      <button class="btn btn-secondary" @click="clearAll" v-if="players.length">Clear All</button>
    </div>

    <div v-if="players.length === 0" class="alert alert-info">No players yet — add one or seed from API.</div>

    <table v-else class="table table-hover">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Age</th>
          <th>Handed</th>
          <th>Level</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(p, index) in filteredPlayers" :key="p.id">
          <td>{{ index + 1 }}</td>
          <td>
            <router-link :to="`/players/${p.id}`">{{ p.name }}</router-link>
          </td>
          <td>{{ p.age }}</td>
          <td>{{ p.handed }}</td>
          <td>
            <span v-if="p.level === 'Advanced'" class="badge bg-success">{{ p.level }}</span>
            <span v-else-if="p.level === 'Intermediate'" class="badge bg-warning text-dark">{{ p.level }}</span>
            <span v-else class="badge bg-secondary">{{ p.level }}</span>
          </td>
          <td>
            <router-link :to="`/players/${p.id}`" class="btn btn-sm btn-outline-primary me-1">View</router-link>
            <router-link :to="{ name: 'AddPlayer', query: { editId: p.id } }" class="btn btn-sm btn-outline-success me-1">Edit</router-link>
            <button class="btn btn-sm btn-outline-danger" @click="remove(p.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { fetchSamplePlayers } from '../services/api'

const STORAGE_KEY = 'badminton_players_v1'

const players = ref([])
const query = ref('')
const filterLevel = ref('')
const levels = ['Beginner', 'Intermediate', 'Advanced']

function load() {
  const raw = localStorage.getItem(STORAGE_KEY)
  players.value = raw ? JSON.parse(raw) : []
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(players.value))
}

const filteredPlayers = computed(() => {
  const q = query.value.trim().toLowerCase()
  return players.value.filter(p => {
    const matchQuery = !q || p.name.toLowerCase().includes(q) || (p.level && p.level.toLowerCase().includes(q))
    const matchLevel = !filterLevel.value || p.level === filterLevel.value
    return matchQuery && matchLevel
  })
})

function remove(id) {
  if (!confirm('Delete this player?')) return
  players.value = players.value.filter(p => p.id !== id)
  save()
}

function clearAll() {
  if (!confirm('Clear all players?')) return
  players.value = []
  save()
}

async function seedFromAPI() {
  const sample = await fetchSamplePlayers()
  const ids = new Set(players.value.map(p => p.id))
  sample.forEach(s => { if (!ids.has(s.id)) players.value.push(s) })
  save()
}

onMounted(() => load())
</script>
