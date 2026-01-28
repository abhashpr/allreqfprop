<template>
  <div class="space-y-4">
    <div>
      <h3 class="text-base font-semibold text-slate-900">Diagnostic drivers</h3>
      <p class="text-xs text-slate-500 mt-1">
        Evidence-backed signals to support human decision-making.
      </p>
    </div>

    <ul class="text-sm list-disc ml-5 text-slate-700 space-y-1">
      <li v-for="(d, idx) in drivers" :key="idx">{{ d }}</li>
    </ul>

    <div>
      <div class="text-sm font-semibold text-slate-800">Also correlated with</div>
      <div class="flex flex-wrap gap-2 mt-2">
        <span
          v-for="(c, idx) in correlations"
          :key="idx"
          class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
        >
          {{ c }}
        </span>
      </div>
    </div>

    <div class="flex items-center justify-between pt-2 border-t border-slate-200">
      <div class="text-xs text-slate-500">
        Basis: {{ basis }} (versioned). Output is advisory, not automated.
      </div>
      <button
        class="btn-secondary"
        type="button"
        @click="emit('view-examples')"
      >
        View examples
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  drivers: {
    type: Array,
    default: () => [
      'Increase in “temporary fix” language (+32%)',
      'Longer inspection notes than baseline',
      'Repeated mentions across multiple sites',
    ],
  },
  correlations: {
    type: Array,
    default: () => [
      'Inspection duration ↑',
      'Follow-up recommendations ↑',
      'Temporary remediation phrases ↑',
      'SLA stable (for now)',
    ],
  },
  basis: {
    type: String,
    default: '1,284 historical inspections',
  },
})

void props

const emit = defineEmits(['view-examples'])
</script>
