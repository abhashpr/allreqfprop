<template>
  <div class="min-h-screen bg-slate-50 text-slate-800">
    <PersonaHeader />
    <main class="px-6 py-4">
      <slot />
    </main>
    <GovernanceDrawer />
  </div>
</template>

<script setup>
    import PersonaHeader from '@/components/PersonaHeader.vue'
</script>