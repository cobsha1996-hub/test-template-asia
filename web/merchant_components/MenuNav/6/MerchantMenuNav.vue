<template>
    <div ref="menuNav" class="pt-[50px] z-50 relative mobile-menu-nav">
        <div class="bg w-full h-[50px] text-primary fixed bottom-0 flex justify-around none-scrollbar gap-2 bg-[var(--menu-nav-bg)] px-2 text-xs items-center">
            <template v-if="['won66npr'].includes(config.public.MERCHANT)">
                <NuxtLink  :to="localePath('/')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <i  class="mx-auto block icon-home text-[25px]"></i>
                    <span class="mx-auto mobile_bottom_menu_text">{{ $t('home') }}</span>
                </NuxtLink>
            </template>
            <template v-else>
                <NuxtLink  :to="localePath('/')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_home.png`)" :alt="`icon-account-profile`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_home.svg`)" :alt="`icon-account-profile`">
                    <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-menubar-home"></i>
                    <i v-else class="h-[16px] mx-auto block text-base icon-menubar-home"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('home') }}</span>
                </NuxtLink>
            </template>            
            <NuxtLink v-if="agentBonusDisplay" :to="localePath('/agent-bonus')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_agent_bonus.png`)" :alt="`icon-agent-bonus`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_agent_bonus.svg`)" :alt="`icon-agent-bonus`">
                <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-agent-bonus"></i>
                <i v-else class="h-[16px] mx-auto block text-base icon-agent-bonus"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('agent_bonus') }}</span>
            </NuxtLink>

            <template v-if="config.public.MERCHANT == 'won66npr'">
                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/mission-diary')" class="menu-nav-item !p-0 group transition text-center flex flex-col" v-track="'deposit_btn_7'">
                    <i class="icon-mission-dairy"></i>
                    <span class="mx-auto mobile_bottom_menu_text">{{ $t('mission_diary') }}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <i class="icon-mission-dairy"></i>
                    <span class="mx-auto mobile_bottom_menu_text">{{ $t('mission_diary') }}</span>
                </button>
            </template>

            <template v-if="referralDisplay && config.public.MERCHANT != 'won66npr'">
                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/referral-user')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_referral.png`)" :alt="`icon-referral`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                    <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-referral-line mobile_bottom_menu_icon"></i>
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-referral mobile_bottom_menu_icon"></i>
                    <span v-if="['changwin9'].includes(config.public.MERCHANT)"  class="mx-auto mobile_bottom_menu_text">{{ $t('referral_changwin9') }}</span>
                    <span v-else  class="mx-auto mobile_bottom_menu_text">{{ $t('referral') }}</span>
                </NuxtLink>
                <NuxtLink v-else :to="localePath('/referral')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_referral.png`)" :alt="`icon-referral`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                    <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-referral-line mobile_bottom_menu_icon"></i>
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-referral mobile_bottom_menu_icon"></i>
                    <span v-if="['changwin9'].includes(config.public.MERCHANT)"  class="mx-auto mobile_bottom_menu_text">{{ $t('referral_changwin9') }}</span>
                    <span v-else  class="mx-auto mobile_bottom_menu_text">{{ $t('referral') }}</span>
                </NuxtLink>
            </template>

            <template v-if="config.public.MERCHANT == 'uubuzz'">
                <NuxtLink :to="localePath('/promotions')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <i class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-box-line mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text">{{ $t('promotions') }}</span>
                </NuxtLink>
            </template>
            <template v-else>
                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/deposit')" class="menu-nav-item !p-0 group transition text-center flex flex-col" v-track="'deposit_btn_7'">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_deposit.png`)" :alt="`icon-deposit`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                    <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-deposit-line mobile_bottom_menu_icon"></i>
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-deposit mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text">{{ $t('deposit') }}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_deposit.png`)" :alt="`icon-deposit`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                    <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-deposit-line mobile_bottom_menu_icon"></i>
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-deposit mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text">{{ $t('deposit') }}</span>
                </button>
            </template>
            
            <template v-if="['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT)">
                <NuxtLink :to="localePath('/promo-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                    <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-line mobile_bottom_menu_icon"></i>
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('promo_center') }}</span>
                </NuxtLink>
            </template>
            <template v-else>
                <template v-if="['au77','won66npr'].includes(config.public.MERCHANT)">
                    <NuxtLink :to="localePath('/promotions')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-line mobile_bottom_menu_icon"></i>
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('promotion') }}</span>
                    </NuxtLink>
                </template>
                <template v-else-if="config.public.MERCHANT == 'aw8'">
                    <NuxtLink v-if="userStore.loggedIn" :to="localePath('/reward-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-line mobile_bottom_menu_icon"></i>
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('reward') }}</span>
                    </NuxtLink>
                    <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-line mobile_bottom_menu_icon"></i>
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('reward') }}</span>
                    </button>
                </template>
                <template v-else>
                    <NuxtLink v-if="userStore.loggedIn" :to="localePath('/promo-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-line mobile_bottom_menu_icon"></i>
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t(['papua','siam345','siam369'].includes(config.public.MERCHANT) ? 'promo' : 'promo_center') }}</span>
                    </NuxtLink>
                    <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-promotion-line mobile_bottom_menu_icon"></i>
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t(['papua'].includes(config.public.MERCHANT) ? 'promo' : 'promo_center') }}</span>
                    </button>
                </template>
            </template>

            <NuxtLink :to="localePath('/account')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_account.png`)" :alt="`icon-account`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_account.svg`)" :alt="`icon-account`">
                <i v-else-if="config.public.MENU_NAV_ICON_TYPE == '4'" class="h-[16px] mx-auto block text-base icon-h5-menu-account-line1 mobile_bottom_menu_icon"></i>
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-account mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('account') }}</span>
            </NuxtLink>

        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const dashboardStore = useDashboardStore();
const { $pub } = useNuxtApp()
const localePath = useLocalePath();
const { locale } = useI18n()
const mainStore = useMainStore();
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')

const agentBonusDisplay = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.agent_bonus_display && dashboardStore.data.agent_bonus_display.agent_bonus && dashboardStore.data.agent_bonus_display.agent_bonus == 1) {
        return true;
    }
    return false;
})

const referralDisplay = computed(() => {
    if (['m3'].includes(config.public.MERCHANT)) {
        return false;
    }
    return true;
})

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

<style scoped>
.router-link-active {
    color: #fff
}

.km .mobile_bottom_menu_text {
    font-size: 10px;
}

@media (max-width: 400px) {
    .mobile_bottom_menu_text {
        font-size: 10px;
    }

    .km .mobile_bottom_menu_text {
        font-size: 8px;
    }
}

.menu-nav-item {
    width: 20%;
    justify-content: center;
    align-items: center;
}
</style>