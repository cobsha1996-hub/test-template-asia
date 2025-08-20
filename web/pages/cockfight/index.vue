<template>
    <div class="h-full">
        <div v-if="!isMobile" class="bg-center bg-cover h-full relative" :style="displayCockfightBackground ? `background-image: url(${displayCockfightBackground})` : ''">
            <div v-if="isWon66npr" class="cockfight_item"></div>
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container">
                <div class="relative py-5">
                    <div v-if="is_jw8_special" class="cockfight_img is_jw8_special"></div>
                    <div v-else-if="isWon66npr" class="cockfight_img"></div>
                    <img v-else class="cockfight_img" alt="cockfight_img" :src="$pub('/img/cockfight_img.png')" />
                    <div v-if="gamesStore.cockfight.ready" class="relative game_box">
                        <div v-if="mainStore.loadingGame" class="loading_bg !z-20">
                            <Spinner></Spinner>
                        </div>
                        <div v-for="(l, index) in gameList" :key="index" class="relative" :class="dashboardStore.maintenanceData[l[0].provider_id] ? 'maintenance' : ''">
                            <button type="button" class="btn_cockfight">
                                <div class="btn_cockfight_aspect_ratio"></div>
                                <img @click="playGame(l[0])" :src="getProviderLogo(l[0].provider_name)" :alt="`${l[0].type}_${l[0].provider_name}_GAME`"/> 
                            </button>
                            <template v-if="ratioInfoDisplay">
                                <div v-for="(value, key) in providerStore.data['cockfight']" :key="key">
                                    <div v-if="value.providerName == l[0].provider_name && value.ratio" class="ratio-info-text">{{dashboardStore.data.currency}} {{value.ratio}} = 1</div>
                                </div>
                           </template>
                            <div v-if="['jw8','nex191'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                                <img v-if="providerStore.meta['cockfight'][l[0].provider_name] && providerStore.meta['cockfight'][l[0].provider_name].show_vpn == 1" class="vpn_tag select-none" draggable="false" src="/img/icons/VPN.png" alt="vpn_tag" />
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
                    <div v-else class="relative game_box">
                        <div class="w-full h-[200px] skeleton"></div>
                    </div>
                </div>
            </div>
        </div>
        <MerchantHome v-if="isMobile" category="cockfight"></MerchantHome>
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
const { locale, locales } = useI18n()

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
    if (!providerStore.ready || !gamesStore["cockfight"].ready) {
        return {}
    }
    if (!gamesStore["cockfight"]) {
        return {}
    }
    
    let allGames = gamesStore["cockfight"].list;
    delete allGames.ALL;
    return allGames;
})

const ratioInfoDisplay = computed(() => {
  const merchant = config.public.MERCHANT;
  const currency = dashboardStore.data?.currency;
  return (
    (merchant === 'jw8' && currency === 'IDR') ||
    (merchant === 'champ191' && ['IDR', 'VND'].includes(currency))
  );
});

const getProviderLogo = (p) => {
	if (p) {
        if (isWon66npr.value) {
            return `${config.public.COMMON_BUCKET}game/won66npr/cockfight/${p.toUpperCase()}_web.png`;
        } else {
		    return `${config.public.COMMON_BUCKET}game/games/cockfight/${p.toUpperCase()}/GAME.png`;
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

const isWon66npr = computed(() => {
    if (config.public.MERCHANT == 'won66npr') {
        return true;
    }
    return false;
})

const displayCockfightBackground = computed(() => {
    if (is_jw8_special.value) {
        return $pub('/img/category_background/bg_cockfight.jpg');
    }
    if (config.public.MERCHANT == 'pesobet') {
        return ''
    }
    if (isWon66npr.value) {
        return $pub('/img/cockfight_bg.png');
    }
    return $pub('/img/bg_cockfight.jpg');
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