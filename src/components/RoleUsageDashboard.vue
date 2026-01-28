<template>
  <div class="space-y-5">
    <div>
      <h3 class="text-base font-semibold text-slate-900">Usage & adoption (by role)</h3>
      <p class="text-xs text-slate-500 mt-1">
        Role-level utilization insight for governance and enablement (not individual performance monitoring).
      </p>
    </div>

    <div class="overflow-x-auto rounded-lg border border-slate-200">
      <table class="w-full text-sm bg-white">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr class="text-left">
            <th class="p-3 font-semibold text-slate-700">Role</th>
            <th v-for="f in features" :key="f" class="p-3 font-semibold text-slate-700">{{ f }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="r in rows" :key="r.role" class="hover:bg-slate-50">
            <td class="p-3 font-medium text-slate-900">{{ r.role }}</td>
            <td v-for="f in features" :key="f" class="p-3">
              <span
                class="badge border"
                :class="tone(r.usage[f])"
              >
                {{ r.usage[f] }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div class="p-4 rounded-lg border border-slate-200 bg-white">
        <div class="text-xs font-semibold text-slate-600">Adoption signal</div>
        <div class="text-sm font-semibold text-slate-900 mt-1">Predictive insights underused</div>
        <p class="text-sm text-slate-700 mt-1">
          Territory managers open predictive panels less frequently than Ops users.
        </p>
      </div>

      <div class="p-4 rounded-lg border border-slate-200 bg-white">
        <div class="text-xs font-semibold text-slate-600">Adoption signal</div>
        <div class="text-sm font-semibold text-slate-900 mt-1">Strong drill-down engagement</div>
        <p class="text-sm text-slate-700 mt-1">
          Ops users regularly use “View examples” to validate anomalies without exporting data.
        </p>
      </div>

      <div class="p-4 rounded-lg border border-slate-200 bg-white">
        <div class="text-xs font-semibold text-slate-600">Enablement opportunity</div>
        <div class="text-sm font-semibold text-slate-900 mt-1">Process optimization training</div>
        <p class="text-sm text-slate-700 mt-1">
          Leadership and Governance teams can accelerate impact by reviewing bottlenecks monthly.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
const features = [
  'Ops dashboard',
  'Predictive signals',
  'GenAI summary',
  'Process view',
]

const rows = [
  {
    role: 'Operations Manager',
    usage: {
      'Ops dashboard': 'High',
      'Predictive signals': 'High',
      'GenAI summary': 'Medium',
      'Process view': 'Medium',
    },
  },
  {
    role: 'Territory Manager',
    usage: {
      'Ops dashboard': 'Medium',
      'Predictive signals': 'Low',
      'GenAI summary': 'Medium',
      'Process view': 'High',
    },
  },
  {
    role: 'Leadership',
    usage: {
      'Ops dashboard': 'Low',
      'Predictive signals': 'Medium',
      'GenAI summary': 'High',
      'Process view': 'High',
    },
  },
]

function tone(level) {
  const v = String(level || '').toLowerCase()
  if (v.includes('high')) return 'bg-green-100 text-green-800 border-green-200'
  if (v.includes('medium')) return 'bg-amber-100 text-amber-800 border-amber-200'
  if (v.includes('low')) return 'bg-slate-100 text-slate-700 border-slate-200'
  return 'bg-white text-slate-700 border-slate-200'
}
</script>
