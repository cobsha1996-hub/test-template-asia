<template>
    <template v-if="dashboardStore.data && dashboardStore.data.currency">
        <MerchantLoginCurrency2 v-if="dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'SGD'" />
        <MerchantLoginCurrency1 v-else />
    </template>
</template>

<script setup>
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
</script>