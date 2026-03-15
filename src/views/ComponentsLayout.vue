<template>
  <mu-sidebar />

  <div class="grid mt-2 mb-4">
    <!-- Spacer that matches the sidebar width so content is never obscured -->
    <div class="grid-col-3 sidebar-spacer" />

    <div class="grid-col-9">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import MuSidebar from '@/components/MuSidebar.vue'
</script>

<style scoped>
/* When the sidebar hides, collapse the spacer too */
@media (max-width: 84rem) {
  .sidebar-spacer {
    display: none;
  }
}
</style>
