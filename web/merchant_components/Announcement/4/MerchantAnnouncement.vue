<template>
    <MerchantAnnouncementCurrency2 v-if="dashboardStore.data && dashboardStore.data.currency &&  (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'SGD')" />
    <MerchantAnnouncementCurrency1 v-else />
</template>

<script setup>
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
</script>