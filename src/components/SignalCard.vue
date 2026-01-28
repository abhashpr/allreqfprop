<template>
  <div
    class="rounded-xl p-4 border shadow-sm"
    :class="tone === 'danger'
      ? 'border-red-200 bg-gradient-to-br from-red-50 to-white'
      : 'border-slate-200 bg-white'"
  >
    <div class="flex justify-between">
      <p class="text-sm text-slate-600">{{ title }}</p>
      <RequirementTag :id="req" />
    </div>

    <p class="text-3xl font-semibold mt-2 text-slate-900">{{ value }}</p>

    <p class="text-xs mt-1" :class="tone === 'danger' ? 'text-red-700' : 'text-slate-500'">
      {{ delta }}
    </p>
  </div>
</template>

<script setup>
import RequirementTag from './RequirementTag.vue'

defineProps({
  title: String,
  value: String,
  delta: String,
  tone: String,
  req: String
});
</script>
