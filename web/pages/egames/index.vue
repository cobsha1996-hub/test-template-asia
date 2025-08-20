<template>
    <div class="h-full">
        <div v-if="!isMobile" class="bg-center bg-cover h-full" :style="`background-image: url(${egamesBackground})`">
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container">
                <div class="relative py-5">
                    <div v-if="displayEgamesSpecialImage" class="egames_img is_jw8_special"></div>
                    <div v-else class="egames_img" :style="`background-image: url(${$pub('/img/egames_img.png')})`"></div>
                    <div v-if="providerStore.ready" class="relative game_box">
                        <div v-if="mainStore.loadingGame" class="loading_bg !z-20">
                            <Spinner></Spinner>
                        </div>
                        <div v-for="(l, index) in providerListAPP" :key="index" class="relative">
                            <button type="button" class="btn_egames">
                                <div class="btn_egames_aspect_ratio"></div>
                                <img @click="openAPP(l)" :src="getProviderLogo(l.providerName)" :alt="`${l.category}_${l.providerName}_GAME`"/>
                            </button>
                            <div v-if="['jw8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                                <img v-if="providerStore.meta[l.category][l.providerName] && providerStore.meta[l.category][l.providerName].show_vpn == 1" class="vpn_tag select-none" draggable="false" src="/img/icons/VPN.png" alt="vpn_tag" />
                            </div>
                            <template v-if="ratioInfoDisplay">
                                <div v-for="(value, key) in providerStore.data['egames']" :key="key">
                                    <div v-if="value.providerName == l.providerName && value.ratio" class="ratio-info-text">{{dashboardStore.data.currency}} {{value.ratio}} = 1</div>
                                </div>
                           </template>
                        </div>
                    </div>
                    <div v-else class="relative game_box">
                        <div class="w-full h-[200px] skeleton"></div>
                    </div>
                </div>
            </div>
        </div>
        <MerchantHome v-if="isMobile" category="egames"></MerchantHome>

        <AppModal v-if="!isMobile" :show="appModal" :appModalData="appModalData" @close="appModal = false"></AppModal>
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
        gamesStore.getGames('egames')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('egames')
})

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/games/egames/${p.toUpperCase()}/GAME.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

onMounted(() => {
    if (!isMobile) {
        window.scrollTo(0,0)
    }
})

// APP LIST
const providerListAPP = computed(()=> {
    if (providerStore.ready && gamesStore.egames && gamesStore.egames.ready && gamesStore.egames.list && providerStore.data && providerStore.data.egames) {
        var totalGame = [];
        var arrayAPP = providerStore.data['egames'].filter(obj => obj.mobile_status == '1');
        for (let i = 0; i < arrayAPP.length; i++) {
            totalGame.push(arrayAPP[i]);
        }
        return totalGame; 
    }
    return []
})

const {$api, $toast} = useNuxtApp()
const appModal = ref(false);
const appModalData = ref({
    provider: "",
    provider_name: "-",
    username: "-",
    password: "-",
    url: "-",
    provider_data: null,
});

const openAPP = async (e) => {
    if (!userStore.loggedIn && (!e.url || (e.url && e.url == ''))) {
        mainStore.loginModal = true;
        return
    }
    if (mainStore.loadingGame == true) {
        return;
    }
    mainStore.loadingGame = true;

    if (!userStore.loggedIn && e.url && e.url != '') {
        appModalData.value = {
            provider: e.providerName.toUpperCase(),
            provider_name: e.display_name,
            username: '',
            password: '',
            url: e.url,
            provider_data: e,
        }
    } else {
        const res = await $api('mobile/mobile-login', {
            provider_id: e.id,
            currency: dashboardStore.data.currency,
        });
        if (!res.status) {
            mainStore.loadingGame = false;
            $toast(false, res.msg)
            return
        }
        appModalData.value = {
            provider: e.providerName.toUpperCase(),
            provider_name: e.display_name,
            username: res.data.username,
            password: res.data.password,
            url: res.data.url,
            play_link: res.data.play_link,
            provider_data: e,
        }
    }

    appModal.value = true;
    mainStore.loadingGame = false;
}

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

const egamesBackground = computed(() => {
    if (is_jw8_special.value) {
        return $pub('/img/category_background/bg_egames.jpg');
    }
    if (config.public.MERCHANT == 'dis88') {
        return $pub('/img/category_background/bg_egames.jpg');
    }
    return $pub('/img/bg_egames.png');
})

const displayEgamesSpecialImage = computed(() => {
    if (is_jw8_special.value) {
        return true;
    }
    if (config.public.MERCHANT == 'dis88') {
        return true;
    }
    return false;
})

const ratioInfoDisplay = computed(() => {
  const merchant = config.public.MERCHANT;
  const currency = dashboardStore.data?.currency;
  return (
    (merchant === 'jw8' && currency === 'IDR') ||
    (merchant === 'champ191' && ['IDR', 'VND'].includes(currency))
  );
});

</script>

<style scoped>
.egames_img {
    width: 600px;
    height: 600px;
    position: relative;
    margin: 0 auto;
    background-position: 50% 0%;
    background-repeat: no-repeat;
}

.game_box {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: -150px;
}


.btn_egames {
    width: 200px;
    position: relative;
    margin: 10px;
}

.btn_egames .btn_egames_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.btn_egames img {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    transition: all 0.3s;
}

.isDesktop .btn_egames:hover img {
    transform: translate(-50%, -50%) scale(1.1);
}

@media (max-width: 767px) {
    .egames_img {
        width: 100%;
    }
    .game_box {
        margin-top: -100px;
    }
    .btn_egames {
        width: 100px;
    }
}
</style>