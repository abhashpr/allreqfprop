<template>
  <div class="space-y-4">
    <div class="flex items-start justify-between gap-4">
      <div>
        <h3 class="text-base font-semibold text-slate-900">GenAI operational summary</h3>
        <p class="text-xs text-slate-500 mt-1">
          Guided, governed narrative layer summarizing versioned AEIS outputs (advisory only).
        </p>
      </div>

      <div class="flex items-center gap-2">
        <span class="badge bg-slate-100 text-slate-700 border border-slate-200">{{ timeWindowLabel }}</span>
        <span
          class="badge border"
          :class="confidenceTone"
        >
          Confidence: {{ confidence }}
        </span>
      </div>
    </div>

    <div class="p-4 rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-white">
      <p class="text-sm text-slate-800 leading-relaxed whitespace-pre-line">{{ summary }}</p>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-semibold text-slate-600">Sources</span>
        <span
          v-for="(s, idx) in sources"
          :key="idx"
          class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white text-slate-700 border border-slate-200"
        >
          {{ s }}
        </span>
      </div>

      <div class="flex items-center gap-2">
        <span class="text-xs text-slate-500">Data version: <span class="font-mono">{{ dataVersion }}</span></span>
        <button type="button" class="btn-secondary" @click="emit('refresh')">Refresh summary</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  timeWindowLabel: { type: String, default: 'Last 30 days' },
  confidence: { type: String, default: 'High' },
  dataVersion: { type: String, default: 'v2025.03.01' },
  sources: {
    type: Array,
    default: () => ['Inspection narratives', 'Anomaly signals', 'Forecast outputs', 'Operational KPIs'],
  },
  summary: {
    type: String,
    default: () =>
      'Inspection narratives indicate an emerging risk pattern across Plant Type B sites in the Eastern region, driven by temporary remediation practices and extended inspection durations.\n\nWhile current SLA performance remains within tolerance, predictive indicators suggest increased breach risk over the next 3–4 weeks if inspection capacity is not adjusted.\n\nIn comparable historical scenarios, follow-up inspections were required in 72% of cases.',
  },
})

const emit = defineEmits(['refresh'])

const confidenceTone = (() => {
  const c = String(props.confidence || '').toLowerCase()
  if (c.includes('high')) return 'bg-green-100 text-green-800 border-green-200'
  if (c.includes('medium')) return 'bg-amber-100 text-amber-800 border-amber-200'
  return 'bg-slate-100 text-slate-700 border-slate-200'
})()
</script>
