<template>
  <header class="flex justify-between items-center bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200 px-6 py-4 rounded-lg mb-6">
    <div>
      <h2 class="text-xl font-bold text-slate-900">Dashboard View</h2>
      <p class="text-sm text-slate-600 mt-1">
        👤 <span class="font-semibold">{{ persona }}</span>
      </p>
    </div>

    <VersionBadge />
  </header>
</template>

<script setup>
const persona = "Operations Manager"; // dynamically injected
</script>
