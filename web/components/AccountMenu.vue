<template>
    <div>
        <ul :class="{'mobile': isMobile}">
            <li v-if="showVIP">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/my-vip')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-vip.png`)" alt="icon-vip">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-vip.svg`)" alt="icon-vip">
                    <i v-else class="icon-vip"></i>
                    <span>{{ $t('vip')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-vip.png`)" alt="icon-vip">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-vip.svg`)" alt="icon-vip">
                    <i v-else class="icon-vip"></i>
                    <span>{{ $t('vip')}}</span>
                </button>
            </li>
            <li>
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-profile.png`)" alt="icon-profile">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-profile.svg`)" alt="icon-profile">
                    <i v-else class="icon-profile"></i>
                    <span>{{ $t('my_profile')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-profile.png`)" alt="icon-profile">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-profile.svg`)" alt="icon-profile">
                    <i v-else class="icon-profile"></i>
                    <span>{{ $t('my_profile')}}</span>
                </button>
            </li>
            <li>
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile/security')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-security-center.png`)" alt="icon-security-center">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-security-center.svg`)" alt="icon-security-center">
                    <i v-else class="icon-security-center"></i>
                    <span>{{ $t('security_center')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-security-center.png`)" alt="icon-security-center">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-security-center.svg`)" alt="icon-security-center">
                    <i v-else class="icon-security-center"></i>
                    <span>{{ $t('security_center')}}</span>
                </button>
            </li>
            <li>
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile/wallet')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-wallet.png`)" alt="icon-wallet">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-wallet.svg`)" alt="icon-wallet">
                    <i v-else class="icon-wallet"></i>
                    <span>{{ $t('wallet')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-wallet.png`)" alt="icon-wallet">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-wallet.svg`)" alt="icon-wallet">
                    <i v-else class="icon-wallet"></i>
                    <span>{{ $t('wallet')}}</span>
                </button>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/deposit')" v-track="'deposit_btn_1'">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-deposit.svg`)" alt="icon-deposit">
                    <i v-else class="icon-deposit"></i>
                    <span>{{ $t('deposit')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full" v-track="'deposit_btn_1'">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-deposit.svg`)" alt="icon-deposit">
                    <i v-else class="icon-deposit"></i>
                    <span>{{ $t('deposit')}}</span>
                </button>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/withdrawal')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-withdrawal.png`)" alt="icon-withdrawal">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-withdrawal.svg`)" alt="icon-withdrawal">
                    <i v-else class="icon-withdrawal"></i>
                    <span>{{ $t('withdrawal')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-withdrawal.png`)" alt="icon-withdrawal">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-withdrawal.svg`)" alt="icon-withdrawal">
                    <i v-else class="icon-withdrawal"></i>
                    <span>{{ $t('withdrawal')}}</span>
                </button>
            </li>
            <li v-if="dashboardStore.ready && dashboardStore.data.agent_bonus_display?.agent_bonus == '1'">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/agent-bonus')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons/agent_bonus.png`)" alt="agent_bonus">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/agent_bonus.svg`)" alt="agent_bonus">
                    <i v-else class="icon-agent-bonus"></i>
                    <span>{{ $t('agent_bonus')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/agent_bonus.png`)" alt="agent_bonus">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/agent_bonus.svg`)" alt="agent_bonus">
                    <i v-else class="icon-agent-bonus"></i>
                    <span>{{ $t('agent_bonus')}}</span>
                </button>
            </li>
            <li v-if="['m3'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data && dashboardStore.data?.member_transfer_setting">
                <NuxtLink class="am-link" :to="localePath('/credit-transfer')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons/agent_bonus.png`)" alt="agent_bonus">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/agent_bonus.svg`)" alt="agent_bonus">
                    <i v-else class="icon-credit-transfer"></i>
                    <span>{{ $t('credit_transfer')}}</span>
                </NuxtLink>
            </li>
            <li v-if="!['m3'].includes(config.public.MERCHANT)">
                <NuxtLink v-if="userStore.loggedIn && config.public.MERCHANT == 'mamubaji'" class="am-link" :to="localePath('/referral-user')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-referral.svg`)" alt="icon-referral">
                    <i v-else class="icon-referral"></i>
                    <span>{{ $t('referral')}}</span>
                </NuxtLink>
                <NuxtLink v-else-if="userStore.loggedIn" class="am-link" :to="localePath('/referral-user')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-referral.svg`)" alt="icon-referral">
                    <i v-else class="icon-referral"></i>
                    <span>{{ $t('invite_friends')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-referral.svg`)" alt="icon-referral">
                    <i v-else class="icon-referral"></i>
                    <span>{{ $t('invite_friends')}}</span>
                </button>
            </li>
            <li v-if="dashboardStore?.ready && dashboardStore?.data?.journey_mission_module">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/sign-in-task')">
                    <i class="icon-sign-in-task"></i>
                    <span>{{ $t('sign_in_task')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <i class="icon-sign-in-task"></i>
                    <span>{{ $t('sign_in_task')}}</span>
                </button>
            </li>
            <li>
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/mission-diary')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-mission-dairy.png`)" alt="icon-mission-dairy">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-mission-dairy.svg`)" alt="icon-mission-dairy">
                    <i v-else class="icon-mission-dairy"></i>
                    <span>{{ $t('mission_diary')}}</span>
                    <span v-if="dashboardStore?.ready && dashboardStore.data?.diary?.mission_claim != '0'" class="mission-diary-claim-content w-[7px] h-[7px] rounded-full mr-5"></span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-mission-dairy.png`)" alt="icon-mission-dairy">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-mission-dairy.svg`)" alt="icon-mission-dairy">
                    <i v-else class="icon-mission-dairy"></i>
                    <span>{{ $t('mission_diary')}}</span>
                    <span v-if="dashboardStore?.ready && dashboardStore.data?.diary?.mission_claim != '0'" class="mission-diary-claim-content w-[7px] h-[7px] rounded-full mr-5"></span>
                </button>
            </li>
            <li>
                <NuxtLink v-if="['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT)" class="am-link" :to="localePath('/promo-center')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-promotion.svg`)" alt="icon-promotion">
                    <i v-else class="icon-promotion"></i>
                    <span>{{ $t('promo_center')}}</span>
                </NuxtLink>
                <NuxtLink v-else-if="userStore.loggedIn" class="am-link" :to="localePath('/promo-center')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-promotion.svg`)" alt="icon-promotion">
                    <i v-else-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-promo-center"></i>
                    <i v-else class="icon-promotion"></i>
                    <span>{{ $t('promo_center')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-promotion.svg`)" alt="icon-promotion">
                    <i v-else class="icon-promotion"></i>
                    <span>{{ $t('promo_center')}}</span>
                </button>
            </li>
            <li v-if="showRebate">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/rebate')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-rakeback.png`)" alt="icon-rakeback">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-rakeback.svg`)" alt="icon-rakeback">
                    <i v-else class="icon-rakeback"></i>
                    <span>{{ $t('rebate')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-rakeback.png`)" alt="icon-rakeback">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-rakeback.svg`)" alt="icon-rakeback">
                    <i v-else class="icon-rakeback"></i>
                    <span>{{ $t('rebate')}}</span>
                </button>
            </li>
            <li v-if="showInstantRebate">
                <NuxtLink class="am-link" :to="localePath('/instant-rebate')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-rakeback.png`)" alt="icon-rakeback">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-rakeback.svg`)" alt="icon-rakeback">
                    <i v-else class="icon-instant-rebate"></i>
                    <span>{{ $t('instant_rebate')}}</span>
                    <span v-if="dashboardStore?.ready && dashboardStore?.data && dashboardStore?.data?.instant_rebate_claim" class="instant-rebate-claim-content w-[7px] h-[7px] rounded-full mr-5"></span>
                </NuxtLink>
            </li>
            <li>
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/bet-history')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-history.png`)" alt="icon-history">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-history.svg`)" alt="icon-history">
                    <i v-else class="icon-history"></i>
                    <span>{{ $t('bet_history')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-history.png`)" alt="icon-history">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-history.svg`)" alt="icon-history">
                    <i v-else class="icon-history"></i>
                    <span>{{ $t('bet_history')}}</span>
                </button>
            </li>
            <li v-if="!isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/statement/deposit')" :class="route.path == localePath('/statement/withdrawal') || route.path == localePath('/statement/promo') || route.path == localePath('/statement/rewards') || route.path == localePath('/statement/rebate') || route.path == localePath('/statement/adjustment') || route.path == localePath('/statement/random-rebate') || route.path == localePath('/statement/instant-rebate') ? 'router-link-exact-active' : ''">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-statement.png`)" alt="icon-statement">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-statement.svg`)" alt="icon-statement">
                    <i v-else class="icon-statement"></i>
                    <span>{{ $t('statement')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-statement.png`)" alt="icon-statement">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-statement.svg`)" alt="icon-statement">
                    <i v-else class="icon-statement"></i>
                    <span>{{ $t('statement')}}</span>
                </button>
            </li>
            <li v-if="isMobile">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/profile/bank')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-bank-detail.png`)" alt="icon-bank-detail">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-bank-detail.svg`)" alt="icon-bank-detail">
                    <i v-else class="icon-bank-detail"></i>
                    <span>{{ $t('bank_details')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-bank-detail.png`)" alt="icon-bank-detail">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-bank-detail.svg`)" alt="icon-bank-detail">
                    <i v-else class="icon-bank-detail"></i>
                    <span>{{ $t('bank_details')}}</span>
                </button>
            </li>
            <li>
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/notifications')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-notification.png`)" alt="icon-notification">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-notification.svg`)" alt="icon-notification">
                    <i v-else class="icon-notification"></i>
                    <span>{{ $t('notifications')}}</span>
                    <span v-if="dashboardStore.data && dashboardStore.data.notification && dashboardStore.data.notification > 0" class="notification-content w-[7px] h-[7px] rounded-full mr-5"></span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-notification.png`)" alt="icon-notification">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-notification.svg`)" alt="icon-notification">
                    <i v-else class="icon-notification"></i>
                    <span>{{ $t('notifications')}}</span>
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
                    <i v-else class="icon-leaderboard"></i>
                    <span>{{ $t('leaderboard')}}</span>
                </div>
            </li>
            <li v-if="hasAngpow">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/angpow')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-angpow.png`)" alt="icon-angpow">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-angpow.svg`)" alt="icon-angpow">
                    <i v-else class="icon-angpow"></i>
                    <span>{{ $t('angpao')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-angpow.png`)" alt="icon-angpow">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-angpow.svg`)" alt="icon-angpow">
                    <i v-else class="icon-angpow"></i>
                    <span>{{ $t('angpao')}}</span>
                </button>
            </li>
            <li v-if="showLuckySpin">
                <NuxtLink v-if="userStore.loggedIn" class="am-link" :to="localePath('/lucky-spin')">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-luckyspin.png`)" alt="icon-luckyspin">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-luckyspin.svg`)" alt="icon-luckyspin">
                    <i v-else class="icon-luckyspin"></i>
                    <span>{{ $t('lucky_spin')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" class="am-link w-full">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-luckyspin.png`)" alt="icon-luckyspin">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-luckyspin.svg`)" alt="icon-luckyspin">
                    <i v-else class="icon-luckyspin"></i>
                    <span>{{ $t('lucky_spin')}}</span>
                </button>
            </li>
            <li v-if="showAffiliate">
                <a class="am-link" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`">
                    <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
					<img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
                    <i v-else class="icon-affiliate"></i>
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
const hasAngpow = computed(() => {
    if (dashboardStore.ready) {
        if (dashboardStore.data.angpow.left_icon == '1' || dashboardStore.data.angpow.top_icon == '1') {
            return true
        }
    }
    return false
})
const menuStore = useMenuStore()
const showVIP = computed(() => {
    if (menuStore.ready && dashboardStore.ready && menuStore.data.reward) {
        return menuStore.data.reward[dashboardStore.data.currency]?.side.find(obj => obj == 'vip')
    }
})

const showLeaderboard = computed(() => {
    if (menuStore.ready && dashboardStore.ready && menuStore.data.reward) {
        return menuStore.data.reward[dashboardStore.data.currency]?.side.find(obj => obj == 'tournament')
    }
})

const showLuckySpin = computed(() => {
    if (menuStore.ready && dashboardStore.ready && menuStore.data.reward) {
        return menuStore.data.reward[dashboardStore.data.currency]?.side.find(obj => obj == 'lucky_wheel')
    }
})

const showAffiliate = computed(() => {
    if (config.public.MERCHANT == 'dis88' && config.public.AFFILIATE_URL[locale.value.split('-')[1] || '']) {
        return true
    }
    return false
})

const showRebate = computed(() => {
    if (menuStore.ready && dashboardStore.ready && menuStore.data.reward) {
        return typeof menuStore.data.rebate !== 'undefined' && menuStore.data.rebate[dashboardStore.data.currency] == '1'
    }
})

const showInstantRebate = computed(() => {
    if (
        dashboardStore.ready &&
        dashboardStore.data &&
        dashboardStore.data.currency &&
        menuStore.ready &&
        menuStore.data &&
        menuStore.data.instant_rebate &&
        menuStore.data.instant_rebate[dashboardStore.data.currency] &&
        menuStore.data.instant_rebate[dashboardStore.data.currency] == '1'
    ) {
        return true;
    }
    return false;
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