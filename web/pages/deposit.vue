<template>
    <MerchantDeposit />
</template>

<script setup>
definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const config = useRuntimeConfig()
const mainStore = useMainStore()
const dashboardStore = useDashboardStore()

const getBankRequired = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.bank_required && dashboardStore.data.bank_required == '1') {
        return true;
    }
    return false;
})

watch(() => getBankRequired.value, (isTrue) => {
    if (isTrue) {
        if (config.public.ENV == 'production') {
            if (!['nex289', 'nex191', 'nex789', 'nex855', 'beta345', 'beta911', 'beta855', 'mafa191asia', 'mafa365', 'siam212', 'gcwin99', 'siam66', 'yufa88asia', 'sanuk99asia', 'sing55asia', 'mafa789', 'nex345', 'nex369v2', 'siam345', 'siam369', 'blw99asia', 'beta289', 'gojudiasia', 'jit99', 'tasmama', 'beta289'].includes(config.public.MERCHANT)) {
                mainStore.addBankModal = true;
            }
        } else {
            if (!['gcwin99', 'nex191', 'nex289', 'nex789', 'nex855', 'beta345', 'beta911', 'beta855', 'blw99asia', 'mafa191asia', 'mafa365', 'sanuk99asia', 'siam212', 'yufa88asia', 'sing55asia', 'nex345', 'nex369v2', 'mafa789', 'siam345', 'siam369', 'siam66', 'jaya11', 'jolibet', 'ime88', 'khalti88', 'gojudiasia', 'nex8v2', 'wawin8', 'aw8', 'jw8', 'jit99', 'tasmama', 'beta289'].includes(config.public.MERCHANT)) {
                mainStore.addBankModal = true;
            }
        }
    }
}, {
    immediate: true
});

</script>
