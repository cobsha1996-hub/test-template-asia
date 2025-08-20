<template>
        <div v-if="config.public?.IS_LITE_MODE" class="h-full relative lite-mode">
        <div v-show="gameURL && !fullScreen" class="play-topbar-lite">
            <PlayTopBarLite @fullscreen="handleFullScreen" />
        </div>
        <div v-show="fullScreen" class="fixed top-0 left-1/2 -translate-x-1/2 z-10" style="width: 80px;">
            <button class="px-2 py-1 flex items-center justify-center w-full bg-[var(--header-bg)] rounded-b-md close_fullscreen_btn" @click="fullScreen=false">
                <svg xmlns="http://www.w3.org/2000/svg" class="close-fullscreen-icon" width="16" height="16" fill="#fff" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67z"/>
                </svg>
            </button>
        </div>
        <div :key="refreshKey" v-if="gameURL" class="w-full relative z-[2]" style="height: var(--window-height)">
            <iframe ref="gameIframe" referrerpolicy="no-referrer" frameborder="0" id="game-iframe" class="game-iframe h-full w-full transition-all" :class="{'game-iframe-full': fullScreen}" :allowfullscreen="allowFullScreenProvider"></iframe>
        </div>
        <div class="flex items-center justify-center absolute left-0 top-0 w-full h-full" style="height: var(--window-height)">
            <div>
                <div class="play-game-logo mb-4 mobile" style="width: 150px;"></div>
                <div class="play-game-spinner">
                    <Spinner />
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
definePageMeta({
    layout: 'empty',
})
const config = useRuntimeConfig()
const localePath = useLocalePath()
const {$decodeString} = useNuxtApp()

const route = useRoute()
const router = useRouter()
const fullScreen = ref(false)
const loadingImage = ref("")
const refreshKey = ref(1)

const gameURL = ref('')
const gameIframe = ref()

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
    if (!route.params.games) {
        router.replace(localePath('/'))
        return
    }
    try {
        const gameJSON = $decodeString(route.params.games)
        gameURL.value = gameJSON;
        nextTick(() => {
            let iframe2 = document.getElementById("game-iframe");
            if (gameURL.value.indexOf('https') < 0) {
                gameURL.value = gameURL.value.replace('http', 'https')
            }
            iframe2.src = gameURL.value;
        })
    }
    catch(err) {
        back()
    }
}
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

const handleFullScreen = () => {
    fullScreen.value = true
}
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