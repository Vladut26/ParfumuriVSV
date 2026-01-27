<script setup>
import { useToastStore } from '@/stores/toast';
const toastStore = useToastStore();
</script>

<template>
  <div class="toast toast-top toast-end fixed z-[9999] p-4 mt-20">
    
    <TransitionGroup name="toast-fade">
      <div 
        v-for="toast in toastStore.toasts" 
        :key="toast.id"
        class="alert shadow-lg min-w-[250px]"
        :class="{
          'alert-success': toast.type === 'success',
          'alert-error': toast.type === 'error',
          'alert-warning': toast.type === 'warning',
          'alert-info': toast.type === 'info'
        }"
      >
        <span v-if="toast.type === 'success'">✅</span>
        <span v-else-if="toast.type === 'error'">❌</span>
        <span v-else-if="toast.type === 'warning'">‼️‼️</span>
        <span v-else>ℹ️</span>

        <span>{{ toast.message }}</span>
      </div>
    </TransitionGroup>

  </div>
</template>

<style scoped>
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.5s ease;
}
.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>