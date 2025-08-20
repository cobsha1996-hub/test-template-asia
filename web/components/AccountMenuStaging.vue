<template>
    <div>
        <ul :class="{'mobile': isMobile}">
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
            <li>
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
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/deposit')" v-track="'deposit_btn_1'">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-deposit.svg`)" alt="icon-deposit">
                    <Icon v-else iconClass="icon-deposit"></Icon>
                    <span>{{ $t('deposit')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full" v-track="'deposit_btn_1'">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-deposit.svg`)" alt="icon-deposit">
                    <Icon v-else iconClass="icon-deposit"></Icon>
                    <span>{{ $t('deposit')}}</span>
                </button>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/withdrawal')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-withdrawal.png`)" alt="icon-withdrawal">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-withdrawal.svg`)" alt="icon-withdrawal">
                    <Icon v-else iconClass="icon-withdrawal"></Icon>
                    <span>{{ $t('withdrawal')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-withdrawal.png`)" alt="icon-withdrawal">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-withdrawal.svg`)" alt="icon-withdrawal">
                    <Icon v-else iconClass="icon-withdrawal"></Icon>
                    <span>{{ $t('withdrawal')}}</span>
                </button>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn && config.public.MERCHANT == 'mamubaji'" class="am-link" :to="localePath('/referral-user')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-referral.svg`)" alt="icon-referral">
                    <Icon v-else iconClass="icon-referral"></Icon>
                    <span>{{ $t('referral')}}</span>
                </NuxtLink>
            </li>    
            <li v-if="dashboardStore.ready && dashboardStore.data.agent_bonus_display?.agent_bonus == '1'">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/agent-bonus')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons/agent_bonus.png`)" alt="agent_bonus">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/agent_bonus.svg`)" alt="agent_bonus">
                    <Icon v-else iconClass="icon-agent-bonus"></Icon>
                    <span>{{ $t('agent_bonus')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/agent_bonus.png`)" alt="agent_bonus">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/agent_bonus.svg`)" alt="agent_bonus">
                    <Icon v-else iconClass="icon-agent-bonus"></Icon>
                    <span>{{ $t('agent_bonus')}}</span>
                </button>
            </li>
            <li v-if="['m3'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data && dashboardStore.data?.member_transfer_setting">
                <NuxtLink class="am-link" :to="localePath('/credit-transfer')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons/agent_bonus.png`)" alt="agent_bonus">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/agent_bonus.svg`)" alt="agent_bonus">
                    <Icon v-else iconClass="icon-credit-transfer"></Icon>
                    <span>{{ $t('credit_transfer')}}</span>
                </NuxtLink>
            </li>
            <li>
                <template v-if="userStore.loggedIn">
                    <NuxtLink class="am-link" :to="localePath('/reward-center')">
                        <Icon iconClass="icon-reward-center"></Icon>
                        <span>{{ config.public.MERCHANT == 'aw8' ? $t('rewards_center') : $t('reward_center')}}</span>
                    </NuxtLink>
                </template>
                <template v-else>
                    <NuxtLink v-if="isMobile" class="am-link" :to="localePath('/reward-center')">
                        <Icon iconClass="icon-reward-center"></Icon>
                        <span>{{ config.public.MERCHANT == 'aw8' ? $t('rewards_center') : $t('reward_center')}}</span>
                    </NuxtLink>
                    <button v-else @click="triggerLogin" class="am-link w-full">
                        <Icon iconClass="icon-reward-center"></Icon>
                        <span>{{ $t('reward_center')}}</span>
                    </button>
                </template>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/bet-history')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-history.png`)" alt="icon-history">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-history.svg`)" alt="icon-history">
                    <Icon v-else iconClass="icon-history"></Icon>
                    <span>{{ $t('bet_history')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-history.png`)" alt="icon-history">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-history.svg`)" alt="icon-history">
                    <Icon v-else iconClass="icon-history"></Icon>
                    <span>{{ $t('bet_history')}}</span>
                </button>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/statement/deposit')" :class="route.path == localePath('/statement/withdrawal') || route.path == localePath('/statement/promo') || route.path == localePath('/statement/rewards') || route.path == localePath('/statement/rebate') || route.path == localePath('/statement/adjustment') || route.path == localePath('/statement/random-rebate') || route.path == localePath('/statement/instant-rebate') ? 'router-link-exact-active' : ''">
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
                    <span>{{ config.public.MERCHANT == 'aw8' ? $t('notifications_2') : $t('notifications') }}</span>
                    <span v-if="dashboardStore.data && dashboardStore.data.notification && dashboardStore.data.notification > 0" class="notification-content w-[7px] h-[7px] rounded-full mr-5"></span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-notification.png`)" alt="icon-notification">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-notification.svg`)" alt="icon-notification">
                    <Icon v-else iconClass="icon-notification"></Icon>
                    <span>{{ config.public.MERCHANT == 'aw8' ? $t('notifications_2') : $t('notifications') }}</span>
                    <span v-if="dashboardStore.data && dashboardStore.data.notification && dashboardStore.data.notification > 0" class="notification-content w-[7px] h-[7px] rounded-full mr-5"></span>
                </button>
            </li>
            <!-- <li>
                <NuxtLink class="am-link" :to="localePath('/predictor')">
                    <img src="~/assets/img/icons/predictor.png">
                    <span>{{ $t('predictor')}}</span>
                </NuxtLink>
            </li> -->
            <li v-if="showLeaderboard">
                <div class="am-link" @click="mainStore.leaderboardModal = true">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-leaderboard.png`)" alt="icon-leaderboard">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-leaderboard.svg`)" alt="icon-leaderboard">
                    <Icon v-else iconClass="icon-leaderboard"></Icon>
                    <span>{{ $t('leaderboard')}}</span>
                </div>
            </li>
            <li v-if="showAffiliate">
                <a class="am-link" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
                    <Icon v-else iconClass="icon-affiliate"></Icon>
                    <span>{{ $t('affiliate')}}</span>
                </a>
            </li>
        </ul>
    </div>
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
const menuStore = useMenuStore()

const showLeaderboard = computed(() => {
    if (menuStore.ready && dashboardStore.ready && menuStore.data.reward) {
        return menuStore.data.reward[dashboardStore.data.currency]?.side.find(obj => obj == 'tournament')
    }
})

const showAffiliate = computed(() => {
    if (config.public.MERCHANT == 'dis88' && config.public.AFFILIATE_URL[locale.value.split('-')[1] || '']) {
        return true
    }
    return false
})

</script>

<style scoped>
.am-link {
    display: flex;
    align-items: center;
    color: var(--text);
    padding: 0.575rem 0.5rem;
    cursor: pointer;
}

.am-link span {
    font-size: 0.875rem;
    margin-left: 0.875rem;
}

.am-link i {
    font-size: 25px;
}

.isDesktop .am-link.router-link-exact-active, .am-link:hover {
    color: var(--primary);
}

.mobile .am-link {
    border-bottom: 1px solid #EBEBEB;
    padding: 13px;
}

.mobile li:last-child .am-link {
    border-bottom: none;
}

.mobile .am-link img {
    width:23px;
    height: 23px;
}

.mobile .am-link span {
    font-size: 12px;
}
</style>