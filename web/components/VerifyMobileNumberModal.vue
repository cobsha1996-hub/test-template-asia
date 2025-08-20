<template>
  <div v-if="show" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="custom-gradient rounded-lg shadow-lg w-80 p-6 text-center relative">
      <div class="flex justify-center mb-4">
        <div class="rounded-full w-10 h-10 flex items-center justify-center text-xl verify-mobile-info">
          i
        </div>
      </div>
      <p class="mb-6">{{ $t('verify_mobile') }}</p>
      <NuxtLink :to="localePath('/profile')">
          <span class="font-bold py-2 px-6 rounded verify-mobile-info">
            {{ $t('jump_to_page') }}
          </span>
      </NuxtLink>
    </div>
  </div>
</template>
  
<script setup>
const dashboardStore = useDashboardStore()

const show = computed(() => {
  if (!dashboardStore.ready) {
      return false
  }
  if (dashboardStore.data.required_verify_mobile == 1) {
      return true
  }
  return false
})
</script>
  