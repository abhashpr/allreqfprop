<template>
  <div class="space-y-6">
    <!-- Territory Summary Cards -->
    <div class="grid grid-cols-3 gap-4">
      <div class="card">
        <div class="text-sm text-slate-600 font-medium">Total Regions</div>
        <div class="text-3xl font-bold text-slate-900 mt-2">12</div>
        <div class="text-xs text-slate-600 mt-2">Across EMEA & APAC</div>
      </div>
      <div class="card">
        <div class="text-sm text-slate-600 font-medium">Performance Index</div>
        <div class="text-3xl font-bold text-slate-900 mt-2">8.4/10</div>
        <div class="text-xs text-green-600 mt-2">All regions above target</div>
      </div>
      <div class="card">
        <div class="text-sm text-slate-600 font-medium">Headcount Utilization</div>
        <div class="text-3xl font-bold text-slate-900 mt-2">89%</div>
        <div class="text-xs text-slate-600 mt-2">18 FTEs allocated</div>
      </div>
    </div>

    <!-- Regional Data Table -->
    <div class="card">
      <h3 class="text-lg font-semibold text-slate-900 mb-4">🗺️ Regional Performance</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="border-b border-slate-200">
            <tr class="text-left">
              <th class="pb-3 font-semibold text-slate-700">Region</th>
              <th class="pb-3 font-semibold text-slate-700">Manager</th>
              <th class="pb-3 font-semibold text-slate-700">Performance</th>
              <th class="pb-3 font-semibold text-slate-700">Growth</th>
              <th class="pb-3 font-semibold text-slate-700">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr>
              <td class="py-3"><span class="font-medium text-slate-900">Europe</span></td>
              <td class="py-3 text-slate-700">Sarah Mitchell</td>
              <td class="py-3"><span class="text-green-700 font-medium">9.2/10</span></td>
              <td class="py-3 text-green-600">↑ 12%</td>
              <td class="py-3"><span class="badge bg-green-100 text-green-800">On Track</span></td>
            </tr>
            <tr>
              <td class="py-3"><span class="font-medium text-slate-900">Asia Pacific</span></td>
              <td class="py-3 text-slate-700">James Chen</td>
              <td class="py-3"><span class="text-amber-700 font-medium">7.8/10</span></td>
              <td class="py-3 text-amber-600">↑ 5%</td>
              <td class="py-3"><span class="badge bg-amber-100 text-amber-800">Monitor</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
