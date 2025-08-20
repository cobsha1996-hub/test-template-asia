<template>
    <div ref="menuNav" class="pt-[50px] z-50 relative">
        <div class="w-full h-[50px] text-primary fixed bottom-0 grid grid-cols-5 gap-2 bg-[var(--menu-nav-bg)] px-2 text-xs items-center">
            <button @click="mainStore.sidebar = !mainStore.sidebar" type="button" class="menu-nav-item !p-0 group transition text-center" :class="mainStore.sidebar ? 'router-link-active' : ''">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu.png`)" :alt="`icon-menu`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu.svg`)" :alt="`icon-menu`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('menu') }}</span>
            </button>
           
            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/referral-user')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_referral.png`)" :alt="`icon-referral`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-referral mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('referral') }}</span>
            </NuxtLink>
            <NuxtLink v-else :to="localePath('/referral')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_referral.png`)" :alt="`icon-referral`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-referral mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('referral') }}</span>
            </NuxtLink>

            <template v-if="['mr8', 'powerlah','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT)">
                <NuxtLink :to="localePath('/promo-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('promo_center') }}</span>
                </NuxtLink>
            </template>
            <template v-else>
                <template v-if="['dis88'].includes(config.public.MERCHANT)">
                    <NuxtLink v-if="userStore.loggedIn" :to="localePath('/reward-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                    <i class="h-[16px] mx-auto block text-base icon-h5-menu-reward-center mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('reward_center') }}</span>
                    </NuxtLink>
                    <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                   
                        <i class="h-[16px] mx-auto block text-base icon-h5-menu-reward-center mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('reward_center') }}</span>
                    </button>
                </template>
                <template v-else>
                     <NuxtLink v-if="userStore.loggedIn" :to="localePath('/promo-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('promo_center') }}</span>
                     </NuxtLink>
                    <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                        <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                        <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                        <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('promo_center') }}</span>
                    </button>
                </template>
            </template>
            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/deposit')" class="menu-nav-item !p-0 group transition text-center flex flex-col" v-track="'deposit_btn_8'">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_deposit.png`)" :alt="`icon-deposit`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-deposit mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('deposit') }}</span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_deposit.png`)" :alt="`icon-deposit`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-deposit mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('deposit') }}</span>
            </button>

            <NuxtLink :to="localePath('/account')" class="menu-nav-item !p-0 group transition text-center flex flex-col">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_account.png`)" :alt="`icon-account`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_account.svg`)" :alt="`icon-account`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-account mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('account') }}</span>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { $pub } = useNuxtApp()
const localePath = useLocalePath();
const { locale } = useI18n()
const mainStore = useMainStore();
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')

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

@media (max-width: 400px) {
    .mobile_bottom_menu_text {
        font-size: 10px;
    }
}
</style>