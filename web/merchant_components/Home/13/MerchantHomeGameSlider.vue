<template>
    <div v-if="!gamesStore[type].noFound">
        <div v-if="!gamesStore[type].getting && gamesStore[type].ready">
            <div v-if="gameListSlides.length > 0" class="flex justify-between items-center gap-4">
                <div class="home-section-title">
                    <div class="flex items-center gap-2 md:gap-3">
                        <div class="w-[22px] md:w-[25px]">
                            <template v-if="config.public.MERCHANT ==  'aw8'">
                                <img :src="$pub(`/img/icons/game_category/${type}.png`)" class="max-w-full" :alt="`${type}`" />
                            </template>
                            <template v-else>
                                <i :class="`icon-${type}-solid`" class="game-icons text-2xl"></i>
                            </template>
                        </div>
                        <div class="text md:text-xl"><slot></slot></div>
                    </div>
                    <!-- <div class="flex items-center">
                        <button class="game_slider g-prev" @click="gameCarousel.prev">
                            <Icon iconClass="icon-angle-back"></Icon>
                        </button>
                        <button class="game_slider g-next" @click="gameCarousel.next">
                            <Icon iconClass="icon-angle-next"></Icon>
                        </button>
                    </div> -->
                </div>
                <div>
                    <NuxtLink v-if="more_url" :to="localePath(more_url)" class="btn_more">{{$t("all")}}</NuxtLink>
                </div>
            </div>
            <div v-if="gameListSlides.length > 0" class="game_tab_row md:mt-2" :class="containerClass">
                <Scroller ref="gameCarousel" :gap="10">
                    <div v-for="(g, i) in gameListSlides" :key="`provider_${props.type}_${i}`" class="flex-shrink-0 game-slide pt-2 md:pt-0 pb-1">
                        <div :key="g.id" class="game_container_game_btn !pt-0" @click="toProviderPage(g)"> 
                            <div class="game_tab" :style="aspectRatioStyle()">
                                <div class="game_img">
                                    <PlaceholderImage :imgPath="getGameImage2(g.providerName)" :alt="`${g.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                </div>
                                <div class="tab_bg"></div>
                                <div class="provider_img">
                                    <PlaceholderImage :imgPath="getProviderLogo2(g.providerName)" :alt="`${g.providerName}`" imageClass="w-full"></PlaceholderImage>
                                </div>
                                <div v-if="dashboardStore.maintenanceData[g.provider_id]" class="maintenance_box">
                                    <div class="flex flex-col justify-center items-center h-full gap-4">
                                        <img class="w-10" src="~/assets/img/icons/warning.png" alt="warning" draggable="false" loading="lazy">
                                        <div class="text-white text-sm">{{$t("under_maintenance")}}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Scroller>
            </div>
        </div>
        <div v-else>
            <div class="skeleton h-6"></div>
            <div class="flex overflow-x-auto none-scrollbar gap-3 mt-2">
                <div class="flex-shrink-0 game-slide !pt-0" v-for="i in 12">
                    <div class="game_container_game_btn flex-shrink-0 !pt-0" v-for="i in 1">
                        <div :style="aspectRatioStyle()" class="skeleton"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    containerClass: String,
    type: {
        type: String,
        required: true
    },
    aspectRatio: Number,
    rows: {
        type: Number,
        default: 1
    },
    more_url: String,
    provider: String,
})
const localePath = useLocalePath();
const aspectRatioStyle = () => {
    if (!props.aspectRatio) {
        return {
            paddingTop: '100%'
        }
    }
    return {
        paddingTop: `calc(100% / ${props.aspectRatio})`
    }
}
const gameCarousel = ref()

const config = useRuntimeConfig()
const checkImg = (e) => {
    if (e) {
        if (e.includes('https')) {
            return e;
        } else {
            return `${config.public.PUBLIC_FE_BUCKET}frontend/web/${e}`;
        }
    } else {
        return `/${config.public.MERCHANT}/img/logo.png`;
    }
}

const imageAvailableMap = ref({})
const getGameImage2 = (p) => {
    if (p) {
        const key = `${props.type}_${p.toUpperCase()}`;
        const basePath = `${config.public.COMMON_BUCKET}game/171x305/${props.type}/${p.toUpperCase()}`;

        if (!(key in imageAvailableMap.value)) {
            imageAvailableMap.value[key] = null
            checkImageExists(`${basePath}.jpg`, key)
        }

        if (imageAvailableMap.value[key] === true) {
            return `${basePath}.jpg`
        } else if (imageAvailableMap.value[key] === false) {
            return `${basePath}.webp`
        } else {
            return `${basePath}.jpg`
        }

	} else {
		return $pub('/img/logo.png');
	}
}

const checkImageExists = (url, key) => {
	const img = new Image()
	img.onload = () => (imageAvailableMap.value[key] = true)
	img.onerror = () => (imageAvailableMap.value[key] = false)
	img.src = url
}

const getProviderLogo2 = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_long_white/${(p.toUpperCase())}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const toProviderPage = (e) => {
    if (e.game_maintenance == "1") {
        return
    }

    if (e.mobile_status == '1') {
        openAPP(e);
        return;
    }

    if (!config.public.LIVE_CASINO_INHOUSE && e.category == 'live') {
        playGame(e);
        return;
    }

    router.push(localePath(`/${props.type}/${e.providerName}`));
}

const dashboardStore = useDashboardStore()
const router = useRouter()
const mainStore = useMainStore()
const gamesStore = useGamesStore()
const providerStore = useProviderStore()
const gameListSlides = computed(() => {
    if (!providerStore.ready || !gamesStore[props.type].ready) {
        return []
    }
    let slides = []

    if (providerStore.data[props.type] && providerStore.data[props.type].length > 0) {
        slides = [ ...providerStore.data[props.type] ]
        slides = slides.map((e) => ({
            ...e,
            img: `${config.public.COMMON_BUCKET}game/220x290/${props.type}/${e.providerName.toUpperCase()}.jpg`,
            img_title: `${config.public.COMMON_BUCKET}game/provider-dropdown/${(e.providerName.toUpperCase())}.png`,
            game_name: e.display_name
        }))
    }
    return slides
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
</script>

<style scoped>
.game_tab .game_img {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
}

.game_tab .provider_img {
    width: 80%;
    height: 100%;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    padding-top: 95%;
}

.game_tab .tab_bg {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
}

.game_tab_row :nth-child(1n+0) .tab_bg {
    background: rgb(197,92,2);
    background: linear-gradient(0deg, rgba(197,92,2,1) 10%, rgba(197,92,2,0) 70%);
}
.game_tab_row :nth-child(2n+0) .tab_bg {
    background: rgb(129,23,23);
    background: linear-gradient(0deg, rgba(129,23,23,1) 10%, rgba(129,23,23,0) 70%);
}
.game_tab_row :nth-child(3n+0) .tab_bg {
    background: rgb(14,65,203);
    background: linear-gradient(0deg, rgba(14,65,203,1) 10%, rgba(14,65,203,0) 70%);
}
.game_tab_row :nth-child(4n+0) .tab_bg {
    background: rgb(16,108,30);
    background: linear-gradient(0deg, rgba(16,108,30,1) 10%, rgba(16,108,30,0) 70%);
}
.game_tab_row :nth-child(5n+0) .tab_bg {
    background: rgb(175,27,175);
    background: linear-gradient(0deg, rgba(175,27,175,1) 10%, rgba(175,27,175,0) 70%);
}
.game_tab_row :nth-child(6n+0) .tab_bg {
    background: rgb(15,109,126);
    background: linear-gradient(0deg, rgba(15,109,126,1) 10%, rgba(15,109,126,0) 70%);
}
.game_tab_row :nth-child(7n+0) .tab_bg {
    background: rgb(110,40,206);
    background: linear-gradient(0deg, rgba(110,40,206,1) 10%, rgba(110,40,206,0) 70%);
}
.game_tab_row :nth-child(8n+0) .tab_bg {
    background: rgb(196,91,0);
    background: linear-gradient(0deg, rgba(196,91,0,1) 10%, rgba(196,91,0,0) 70%);
}
.game_tab_row :nth-child(9n+0) .tab_bg {
    background: rgb(160,121,55);
    background: linear-gradient(0deg, rgba(160,121,55,1) 10%, rgba(160,121,55,0) 70%);
}
.game_tab_row :nth-child(10n+0) .tab_bg {
    background: rgb(28,115,147);
    background: linear-gradient(0deg, rgba(28,115,147,1) 10%, rgba(28,115,147,0) 70%);
}
.game_tab_row :nth-child(11n+0) .tab_bg {
    background: rgb(211,93,31);
    background: linear-gradient(0deg, rgba(211,93,31,1) 10%, rgba(211,93,31,0) 70%);
}
.game_tab_row :nth-child(12n+0) .tab_bg {
    background: rgb(72,76,183);
    background: linear-gradient(0deg, rgba(72,76,183,1) 5%, rgba(172,96,190,1) 30%, rgba(172,96,190,0) 70%);
}
</style>