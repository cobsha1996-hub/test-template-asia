<template>
    <!-- <template v-if="pageReady"> -->
        <ReferralUserLite v-if="config.public?.IS_LITE_MODE" />
        <MerchantReferralUser v-else />
    <!-- </template> -->
</template>

<script setup>
const config = useRuntimeConfig()
// const dashboardStore = useDashboardStore()
// const localePath = useLocalePath()

definePageMeta({
    layout: 'account',
    middleware: ['referral-user']
})
// const pageReady = ref(false);

// const checkPageReady = () => {
//     let data = dashboardStore?.data;
//     if (dashboardStore.ready) {
//         if (data?.agent_bonus_display?.agent_bonus == '1') {
//             return navigateTo(localePath('/agent-bonus'))
//         } else {
//             pageReady.value = true;
//         }
//     }
// };

// watch(() => dashboardStore.ready, checkPageReady);

// onMounted(checkPageReady);
</script>
