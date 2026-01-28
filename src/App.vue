<template>
  <div id="app" class="min-h-screen">
    <!-- <header class="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg border-b border-slate-700">
      <div class="max-w-7xl mx-auto px-6 py-8">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold tracking-tight">Allianz Analytics</h1>
            <p class="text-slate-300 text-sm mt-1">Enterprise Insight & Operations Platform</p>
          </div>
          <div class="text-right text-sm text-slate-400">
            <div>Intelligence Portal</div>
          </div>
        </div>
      </div>
    </header> -->

    <nav class="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-6 py-3">
        <Menubar :model="items" class="border-0" >
          <template #start>
            <button
              type="button"
              class="bg-white flex items-center gap-3 mr-4 px-2 py-1 rounded-md hover:bg-slate-50 transition"
              @click="router.push('/')"
              aria-label="Allianz home"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/1c/Allianz.png"
                alt="Allianz"
                class="h-6 w-auto"
                loading="lazy"
              />
              <span class="text-sm font-semibold text-slate-900 hidden sm:inline">Allianz AEIS</span>
            </button>
          </template>
        </Menubar>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-6 py-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Menubar from 'primevue/menubar'
import { useRouter } from 'vue-router'

const router = useRouter()

const items = [
  { label: 'Operations', icon: 'pi pi-chart-line', command: () => router.push('/') },
  { label: 'Territory', icon: 'pi pi-map', command: () => router.push('/territory') },
  { label: 'Leadership', icon: 'pi pi-briefcase', command: () => router.push('/leadership') },
  { label: 'Governance', icon: 'pi pi-shield', command: () => router.push('/governance') },
  { label: 'Process', icon: 'pi pi-sitemap', command: () => router.push('/process') },
]
</script>

