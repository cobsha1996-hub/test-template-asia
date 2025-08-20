<template>
    <div class="container">
        <div class="lite-header-container">
            <div class="flex flex-col gap-3 pt-2">
                <div class="flex justify-start items-center gap-3">
                    <div class="lite-profile-icon">
                        <Icon iconClass="icon-h5-menu-account" />
                    </div>
                    <div>{{ userStore.data?.username || '*******' }}</div>
                </div>
                <div>
                    <div class="flex items-center">
                        <div class="lite-available-balance">{{ $t('available_balance') }}</div>
                        <button type="button" @click="ToggleBalanceVisibility" class="lite-balance-visibility-button">
                            <Icon v-if="balanceShow" iconClass="icon-visibility" />
                            <Icon v-else iconClass="icon-invisible" />
                        </button>
                    </div>
                    <div>
                        <div v-if="balanceShow" class="lite-balance-text">{{ userStore.loggedIn ? $fn(processedBal, 2) : '0.00' }}</div>
                        <div v-else class="lite-balance-text">{{ '****' }}</div>
                    </div>
                </div>
            </div>
            <div v-if="!userStore.loggedIn" class="flex flex-col gap-3">
                <button type="button" class="btn lite-btn-primary" @click="triggerRegister">{{ $t('sign_up') }}</button>
                <button type="button" class="btn outline-primary lite-btn-secondary" @click="triggerLogin">{{ $t('login') }}</button>
            </div>
            <div v-if="userStore.loggedIn" class="flex flex-col gap-3">
                <NuxtLink :to="localePath('/deposit')" class="btn lite-btn-primary">{{ $t('deposit') }}</NuxtLink>
                <NuxtLink :to="localePath('/withdrawal')" class="btn outline-primary lite-btn-secondary">{{ $t('withdrawal') }}</NuxtLink>
            </div>
        </div>
        <div class="mt-5">
            <div class="lite-game-title">{{ $t('popular_games') }}</div>
            <div class="lite-game-title-line"></div>

            <div class="mt-5">
                <div v-if="gamesStore['lite'].ready" class="grid grid-cols-2 gap-5">
                    <div v-for="g in gameList" :key="g.id" class="flex flex-col">
                        <div class="game_btn placeholder">
                            <div class="game_btn_aspect_ratio"></div>
                            <img class="game_img" loading="lazy" :src="checkImg(g.img)" :alt="`${g.img}`">
                            <div class="game_btn_content">
                                <div class="game_btn_section">
                                    <!-- <button @click="favouriteGame(g)" type="button" class="text-base text-[#fff] bg-[var(--primary)] py-[5px] w-full rounded-[50px]">{{$t("favourite")}}</button> -->
                                    <button @click="playGame(g)" type="button"
                                        class="mt-3 text-base bg-playnow-btn py-[5px] w-full rounded-[50px]">{{
                                            $t("play_now") }}</button>
                                </div>
                            </div>
                        </div>
                        <div class="pl-2">{{ g.game_name }}</div>
                    </div>
                </div>
                <div v-else class="grid grid-cols-2 gap-5">
                    <div v-for="i in 48" :key="i" class="game_btn">
                        <div class="game_btn_aspect_ratio skeleton"></div>
                    </div>
                </div>
            </div>

            <div class="more-button w-full mb-5 mt-5">
                <button type="button" @click="redirectPage" class="btn lite-more-game-btn">{{ $t('more') }}</button>
            </div>

            <!-- <VerifyPlayPhoneModal /> -->
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const props = defineProps({
    category: String
});
const triggerRegister = inject('triggerRegister')
const triggerLogin = inject('triggerLogin')
const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore()
const providerStore = useProviderStore()
const userStore = useUserStore()
const localePath = useLocalePath()
const mainStore = useMainStore()
const {locale} = useI18n()
const {$fn, $encodeString } = useNuxtApp()
const router = useRouter()

const balanceShow = ref(false)

const ToggleBalanceVisibility = () => {
    balanceShow.value = !balanceShow.value
}

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('lite')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('lite')
})

const gameList = computed(() => {
    if (gamesStore['lite'].ready) {
        var setGameList = [...gamesStore['lite'].list]
        if (setGameList.length > 6) {
            mainStore.liteNepalGameCount = gamesStore['lite'].list.length;
            if (mainStore.triggerLiteNepalGameCount) {
                return setGameList;
            } else {
                return setGameList.splice(0, 6);
            }
        } else {
            mainStore.liteNepalGameCount = gamesStore['lite'].list.length;
            return setGameList;
        }
        return [];
    }
    return []
})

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

const playGame = (e) => {
    if (!userStore.loggedIn) {
        if(e?.demo_url) {
            router.push(localePath(`/games/${$encodeString(e.demo_url)}`))
        }
        else {
            triggerLogin()
        }
        return
    }

    var game = {
        provider_name: e.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: e.provider_id,
        game_id: e.game_id,
        maintenance: null,
        force_user_agent: 'mobile'
    }

    // if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.verified && !dashboardStore.data.verified.mobile_verified) {
    //     mainStore.verifyPlayMobileModal = true
    //     mainStore.playGame = game
    //     return
    // }

    gamesStore.playGame(game);
}

const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

const BASE_URLS = {
    production: 'https://www.w108.com',
    staging: 'https://member-nepal.ibstest.site',
}

const userdetails = ref({
    username: '',
    password: '',
});

const getLocalUser = () => {
    const route = useRoute();
    
    const base = config.public.ENV === 'production' ? BASE_URLS.production : BASE_URLS.staging;
    const local = localStorage.getItem('user-auto-login');
    if (local) {
        const parsed = useNuxtApp().$safeJsonParse(local);
        if (userdetails.value.username === '' && userdetails.value.password === '') {
            userdetails.value = parsed;
        }
    }

    let urlParams = new URLSearchParams(route.query);
    if (userdetails.value.username && userdetails.value.password) {
        urlParams.set('usr', userdetails.value.username);
        urlParams.set('pw', userdetails.value.password);
    }

    return `${base}${route.path}${ urlParams.size > 0 ? '?'+urlParams.toString() : ''  }`;
}

const redirectPage = () => {
    const page = getLocalUser();

    if (mainStore.liteNepalGameCount > 6) {
        if (mainStore.triggerLiteNepalGameCount) {
            userStore.logout();
            window.location.href = page;
        } else {
            mainStore.triggerLiteNepalGameCount = true;
        }
    } else {
        userStore.logout();
        window.location.href = page;
    }
}

onMounted(() => {
    document.body.style.overflow = 'hidden';
});

onBeforeUnmount(() => {
    document.body.style.overflow = '';
});
</script>

<style scoped>

.lite-header-container {
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
}

.lite-home-game-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    overflow-y: auto;
    width: 100%;
    gap: 0.5rem;
}

.lite_game_container {
    position: relative;
}

.lite-game-img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
}

.play-btn {
    position: absolute;
    opacity: 0;
    top: 60%;
    background: var(--bg-main);
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60%;
    height: fit-content;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s;
}

.isDesktop .lite_game_container:hover .play-btn {
    opacity: 1;
    top: 50%;
}
</style>