<template>
    <div class="h-full">
        <div v-if="!isMobile" class="lottery_bg" :class="`${is_jw8_special ? 'is_jw8_special' : ''}`">
            <MarqueeAnnounce></MarqueeAnnounce>
            <GameLotteryContainer type="lottery"></GameLotteryContainer>
        </div>
        <MerchantHome v-if="isMobile" category="lottery"></MerchantHome>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'game',
    middleware: 'category',
    scrollToTop: false,
    currencySensitive: true
})
const config = useRuntimeConfig();
const { isMobile } = useDevice();
const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore()
const providerStore = useProviderStore()
const userStore = useUserStore()
const { locale, locales } = useI18n()

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('lottery')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('lottery')
})

onMounted(() => {
    if (!isMobile) {
        window.scrollTo(0,0)
    }
})

const is_jw8_special = computed(() => {
    if (config.public.MERCHANT == 'jw8' && locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency && findCurrency == 'MYR') {
            return true
        }
        if (findCurrency && findCurrency == 'SGD') {
            return true
        }
        return false
    }
    return false
})
</script>