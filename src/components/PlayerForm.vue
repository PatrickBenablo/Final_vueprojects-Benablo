<template>
  <form @submit.prevent="onSubmit" class="card p-3">
    <div class="mb-3">
      <label class="form-label">Name</label>
      <input v-model="local.name" class="form-control" required />
    </div>

    <div class="row">
      <div class="col-md-4 mb-3">
        <label class="form-label">Age</label>
        <input type="number" v-model.number="local.age" class="form-control" min="10" />
      </div>
      <div class="col-md-4 mb-3">
        <label class="form-label">Handed</label>
        <select v-model="local.handed" class="form-select">
          <option>Right</option>
          <option>Left</option>
        </select>
      </div>
      <div class="col-md-4 mb-3">
        <label class="form-label">Level</label>
        <select v-model="local.level" class="form-select">
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label">Notes</label>
      <textarea v-model="local.notes" class="form-control" rows="2"></textarea>
    </div>

    <div class="d-flex justify-content-between align-items-center">
      <div>
        <button class="btn btn-primary" type="submit">{{ local.id ? 'Save changes' : 'Add player' }}</button>
        <button type="button" class="btn btn-outline-secondary ms-2" @click="reset">Reset</button>
      </div>
      <div>
        <small class="text-muted">Status: <strong>{{ status }}</strong></small>
      </div>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch, computed, onMounted } from 'vue'
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  initial: {
    type: Object,
    default: () => ({
      id: null,
      name: '',
      age: null,
      handed: 'Right',
      level: 'Beginner',
      notes: ''
    })
  }
})

const emit = defineEmits(['save'])

const local = reactive({ ...props.initial })

// Keep props.initial changes reflected (if parent updates)
watch(() => props.initial, (v) => {
  Object.assign(local, v)
})

// Computed: basic status summary
const status = computed(() => {
  if (!local.name) return 'Incomplete'
  if (!local.age || local.age < 10) return 'Young'
  return local.level || 'Unknown'
})

function onSubmit() {
  if (!local.name) {
    alert('Name required')
    return
  }
  emit('save', { ...local })
}

function reset() {
  Object.assign(local, {
    id: props.initial.id || null,
    name: '',
    age: null,
    handed: 'Right',
    level: 'Beginner',
    notes: ''
  })
}

onMounted(() => {
  const el = document.querySelector('input')
  if (el) el.focus()
})
</script>
