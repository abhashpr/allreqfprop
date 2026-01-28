<template>
  <!-- Requirement reference badge with tooltip -->
  <span
    class="ml-2 cursor-help inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 hover:bg-blue-200 transition"
    :title="description"
    role="tooltip"
  >
    🔖 {{ id }}
  </span>
</template>

<script setup>
defineProps({
  id: String,
  description: String
});
</script>
