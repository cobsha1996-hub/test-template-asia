<template>
	<div class="w-full z-50 play-top-bar">
		<div class="w-full flex items-center justify-between h-[50px] md:h-[90px] bg-[var(--header-bg)] px-[15px] md:px-5">
            <div class="flex items-center">
                <NuxtLink :to="localePath('/')" class="header_logo header-play-game-logo mr-1 relative">
                    <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 topbar_logo_skeleton_size" :class="{ 'staging' : config.public.ENV != 'production' }"></div>
                    <div v-else class="header_logo_img" :class="`${dashboardStore.data && dashboardStore.data.currency ? dashboardStore.data.currency : ''} ${config.public.ENV != 'production' ? 'staging' : ''}`"></div>
                </NuxtLink>
                <div v-if="displayDomainUrl" class="game-play-url">{{displayDomainUrl}}</div>
            </div>
            <div class="flex items-center">
                <div v-if="!isMobile && userStore.data.username" class="game_header_text_color_1 text-base mr-[10px] hidden md:block" v-html="$t('hi_user', {username: `<span class='game_header_text_color_2'>${userStore.data.username}</span>`})"></div>
                <button class="game_header_text_color_2 mr-3" @click="toFullScreen">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M5.828 10.172a.5.5 0 0 0-.707 0l-4.096 4.096V11.5a.5.5 0 0 0-1 0v3.975a.5.5 0 0 0 .5.5H4.5a.5.5 0 0 0 0-1H1.732l4.096-4.096a.5.5 0 0 0 0-.707zm4.344 0a.5.5 0 0 1 .707 0l4.096 4.096V11.5a.5.5 0 1 1 1 0v3.975a.5.5 0 0 1-.5.5H11.5a.5.5 0 0 1 0-1h2.768l-4.096-4.096a.5.5 0 0 1 0-.707zm0-4.344a.5.5 0 0 0 .707 0l4.096-4.096V4.5a.5.5 0 1 0 1 0V.525a.5.5 0 0 0-.5-.5H11.5a.5.5 0 0 0 0 1h2.768l-4.096 4.096a.5.5 0 0 0 0 .707zm-4.344 0a.5.5 0 0 1-.707 0L1.025 1.732V4.5a.5.5 0 0 1-1 0V.525a.5.5 0 0 1 .5-.5H4.5a.5.5 0 0 1 0 1H1.732l4.096 4.096a.5.5 0 0 1 0 .707z"/>
                    </svg>
                </button>
                <button @click="refreshGame" type="button" class="mr-2">
                    <div class="icon_restore" :class="refreshing ? 'spin': ''">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                            <g id="Group_41272" data-name="Group 41272" transform="translate(3034 14600)">
                                <rect id="Rectangle_54447" data-name="Rectangle 54447" transform="translate(-3034 -14600)" fill="none"/>
                                <g id="refresh_-_icon" data-name="refresh - icon" transform="translate(-3029 -14595)">
                                <g id="Group_619" data-name="Group 619">
                                    <path id="Path_3410" data-name="Path 3410" d="M249.568,22.579l2.025-.253a1.669,1.669,0,0,0,1.445-1.854,1.643,1.643,0,0,0-1.853-1.446l-6.09.76a1.666,1.666,0,0,0-1.445,1.846l.751,6.175a1.658,1.658,0,1,0,3.29-.408l-.278-2.3a16.617,16.617,0,0,1-9.87,29.953,1.66,1.66,0,1,0,0,3.316,19.93,19.93,0,0,0,12.025-35.793Z" transform="translate(-217.446 -18.372)" fill="#403c79"/>
                                    <path id="Path_3411" data-name="Path 3411" d="M24.04,41.666a1.658,1.658,0,1,0-3.29.408l.278,2.3A16.617,16.617,0,0,1,30.9,14.416a1.66,1.66,0,1,0,0-3.316A19.934,19.934,0,0,0,18.88,46.9l-2.025.253a1.669,1.669,0,0,0-1.445,1.854,1.643,1.643,0,0,0,1.853,1.446l6.09-.76A1.666,1.666,0,0,0,24.8,47.849Z" transform="translate(-11.003 -11.1)" fill="#403c79"/>
                                </g>
                                </g>
                            </g>
                        </svg>
                    </div>
                </button>
                <div v-if="!isMobile" class="w-[1px] h-5 ml-[10px] mr-[10px] topbar-space-container"></div>
                <a :href="localePath('/deposit')" target="_blank" class="topbar_btn_2 mr-[10px] flex items-center" v-track="'deposit_btn_2'">{{ $t('deposit') }}</a>
                <button type="button" @click="back">
                    <svg class="w-5 h-5 game_header_close_btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
                    </svg>
                </button>
            </div>
        </div>
	</div>
</template>

<script setup>
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
const router = useRouter();
const route = useRoute()
const { isMobile } = useDevice()
const { locale, locales } = useI18n()
const mainStore = useMainStore()
const userStore = useUserStore()
const localePath = useLocalePath()

const props = defineProps(['gameId', 'providerId', 'currency'])

const emit = defineEmits(['refresh', 'fullscreen'])
const { $api, $toast, $safeJsonParse } = useNuxtApp()
const refreshing = ref(false)
const refreshGame = async () => {
    if (!userStore.loggedIn || refreshing.value) {
        return
    }

    refreshing.value = true;
    userStore.getBal()
    const res = await $api('game/login-game', {
        currency: props.currency,
        provider_id: props.providerId,
        game_id: props.gameId,
    });
    if(!res.status || !res.data.auto_status) {
        refreshing.value = false;
        $toast(res.status, res.msg);
        return
    }

    const res2 = await $api('game/auto-transfer', {
        provider_id: props.providerId,
        gid: props.gameId,
        currency: props.currency,
    });
    refreshing.value = false;
    if(!res2.status) {
        $toast(res2.status, res2.msg);
        return
    }
    emit('refresh', {
        url: res.data.url,
        type: res.data.type,
        providerId: props.providerId,
        gameId: props.gameId
    })
}

const back = async () => {
    // await $api('wallet/restore-balance')
    const res = await userStore.getBal()
    if(!res.status) {
        $toast(res.status, res.msg)
    }

    if (mainStore.isAutomation) {
        localStorage.removeItem('local-automation')
        mainStore.isAutomation = false
        router.replace({
            path: localePath(mainStore.automationRoute),
            query: {
                automation: '1920'
            }
        })
    } else {
        let lastpg = localStorage.getItem('lastpg')
        if (lastpg) {
            router.replace({ path: lastpg })
        } else {
            router.replace(localePath('/'))
        }
    }

    // if (window.history.state.back) {
    //     console.log(2, window.history.state)
    //     router.replace(window.history.state.back)
    //     return
    // }
    // router.replace(localePath('/'))
}

onMounted(() => {
    const isAutomation = localStorage.getItem('local-automation')
    if (isAutomation) {
        const json = $safeJsonParse(isAutomation)
        mainStore.isAutomation = json.is_automation;
        mainStore.automationRoute = json.route
    }
})

const toFullScreen = () => {
    /* window.open(window.location.href + '?fs=1', '_blank');
    back() */
    emit('fullscreen')
}

const displayDomainUrl = computed(() => {
  if (typeof window !== 'undefined' && config.public.MERCHANT == 'jw8') {
    return window.location.hostname.replace(/^www\./, '');
  }
  return '';
});

</script>


<style scoped>
.icon_restore {
    position: relative;
    transform: rotate(0deg);
    transition: all linear 1s;
}

.icon_restore.spin {
    transform: rotate(720deg);
}

.header_logo {
    width: 150px;
}

@media (max-width: 1024px) {
    .header_logo {
        width: 100px;
    }
}

@media (max-width: 350px) {
    .header_logo {
        width: 70px;
    }
}
</style>