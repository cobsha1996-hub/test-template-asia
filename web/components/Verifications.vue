<template>
    <div class="w-full" v-if="showBankIcon || showMobileIcon || showEmailIcon || showProfileIcon">
        <div v-if="dashboardStore.ready && dashboardStore.data.verifyReward" class="flex flex-col md:flex-col-reverse gap-2 mb-2">
            <div v-if="!Champ191Prod" class="flex justify-between items-center gap-2">
                <div class="flex items-center gap-2">
                    <div class="text-xs md:text-sm">{{ $t('verify_for_additional_security') }}</div>
                    <Tooltip tooltipBoxClass="verify-security-tooltip" direction="top" v-if="dashboardStore.data.verifyReward.min_required_deposit || dashboardStore.data.verifyReward.min_required_withdraw">
                        <span v-html="$t('verify_tooltip', {min_deposit: minDeposit, min_withdrawal: minWithdraw})"></span>
                    </Tooltip>
                </div>
                <div class="text-[10px] md:text-xs md:font-bold account_security_percent_text hide-mamubaji">{{ verifyPercentage }}</div>
            </div>
            <div class="hide-mamubaji" v-if="verifyPercentage != '100%' && (dashboardStore.data.verifyReward.min_required_deposit || dashboardStore.data.verifyReward.min_required_withdraw)">
                <div class="verify-reward-container flex items-start gap-2">
                    <img src="~/assets/img/icons/verify-reward.png" class="w-3 h-3 mt-[2px]">
                    <span class="text-xs font-bold">{{ $t('verify_reward_desc', {reward_amount: totalReward}) }}</span>
                </div>
            </div>
        </div>
        <div v-if="dashboardStore.ready && dashboardStore.data.verified" class="verification-btn-container flex gap-3" :class="containerClass ? containerClass : '', Champ191Prod ? 'px-2 pb-2' : 'p-4'">
            <button v-if="showProfileIcon" class="verification-btn hide-mamubaji" @click="toVerifyPage(dashboardStore.data.verified.profile_verified, '/id-verification')" :class="{verified: dashboardStore.data.verified.profile_verified}">
                <Icon iconClass="icon-verify-profile"></Icon>
            </button>
            <button v-if="showBankIcon" class="verification-btn" @click="toVerifyPage(dashboardStore.data.verified.bankacc_verified, '/profile/bank')" :class="{verified: dashboardStore.data.verified.bankacc_verified}">
                <Icon iconClass="icon-verify-bank"></Icon>
            </button>
            <template v-if="(config.public.ENV == 'production' ? !['cambo8'].includes(config.public.MERCHANT) : true) && showMobileIcon">
                <button class="verification-btn" @click="verifyPhone" :class="{verified: dashboardStore.data.verified.mobile_verified}">
                    <Icon iconClass="icon-verify-mobile"></Icon>
                </button>
            </template>
            <button v-if="showEmailIcon" class="verification-btn" @click="verifyEmail" :class="{verified: dashboardStore.data.verified.email_verified}">
                <Icon iconClass="icon-verify-email"></Icon>
            </button>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    containerClass: String
})

const config = useRuntimeConfig()
const { $fn } = useNuxtApp()
const dashboardStore = useDashboardStore()

const totalReward = computed(() => {
    if (!dashboardStore.ready) {
        return '-'
    }
    return `${dashboardStore.data.currency} ${$fn(dashboardStore.data.verifyReward.total_reward, 2)}`
})

const minDeposit = computed(() => {
    if (!dashboardStore.ready) {
        return '-'
    }
    return `<span class="text-primary tt-highlight">${dashboardStore.data.currency} ${$fn(dashboardStore.data.verifyReward.min_required_deposit, 2)}</span>`
})

const minWithdraw = computed(() => {
    if (!dashboardStore.ready) {
        return '-'
    }
    return `<span class="text-primary tt-highlight">${dashboardStore.data.currency} ${$fn(dashboardStore.data.verifyReward.min_required_withdraw, 2)}</span>`
})

const verifyPercentage = computed(() => {
    if (!dashboardStore.ready) {
        return '-'
    }
    const totalVerification = Object.keys(dashboardStore.data.verified).length
    let totalVerified = 0
    Object.values(dashboardStore.data.verified).forEach(v => {
        if (v) totalVerified++
    })
    return `${totalVerified / totalVerification * 100}%`
})

const router = useRouter()
const localePath = useLocalePath()
const toVerifyPage = (hasVerified, link) => {
    if (hasVerified) return
    router.push(localePath(link))
}

const userStore = useUserStore()
const verifyPhone = () => {
    if (!dashboardStore.ready) return
    if (!dashboardStore.data.profile.mobileno) {
        router.push(localePath('/profile'))
    }
    else if (!dashboardStore.data.verified.mobile_verified) {
        userStore.verifyPhoneModal = true
    }
}

const verifyEmail = () => {
    if (!dashboardStore.ready) return
    if (!dashboardStore.data.profile.email) {
        router.push(localePath('/profile'))
    } else if (!dashboardStore.data.verified.email_verified) {
        userStore.verifyEmailModal = true
    } 
}

// show or hide verification button
const showProfileIcon = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.verifyReward && dashboardStore.data.verifyReward.is_profile_display) {
        return dashboardStore.data.verifyReward.is_profile_display == '1' ? true : false;
    }
    return false;
});

const showBankIcon = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.verifyReward && dashboardStore.data.verifyReward.is_bank_display) {
        return dashboardStore.data.verifyReward.is_bank_display == '1' ? true : false;
    }
    return false;
});

const showMobileIcon = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.verifyReward && dashboardStore.data.verifyReward.is_mobile_display) {
        return dashboardStore.data.verifyReward.is_mobile_display == '1' ? true : false;
    }
    return false;
});

const showEmailIcon = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.verifyReward && dashboardStore.data.verifyReward.is_email_display) {
        return dashboardStore.data.verifyReward.is_email_display == '1' ? true : false;
    }
    return false;
});

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

</script>