<template>
  <div class="space-y-6">
    <!-- Governance Status -->
    <div class="grid grid-cols-4 gap-4">
      <div class="card text-center">
        <div class="text-4xl text-green-600 mb-2">
          <i class="pi pi-check-circle" aria-hidden="true"></i>
        </div>
        <div class="text-sm text-slate-700 font-medium">Compliance Score</div>
        <div class="text-2xl font-bold text-slate-900 mt-1">96%</div>
      </div>
      <div class="card text-center">
        <div class="text-4xl text-blue-600 mb-2">
          <i class="pi pi-list-check" aria-hidden="true"></i>
        </div>
        <div class="text-sm text-slate-700 font-medium">Audits</div>
        <div class="text-2xl font-bold text-slate-900 mt-1">4/4</div>
      </div>
      <div class="card text-center">
        <div class="text-4xl text-amber-600 mb-2">
          <i class="pi pi-book" aria-hidden="true"></i>
        </div>
        <div class="text-sm text-slate-700 font-medium">Policies</div>
        <div class="text-2xl font-bold text-slate-900 mt-1">28</div>
      </div>
      <div class="card text-center">
        <div class="text-4xl text-emerald-600 mb-2">
          <i class="pi pi-shield" aria-hidden="true"></i>
        </div>
        <div class="text-sm text-slate-700 font-medium">Controls</div>
        <div class="text-2xl font-bold text-slate-900 mt-1">42/42</div>
      </div>
    </div>

    <!-- Framework Status -->
    <div class="grid grid-cols-2 gap-6">
      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <i class="pi pi-verified" aria-hidden="true"></i>
          <span>Regulatory frameworks</span>
        </h3>
        <div class="space-y-3">
          <div class="flex justify-between items-center p-3 bg-slate-50 rounded">
            <span class="font-medium text-slate-900">SOC 2 Type II</span>
            <span class="badge bg-green-100 text-green-800">Compliant</span>
          </div>
          <div class="flex justify-between items-center p-3 bg-slate-50 rounded">
            <span class="font-medium text-slate-900">ISO 27001</span>
            <span class="badge bg-green-100 text-green-800">Certified</span>
          </div>
          <div class="flex justify-between items-center p-3 bg-slate-50 rounded">
            <span class="font-medium text-slate-900">GDPR</span>
            <span class="badge bg-green-100 text-green-800">Compliant</span>
          </div>
          <div class="flex justify-between items-center p-3 bg-slate-50 rounded">
            <span class="font-medium text-slate-900">HIPAA</span>
            <span class="badge bg-amber-100 text-amber-800">In Progress</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <i class="pi pi-chart-bar" aria-hidden="true"></i>
          <span>Risk assessment</span>
        </h3>
        <div class="space-y-3">
          <div>
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm font-medium text-slate-700">Critical Risks</span>
              <span class="badge bg-red-100 text-red-800">0</span>
            </div>
          </div>
          <div>
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm font-medium text-slate-700">High Risks</span>
              <span class="badge bg-amber-100 text-amber-800">2</span>
            </div>
          </div>
          <div>
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm font-medium text-slate-700">Medium Risks</span>
              <span class="badge bg-blue-100 text-blue-800">5</span>
            </div>
          </div>
          <div>
            <div class="flex justify-between items-center mb-2">
              <span class="text-sm font-medium text-slate-700">Mitigation Rate</span>
              <span class="font-bold text-green-700">89%</span>
            </div>
            <div class="w-full bg-slate-200 rounded-full h-2">
              <div class="bg-green-600 h-2 rounded-full" style="width: 89%"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-6">
      <div class="col-span-2 card">
        <RoleUsageDashboard />
      </div>

      <div class="card">
        <h3 class="text-lg font-semibold text-slate-900 mb-2">Process optimization</h3>
        <p class="text-sm text-slate-700">
          Visualize lags, bottlenecks, and capacity by geography; review advisory recommendations.
        </p>
        <div class="mt-4">
          <router-link to="/process" class="btn-primary">Open process view</router-link>
        </div>
        <p class="text-xs text-slate-500 mt-3">
          Recommendations are guidance only; decisions remain with the user.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import RoleUsageDashboard from '@/components/RoleUsageDashboard.vue'
</script>
