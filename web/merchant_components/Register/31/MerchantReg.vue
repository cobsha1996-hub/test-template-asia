<template>
    <template v-if="dashboardStore.data && dashboardStore.data.currency && mainStore.setDefaultCurrency">
        <MerchantRegCurrency1 v-if="mainStore.setDefaultCurrency == 'MYR'" />
        <MerchantRegCurrency2 v-else />
    </template>
</template>

<script setup>
const dashboardStore = useDashboardStore();
const config = useRuntimeConfig()
const mainStore = useMainStore()
</script>