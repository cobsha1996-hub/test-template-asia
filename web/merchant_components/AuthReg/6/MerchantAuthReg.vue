<template>
    <MerchantAuthRegCurrency2 v-if="dashboardStore.data && (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'SGD')" />
    <MerchantAuthRegCurrency1 v-else />
</template>

<script setup>
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
</script>