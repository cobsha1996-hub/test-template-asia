<template>
    <section v-if="!gameStore[type].noFound" class="section_home-gameshows py-5">
        <div class="container">
            <div class="flex items-center justify-between">
                <h2 v-if="title" class="color-orange text-[24px] font-[900]">{{title}}</h2>
                <NuxtLink v-if="url" :to="localePath(url)" class="text-white flex items-center lowercase">
                    {{ config.public.MERCHANT == 'demov3' ? $t("more_shows") : $t("more_games") }} 
                    <svg class="arrow_icon ml-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8.944 15.592">
                        <path id="_17" data-name="17" d="M7.83,15.592a1.118,1.118,0,0,1-.794-.324L.325,8.557a1.118,1.118,0,0,1,0-1.577L7.036.269A1.118,1.118,0,0,1,8.613,1.846L2.7,7.763l5.917,5.917a1.118,1.118,0,0,1-.783,1.913Z" transform="translate(8.944 15.592) rotate(180)" fill="#ff4e00"/>
                    </svg>
                </NuxtLink>
            </div>
            <div v-if="gameStore[type].ready">
                <div class="md:mt-2 game_slider">
                    <Scroller v-if="gameStore[type].ready && gameListSlides.length > 0" ref="gameCarousel" :gap="12">
                        <div v-for="slide in gameListSlides" :key="slide" class="flex-shrink-0 game-slide pt-3 pb-1">
                            <div v-for="g in slide" :key="g.id" class="game_container_game_btn placeholder !pt-0" @click="playGame(g)"> 
                                <div :style="aspectRatioStyle()">
                                    <div class="game_container_game_img_box">
                                        <div class="game_container_game_img_box_relative">
                                            <img class="game_container_game_img" :src="checkImg(g.img)" :alt="`${g.img}`" loading="lazy">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Scroller>
                </div>
            </div>
            <div v-else class="md:mt-2 game_slider">
                <div class="flex overflow-x-auto none-scrollbar gap-3 mt-2">
                    <div class="flex-shrink-0 game-slide pt-3 pb-1" v-for="i in 11">
                        <div class="game_container_game_btn flex-shrink-0 !pt-0">
                            <div :style="aspectRatioStyle()" class="skeleton"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    type: {
        type: String,
        required: true
    },
    aspectRatio: Number,
    rows: {
        type: Number,
        default: 1
    },
    title: String,
    url: String,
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
            // return `https://s3.ap-southeast-1.amazonaws.com/common-public/220x290/${e}`;
            return `${config.public.PUBLIC_FE_BUCKET}frontend/web/${e}`;
        }
    } else {
        return `/${config.public.MERCHANT}/img/logo.png`;
    }
}

const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const gameStore = useGamesStore()
const providerStore = useProviderStore()
/* const gameList = computed(() => {
    if (!providerStore.ready || !gameStore[props.type].ready) {
        return []
    }
    return gameStore[props.type].list;
})
 */
const gameListSlides = computed(() => {
    if (!providerStore.ready || !gameStore[props.type].ready) {
        return []
    }
    let slides = []
    for (let i = 0; i < gameStore[props.type].list.length; i++) {
        if (i % props.rows == 0) {
            slides.push([gameStore[props.type].list[i]])
        }
        else {
            slides[slides.length - 1].push(gameStore[props.type].list[i])
        }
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
    gameStore.playGame(game);
}
</script>