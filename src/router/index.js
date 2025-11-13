import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../views/LandingPage.vue'
import PlayersPage from '../views/PlayersPage.vue'
import AddplayerPage from '../views/AddplayerPage.vue'
import PlayerDetail from '../views/PlayerDetail.vue'

const routes = [
  { path: '/', name: 'LandingPage', component: LandingPage },
  { path: '/players', name: 'PlayersPage', component: PlayersPage },
  { path: '/players/new', name: 'AddplayerPage', component: AddplayerPage },
  { path: '/players/:id', name: 'PlayerDetail', component: PlayerDetail, props: true },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
