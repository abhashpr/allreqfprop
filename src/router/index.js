import { createRouter, createWebHistory } from 'vue-router'
import OpsDashboard from '../views/OpsDashboard.vue'
import TerritoryDashboard from '../views/TerritoryDashboard.vue'
import LeadershipBrief from '../views/LeadershipBrief.vue'
import GovernanceStudio from '../views/GovernanceStudio.vue'
import ProcessOptimization from '../views/ProcessOptimization.vue'

const routes = [
  { path: '/', name: 'Ops', component: OpsDashboard },
  { path: '/territory', name: 'Territory', component: TerritoryDashboard },
  { path: '/leadership', name: 'Leadership', component: LeadershipBrief },
  { path: '/governance', name: 'Governance', component: GovernanceStudio },
  { path: '/process', name: 'Process', component: ProcessOptimization },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
