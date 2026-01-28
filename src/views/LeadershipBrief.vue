<template>
  <div class="space-y-6">
    <div class="card">
      <GenAISummaryPanel />
    </div>

    <!-- Executive Summary -->
    <div class="card bg-gradient-to-r from-slate-50 to-blue-50 border-l-4 border-l-blue-600">
      <h2 class="text-2xl font-bold text-slate-900 mb-2">Executive Summary</h2>
      <p class="text-slate-700 leading-relaxed">
        Q1 operational performance demonstrates strong execution across key metrics with 94.2% SLA compliance. 
        Strategic initiatives in automation are yielding 8% cost reduction. Regional expansion in APAC progressing on schedule.
      </p>
    </div>

    <!-- Key Initiatives -->
    <div class="grid grid-cols-2 gap-6">
      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">⭐ Key Initiatives</h3>
        <div class="space-y-3">
          <div class="flex items-start gap-3">
            <div class="text-green-600 font-bold text-lg">✓</div>
            <div>
              <p class="font-medium text-slate-900">Process Automation</p>
              <p class="text-xs text-slate-600">8% cost reduction | On track Q2</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <div class="text-green-600 font-bold text-lg">✓</div>
            <div>
              <p class="font-medium text-slate-900">Talent Development</p>
              <p class="text-xs text-slate-600">12 certifications completed</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <div class="text-amber-600 font-bold text-lg">⏳</div>
            <div>
              <p class="font-medium text-slate-900">System Modernization</p>
              <p class="text-xs text-slate-600">Phase 2 planning</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">📈 Strategic Metrics</h3>
        <div class="space-y-4">
          <div>
            <div class="flex justify-between items-center mb-1">
              <span class="text-sm font-medium text-slate-700">Revenue Growth</span>
              <span class="text-sm font-bold text-green-700">+14%</span>
            </div>
            <div class="w-full bg-slate-200 rounded-full h-2">
              <div class="bg-green-600 h-2 rounded-full" style="width: 70%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between items-center mb-1">
              <span class="text-sm font-medium text-slate-700">Customer Satisfaction</span>
              <span class="text-sm font-bold text-blue-700">92%</span>
            </div>
            <div class="w-full bg-slate-200 rounded-full h-2">
              <div class="bg-blue-600 h-2 rounded-full" style="width: 92%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between items-center mb-1">
              <span class="text-sm font-medium text-slate-700">Operational Efficiency</span>
              <span class="text-sm font-bold text-emerald-700">88%</span>
            </div>
            <div class="w-full bg-slate-200 rounded-full h-2">
              <div class="bg-emerald-600 h-2 rounded-full" style="width: 88%"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import GenAISummaryPanel from '@/components/GenAISummaryPanel.vue'
</script>
