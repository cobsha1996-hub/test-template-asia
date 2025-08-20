<template>
    <div v-if="config.public?.IS_LITE_MODE" class="h-full relative lite-mode">
        <div v-show="gameURL && !fullScreen" class="play-topbar-lite">
            <PlayTopBarLite
                :gameId="gameId"
                :providerId="providerId"
                :currency="currency"
                @refresh="refreshHandler"
                @fullscreen="handleFullScreen"
            />
        </div>
        <div v-show="fullScreen" class="fixed top-0 left-1/2 -translate-x-1/2 z-10" style="width: 80px;">
            <button class="px-2 py-1 flex items-center justify-center w-full bg-[var(--header-bg)] rounded-b-md close_fullscreen_btn" @click="fullScreen=false">
                <svg xmlns="http://www.w3.org/2000/svg" class="close-fullscreen-icon" width="16" height="16" fill="#fff" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67z"/>
                </svg>
            </button>
        </div>
        <div :key="refreshKey" v-if="gameURL" class="w-full relative z-[2]" style="height: var(--window-height)">
            <iframe ref="gameIframe" v-if="config.public.MERCHANT == 'mmyg77' && provider_name == 'THREESING'" sandbox="allow-scripts allow-same-origin allow-top-navigation allow-forms allow-popups" referrerpolicy="no-referrer" id="game-iframe" frameborder="0" class="game-iframe h-full w-full transition-all" :class="{'game-ifram-full': fullScreen}" :allowfullscreen="allowFullScreenProvider"></iframe>
            <iframe ref="gameIframe" v-else referrerpolicy="no-referrer" frameborder="0" id="game-iframe" class="game-iframe h-full w-full transition-all" :class="{'game-iframe-full': fullScreen}" :allowfullscreen="allowFullScreenProvider"></iframe>
        </div>
        <div class="flex items-center justify-center absolute left-0 top-0 w-full h-full" style="height: var(--window-height)">
            <div v-if="config.public.MERCHANT == 'dis88'" style="width: 250px;">
                <img v-if="loadingImage" :src="loadingImage"/>
            </div>
            <div v-else>
                <div class="play-game-logo mb-4 mobile" style="width: 150px;"></div>
                <div class="play-game-spinner">
                    <Spinner />
                </div>
            </div>
        </div>
        <StatusModal :show="showErrorModal" :success="false" :cta="$t('back_to_home')" @close="handleClose">
            <div>{{ $t('failed_to_load_game') }}</div>
        </StatusModal>
    </div>
    <div v-else class="h-full relative">
        <div v-show="gameURL && !fullScreen" class="fixed top-0 left-0 w-full z-10">
            <PlayTopBar
                :gameId="gameId"
                :providerId="providerId"
                :currency="currency"
                @refresh="refreshHandler"
                @fullscreen="handleFullScreen"
            />
        </div>
        <div v-show="fullScreen" class="fixed top-0 left-1/2 -translate-x-1/2 z-10" style="width: 80px;">
            <button class="px-2 py-1 flex items-center justify-center w-full bg-[var(--header-bg)] rounded-b-md close_fullscreen_btn" @click="fullScreen=false">
                <svg xmlns="http://www.w3.org/2000/svg" class="close-fullscreen-icon" width="16" height="16" fill="#fff" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67z"/>
                </svg>
            </button>
        </div>
        <div :key="refreshKey" v-if="gameURL" class="w-full relative z-[2]" style="height: var(--window-height)">
            <iframe ref="gameIframe" v-if="config.public.MERCHANT == 'mmyg77' && provider_name == 'THREESING'" sandbox="allow-scripts allow-same-origin allow-top-navigation allow-forms allow-popups" referrerpolicy="no-referrer" id="game-iframe" frameborder="0" class="game-iframe h-full w-full transition-all" :class="{'game-ifram-full': fullScreen}" :allowfullscreen="allowFullScreenProvider"></iframe>
            <iframe ref="gameIframe" v-else referrerpolicy="no-referrer" frameborder="0" id="game-iframe" class="game-iframe h-full w-full transition-all" :class="{'game-iframe-full': fullScreen}" :allowfullscreen="allowFullScreenProvider"></iframe>
        </div>
        <div class="flex items-center justify-center absolute left-0 top-0 w-full h-full" style="height: var(--window-height)">
            <div v-if="config.public.MERCHANT == 'dis88'" style="width: 250px;">
                <img v-if="loadingImage" :src="loadingImage"/>
            </div>
            <div v-else>
                <div class="play-game-logo mb-4" style="width: 150px;"></div>
                <div class="play-game-spinner">
                    <Spinner />
                </div>
            </div>
        </div>
        <StatusModal :show="showErrorModal" :success="false" :cta="$t('back_to_home')" @close="handleClose">
            <div>{{ $t('failed_to_load_game') }}</div>
        </StatusModal>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'empty',
    middleware: ['auth']
})
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const localePath = useLocalePath()
const {$decodeString} = useNuxtApp()
const { locale, locales } = useI18n()

const route = useRoute()
const router = useRouter()
const fullScreen = ref(false)
const loadingImage = ref("")

const showErrorModal = ref(false)
const gameURL = ref('')
const gameStore = useGamesStore()
const gameIframe = ref()

const gameId = ref()
const providerId = ref()
const currency = ref()
const provider_name = ref("");

const back = () => {
    let lastpg = localStorage.getItem('lastpg')

    if (lastpg) {
        router.replace({ path: lastpg })
    } else {
        if (window.history.state.back) {
            router.replace(window.history.state.back)
            return
        } else {
            router.replace(localePath('/'))
        }
    }

}

const allowFullScreenProvider = ref(false);

const init = async () => {
    if (!route.params.play) {
        router.replace(localePath('/'))
        return
    }
/*     if (route.query.fs) {
        fullScreen.value = true
    } */
    try {
        const gameJSON = $decodeString(route.params.play)
        const game = useNuxtApp().$safeJsonParse(gameJSON)
        provider_name.value = game.provider_name;
        if (game.provider_name == 'DS88') {
            allowFullScreenProvider.value = true;
        }
        gameId.value = game.game_id
        providerId.value = game.provider_id
        currency.value = game.currency
        let gameResponse = await gameStore.playGame(game, true)

        if (gameResponse) {
            gameURL.value = gameResponse;
            nextTick(() => {
                let iframe2 = document.getElementById("game-iframe");
                if(gameURL.value.gameType == 'html'){
                    iframe2.srcdoc = gameURL.value.game_url;
                }
                else{
                    // force to load with https
                    if (gameURL.value.game_url.indexOf('https') < 0) {
                        gameURL.value.game_url = gameURL.value.game_url.replace('http', 'https')
                    }
                    iframe2.src = gameURL.value.game_url;
                }
            })
        }
        else {
            showErrorModal.value = true
        }
    }
    catch(err) {
        back()
    }
}
onBeforeMount(()=>{
  if(config.public.MERCHANT == 'dis88'){
      loadingImage.value = `/${config.public.MERCHANT}/logo_animate.gif?t=${new Date().getTime()}`
  }
})
onMounted(() => {
    init()
})
onUnmounted(()=>{
    loadingImage.value = ''
})

// force hide livechat
let liveChatStyle = null
const applyLiveChatStyle = () => {
    if (liveChatStyle) return
    liveChatStyle = document.createElement('style')
    liveChatStyle.innerHTML = `#chat-widget-container {display: none !important;}`
    document.head.appendChild(liveChatStyle)
}

const removeLiveChatStyle = () => {
    if (!liveChatStyle) return
    liveChatStyle.remove()
    liveChatStyle = null
}
onMounted(() => {
    applyLiveChatStyle()
})
onBeforeUnmount(() => {
    removeLiveChatStyle()
})

const refreshKey = ref(1)
const refreshHandler = ({url,type}) => {
    gameURL.value.game_url = url
    gameURL.value.gameType = type
    refreshKey.value++
    nextTick(() => {
        let iframe2 = document.getElementById("game-iframe");
        if(gameURL.value.gameType == 'html'){
            iframe2.srcdoc = gameURL.value.game_url;
        }
        else{
            // force to load with https
            if (gameURL.value.game_url.indexOf('https') < 0) {
                gameURL.value.game_url = gameURL.value.game_url.replace('http', 'https')
            }
            iframe2.src = gameURL.value.game_url;
        }
    })
}

const handleFullScreen = () => {
    fullScreen.value = true
}

const handleClose = () => {
    let lastpg = localStorage.getItem('lastpg')
    if (lastpg) {
        router.replace(lastpg)
    } else {
        router.replace(localePath('/'))
    }
}

const {isMobile} = useDevice()
const iframePadding = computed(() => {
    if (fullScreen.value) {
        return {'padding-top': '0px'}
    }
    if (isMobile) {
        return {'padding-top': '50px'}
    }
    return {'padding-top': '90px'}
})
</script>

<style scoped>
.game-iframe {
    padding-top: 50px;
}

@media screen and (min-width: 768px) {
    .game-iframe {
        padding-top: 90px;
    }

    .lite-mode .game-iframe {
        padding-top: 50px;
    }
}

.game-iframe.game-iframe-full {
    padding-top: 0px !important;
}
</style>