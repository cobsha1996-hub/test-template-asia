<template>
    <div class="pt-[60px] z-50 relative">
        <div ref="menuNav" class="w-full h-[64px] mobile_bottom_menu fixed bottom-0 grid place-content-center grid-cols-5 gap-2 px-2 pb-1 items-start z-[100]">
            <NuxtLink :to="localePath('/')" class="group transition text-center flex flex-col gap-2">
                <img v-if="['god855'].includes(config.public.MERCHANT)" class="footer-selected-img z-[-1]" :src="$pub(`/img/icons_png/footer-selected-bg.png`)" alt="icon-referral">
                <img v-if="['nex789','mafa365','beta289','god855','win22new','judigoasia'].includes(config.public.MERCHANT)" class="mx-auto block icon-home w-[25px] mobile_bottom_menu_icon" :src="$pub(`/img/icons_png/icon-home.png`)" alt="icon-home">
                <Icon v-else iconClass="icon-home" class="mx-auto block text-2xl mobile_bottom_menu_icon"></Icon>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('home') }}</span>
            </NuxtLink>

            <!-- Referral menu items -->
            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/referral-user')" class="group transition text-center flex flex-col gap-2">
                <div class="relative w-fit mx-auto h-[25px]">
                    <img v-if="['nex789','mafa365','beta289','god855','win22new'].includes(config.public.MERCHANT)" class="icon-referral w-[25px] mobile_bottom_menu_icon" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
                    <Icon v-else iconClass="icon-referral" class="text-2xl mobile_bottom_menu_icon"></Icon>
                    <CoinPulseAnimation containerClass="-top-1 -right-1" />
                </div>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('referral') }}</span>
            </NuxtLink>
            <NuxtLink v-else :to="localePath('/referral')" class="group transition text-center flex flex-col gap-2">
                <img v-if="['god855'].includes(config.public.MERCHANT)" class="footer-selected-img" :src="$pub(`/img/icons_png/footer-selected-bg.png`)" alt="icon-referral">
                <div class="relative w-fit mx-auto h-[25px] referral-icon-img-container">
                    <img v-if="['nex789','mafa365','beta289','god855','win22new'].includes(config.public.MERCHANT)" class="icon-referral w-[25px] mobile_bottom_menu_icon" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
                    <Icon v-else iconClass="icon-referral" class="text-2xl mobile_bottom_menu_icon"></Icon>
                    <CoinPulseAnimation containerClass="-top-1 -right-1" />
                </div>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('referral') }}</span>
            </NuxtLink>
            
            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/deposit')" class="deposit group transition text-center flex flex-col" v-track="'deposit_btn_4'" :class="route.path.includes(localePath('/deposit')) ? 'router-link-active router-link-exact-active' : ''">
                <div class="deposit_icon_box rounded-full w-[55px] h-[55px] grid place-content-center relative -mt-6 mx-auto">
                    <div class="inner rounded-full w-[45px] h-[45px] grid place-content-center">
                        <img v-if="['nex789','mafa365','beta289','god855','win22new'].includes(config.public.MERCHANT)" class="mx-auto block icon-deposit w-[25px] mobile_bottom_menu_icon menu-center-animate" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
                        <Icon v-else iconClass="icon-verify-bank" class="mx-auto block text-2xl mobile_bottom_menu_icon menu-center-animate"></Icon>
                    </div>
                </div>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('deposit') }}</span>
            </NuxtLink>
            <button v-else @click="mainStore.regModal = true" class="deposit group transition text-center flex flex-col">
                <div class="deposit_icon_box rounded-full w-[55px] h-[55px] grid place-content-center relative -mt-6 mx-auto">
                    <div class="inner rounded-full w-[45px] h-[45px] grid place-content-center">
                        <img v-if="['nex789','mafa365','beta289','god855','win22new'].includes(config.public.MERCHANT)" class="mx-auto block icon-signup w-[25px] mobile_bottom_menu_icon menu-center-animate" :src="$pub(`/img/icons_png/icon-signup.png`)" alt="icon-signup">
                        <Icon v-else iconClass="icon-signup" class="mx-auto block text-2xl mobile_bottom_menu_icon menu-center-animate"></Icon>
                    </div>
                </div>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('register') }}</span>
            </button>

            <!-- Reward menu items -->
            <NuxtLink :to="localePath('/reward-center')" class="group transition text-center flex flex-col gap-2">
                <div class="relative w-fit mx-auto h-[25px] rewards-icon-img-container">
                    <img v-if="['nex789','mafa365','beta289','god855','win22new'].includes(config.public.MERCHANT)" class="icon-coin w-[25px] mobile_bottom_menu_icon" :src="$pub(`/img/icons_png/icon-coin.png`)" alt="icon-coin">
                    <Icon v-else iconClass="icon-promotion" class="mx-auto text-2xl mobile_bottom_menu_icon"></Icon>
                    <CoinPulseAnimation containerClass="-top-1 -right-2" />
                </div>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('rewards') }}</span>
            </NuxtLink>

            <NuxtLink :to="localePath('/account')" class="group transition text-center flex flex-col gap-2">
                <img v-if="['god855'].includes(config.public.MERCHANT)" class="footer-selected-img z-[-1] pointer-events-none" :src="$pub(`/img/icons_png/footer-selected-bg.png`)" alt="icon-referral">
                <img v-if="['nex789','mafa365','beta289','god855','win22new'].includes(config.public.MERCHANT)" class="mx-auto block icon-h5-menu-account w-[25px] mobile_bottom_menu_icon" :src="$pub(`/img/icons_png/icon-h5-menu-account.png`)" alt="icon-h5-menu-account">
                <Icon v-else iconClass="icon-h5-menu-account" class="mx-auto block icon-h5-menu-account text-2xl mobile_bottom_menu_icon"></Icon>
                <span class="mx-auto mobile_bottom_menu_text font-bold text-[10px] leading-3">{{ $t('profile') }}</span>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const localePath = useLocalePath();
const mainStore = useMainStore();
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')
const route = useRoute()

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
</script>