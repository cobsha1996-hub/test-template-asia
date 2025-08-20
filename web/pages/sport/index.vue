<template>
    <div class="h-full">
        <div v-if="!isMobile" class="sports-bg bg-center bg-cover h-full" :class="`${dashboardStore.data?.currency} ${is_jw8_special ? 'is_jw8_special' : ''}`" :style="config.public.MERCHANT != 'pesobet' ? `background-image: url(${backgroundImage})` : ''">
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container sport">
                <div class="py-7 flex items-center justify-end relative min-h-[1000px]">
                    <img v-if="footBallStarImage" class="sport_character_img" :src="$pub(footBallStarImage)" alt="sport_stars" />
                    <div v-if="gamesStore.sport.ready && providerStore.ready" class="flex flex-wrap w-[800px] relative">
                        <div v-if="mainStore.loadingGame" class="loading_bg !z-20">
                            <Spinner></Spinner>
                        </div>
                        <button @click="playGame(i[0])" v-for="(i, index) in gameList" :key="index" type="button" class="sport_btn placeholder" :class="dashboardStore.maintenanceData[i[0].provider_id] ? 'maintenance' : ''">
                            <div class="sport_btn_aspect_ratio"></div>
                            <img :src="getSportImage(index)" :alt="`sport_${index}`">
                            <div class="sport_btn_bg"></div>
                            <div class="text-white text-sm absolute bottom-3 left-5 z-10 uppercase">{{ index }}</div>
                            <div v-if="['jw8','nex191'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                                <img v-if="providerStore.meta['sport'][i[0].provider_name] && providerStore.meta['sport'][i[0].provider_name].show_vpn == 1" class="sport_vpn_tag select-none" draggable="false" src="/img/icons/VPN.png" alt="vpn_tag" />
                            </div> 
                            <div v-if="dashboardStore.maintenanceData[i[0].provider_id]" class="maintenance_box !rounded-none">
                                <div class="maintenance_text">
                                    <div class="maintenance_text_1">
                                        <span v-if="dashboardStore.maintenanceData[i[0].provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[i[0].provider_id].start_date, end_date: dashboardStore.maintenanceData[i[0].provider_id].end_date})}}</span>
                                        <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[i[0].provider_id].start_date})}}</span>
                                    </div>
                                    <div class="maintenance_text_2">[{{i[0].provider_name}}]</div>
                                </div>
                            </div>

                            <template v-if="ratioInfoDisplay">
                                 <div v-for="(value, key) in providerStore.data['sport']" :key="key">
                                    <div v-if="value.providerName == i[0].provider_name && value.ratio" class="sport-ratio-info-text ratio-info">{{dashboardStore.data.currency}} {{value.ratio}} = 1</div>
                                </div>
                            </template>    
                        </button>
                    </div>
                    <div v-else class="flex flex-wrap w-[800px] relative">
                        <button v-for="i in 8" :key="i" type="button" class="sport_btn">
                            <div class="skeleton sport_btn_aspect_ratio"></div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <MerchantHome v-if="isMobile" category="sport"></MerchantHome>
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
const { $pub } = useNuxtApp();
const { localeProperties } = useI18n()
const providerStore = useProviderStore();
const { locale, locales } = useI18n()

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('sport')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('sport')
})

const isWon66npr = computed(() => {
    if (config.public.MERCHANT == 'won66npr') {
        return true;
    }
    return false;
})

const getSportImage = (p) => {
    if (p) {
        if (is_jw8_special.value) {
            return `${$pub(`/img/category_background/sport_provider/${p.toUpperCase()}.jpg`)}`;
        } else if (config.public.MERCHANT == 'dis88'){
            return `${$pub(`/img/sports_provider/${p.toUpperCase()}.png`)}`;
        } else if (isWon66npr.value){
            return `${config.public.COMMON_BUCKET}game/won66npr/sport/${p.toUpperCase()}_web.png`;
        } else {
            return `${config.public.COMMON_BUCKET}game/games/sport/page/${p.toUpperCase()}.jpg`;
        }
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
    if (!providerStore.ready || !gamesStore["sport"].ready) {
        return {}
    }
    if (gamesStore["sport"].list) {
        if (!gamesStore["sport"].list) {
            return {}
        }
        
        let allGames = gamesStore["sport"].list;
        delete allGames.ALL;
        return allGames;
    }
    return {}
})

const ratioInfoDisplay = computed(() => {
  const merchant = config.public.MERCHANT;
  const currency = dashboardStore.data?.currency;
  return (
    (merchant === 'jw8' && currency === 'IDR') ||
    (merchant === 'champ191' && ['IDR', 'VND'].includes(currency))
  );
});

onMounted(() => {
    if (!isMobile) {
        window.scrollTo(0,0)
    }
})

const footBallStarImage = computed(() => {
    if (config.public.MERCHANT == 'dis88') {
        return ''
    }
    if (config.public.MERCHANT == 'cambo8') {
        return ''
    }
    if (config.public.MERCHANT == '8mbets') {
        return ''
    }
    if (config.public.MERCHANT == '66thb') {
        if (mainStore.lang == 'en') {
            return '/img/bg-sport2-en.png'
        } else if (mainStore.lang == 'th') {
            return '/img/bg-sport2-th.png'
        } else {
             return '/img/bg-sport2.png'
        }
    }
    if (is_jw8_special.value) {
        return ''
    }
    if (isWon66npr.value) {
        return '/img/sport_char.png'
    }
    return '/img/bg-sport2.png'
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

const backgroundImage = computed(() => {
    if (config.public.MERCHANT == 'cambo8') {
        return $pub('/img/bg_sport_2.jpg');
    }
    if (isWon66npr.value) {
        return $pub('/img/sport_bg.png');
    }
    return $pub('/img/bg_sport.jpg');
})
</script>


<style scoped>
.sport_btn {
    overflow: hidden;
    position: relative;
    margin: 10px;
    width: calc(50% - 20px);
}

.sport_btn .sport_btn_aspect_ratio {
    width: 100%;
    padding-top: calc(100% / 1.666666);
}

.sport_btn img {
    width: 100%;
    position: absolute;
    transition: all 0.3s;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
}
.isDesktop .sport_btn:hover img {
    transform: translate(-50%, -50%) scale(1.2);
}
.sport_btn_bg {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: all 0.3s;
}
.isDesktop .sport_btn:hover .sport_btn_bg {
    opacity: 1;
}

.sport_btn.sport_btn.maintenance {
    cursor: default!important;
}

.isDesktop .sport_btn.maintenance:hover img {
    transform: translate(-50%, -50%) scale(1);
}
.isDesktop .sport_btn.maintenance:hover .sport_btn_bg {
    opacity: 0;
}

.sport_btn .ratio-info{
    border-top-left-radius: 9999px;
    border-bottom-left-radius: 9999px;
    right: 0;
    bottom: 10px;

}

.sport_btn .top-rounded-right {
  top: 10px;
  right: 10px;
  border-radius: 9999px;
}
</style>