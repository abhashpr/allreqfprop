<template>
  <!-- F5.4.2: Anomaly Detection -->
  <!-- F5.3.2: Threshold / signal-based alerts -->
  <ul class="space-y-3">
    <li v-for="a in anomalies" :key="a.id"
        class="border rounded-lg p-3 hover:bg-slate-50">
      <div class="flex justify-between">
        <span class="font-medium">{{ a.title }}</span>
        <span class="text-xs text-red-600">{{ a.confidence }}</span>
      </div>

      <!-- F5.4.2: Explainable anomaly output -->
      <p class="text-sm text-slate-600 mt-1">
        {{ a.explanation }}
      </p>

      <!-- F5.4.2: Write-back workflow placeholder -->
      <button class="mt-2 text-sm text-blue-600 underline">
        Create D365 Case
      </button>
    </li>
  </ul>
</template>


<script setup>
const anomalies = [
  { id: 1, title: "Inspection Narrative Risk – Plant Type B" },
  { id: 2, title: "Delayed Completion Language – Region East" }
];
</script>
