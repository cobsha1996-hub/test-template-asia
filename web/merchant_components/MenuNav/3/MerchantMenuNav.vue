<template>
    <div ref="menuNav" class="container lite-menu-nav">
        <div class="pt-3">
            <!-- <div v-if="route.path == localePath('/')" class="more-button w-full mb-5">
                <button type="button" @click="redirectPage" class="btn lite-more-game-btn">{{ $t('more') }}</button>
            </div> -->
            <div class="grid grid-cols-4 gap-3">
                <NuxtLink :to="localePath('/')" class="menu-btn-lite">
                    <Icon iconClass="icon-menubar-home text-primary" />
                    <div class="lite-menu-text">{{ $t('home') }}</div>
                </NuxtLink>

                
                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/referral-user')" class="menu-btn-lite">
                    <Icon iconClass="icon-h5-menu-referral text-primary" />
                    <div class="lite-menu-text">{{ $t('referral') }}</div>
                </NuxtLink>
                <button v-else type="button" @click="redirectLogin" class="menu-btn-lite">
                    <Icon iconClass="icon-h5-menu-referral text-primary" />
                    <div class="lite-menu-text">{{ $t('referral') }}</div>
                </button>

                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/deposit')" class="menu-btn-lite">
                    <Icon iconClass="icon-h5-menu-deposit text-primary" />
                    <div class="lite-menu-text">{{ $t('deposit') }}</div>
                </NuxtLink>
                <button v-else type="button" @click="redirectLogin" class="menu-btn-lite">
                    <Icon iconClass="icon-h5-menu-deposit text-primary" />
                    <div class="lite-menu-text">{{ $t('deposit') }}</div>
                </button>
                
                <NuxtLink :to="localePath('/account')" class="menu-btn-lite">
                    <Icon iconClass="icon-h5-menu-account text-primary" />
                    <div class="lite-menu-text">{{ $t('account') }}</div>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
const {$decodeString} = useNuxtApp()
const config = useRuntimeConfig()
const localePath = useLocalePath()
const {locale} = useI18n()
const route = useRoute()
const mainStore = useMainStore()
const userStore = useUserStore()
const gamesStore = useGamesStore()

const BASE_URLS = {
    production: 'https://www.np108.com',
    staging: 'https://member-nepal.ibstest.site',
}

const userdetails = ref({
    username: '',
    password: '',
});

const getLocalUser = () => {
    const local = localStorage.getItem('user-auto-login');
    if (local) {
        const parsed = useNuxtApp().$safeJsonParse(local);
        if (userdetails.value.username === '' && userdetails.value.password === '') {
            userdetails.value = parsed;
        }
    }

    const base = config.public.ENV === 'production' ? BASE_URLS.production : BASE_URLS.staging;
    if (!userdetails.value.username || !userdetails.value.password) {
        return `${base}/${locale.value}`;
    } else {
        return `${base}/${locale.value}?usr=${userdetails.value.username}&pw=${userdetails.value.password}`;
    }
}

const redirectPage = () => {
    const page = getLocalUser();

    if (mainStore.liteNepalGameCount > 6) {
        if (mainStore.triggerLiteNepalGameCount) {
            window.location.href = page;
        } else {
            mainStore.triggerLiteNepalGameCount = true;
        }
    } else {
        window.location.href = page;
    }
}

const menuNav = ref();
const getMenuNav = computed(() => {
    if (menuNav.value) {
        return true;
    }
    return false;
})


watch(() => getMenuNav.value, (isTrue) => {
    if (isTrue) {
        mainStore.menuNavHeight = menuNav.value.clientHeight;
    }
})

watch(() => route.path, () => {
    nextTick(() => {
        if (menuNav.value) {
            mainStore.menuNavHeight = menuNav.value.clientHeight;
        }
    })
})

const redirectLogin = () => {
    navigateTo(localePath('/login'))
}
</script>

<style scoped>
.lite-home-menu-container {
    width: 100%;
    max-width: 420px;
    background-color: var(--content);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    justify-items: center;
    gap: 2px;
    padding: 20px 10px;
}

.menu-btn-lite {
    text-align: center;
}

.menu-btn-lite i {
    font-size: 18px;
    color: var(--primary);
}

.lite-menu-text {
    font-weight: 400;
    font-size: 14px;
    color: #000;
    margin-top: 5px;
    transition: all 0.3s;
}

.isDesktop .menu-btn-lite:hover .lite-menu-text,
.menu-btn-lite.router-link-active .lite-menu-text {
    color: var(--primary);
}
</style>