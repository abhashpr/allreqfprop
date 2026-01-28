<template>
  <section class="space-y-6">

    <!-- Interrogation Controls (no export needed) -->
    <div class="card p-5">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-lg font-semibold text-slate-900">Operations intelligence</h2>
          <p class="text-sm text-slate-600">
            Interrogate AEIS signals with descriptive, diagnostic, and predictive lenses.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-slate-600">Time</span>
            <div class="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              <button type="button" class="px-3 py-1 text-sm rounded-md" :class="timeWindow === '7d' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-50'" @click="timeWindow = '7d'">7d</button>
              <button type="button" class="px-3 py-1 text-sm rounded-md" :class="timeWindow === '30d' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-50'" @click="timeWindow = '30d'">30d</button>
              <button type="button" class="px-3 py-1 text-sm rounded-md" :class="timeWindow === 'qtr' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-50'" @click="timeWindow = 'qtr'">Quarter</button>
            </div>
          </div>

          <label class="flex items-center gap-2">
            <span class="text-xs font-semibold text-slate-600">Baseline</span>
            <select v-model="baseline" class="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white">
              <option value="historical">Historical average</option>
              <option value="last_cycle">Last cycle</option>
            </select>
          </label>

          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-slate-600">Scope</span>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in scopes"
                :key="s"
                type="button"
                class="px-3 py-1 rounded-full text-sm border"
                :class="activeScopes.includes(s) ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'"
                @click="toggleScope(s)"
              >
                {{ s }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Top Signal Strip -->
    <div class="grid grid-cols-4 gap-4">
      <SignalCard
        title="Active Anomalies"
        value="12"
        delta="+3 vs last week"
        tone="danger"
        req="F5.4.2"
      />
      <SignalCard
        title="Narrative Risk Signals"
        value="38"
        delta="+18%"
        req="F5.4.1"
      />
      <SignalCard
        title="SLA Breach Probability"
        value="21%"
        delta="+6%"
        req="F5.2.11"
      />
      <SignalCard
        title="Inspection Backlog"
        value="94"
        delta="-12"
        req="F5.2.7"
      />
    </div>

    <!-- Main Panel -->
    <div class="grid grid-cols-12 gap-6">

      <!-- Anomaly Stream -->
      <div class="col-span-7 card p-5">
        <h2 class="text-lg font-semibold mb-4">
          Live Operational Signals
          <RequirementTag id="F5.4.2"
            description="Explainable anomaly detection across operations" />
        </h2>

        <AnomalyTimeline @view-examples="openExamples('Operational anomaly examples')" />
      </div>

      <!-- Explainability & Context -->
      <div class="col-span-5 space-y-6">
        <div class="card p-5">
        <h2 class="text-lg font-semibold mb-3">
          Why This Matters
          <RequirementTag id="F5.2.7"
            description="Diagnostic analytics explaining root causes" />
        </h2>

        <ExplainabilityPanel @view-examples="openExamples('Inspection narrative examples')" />
        </div>

        <div class="card p-5">
          <h2 class="text-lg font-semibold mb-3">
            Predictive signals (for planning)
            <RequirementTag id="F5.4.1" description="Consume outputs from internal Allianz models" />
          </h2>

          <PredictiveInsightPanel />
        </div>
      </div>

    </div>

    <!-- Version + Provenance -->
    <div class="flex justify-between items-center text-xs text-slate-500">
      <span>
        Based on inspection narratives, routing logs, and SLA history
      </span>
      <VersionBadge />
    </div>

    <InspectionExamplesModal
      :open="examplesOpen"
      :title="examplesTitle"
      :examples="examples"
      @close="examplesOpen = false"
    />

  </section>
</template>
<script setup>
import { ref } from 'vue'

import SignalCard from '@/components/SignalCard.vue'
import RequirementTag from '@/components/RequirementTag.vue'
import AnomalyTimeline from '@/components/AnomalyTimeline.vue'
import ExplainabilityPanel from '@/components/ExplainabilityPanel.vue'
import PredictiveInsightPanel from '@/components/PredictiveInsightPanel.vue'
import VersionBadge from '@/components/VersionBadge.vue'
import InspectionExamplesModal from '@/components/InspectionExamplesModal.vue'

const timeWindow = ref('7d')
const baseline = ref('historical')
const scopes = ['Region', 'Plant type', 'Equipment class']
const activeScopes = ref(['Region'])

function toggleScope(scope) {
  const current = activeScopes.value
  if (current.includes(scope)) {
    activeScopes.value = current.filter(s => s !== scope)
    return
  }
  activeScopes.value = [...current, scope]
}

const examplesOpen = ref(false)
const examplesTitle = ref('Inspection narrative examples')
const examples = ref([
  {
    id: 1,
    site: 'Site: East Region • Plant Type B',
    region: 'Region East',
    siteType: 'Plant Type B',
    excerpt:
      'Inspector noted a temporary fix applied to valve assembly; follow-up recommended due to repeated leakage signs.',
    highlights: ['temporary fix', 'follow-up recommended', 'repeated'],
  },
  {
    id: 2,
    site: 'Site: South Region • Multi-storey facility',
    region: 'Region South',
    siteType: 'Complex access',
    excerpt:
      'Access constraints delayed inspection completion; temporary remediation recorded pending full service window.',
    highlights: ['access constraints', 'delayed completion', 'temporary remediation'],
  },
  {
    id: 3,
    site: 'Site: East Region • Equipment class: Lift Systems',
    region: 'Region East',
    siteType: 'Lift systems',
    excerpt:
      'Narrative contains extended diagnostic notes; high likelihood of follow-up due to component wear indicators.',
    highlights: ['extended notes', 'follow-up', 'wear indicators'],
  },
])

function openExamples(title) {
  examplesTitle.value = title
  examplesOpen.value = true
}
</script>