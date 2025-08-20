<template>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="hot" provider="ALL" :aspectRatio="0.75" :rows="1">{{ $t('hot_games') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="sport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="sport">{{ $t('sports') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="live" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="live">{{ $t('casino') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="slot" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('slots') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="card" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="card">{{ $t('card') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="fish" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="fish">{{ $t('fish') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="esport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="esport">{{ $t('esports') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="lottery" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="lottery">{{ $t('lottery') }}</MerchantHomeGameSlider>
    </div>
    <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="cockfight" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="cockfight">{{ $t('cockfight') }}</MerchantHomeGameSlider>
    </div>
    <!-- <div class="mt-3 md:mt-10">
        <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="instantwin" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="instantwin">{{ $t('instantwin') }}</MerchantHomeGameSlider>
    </div> -->
</template>
<script setup>
const props = defineProps({
    type: String
});

const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore();
const providerStore = useProviderStore();
const mainStore = useMainStore();
const userStore = useUserStore();

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('slot')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('slot')
})

const selected_index_tab = ref("ALL");
onMounted(() => {
    const homeProvider = window.localStorage.getItem('homeProvider');
    window.localStorage.removeItem("homeProvider")
    if (homeProvider) {
        selected_index_tab.value = homeProvider;
    }
})
</script>