<template>
  <div v-if="open" class="fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/50" @click="emit('close')"></div>
    <div class="relative mx-auto max-w-3xl px-6 py-10">
      <div class="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div class="text-sm text-slate-500">Drill-down examples</div>
            <div class="text-lg font-semibold text-slate-900">{{ title }}</div>
          </div>
          <button type="button" class="btn-secondary" @click="emit('close')">Close</button>
        </div>

        <div class="p-6 space-y-4">
          <div class="text-xs text-slate-500">
            Showing realistic inspection snippets and metadata for review (no algorithm details).
          </div>

          <div v-for="ex in examples" :key="ex.id" class="p-4 rounded-lg border border-slate-200 bg-slate-50">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-sm font-semibold text-slate-900">{{ ex.site }}</div>
              <div class="flex gap-2">
                <span class="badge bg-white text-slate-700 border border-slate-200">{{ ex.region }}</span>
                <span class="badge bg-white text-slate-700 border border-slate-200">{{ ex.siteType }}</span>
              </div>
            </div>

            <p class="text-sm text-slate-700 mt-3 leading-relaxed">{{ ex.excerpt }}</p>

            <div class="flex flex-wrap gap-2 mt-3">
              <span
                v-for="(h, idx) in ex.highlights"
                :key="idx"
                class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-amber-100 text-amber-900 border border-amber-200"
              >
                {{ h }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Inspection narrative examples' },
  examples: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['close'])
</script>
