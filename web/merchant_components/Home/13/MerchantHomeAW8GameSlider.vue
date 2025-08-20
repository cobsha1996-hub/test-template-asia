<template>
    <div v-if="!gamesStore[type].noFound">
        <div v-if="!gamesStore[type].getting && gamesStore[type].ready">
            <div v-if="gameListSlides.length > 0" class="flex items-center gap-4">
                <div class="home-section-title"><slot></slot></div>
                <!-- <div>
                    <NuxtLink v-if="more_url" :to="localePath(more_url)" class="btn_more">{{ $t("all") }}</NuxtLink>
                </div> -->
                <div class="flex gap-2">
                    <button class="g-prev" :disabled="isAtStart" :class="{ 'opacity-40 pointer-events-none': isAtStart }" @click="onPrev">
                        <svg width="16" height="16" viewBox="0 0 16 16">
                            <path
                            fill-rule="evenodd"
                            :class="isAtStart ? 'fill-gray-400' : 'fill-white'"
                            d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"
                            />
                        </svg>
                    </button>

                    <button
                    class="g-next" :disabled="isAtEnd" :class="{ 'opacity-40 pointer-events-none': isAtEnd }" @click="onNext">
                        <svg width="16" height="16" viewBox="0 0 16 16">
                            <path
                            fill-rule="evenodd"
                            :class="isAtEnd ? 'fill-gray-400' : 'fill-white'"
                            d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                            />
                        </svg>
                    </button>
                </div>
            </div>
            <div v-if="gameListSlides.length > 0" class="game_tab_row mt-2 md:mt-2" :class="containerClass">
                <div v-if="props.type == 'hot' || props.type == 'exclusivepriority' || props.type == 'show'">
                    <Scroller ref="gameCarousel" :gap="20" class="hot-game-slider">
                        <div v-for="t in gameListSlides" :key="t.id" class="flex-shrink-0 game-slide !gap-y-0">
                            <div :key="t.id" class="game_container_game_btn !pt-1" @click="playGame(t)">
                                <div class="game_tab" :style="aspectRatioStyle()">
                                    <div class="game_img">
                                        <img class="w-full h-full" :src="checkImg(t.img)" alt="">
                                    </div>
                                    <div class="tab_bg"></div>
                                    <div v-if="dashboardStore.maintenanceData[t.provider_id]" class="maintenance_box">
                                        <div class="flex flex-col justify-center items-center h-full gap-4">
                                            <img class="w-10" src="~/assets/img/icons/warning.png" alt="warning"
                                                draggable="false" loading="lazy">
                                            <div class="text-sm font-semibold">{{ (t.game_lang &&
                                                t.game_lang[mainStore.lang]) ?
                                                t.game_lang[mainStore.lang] : t.game_name }}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="ml-1 pt-1">{{ (t.game_lang && t.game_lang[mainStore.lang])
                                ?
                                t.game_lang[mainStore.lang] : t.game_name }}</div>
                        </div>
                    </Scroller>
                </div>
                <div v-else>
                    <div ref="gameCarousel" :gap="10" class="flex !gap-x-2 !sm:gap-x-5 overflow-x-auto none-scrollbar">
                        <div v-for="(g, i) in gameListSlides" :key="`provider_${props.type}_${i}`"
                            class="provider-game-slider !gap-x-2 !sm:gap-x-5 whitespace-nowrap">
                            <div :key="g.id" class="game_container_game_btn !pt-[70px] !w-[107px] h-[70px] sm:!w-[130px] sm:h-[100px] md:!w-[200px] md:h-[140px] lg:!w-[250px] lg:h-[160px]" @click="toProviderPage(g)">
                                <div class="game_tab" :style="aspectRatioStyle()">
                                    <div class="game_img">
                                        <img class="w-full h-full" :src="getGameImage2(g.providerName)" alt="">
                                    </div>
                                    <div v-if="dashboardStore.maintenanceData[g.provider_id]" class="maintenance_box">
                                        <div class="flex flex-col justify-center items-center h-full gap-4">
                                            <img class="w-10" src="~/assets/img/icons/warning.png" alt="warning"
                                                draggable="false" loading="lazy">
                                            <div class="text-white text-sm">{{ $t("under_maintenance") }}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="ml-1 text-xs sm:text-sm font-semibold pt-1">{{ g.fullname }}</div>
                        </div>
                    </div>
                </div>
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

const {isMobile} = useDevice()
const dashboardStore = useDashboardStore()
const router = useRouter()
const mainStore = useMainStore()
const gamesStore = useGamesStore()
const { $pub, $categoryName } = useNuxtApp();
const providerStore = useProviderStore()
const localePath = useLocalePath();
const aspectRatioStyle = () => {
    if (!props.aspectRatio) {
        return {
            paddingTop: '70%' // Makes it more rectangular (2:1 ratio)
        }
    }
    return {
        paddingTop: `calc(100% / (${props.aspectRatio} * 1))` // Adjust width-to-height ratio
    }
}
const gameCarousel = ref()

const isAtStart = ref(true)
const isAtEnd = ref(false)

const updateScrollState = () => {
  const el = gameCarousel.value?.$el || gameCarousel.value
  if (!el) return
  const { scrollLeft, scrollWidth, clientWidth } = el
  isAtStart.value = scrollLeft <= 0
  isAtEnd.value = scrollLeft + clientWidth >= scrollWidth - 1
}


onMounted(() => {
  const el = gameCarousel.value?.$el || gameCarousel.value
  if (!el) return
  el.addEventListener("scroll", updateScrollState)
  setTimeout(() => {
    updateScrollState()
  }, 300)
})

const onNext = () => {
  gameCarousel.value?.next?.()

  setTimeout(() => {
    updateScrollState()
  }, 100)
}

const onPrev = () => {
  gameCarousel.value?.prev?.()

  setTimeout(() => {
    updateScrollState()
  }, 100)
}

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

const gameListSlides = computed(() => {
    if (!providerStore.ready || !gamesStore[props.type].ready) {
        return [];
    }

    let slides = [];
    if (props.type === 'hot' || props.type === 'exclusivepriority' || props.type === 'show') {
        slides = gamesStore[props.type].list;
    } else {
        slides = [...providerStore.data[props.type]];
        slides = slides.map((e) => ({
            ...e,
            img: `${config.public.COMMON_BUCKET}game/220x290/${props.type}/${e.providerName.toUpperCase()}.jpg`,
            img_title: `${config.public.COMMON_BUCKET}game/provider-dropdown/${e.providerName.toUpperCase()}.png`,
            game_name: e.display_name
        }));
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
    padding-top: 100%;
}

.game_tab .tab_bg {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
}


@media screen and (min-width: 1400px) {
    .hot-game-slider .game-slide {
        width: calc(30% - 9.6px);
        max-width: 172px;
    }
    .provider-game-slider .game-slide {
        width: calc(60% - 9.6px) !important;
        width: 250px !important;
    }
}

.hot-game-slider .game_container_game_btn{
    border-radius: 6px;
}

.provider-game-slider .game_container_game_btn{
    border-radius: 6px;
}

.provider_game_container_game_btn {
    position: relative;
    cursor: pointer;
    transition: all 0.3s;
    overflow: hidden;
    border-radius: 16px;
    -o-user-select: none;
    -moz-user-select: none;
    -webkit-user-select: none;
    user-select: none;
}

.g-next svg path, .g-prev svg path {
    fill: #F4F4F5;
}

.home-section-title{
    font-size: 16px;
}
</style>