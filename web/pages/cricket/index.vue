<template>
    <div class="h-full">
        <div v-if="!isMobile" class="cricket-bg bg-center bg-cover h-full" :class="dashboardStore.data?.currency" :style="`background-image: url(${displayCricketBackground})`">
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container">
                <div class="relative py-5">
                    <div v-if="config.public.MERCHANT == '8mbets' && dashboardStore.ready && ['BDT','NPR'].includes(dashboardStore.data?.currency)" class="w-[600px] aspect-square"></div>
                    <img v-else class="cricket_img" alt="cricket_img" :src="$pub('/img/cricket_img.png')" />
                    <div v-if="gamesStore.cricket.ready" class="relative game_box">
                        <div v-if="mainStore.loadingGame" class="loading_bg !z-20">
                            <Spinner></Spinner>
                        </div>
                        <div v-for="(l, index) in gameList" :key="index" class="relative" :class="dashboardStore.maintenanceData[l[0].provider_id] ? 'maintenance' : ''">
                            <button type="button" class="btn_cricket">
                                <div class="btn_cricket_aspect_ratio"></div>
                                <img class="cricket_game_img" @click="playGame(l[0])" :src="getGameImage(l[0].provider_name)" :alt="`${l[0].type}_${l[0].provider_name}_game_image`"/> 
                                <img class="cricket_provider_logo" :src="getProviderLogo(l[0].provider_name)" :alt="`${l[0].type}_${l[0].provider_name}_provider_image`"/>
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
        <MerchantHome v-if="isMobile" category="cricket"></MerchantHome>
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
const { $pub } = useNuxtApp()

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('cricket')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('cricket')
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

const getGameImage = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/games/cricket/${p.toUpperCase()}/DD.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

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

onMounted(() => {
    if (!isMobile) {
        window.scrollTo(0,0)
    }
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
.cricket_img {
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


.btn_cricket {
    width: 200px;
    position: relative;
    margin: 10px;
}

.btn_cricket .btn_cricket_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.btn_cricket .cricket_game_img {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    transition: all 0.3s;
}

.btn_cricket .cricket_provider_logo {
    width: 100%;
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%) scale(1);
    transition: all 0.3s;
}

.isDesktop .btn_cricket:hover .cricket_game_img {
    transform: translate(-50%, -50%) scale(1.1);
}

.isDesktop .btn_cricket:hover .cricket_provider_logo {
    transform: translateX(-50%) scale(1.1);
}

@media (max-width: 767px) {
    .cricket_img {
        width: 100%;
    }
    .game_box {
        margin-top: -100px;
    }
    .btn_cricket {
        width: 100px;
    }
}
</style>