<template>
    <div v-if="!gameStore[type].noFound">
        <div v-if="!gameStore[type].getting">
            <!-- <div v-if="gameStore[type].ready && gameListSlides.length > 0" class="flex justify-between items-center gap-4">
                <div class="flex gap-2">
                    <button class="g-prev" @click="gameCarousel.prev">
                        <svg width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/></svg>
                    </button>
                    <button class="g-next" @click="gameCarousel.next">
                        <svg width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/></svg>
                    </button>
                </div>
            </div> -->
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

/* 
const checkFavourite = (e) => {
    var checkGameFavourite = mainStore.userFavourite.find(obj => obj == e.game_id);
    if (checkGameFavourite) {
        return "favourite"
    } else {
        return ""
    }
}

const favouriteGame = async(e) => {
	if (userStore.loggedIn) {
        var checkGameFavourite = mainStore.userFavourite.find(obj => obj == e.game_id);
        if (checkGameFavourite) {
            const findGameID = mainStore.userFavourite.indexOf(e.game_id);
            mainStore.userFavourite.splice(findGameID, 1);
        } else {
            mainStore.userFavourite.push(e.game_id);
        }
	} else {
		mainStore.loginModal = true;
	}
} */
</script>