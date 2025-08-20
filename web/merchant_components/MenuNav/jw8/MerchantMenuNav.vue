<template>
    <div ref="menuNav" class="pt-[50px] z-50 relative">
        <div class="w-full h-[50px] text-primary fixed bottom-0 grid grid-cols-5 gap-2 bg-[var(--menu-nav-bg)] px-2 text-xs items-center">
            <button @click="mainStore.sidebar = !mainStore.sidebar" type="button" class="menu-nav-item !p-0 group transition text-center order-1" :class="mainStore.sidebar ? 'router-link-active' : ''">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu.png`)" :alt="`icon-menu`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu.svg`)" :alt="`icon-menu`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('menu') }}</span>
            </button>
           
            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/referral-user')" class="menu-nav-item !p-0 group transition text-center flex flex-col order-2">
                <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_referral.png`)" :alt="`icon-referral`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-referral mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('referral') }}</span>
            </NuxtLink>
            <NuxtLink v-else :to="localePath('/referral')" class="menu-nav-item !p-0 group transition text-center flex flex-col order-2">
                <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_referral.png`)" :alt="`icon-referral`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-referral mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('referral') }}</span>
            </NuxtLink>

            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/deposit')" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-4': 'order-3'" v-track="'deposit_btn_9'">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_deposit.png`)" :alt="`icon-deposit`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-deposit mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('deposit') }}</span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-4': 'order-3'">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_deposit.png`)" :alt="`icon-deposit`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-deposit mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('deposit') }}</span>
            </button>
            <template v-if="['mr8', 'powerlah','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT)">
                <NuxtLink :to="localePath('/promo-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-3': 'order-4'">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('bonus') }}</span>
                </NuxtLink>
            </template>
            <template v-else-if="isRewardCenter">
                <template v-if="['jw8'].includes(config.public.MERCHANT)">
                    <NuxtLink :to="localePath('/reward-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-3': 'order-4'">
                        <img class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-rewards-center.png`)" :alt="`icon-deposit`">
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('rewards_center') }}</span>
                    </NuxtLink>
                </template>
                <template v-else>
                    <NuxtLink :to="localePath('/reward-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-3': 'order-4'">
                        <i class="flex items-center mx-auto text-xl icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                        <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ $t('rewards_center') }}</span>
                    </NuxtLink>
                </template>
            </template>
            <template v-else>
                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/promo-center')" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-3': 'order-4'">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ is_jw8_thb ? $t('promotion') : $t('bonus') }}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="menu-nav-item !p-0 group transition text-center flex flex-col" :class="promoInMiddle ? 'order-3': 'order-4'">
                    <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" :alt="`icon-promotion`">
                    <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" :alt="`icon-promotion`">
                    <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu-promotion mobile_bottom_menu_icon"></i>
                    <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ is_jw8_thb ? $t('promotion') : $t('bonus') }}</span>
                </button>
            </template>

            <NuxtLink :to="localePath('/account')" class="menu-nav-item !p-0 group transition text-center flex flex-col order-5">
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
const { $pub, $getCurrency } = useNuxtApp()
const localePath = useLocalePath();
const mainStore = useMainStore();
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')
const { locale, locales } = useI18n()

const promoInMiddle = computed(()=> {
    const inMiddleCurrencies = ['SGD', 'AUD', 'MYR']
    if (inMiddleCurrencies.indexOf($getCurrency()) > -1) {
        return true
    }
    return false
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

const is_jw8_thb = computed(() => {
    if (config.public.MERCHANT == 'jw8' && locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency && findCurrency == 'THB') {
            return true
        }
        return false
    }
    return false
})

const currency = computed(() => {
	return locales.value.find(o => o.code == locale.value).currency
})

const isRewardCenter = computed(()=> {
    if (config.public.MERCHANT == 'jw8' && ['THB', 'BDT', 'NPR', 'INR'].includes(currency.value)) {
        return true
    }
    return false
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