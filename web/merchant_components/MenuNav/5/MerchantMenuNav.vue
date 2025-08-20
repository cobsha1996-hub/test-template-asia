<template>
    <div ref="menuNav" class="pt-[50px] z-50 relative mobile-menu-nav">
        <div class="bg w-full h-[50px] text-primary fixed bottom-0 flex justify-around none-scrollbar gap-2 bg-[var(--menu-nav-bg)] px-2 text-xs items-center">
            
            <button @click="mainStore.sidebar = !mainStore.sidebar" type="button" class="menu-nav-item !p-0 group transition text-center" :class="mainStore.sidebar ? 'router-link-active' : ''">
				<img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu.png`)" :alt="`icon-menu`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu.svg`)" :alt="`icon-menu`">
                <i v-else class="h-[16px] mx-auto block text-base icon-h5-menu mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text">{{ $t('menu') }}</span>
            </button>

            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/deposit')" class="menu-nav-item !p-0 group transition text-center flex flex-col" v-track="'deposit_btn_7'">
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
            <a v-if="contactList?.live_chat" :href="$liveChatUrl(contactList.live_chat)" target="_blank" class="menu-nav-item !p-0 group transition text-center flex flex-col">
                <img v-if="config.public.MENU_NAV_ICON_TYPE == '3'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_png/icon-h5_menu_live_chat.png`)" :alt="`icon-menubar-chat`">
                <img v-else-if="config.public.MENU_NAV_ICON_TYPE == '2'" class="w-[25px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_live_chat.svg`)" :alt="`icon-menubar-chat`">
                <i  v-else class="h-[16px] mx-auto block text-base con-h5_menu_live_chat mobile_bottom_menu_icon"></i>
                <span class="mx-auto mobile_bottom_menu_text whitespace-nowrap">{{ locale == 'ms-my' ? $t('contact_us') : $t('live_chat') }}</span>
            </a>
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
const dashboardStore = useDashboardStore();
const { $pub } = useNuxtApp()
const localePath = useLocalePath();
const { locale } = useI18n()
const mainStore = useMainStore();
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')
const { $liveChatUrl } = useNuxtApp()

const contactStore = useContactStore()
const contactList = computed(() => {
	if (!contactStore.ready) {
		return ""
	}
	if (contactStore.data[locale.value]) {
		return contactStore.data[locale.value]
	}
	return "";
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
}
</style>