// src/services/api.js
export async function fetchSamplePlayers() {
  try {
    // this is just an example public API (users) to transform into players
    const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=5')
    if (!res.ok) throw new Error('Failed to fetch')
    const users = await res.json()
    // map to player shape
    return users.map(u => ({
      id: 'api-' + u.id,
      name: u.name,
      age: 18 + (u.id % 10),
      handed: u.id % 2 === 0 ? 'Right' : 'Left',
      level: ['Beginner','Intermediate','Advanced'][u.id % 3],
      notes: `From API: ${u.email}`
    }))
  } catch (e) {
    console.error(e)
    return []
  }
}
