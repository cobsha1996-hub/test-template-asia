<template>
    <div>
        <img v-if="config.public.MERCHANT != 'pokiesroad'" class="rounded-md" :src="$pub(`/img/referral/ref-banner-img.jpg`)" alt="Referral Banner">
        <div class="ref-menu-card rounded-2xl p-3 pt-2  relative z-[2]" :class="config.public.MERCHANT != 'pokiesroad' ? '-mt-5' : ''">
            <div class="text-white text-center max-w-[460px] mx-auto">
                <div v-if="bonusText" class="flex items-start justify-center" :class="['mr8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV) ? 'gap-2' : 'gap-4'">
                    <div>
                        <div class="font-black text-2xl">{{ bonusText }}</div>
                        <div class="text-[10px] mt-1">{{everyOneShareText}}</div>
                    </div>
                    <div class="font-black text-2xl">+</div>
                    <div>
                        <div class="font-black text-2xl">{{ directBonusText }}</div>
                        <div class="text-[10px] mt-1">
                            {{ 
                                ['mr8', 'fastpokies', 'powerlah'].includes(config.public.MERCHANT) 
                                    ? $t('rollover_commission') 
                                    : (['pokiesroad'].includes(config.public.MERCHANT)
                                        ? $t('lose_commission') 
                                        : $t('commission')) 
                            }}
                        </div>
                    </div>
                    <!-- <div v-if="['mr8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)" class="font-black text-2xl">+</div>
                    <div v-if="['mr8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                        <div class="font-black text-2xl">{{ bonusText }}</div>
                        <div class="text-[10px] mt-1">{{ $t('winloss')}} {{  $t('commission')  }}</div>
                    </div>
                    <div v-if="['mr8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)" class="font-black text-2xl">+</div>
                    <div v-if="['mr8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                        <div class="font-black text-2xl">{{ bonusText }}</div>
                        <div class="text-[10px] mt-1">{{ $t('deposit') }} {{ $t('commission') }}</div>
                    </div> -->
                </div>
                <div v-else class="skeleton h-12"></div>
                <!-- <div v-if="bonusText">{{$t('ref_menu_banner_title', {text: bonusText}) }}</div>
                <div v-else class="skeleton h-6"></div> -->
                <div class="text-[13px] mt-2 text-center">{{ ['powerlah'].includes(config.public.MERCHANT) ? $t('ref_menu_banner_downline_desc') : $t('ref_menu_banner_desc') }}</div>
            </div>
            <div class="mt-2 grid grid-cols-2 gap-2 max-w-[460px] mx-auto">
                <button class="ref-menu-btn" @click="inviteFriends">{{$t('invite_friends')}}</button>
                <button class="ref-menu-btn" @click="goToDownline">{{$t('downline')}}</button>
                <button class="ref-menu-btn" @click="copyReferralLink">{{$t('copy_referral_link')}}</button>
                <button class="ref-menu-btn" @click="goToInfo">{{$t('more_info')}}</button>
            </div>
        </div>
        <Modal v-if="referralLink" :show="showInviteFriendModal" @close="showInviteFriendModal=false" clickClose :maxWidth="600">
            <div class="flex items-start justify-between gap-2">
                <div>
                    <div class="text-primary font-bold">{{ $t('select_share_method') }}</div>
                    <div class="mt-2" v-if="userStore.data?.member_id">{{ userStore.data?.member_id }}</div>
                </div>
                <button class="text-3xl text-text-light leading-none font-bold" @click="showInviteFriendModal=false">&times;</button>
            </div>
            <hr class="my-2">
            <div class="pt-4">
                <div class="flex justify-center">
                    <div class="p-2 rounded-md qr-referral-container" @click="downloadQR">
                        <div class="bg-white p-2 rounded-md">
                            <QRCode id="referralQRNew" :size="168" :content="referralLink" ref="qrCode" />
                        </div>
                    </div>
                </div>
                <div class="mt-4 text-text-light text-center text-xs">{{ $t('invitation_url') }}</div>
                <div class="mx-auto max-w-[350px] mt-2">
                    <div class="border rounded-md pl-4 pr-0 flex gap-1 items-stretch justify-between referral-link-container">
                        <div class="text-xs truncate py-3">{{ referralLink }}</div>
                        <button @click="copyReferralLink" class="bg-primary rounded-md flex-shrink-0 w-[50px] text-center flex items-center justify-center">
                            <svg class="text-white w-4 inline" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 19">
                                <g transform="translate(-1 -1)">
                                    <path d="M13.091,20.545H4.455A3.455,3.455,0,0,1,1,17.091V8.455A3.455,3.455,0,0,1,4.455,5h8.636a3.455,3.455,0,0,1,3.455,3.455v8.636A3.455,3.455,0,0,1,13.091,20.545ZM4.455,6.727A1.727,1.727,0,0,0,2.727,8.455v8.636a1.727,1.727,0,0,0,1.727,1.727h8.636a1.727,1.727,0,0,0,1.727-1.727V8.455a1.727,1.727,0,0,0-1.727-1.727Z" transform="translate(0 -0.545)" fill="currentColor"/>
                                    <path d="M17.091,16.545V14.818a1.727,1.727,0,0,0,1.727-1.727V4.455a1.727,1.727,0,0,0-1.727-1.727H8.455A1.727,1.727,0,0,0,6.727,4.455H5A3.455,3.455,0,0,1,8.455,1h8.636a3.455,3.455,0,0,1,3.455,3.455v8.636A3.455,3.455,0,0,1,17.091,16.545Z" transform="translate(-0.545 0)" fill="currentColor"/>
                                    <rect width="13.818" height="13.818" rx="3" transform="translate(15.682 19.136) rotate(180)" fill="currentColor"/>
                                </g>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="mx-auto max-w-[460px] mt-4 ref-share-wrapper">
                    <ShareButtonList :shareLink="referralLink" containerClass="ref-share-container" />
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$toast, $fn} = useNuxtApp()
const {t, locale} = useI18n()
const localePath = useLocalePath()

const dashboardStore = useDashboardStore()
const bonusText = computed(() => {
    if (!dashboardStore.ready) {
        return ''
    }
    if (dashboardStore.data.currency && dashboardStore.data.referral_bonus) {
        const bonusAmount = $fn(parseFloat(dashboardStore.data.referral_bonus || 0), 2, true)
        return `${dashboardStore.data.currency} ${bonusAmount}`
    }
    return ''
})

const directBonusText = computed(() => {
    if (!dashboardStore.ready) {
        return ''
    }
    if (dashboardStore.data.downline_direct_percentage) {
        const bonusPercent = $fn(parseFloat(dashboardStore.data.downline_direct_percentage || 0), 2, true)
        return `${bonusPercent}%`
    }
    return ''
})
/* const bonusText = computed(() => {
    if (!dashboardStore.ready) {
        return ''
    }
    if (dashboardStore.data.currency && dashboardStore.data.referral_bonus && dashboardStore.data.downline_direct_percentage) {
        let bonusAmount = $fn(parseFloat(dashboardStore.data.referral_bonus || 0), 2)
        let bonusRate = $fn(parseFloat(dashboardStore.data.downline_direct_percentage || 0), 2)
        return `${dashboardStore.data.currency} ${bonusAmount} + ${bonusRate}%`
    }
}) */

const showInviteFriendModal = ref(false)
const triggerLogin = inject('triggerLogin')
const userStore = useUserStore()
const inviteFriends = () => {
    if (userStore.loggedIn) {
        showInviteFriendModal.value = true
    }
    else {
        triggerLogin()
    }
}


const referralDomain = ref('')

onMounted(() => {
    referralDomain.value = `${window.location.origin}/${locale.value}/?ref=`
})
const referralLink = computed(() => {
    return `${referralDomain.value}${userStore.data?.member_id}`
})

const copyReferralLink = async () => {
    if (userStore.loggedIn) {
        try {
            await window.navigator.clipboard.writeText(referralLink.value)
            $toast(true, t('copied'))
        }
        catch(err) {
            console.log(err)
            $toast(false, t('copy_browser_not_support'))
        }
    }
    else {
        triggerLogin()
    }
}

const qrCode = ref()
const downloadQR = () => {
    qrCode.value.downloadQR()
}


const emit = defineEmits(['downline'])
const goToDownline = () => {
    if (userStore.loggedIn) {
        if (window.location.href.indexOf('referral') > -1) {
            emit('downline')
        }
        else {
            navigateTo(`${localePath('/referral-user')}?tab=invitee`)
        }
    }
    else {
        triggerLogin()
    }
}

const goToInfo = () => {
    if (userStore.loggedIn) {
        if (window.location.href.indexOf('referral') > -1) {
            const tncPart = document.querySelector('#refTncAnchor')
            if (tncPart) {
                tncPart.scrollIntoView()
            }
        }
        else {
            navigateTo(localePath('/referral-user'))
        }
    }
    else {
        triggerLogin()
    }

}

const everyOneShareText = computed(() => {
    if (['pokiesroad', 'mr8', 'fastpokies' , 'powerlah'].includes(config.public.MERCHANT)) {
        return t('every_1_downline_deposit', {currency: dashboardStore.ready && dashboardStore.data && dashboardStore.data?.currency, target: dashboardStore.ready && dashboardStore.data && dashboardStore.data?.referral_bonus_setting ? $fn(dashboardStore.data?.referral_bonus_setting?.target_deposit, 2) : '0.00'});
    }
    return t('every_1_share')
})
</script>