<template>
  <ul class="space-y-4">
    <li
      v-for="a in anomalies"
      :key="a.id"
      class="border rounded-lg p-4 hover:bg-slate-50 transition"
    >
      <div class="flex justify-between">
        <div>
          <p class="font-medium">{{ a.title }}</p>
          <p class="text-sm text-slate-600">
            {{ a.summary }}
          </p>
        </div>
        <span
          class="text-xs px-2 py-1 rounded-full"
          :class="a.confidence === 'High'
            ? 'bg-red-100 text-red-700'
            : 'bg-amber-100 text-amber-700'"
        >
          {{ a.confidence }} confidence
        </span>
      </div>

      <div class="mt-3 text-xs text-slate-500 flex justify-between">
        <span>Detected {{ a.when }}</span>
        <span>Seen in {{ a.count }} inspections</span>
      </div>

      <div class="mt-2 flex gap-4 text-sm">
        <button class="text-blue-600 underline" type="button" @click="emit('view-examples', a)">
          View examples
        </button>
        <button class="text-blue-600 underline">
          Create follow-up
        </button>
      </div>
    </li>
  </ul>
</template>

<script setup>
const emit = defineEmits(['view-examples'])

const anomalies = [
  {
    id: 1,
    title: "Temporary Fix Language Spike",
    summary:
      "Sharp increase in ‘temporary remediation’ phrases across Plant Type B sites",
    confidence: "High",
    when: "last 48 hours",
    count: 17
  },
  {
    id: 2,
    title: "Extended Inspection Durations",
    summary:
      "Narrative length and visit times exceeding baseline in Eastern region",
    confidence: "Medium",
    when: "last 72 hours",
    count: 11
  }
];
</script>
