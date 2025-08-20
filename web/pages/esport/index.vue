<template>
    <div class="h-full">
        <div v-if="!isMobile" class="esports_bg" :class="`${is_jw8_special ? 'is_jw8_special' : ''}`">
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container">
                <div v-if="config.public.MERCHANT == 'pesobet'" class="w-full max-w-[900px] mx-auto mt-10">
                    <img class="w-full max-w-[300px] md:max-w-[500px] mx-auto" :src="$pub(`/img/esports_img.png`)" alt="esports_img">
                    <img class="-mt-[100px] md:-mt-[200px]" src="~/assets/img/esport/esport_img_top.png" alt="esport_img_top">
                </div>
                <div v-else-if="config.public.MERCHANT == 'won66npr'" class="w-full max-w-[900px] mx-auto mt-10">
                    <img :src="$pub(`/img/esport_product.png`)" alt="esport_product">
                </div>
                <div v-else class="w-full max-w-[900px] mx-auto mt-10">
                    <img src="~/assets/img/esport/esport_img_top.png" alt="esport_img_top">
                </div>
                <div v-if="gamesStore.esport.ready && dashboardStore.ready" class="flex flex-wrap justify-center w-full lg:w-[900px] mx-auto mt-10 relative" :class="!loaded ? 'opacity-50' : ''">
                    <div v-if="mainStore.loadingGame" class="loading_bg !z-20">
                        <Spinner></Spinner>
                    </div>
                    <div v-for="(l, index) in gameList" :key="index" class="w-[200px] xl:w-[250px] mx-auto relative">
                        <template  v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore.data && dashboardStore.data.currency === 'SGD' ">
                            <img v-if="providerStore.meta['esport'][l[0].provider_name] && providerStore.meta['esport'][l[0].provider_name].show_vpn == 1" class="esport_vpn_tag select-none" draggable="false" src="/img/icons/VPN.png" alt="vpn_tag" />
                        </template>
                        <img :src="getProviderLogo(index)" class="h-[80px] xl:h-[90px] mx-auto" :alt="`esport_${index}`">
                        <button @click="playGame(l[0])" type="button" class="mt-3 mx-auto w-full">
                            <img v-if="config.public.MERCHANT == '66thb'" src="~/assets/img/esport/esport_img_go_2.png" class="w-full" alt="esport_img_go">
                            <img v-else-if="config.public.MERCHANT == 'won66npr'" :src="$pub(`/img/esport_play_btn.png`)" class="w-full" alt="esport_play_btn">
                            <img v-else src="~/assets/img/esport/esport_img_go.png" class="w-full" alt="esport_img_go">
                        </button>
                        <template v-if="ratioInfoDisplay">
                            <div v-for="(value, key) in providerStore.data['esport']" :key="key">
                                <div v-if="value.providerName == l[0].provider_name && value.ratio" class="ratio-info-text">{{dashboardStore.data.currency}} {{value.ratio}} = 1</div>
                            </div>
                        </template>
                        <div v-if="['jw8','nex191'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                            <img v-if="providerStore.meta['esport'][l[0].provider_name] && providerStore.meta['esport'][l[0].provider_name].show_vpn == 1" class="vpn_tag select-none" draggable="false" src="/img/icons/VPN.png" alt="vpn_tag" />
                        </div>
                        <div v-if="dashboardStore.maintenanceData[l[0].provider_id]" class="maintenance_box">
                            <div class="maintenance_text">
                                <div class="maintenance_text_1">
                                    <span v-if="dashboardStore.maintenanceData[l[0].provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[l[0].provider_id].start_date, end_date: dashboardStore.maintenanceData[l[0].provider_id].end_date})}}</span>
                                    <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[l[0].provider_id].start_date})}}</span>
                                </div>
                                <div class="maintenance_text_2">[{{l[0].provider_name}}]</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-else class="flex flex-wrap justify-center w-full lg:w-[900px] mx-auto mt-10 relative">
                    <div class="skeleton w-full h-[150px]"></div>
                </div>
                <img src="~/assets/img/esport/esport_img_text.png" class="w-[400px] mx-auto mt-20" alt="esport_img_text">
                <img src="~/assets/img/esport/esport_img_bottom.png" class="w-[900px] mx-auto mt-20" alt="esport_img_bottom">
            </div>
        </div>
        <MerchantHome v-if="isMobile" category="esport"></MerchantHome>
    </div>
</template>


<script setup>
definePageMeta({
    layout: 'game',
    middleware: 'category',
    scrollToTop: false,
    currencySensitive: true
})
const { isMobile } = useDevice();
const config = useRuntimeConfig();
const mainStore = useMainStore();
const gamesStore = useGamesStore();
const userStore = useUserStore();
const dashboardStore = useDashboardStore();
const providerStore = useProviderStore();
const loaded = ref(true);
const { $pub } = useNuxtApp()
const { locale, locales } = useI18n()

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('esport')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('esport')
})

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider-dropdown/${(p.toUpperCase())}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}


const playGame = (e) => {
    var game = {
        provider_name: e.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: e.provider_id,
        game_id: e.game_id,
        maintenance: dashboardStore.maintenanceData[e.provider_id]
    }
    gamesStore.playGame(game);
}

const gameList = computed(() => {
    if (!providerStore.ready || !gamesStore["esport"].ready) {
        return {}
    }
    if (!gamesStore["esport"]) {
        return {}
    }
    
    let allGames = gamesStore["esport"].list;
    delete allGames.ALL;
    return allGames;
})

onMounted(() => {
    if (!isMobile) {
        window.scrollTo(0,0)
    }
})

const ratioInfoDisplay = computed(() => {
  const merchant = config.public.MERCHANT;
  const currency = dashboardStore.data?.currency;
  return (
    (merchant === 'jw8' && currency === 'IDR') ||
    (merchant === 'champ191' && ['IDR', 'VND'].includes(currency))
  );
});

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

<style scoped>
.esports_bg {
    background-image: url("~/assets/img/esport/esport_bg.png");
    background-size: cover;
    background-position: bottom;
    background-repeat: no-repeat!important;
    padding-bottom: 200px;
    height: 100%;
}
</style>