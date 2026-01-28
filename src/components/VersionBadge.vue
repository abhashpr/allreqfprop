<template>
  <!-- F5.2.13, F5.2.14: Data Versioning (Analytics & Reports) -->
  <div class="badge bg-emerald-100 text-emerald-800 border border-emerald-300">
    <span class="font-semibold mr-1">
      📦 Data Version
    </span>
    <span class="font-mono text-xs">
      {{ version }}
    </span>
  </div>
</template>

<script setup>
// F5.2.13: Fixed snapshot reference
const version = "v2025.03.01";
</script>
