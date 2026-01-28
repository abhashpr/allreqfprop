<template>
  <!-- F5.2.7: Diagnostic Analytics -->
  <!-- F5.4.1: Pattern Recognition -->
  <!-- F5.4.4: GenAI Summaries -->
  <section class="max-w-5xl mx-auto space-y-6">

    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-lg font-semibold mb-2">
        Inspection Report Insight Extraction
      </h2>

      <!-- Upload (Illustrative only) -->
      <input type="file"
             class="border rounded p-2 w-full"
             disabled />

      <p class="text-xs text-slate-500 mt-2">
        Upload shown for illustration only. Analytics operates on submitted inspection data.
      </p>
    </div>

    <!-- Extracted Signals -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h3 class="font-semibold mb-3">Extracted Signals</h3>
      <ul class="list-disc ml-5 text-sm">
        <li>Risk language detected</li>
        <li>Theme: Temporary Fix</li>
        <li>Theme: Equipment Wear</li>
        <li>Follow-up recommendation present</li>
      </ul>
    </div>

    <!-- Derived Insights -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h3 class="font-semibold mb-3">Derived Insights</h3>
      <p class="text-sm text-slate-700">
        This inspection contributes to an emerging pattern observed across
        Plant Type B sites in the Eastern region. Similar language has been
        detected in 17 other inspections over the past 30 days.
      </p>
    </div>

  </section>
</template>
