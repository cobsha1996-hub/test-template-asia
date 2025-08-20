<template>
    <div class="h-full">
        <div v-if="!isMobile" class="cricket-bg bg-center bg-cover h-full" :class="dashboardStore.data?.currency" :style="`background-image: url(${displayCricketBackground})`">
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container">
                <div class="relative py-5">
                    <img class="cockfight_img" alt="cockfight_img" :src="$pub('/img/cockfight_img.png')" />
                    <div v-if="gamesStore.cockfight.ready" class="relative game_box">
                        <div v-if="mainStore.loadingGame" class="loading_bg !z-20">
                            <Spinner></Spinner>
                        </div>
                        <div v-for="(l, index) in gameList" :key="index" class="relative" :class="dashboardStore.maintenanceData[l[0].provider_id] ? 'maintenance' : ''">
                            <button type="button" class="btn_cockfight">
                                <div class="btn_cockfight_aspect_ratio"></div>
                                <img @click="playGame(l[0])" :src="getProviderLogo(l[0].provider_name)" :alt="`${l[0].type}_${l[0].provider_name}_GAME`"/> 
                            </button>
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
                    <div v-else class="relative game_box">
                        <div class="w-full h-[200px] skeleton"></div>
                    </div>
                </div>
            </div>
        </div>
        <template v-if="isMobile">
		    <MerchantGameContainerMobile v-if="config.public?.IS_NORMAL_SPORT_PAGE" type="cricket"></MerchantGameContainerMobile>
            <div v-else class="overflow-y-auto" :style="`height: calc(var(--window-height) - 100px - ${redeemBannerHeight}px)`">
                <MerchantHomeGameContainerMobile category="cricket" :hideMenu="true"></MerchantHomeGameContainerMobile>
            </div>
        </template>
    </div>
</template>


<script setup>
definePageMeta({
    layout: 'game',
    middleware: ['uppercase', 'category'],
    currencySensitive: true
})
const { isMobile } = useDevice();
const config = useRuntimeConfig();
const mainStore = useMainStore();
const gamesStore = useGamesStore();
const userStore = useUserStore();
const dashboardStore = useDashboardStore();
const providerStore = useProviderStore();
const { $pub } = useNuxtApp()

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('cockfight')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('cockfight')
})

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
    if (!providerStore.ready || !gamesStore["cricket"].ready || !dashboardStore.ready) {
        return []
    }
    if (!gamesStore["cricket"]) {
        return []
    }
    var rebuildGameList = [];
    for (let i = 0; i < providerStore.data["cricket"].length; i++) {
        var getCricket = gamesStore["cricket"].list[providerStore.data["cricket"][i].providerName];
        if (getCricket && getCricket.length > 0) {
            rebuildGameList.push(getCricket)
        }
    }
    return rebuildGameList;
})

const getProviderLogo = (p) => {
	if (p) {
        if (config.public.MERCHANT == "8mbets" && dashboardStore.data.currency == "BDT"  && p == "SABA") {
            return `${config.public.COMMON_BUCKET}game/provider-dropdown/SABA_CRICKET.png`;
        } else {
            return `${config.public.COMMON_BUCKET}game/provider-dropdown/${p.toUpperCase()}.png`;
        }
	} else {
		return $pub('/img/logo.png');
	}
}

const redeemBannerHeight = ref(0);
let getRedeemBanner = null;

const initBannerCheck = () => {
    if (getRedeemBanner) { // already added event, skip
        return
    }
    getRedeemBanner = document.querySelector(".redeemBanner");
    if (!getRedeemBanner) { // element not found, skip
        return
    }
    window.addEventListener('resize', resizeHandlerRedeemBanner);
    resizeHandlerRedeemBanner();
}

const resizeHandlerRedeemBanner = () => {
    if (getRedeemBanner) {
        redeemBannerHeight.value = getRedeemBanner.clientHeight;
    } else {
        redeemBannerHeight.value = 0;
    }
}

onMounted(() => {
    if (mainStore.showRedeemBanner) {
        setTimeout(() => {
            initBannerCheck()
        }, 300)
    }
})


watch(() => mainStore.showRedeemBanner, (isTrue) => {
    if (isTrue) {
        nextTick(() => {
			setTimeout(() => {
				initBannerCheck()
			}, 300)
        })
    }
    else {
        window.removeEventListener('resize', resizeHandlerRedeemBanner);
        resizeHandlerRedeemBanner();
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandlerRedeemBanner);
})

const isWon66npr = computed(() => {
    if (config.public.MERCHANT == 'won66npr') {
        return true;
    }
    return false;
})

const displayCricketBackground = computed(() => {
    if (isWon66npr.value) {
        return $pub('/img/cricket_bg.png');
    }
    return $pub('/img/bg_cricket.jpg');
})
</script>

<style scoped>
.cockfight_img {
    width: 600px;
    position: relative;
    margin: 0 auto;
}

.game_box {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: -150px;
}


.btn_cockfight {
    width: 200px;
    position: relative;
    margin: 10px;
}

.btn_cockfight .btn_cockfight_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.btn_cockfight img {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    transition: all 0.3s;
}

.isDesktop .btn_cockfight:hover img {
    transform: translate(-50%, -50%) scale(1.1);
}

@media (max-width: 767px) {
    .cockfight_img {
        width: 100%;
    }
    .game_box {
        margin-top: -100px;
    }
    .btn_cockfight {
        width: 100px;
    }
}
</style>