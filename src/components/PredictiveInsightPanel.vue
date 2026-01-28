<template>
  <div class="space-y-4">
    <div>
      <h3 class="text-base font-semibold text-slate-900">Predictive insights (planning)</h3>
      <p class="text-xs text-slate-500 mt-1">
        Forecast signals and historical outcomes to support operations planning.
      </p>
    </div>

    <ul class="space-y-3">
      <li v-for="(p, idx) in predictions" :key="idx" class="flex items-start gap-3">
        <span class="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">{{ idx + 1 }}</span>
        <div>
          <div class="text-sm font-semibold text-slate-900">{{ p.title }}</div>
          <div class="text-sm text-slate-700">{{ p.detail }}</div>
          <div v-if="p.note" class="text-xs text-slate-500 mt-1">{{ p.note }}</div>
        </div>
      </li>
    </ul>

    <div class="pt-2 border-t border-slate-200 flex items-center justify-between">
      <div class="text-xs text-slate-500">Basis: {{ basis }} (versioned).</div>
      <span class="badge bg-slate-100 text-slate-700 border border-slate-200">Decision support</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  predictions: {
    type: Array,
    default: () => [
      {
        title: 'Follow-up visit likelihood',
        detail: '72% of similar inspections required a follow-up visit within 30 days.',
        note: 'Use for scheduling and capacity planning.',
      },
      {
        title: 'Defect severity trend (90 days)',
        detail: 'Sites with this profile show increased defect severity within 90 days.',
        note: 'Surface early interventions; do not auto-action.',
      },
      {
        title: 'Inspection complexity risk',
        detail: 'Historically lower completion success for this site category.',
        note: 'Prepare spares, access equipment, and contingency time.',
      },
    ],
  },
  basis: {
    type: String,
    default: '1,284 historical inspections',
  },
})
</script>
