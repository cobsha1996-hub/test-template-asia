<template>
    <div class="bg-page-referral relative">
        <div v-if="isMobile" class="flex flex-col h-full sticky z-50 top-0" :style="`top: ${mainStore.redeemBannerHeight + mainStore.downloadBarHeight + mainStore.topBarHeight}px`">
            <MobileQuickNav @back="onBack" :title="$t('invite_friends')"></MobileQuickNav>
        </div>
        
        <div class="p-4 md:p-6 mx-auto" style="max-width: 1200px;">
            <ReferralInfo v-if="!loading" />
            <div v-else class="grid gap-3">
                <div v-for="n in 6" :key="n" class="skeleton h-[75px]"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const mainStore = useMainStore()
const router = useRouter()
const localePath = useLocalePath()
const { $getCurrency, $api, $toast } = useNuxtApp()
const currency = $getCurrency()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/'))
    }
    else {
        router.back()
    }
}

const loading = ref(true)
const refSummary = ref()
provide('refSummary', refSummary)
const refLeaderboard = ref()
provide('refLeaderboard', refLeaderboard)
const refReceivedBonus = ref()
provide('refReceivedBonus', refReceivedBonus)
const getReferralDashboard = async () => {
    loading.value = true
    const res = await $api('referral/get-referral-dashboard', {
        currency: currency,
    })
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    
    refSummary.value = res.data.web_data
    refLeaderboard.value = res.data.leaderboard
    refReceivedBonus.value = res.data.receive_bonus
    nextTick(() => {
        loading.value = false
    })
}

onMounted(() => {
    getReferralDashboard()
})
</script>