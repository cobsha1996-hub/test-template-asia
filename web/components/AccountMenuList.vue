<template>
    <ul>
        <li>
            <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile')">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-profile.png`)" alt="icon-profile">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-profile.svg`)" alt="icon-profile">
                <Icon v-else iconClass="icon-profile"></Icon>
                <span>{{ $t('my_profile')}}</span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-profile.png`)" alt="icon-profile">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-profile.svg`)" alt="icon-profile">
                <Icon v-else iconClass="icon-profile"></Icon>
                <span>{{ $t('my_profile')}}</span>
            </button>
        </li>
        <li class="relative">
            <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile/security')">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-security-center.png`)" alt="icon-security-center">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-security-center.svg`)" alt="icon-security-center">
                <Icon v-else iconClass="icon-security-center"></Icon>
                <span>{{ $t('security_center')}}</span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-security-center.png`)" alt="icon-security-center">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-security-center.svg`)" alt="icon-security-center">
                <Icon v-else iconClass="icon-security-center"></Icon>
                <span>{{ $t('security_center')}}</span>
            </button>
            <!-- <div class="security-center-dot absolute right-2 top-[22px] w-[8px] h-[8px] rounded-full"></div> -->
        </li>
        <li>
            <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile/wallet')">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-wallet.png`)" alt="icon-wallet">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-wallet.svg`)" alt="icon-wallet">
                <Icon v-else iconClass="icon-wallet"></Icon>
                <span>{{ $t('wallet')}}</span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-wallet.png`)" alt="icon-wallet">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-wallet.svg`)" alt="icon-wallet">
                <Icon v-else iconClass="icon-wallet"></Icon>
                <span>{{ $t('wallet')}}</span>
            </button>
        </li>
        <li>
            <NuxtLink  class="am-link" :to="localePath('/reward-center')">
                <Icon iconClass="icon-reward-center"></Icon>
                <span>{{ $t('reward_center')}}</span>
            </NuxtLink>
        </li>
        <li>
            <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/statement')" :class="route.path == localePath('/statement/withdrawal') || route.path == localePath('/statement/promo') || route.path == localePath('/statement/rewards') || route.path == localePath('/statement/rebate') || route.path == localePath('/statement/adjustment') || route.path == localePath('/statement/random-rebate') || route.path == localePath('/statement/instant-rebate') ? 'router-link-exact-active' : ''">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-statement.png`)" alt="icon-statement">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-statement.svg`)" alt="icon-statement">
                <Icon v-else iconClass="icon-statement"></Icon>
                <span>{{ $t('statement')}}</span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-statement.png`)" alt="icon-statement">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-statement.svg`)" alt="icon-statement">
                <Icon v-else iconClass="icon-statement"></Icon>
                <span>{{ $t('statement')}}</span>
            </button>
        </li>
        <li>
            <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/notifications')">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-notification.png`)" alt="icon-notification">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-notification.svg`)" alt="icon-notification">
                <Icon v-else iconClass="icon-notification"></Icon>
                <span>{{ $t('notifications')}}</span>
                <span v-if="dashboardStore.data && dashboardStore.data.notification && dashboardStore.data.notification > 0" class="notification-content w-[7px] h-[7px] rounded-full mr-5"></span>
            </NuxtLink>
            <button v-else @click="triggerLogin" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-notification.png`)" alt="icon-notification">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-notification.svg`)" alt="icon-notification">
                <Icon v-else iconClass="icon-notification"></Icon>
                <span>{{ $t('notifications')}}</span>
                <span v-if="dashboardStore.data && dashboardStore.data.notification && dashboardStore.data.notification > 0" class="notification-content w-[7px] h-[7px] rounded-full mr-5"></span>
            </button>
        </li>
        <li v-if="[1].includes(config.public?.TMPL_TYPE)">
            <button @click="mainStore.languageModal = true" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-languages.png`)" alt="icon-languages">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-languages.svg`)" alt="icon-languages">
                <Icon v-else iconClass="icon-languages"></Icon>
                <span>{{ $t('languages')}}</span>
            </button>
        </li>
        <li v-if="userStore.loggedIn">
            <button @click="logout" class="am-link w-full">
                <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-logout.png`)" alt="icon-logout">
                <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-logout.svg`)" alt="icon-logout">
                <Icon v-else iconClass="icon-logout"></Icon>
                <span>{{ $t('logout')}}</span>
            </button>
        </li>
    </ul>
</template>

<script setup>
const mainStore = useMainStore()
const localePath = useLocalePath()
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const route = useRoute();
const { locale } = useI18n()
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')

const logout = () => {
    userStore.logout(localePath('/'))
}
</script>

<style scoped>
.am-link {
    display: flex;
    align-items: center;
    color: var(--text-base);
    padding: 0.575rem 0.5rem;
    cursor: pointer;
}

.am-link span {
    font-size: 12px;
    margin-left: 0.875rem;
}

.am-link i {
    font-size: 25px;
}

.am-link {
    padding: 13px;
    border-bottom: 1px solid;
}

li:last-child .am-link {
    border-bottom: none;
}
</style>