<template>
  <div class="space-y-6">
    <div class="card">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Process optimization</h2>
          <p class="text-sm text-slate-700 mt-1">
            Visualize and analyze operational processes to identify bottlenecks, lags, and non-value-adding tasks.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <span class="badge bg-slate-100 text-slate-700 border border-slate-200">Last 30 days</span>
          <span class="badge bg-blue-100 text-blue-800 border border-blue-200">Advisory recommendations</span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-6">
      <div class="col-span-2 card">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Process flow (high level)</h3>

        <div class="space-y-3">
          <div v-for="s in steps" :key="s.name" class="p-4 rounded-lg border border-slate-200 bg-white">
            <div class="flex items-center justify-between gap-3">
              <div>
                <div class="text-sm font-semibold text-slate-900">{{ s.name }}</div>
                <div class="text-xs text-slate-500 mt-1">{{ s.note }}</div>
              </div>
              <div class="text-right">
                <div class="text-sm font-bold" :class="s.isBottleneck ? 'text-red-700' : 'text-slate-900'">
                  {{ s.avgTime }}
                </div>
                <div class="text-xs" :class="s.isBottleneck ? 'text-red-600' : 'text-slate-500'">
                  {{ s.variance }}
                </div>
              </div>
            </div>

            <div class="mt-3">
              <div class="w-full bg-slate-200 rounded-full h-2">
                <div
                  class="h-2 rounded-full"
                  :class="s.isBottleneck ? 'bg-red-600' : 'bg-blue-600'"
                  :style="{ width: s.bar }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-4 p-4 rounded-lg border border-amber-200 bg-amber-50">
          <div class="text-sm font-semibold text-amber-900">Process lag detected</div>
          <p class="text-sm text-amber-900 mt-1">
            Report authoring time exceeds baseline by 28% in Region East.
          </p>
          <p class="text-xs text-amber-900/80 mt-2">
            Correlated with extended inspection narratives and follow-up recommendations.
          </p>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <h3 class="text-lg font-semibold text-slate-900 mb-4">Capacity by geography</h3>
          <div class="space-y-3">
            <div v-for="c in capacity" :key="c.region" class="p-3 rounded-lg border border-slate-200 bg-white">
              <div class="flex justify-between items-center">
                <div class="text-sm font-semibold text-slate-900">{{ c.region }}</div>
                <span class="badge border" :class="c.statusTone">{{ c.status }}</span>
              </div>
              <div class="text-xs text-slate-500 mt-1">Backlog: {{ c.backlog }} • Utilization: {{ c.utilization }}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="text-lg font-semibold text-slate-900 mb-4">Optimization opportunities</h3>
          <ul class="space-y-3">
            <li v-for="(r, idx) in recommendations" :key="idx" class="p-3 rounded-lg border border-slate-200 bg-slate-50">
              <div class="text-sm font-semibold text-slate-900">{{ r.title }}</div>
              <div class="text-sm text-slate-700 mt-1">{{ r.detail }}</div>
              <div class="text-xs text-slate-500 mt-2">Scope: {{ r.scope }}</div>
            </li>
          </ul>
          <p class="text-xs text-slate-500 mt-4">
            Recommendations are advisory only; the system does not auto-execute process changes.
          </p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-6">
      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-3">Referral thresholds (manual intervention)</h3>
        <p class="text-sm text-slate-700">
          Review where referrals are routed to manual triage and identify opportunities to reduce non-value-adding steps.
        </p>
        <div class="mt-4 space-y-3">
          <div class="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white">
            <div>
              <div class="text-sm font-semibold text-slate-900">Low-risk referrals</div>
              <div class="text-xs text-slate-500">Manual review rate</div>
            </div>
            <div class="text-right">
              <div class="text-sm font-bold text-slate-900">34%</div>
              <div class="text-xs text-slate-500">Target: 20%</div>
            </div>
          </div>
          <div class="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white">
            <div>
              <div class="text-sm font-semibold text-slate-900">High-risk referrals</div>
              <div class="text-xs text-slate-500">Manual review rate</div>
            </div>
            <div class="text-right">
              <div class="text-sm font-bold text-slate-900">81%</div>
              <div class="text-xs text-slate-500">Expected: 80–90%</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-3">Report delivery cycle time</h3>
        <p class="text-sm text-slate-700">
          Optimize the time it takes to provide the inspection report to the customer, based on operational data.
        </p>
        <div class="mt-4 space-y-3">
          <div class="p-3 rounded-lg border border-slate-200 bg-white">
            <div class="flex justify-between">
              <span class="text-sm font-semibold text-slate-900">Median delivery</span>
              <span class="text-sm font-bold text-slate-900">3.8 days</span>
            </div>
            <div class="text-xs text-slate-500 mt-1">Baseline: 3.0 days</div>
          </div>
          <div class="p-3 rounded-lg border border-slate-200 bg-white">
            <div class="flex justify-between">
              <span class="text-sm font-semibold text-slate-900">Region East</span>
              <span class="text-sm font-bold text-red-700">4.9 days</span>
            </div>
            <div class="text-xs text-slate-500 mt-1">Primary lag: report authoring + approvals</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const steps = [
  {
    name: 'Referral received → scheduled',
    avgTime: '0.8 days',
    variance: 'Low variance',
    bar: '30%',
    isBottleneck: false,
    note: 'Triage and scheduling based on availability and site constraints.',
  },
  {
    name: 'Scheduled → onsite inspection',
    avgTime: '2.1 days',
    variance: 'Medium variance',
    bar: '55%',
    isBottleneck: false,
    note: 'Travel, plant availability, and access windows influence timing.',
  },
  {
    name: 'Onsite inspection → report authoring',
    avgTime: '1.9 days',
    variance: 'High variance',
    bar: '70%',
    isBottleneck: true,
    note: 'Narrative length, follow-ups, and template variance increase cycle time.',
  },
  {
    name: 'Report authoring → customer delivery',
    avgTime: '1.0 days',
    variance: 'Medium variance',
    bar: '40%',
    isBottleneck: false,
    note: 'Approvals, formatting and quality checks.',
  },
]

const capacity = [
  {
    region: 'Region East',
    backlog: 'High',
    utilization: '92%',
    status: 'Capacity constrained',
    statusTone: 'bg-red-100 text-red-800 border-red-200',
  },
  {
    region: 'Region South',
    backlog: 'Medium',
    utilization: '81%',
    status: 'Monitor',
    statusTone: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    region: 'Region West',
    backlog: 'Low',
    utilization: '68%',
    status: 'Available',
    statusTone: 'bg-green-100 text-green-800 border-green-200',
  },
]

const recommendations = [
  {
    title: 'Increase capacity in Region East',
    detail: 'Add ~10% inspection capacity to reduce backlog and stabilize report delivery times.',
    scope: 'Geography / staffing',
  },
  {
    title: 'Standardize Plant Type B report templates',
    detail: 'Reduce authoring variance by using consistent report structures for common inspection categories.',
    scope: 'Report authoring process',
  },
  {
    title: 'Refine manual triage thresholds (advisory)',
    detail: 'Reduce manual intervention for low-risk referrals while maintaining appropriate review for high-risk cases.',
    scope: 'Referral process',
  },
  {
    title: 'Expand and recruit in high-demand areas',
    detail: 'Identify regions with sustained capacity constraints and support recruitment planning.',
    scope: 'Workforce planning',
  },
]
</script>
