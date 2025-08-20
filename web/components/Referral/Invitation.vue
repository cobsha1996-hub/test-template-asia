<template>
    <div v-if="initBefore">
        <div class="invitation-income-bg mx-4 md:mx-5 p-3 rounded-[5px] flex justify-between mb-5 md:max-w-[750px]" :class="{ stage: config.public.env !== 'production' }">
            <div class="flex flex-col justify-between pt-1">
                <p class="text-xs md:text-base pb-2 referral-income-amount-label">{{ $t('total_income_amount') }}</p>
                <div v-if="userStore.loggedIn">
                    <p v-if="currency" :class="config.public.ENV == 'production' ? 'income-currency' : config.public.REFERRAL_THEME == 'light' ? 'income-currency-light' : 'income-currency-value'" class="font-semibold text-[24px] leading-6 flex items-center gap-2">{{ currency }}
                        {{ userStore.loggedIn ? $fn(total_accumulated, 2) : "0.00" }}
                        <Icon class="icon-thai-currency text-[24px]"></Icon>
                    </p>
                    <p v-else class="skeleton w-[125px] h-6"></p>
                </div>
                <div v-else>
                    <p :class="config.public.ENV == 'production' ? 'hide-currency text-primary' : config.public.REFERRAL_THEME == 'light' ? 'income-currency-empty-default-light' : 'income-currency-empty-default'" class="text-[32px] leading-8 font-semibold">$$$$$$</p>
                </div>
            </div>
            <div class="border-l-2 border-dashed flex flex-col justify-end pl-5 md:min-w-[240px]">
                <div class="ms-auto pb-2 md:pb-4 cursor-pointer" @click="emit('updateSelectedTypeIndex', 3)"><Icon class="icon-history"></Icon></div>
                <button v-if="!userStore.loggedIn" type="button" @click="triggerLogin" class="invitation-claim flex relative py-[8px] px-7 text-xs font-semibold uppercase rounded-[5px] md:w-[95px] md:ms-auto">{{ $t('claim') }}
                    <Lottie file="coin-flip.json" class="absolute" :class="isMobile ? 'right-[-10px] top-[-15px]' : 'right-[-15px] top-[-25px]'" :width="isMobile ? 35 : 50" />
                </button>
                <button v-else type="button" class="invitation-claim py-[8px] px-7 text-xs font-semibold uppercase rounded-[5px] md:w-[95px] md:ms-auto"
                    @click="claimReferralRewards" :class="{ 'opacity-50 cursor-not-allowed': !claimable }" :disabled="!claimable">{{ $t('claim') }}</button>
            </div>
        </div>

        <div v-if="!userStore.loggedIn" class="text-center mb-5">
            <p class="font-semibold md:text-xl pb-4 md:pb-6 referral-income-paid-out">{{ $t('income_paid_out') }}</p>
            <div class="income-paid-out text-xl md:text-2xl font-bold flex justify-center gap-1 items-center">
                <div class="mr-1 referral-dollar-symbol">$</div>
                <template v-if="!loading" v-for="(char, index) in total_income_paid_out" :key="index">
                    <div v-if="char != ',' && char != '.'" class="span">{{ char }}</div>
                    <div v-else-if="char == ','" class="mx-[2px]">,</div>
                    <div v-else class="mx-[2px]">.</div>
                </template>
                <template v-else>
                    <div class="skeleton w-[250px] md:w-[400px] h-[36px] md:h-[56px]"></div>
                </template>
            </div>
        </div>
        <!-- <div class="px-4 md:px-5 grid grid-flow-row items-center lg:max-w-[1032px]" :class="route.path == localePath('referral-user') ? 'xl:grid-cols-2 gap-8 xl:gap-3 2xl:gap-8' : 'lg:grid-cols-2 gap-8'"> -->
        <div class="px-4 md:px-5 lg:max-w-[1032px]">
            <div class="invite-friends max-w-[500px] relative">
                <!-- <img v-if="config.public.ENV !== 'production'" :src="$pub('/img/invite-friends/invite-friends.png')" class="me-auto" alt="Invite Friends"> -->
                <img :src="`/img/invite-friends/envelope-${config.public.REFERRAL_THEME ? config.public.REFERRAL_THEME : 'dark'}.png`" class="me-auto" alt="Invite Friends">
                <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full text-center flex flex-col justify-between pb-5 pt-4">
                    <div>
                        <p class="text-sm md:text-xl sm:pb-5 pb-3 2xl:pb-8 md:pt-3 referral-invite-friend-text">{{ $t('invite_a_friend_to_earn') }}</p>
                        <div v-if="dashboardStore.data && dashboardStore.data.referral_bonus" class="value font-bold text-4xl md:text-[50px]">{{ currencySymbol }} {{ isMobile ? $fn(dashboardStore.data.referral_bonus, 0) : $fn(dashboardStore.data.referral_bonus, 2) }}</div>
                        <div v-else class="value font-bold text-4xl md:text-[50px]">$ {{ isMobile ? '208' : '208.00' }}</div>
                    </div>
                    <div class="flex flex-col justify-center">
                        <p class="text-[10px] md:text-base pb-3 referral-invite-friend-desc-text">{{ $t('invite_a_friend_desc') }}</p>
                        <button v-if="userStore.loggedIn" @click="shareModal = true" type="button" :class="{ 'invite-now-text' : config.public.REFERRAL_THEME != 'light' }" class="invite-friends-btn relative flex justify-center items-center max-w-max mx-auto gap-3 py-[5px] md:py-2 px-16 md:px-24 text-sm md:text-lg font-semibold rounded-[5px]">
                            <Icon class="icon-referral text-base md:text-lg"></Icon> {{ $t('invite_now') }}
                            <div class="share-bubble-wrapper absolute bottom-5 md:bottom-8">
                                <div class="share-btn flex items-center gap-1 justify-center text-white text-xs font-semibold rounded-full relative left-5 ps-2 pe-0.5 py-[2px]">
                                    <span>{{ $t('share') }}</span>
                                    <img :src="$pub(`/img/icons/coin.png`)" alt="Coin" class="relative z-5 w-3 h-3 animate-bounce-soft" />
                                    <div class="share-arrow"></div>
                                </div>
                            </div>
                        </button>
                        <button v-else @click="triggerLogin" type="button" :class="{ 'invite-now-text' : config.public.REFERRAL_THEME != 'light' }" class="invite-friends-btn relative flex justify-center items-center max-w-max mx-auto gap-3 py-[5px] md:py-2 px-16 md:px-24 text-sm md:text-lg font-semibold rounded-[5px]">
                            <Icon class="icon-referral text-base md:text-lg"></Icon> {{ $t('invite_now') }}
                            <div class="share-bubble-wrapper absolute bottom-5 md:bottom-8">
                                <div class="share-btn flex items-center gap-1 justify-center text-white text-xs font-semibold rounded-full relative left-5 ps-2 pe-0.5 py-[2px]">
                                    <span>{{ $t('share') }}</span>
                                    <img :src="$pub(`/img/icons/coin.png`)" alt="Coin" class="relative z-5 w-3 h-3 animate-bounce-soft" />
                                    <div class="share-arrow"></div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <ReferralBonusInvitation v-show="isMobile" @update:showBonuses="handleShowBonuses" />
        <div v-if="displayFriendTeamSection" class="px-4 md:px-5 invite-friends-team lg:max-w-[900px] pt-4 sm:pt-8">
            <p v-if="config.public.ENV == 'production'" class="text-sm md:text-lg flex gap-2.5 items-center pb-5 referral-invite-friends-team-text">
                <Icon iconClass="icon-referral md:text-2xl icons text-base"></Icon> {{ $t('invite_friends_team') }}
            </p>
            <p v-if="config.public.ENV == 'production'" class="text-xs md:text-base pb-5 md:pb-7 referral-invite-friends-team-desc-text">{{ $t('invite_friends_team_desc') }}</p>
            <!-- <img v-if="locale == 'th-th'" :src="$pub('/img/invite-friends/image-th.jpg?v=1')" class="max-w-[500px] w-full"
                alt="Invite Friends Team">
            <img v-else :src="$pub('/img/invite-friends/image-en.jpg?v=1')" class="max-w-[500px] w-full"
                alt="Invite Friends Team"> -->
            <InviteFriends v-if="displayInviteFriendsTask"></InviteFriends>
        </div>
        <div v-if="faq_display" class="invitation-faq px-4 md:px-5 lg:max-w-[820px] py-4 referral-faq-text">
            <p class="text-sm md:text-lg flex gap-2.5 items-center pb-[18px]">
                <Icon iconClass="icon-question-circle md:text-2xl icons text-base"></Icon> {{ $t('faq') }}
            </p>
            <div class="referral-box rounded-[5px] p-4">
                <InfoText :cacheKey="`how-bonus-work_${locale}`"
                    :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/how_bonus_work.html`"
                    @textHandler="textHandler" />
            </div>
        </div>
        <!-- <div class="invitation-faq lg:max-w-[820px] pt-6">
            <p class="text-sm md:text-lg flex gap-2.5 items-center pb-[18px]"><i class="icon-question-circle md:text-2xl icons text-base"></i> {{ $t('faq') }}</p>
            <div class="vip-faq grid gap-3 md:gap-4">
                <div v-for="(f, i) in faqList" :key="i" class="faq-list px-[15px] rounded-md">
                    <button @click="handlerFaq(i)" type="button" class="title py-3 flex justify-between items-center gap-3 w-full">
                        <h3 class="text-xs md:text-lg text-start">{{ f.question }}</h3>
                        <i :class="faqActive == i ? 'icon-up' : 'icon-down'" class="text-base md:text-xl"></i>
                    </button>
                    <div v-if="faqActive == i" class="faq-content text-xs md:text-lg mt-1 pb-5">
                        <p class="pt-4">{{ f.answer }}</p>
                    </div>
                </div>
            </div>
        </div> -->
        <Modal :show="shareModal" @close="shareModal = false" clickClose :max-width="600"
            wrapper-class="!items-center !p-4" container-class="!py-8 md:!px-14">
            <div class="invitation-share pb-5 pt-2">
                <p class="text-center font-semibold md:text-2xl pb-4">{{ $t('share_to') }}</p>
                <button @click="shareModal = false" type="button" class="absolute right-4 top-4"><i
                        class="icon-close text-text-light md:text-xl"></i></button>
                <ShareButtonList
                    shareClass="!flex justify-between border rounded-full px-3 py-1.5 border-line !gap-2 !max-w-full"
                    :shareText="false" :shareLink="referralLink" />
                <div
                    class="flex items-center justify-between rounded-full py-1.5 border border-line my-5 text-[10px] md:text-sm px-[10px] w-full">
                    <div class="modal-invitation-icon">
                        <Icon iconClass="icon-link icons text-xl md:text-2xl"></Icon>
                    </div>
                    <div class="modal-invitation-link-box">
                        <div class="pb-0.5">{{ $t('referral_link') }}</div>
                        <div class="modal-invitation-link-text">{{ referralLink }}</div>
                    </div>
                    <button type="button" @click="copyReferralLink(referralLink)"
                        class="copy-bg min-w-[35px] h-[35px] rounded-full grid place-content-center">
                        <Icon iconClass="icon-copy text-base"></Icon>
                    </button>
                </div>
                <div class="grid grid-flow-row grid-cols-2 gap-3 text-[10px] md:text-sm">
                    <button type="button" @click="shareModal = false; showQRModal = true"
                        class="border border-line py-1.5 px-[10px] rounded-full flex items-center justify-center gap-2">
                        <div>
                            <QRCode id="referralQR" :size="22" :content="referralLink" ref="qrCode" />
                        </div>
                        <p>{{ $t('referral_qr_code') }}</p>
                    </button>
                    <div
                        class="flex items-center justify-between rounded-full py-1.5 border border-line px-[10px] w-full">
                        <div class="modal-invitation-icon">
                            <Icon iconClass="icon-referral icons text-xl md:text-2xl"></Icon>
                        </div>
                        <div class="modal-invitation-link-box">
                            <div class="modal-invitation-link-text pb-0.5">{{ $t('referral_code') }}</div>
                            <div class="modal-invitation-link-text">{{ userStore.data?.member_id }}</div>
                        </div>
                        <button type="button" @click="copyReferralLink(userStore.data?.member_id)"
                            class="copy-bg min-w-[35px] h-[35px] rounded-full grid place-content-center">
                            <Icon iconClass="icon-copy text-base"></Icon>
                        </button>
                    </div>
                </div>
            </div>
        </Modal>
        <Modal :show="showQRModal" @close="showQRModal = false" :max-width="320" clickClose
            wrapper-class="qr-mogal-wrapper !items-center !p-4" container-class="qr-mogal-condent !p-0 !rounded-[10px]">
            <button @click="showQRModal = false" type="button"
                class="absolute border-2 w-[22px] h-[22px] grid place-content-center rounded-full top-2.5 right-2.5 pt-0.5"><i
                    class="icon-close text-[10px]"></i></button>
            <div class="qr-mogal-bg rounded-[10px] pb-3" ref="qrCodeModal">
                <div class="qr-mogal-logo w-[230px] py-[22px] mx-auto rounded-b-[30px]">
                    <div class="qr-auth auth-logo-set mx-auto relative">
                        <div v-if="!dashboardStore.ready"
                            class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size">
                        </div>
                        <NuxtLink :to="localePath('/')" v-else class="auth-logo"></NuxtLink>
                    </div>
                </div>
                <div class="qr-bg w-[180px] h-[180px] grid place-content-center mx-auto rounded-[10px] my-4">
                    <div class="w-[150px] h-[150px] grid place-content-center bg-white">
                        <QRCode id="referralQRShow" :size="125" :content="referralLink" ref="qrCodeShow" />
                    </div>
                </div>
                <div class="domain-bg h-[45px] px-5 flex items-center">
                    <p class="truncate">{{ referralLink }}</p>
                </div>
                <div
                    class="invite-friends-bg flex items-center justify-between gap-1 rounded-[10px] mx-3 mt-3 px-3 py-2">
                    <p class="text-lg leading-6 font-semibold">{{ $t('invite_friends_to_earn_money') }}</p>
                    <img src="~/assets/img/referral/invite-friends-earn-money.png" class="w-[65px]"
                        alt="INVITE FRIENDS TO EARN MONEY">
                </div>
            </div>
            <div class="flex justify-center pt-12">
                <button @click="downloadQRPicture()" type="button"
                    class="save-image-btn rounded-[5px] text-sm font-semibold px-[60px] py-[15px]">{{ $t('save_image')
                    }}</button>
            </div>
        </Modal>
    </div>
</template>
<script setup>
import InviteFriends from './InviteFriends.vue';

const { isMobile } = useDevice();
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const route = useRoute()

const { $api, $toast, $fn, $getCurrency } = useNuxtApp()
const currency = $getCurrency()
const triggerLogin = inject('triggerLogin')
const { takeScreenShot } = useScreenShot()
const config = useRuntimeConfig()
const shareModal = ref(false)
const showQRModal = ref(false)
const referralDomain = ref()
const { t, locale, locales } = useI18n()
const qrCode = ref()
const qrCodeShow = ref()
const qrCodeModal = ref()
const claimable = ref(false);
const total_accumulated = ref()
const emit = defineEmits(['updateSelectedTypeIndex','update:showBonuses'])
const handleShowBonuses = (val) => {
  emit('update:showBonuses', val)
}
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }
}, { immediate: true })

const referralLink = computed(() => {
    return `${referralDomain.value}${userStore.data?.member_id}`
})

const copying = ref(new Set())

const copyReferralLink = async (link) => {
    if (copying.value.has(link)) return
    try {
        await window.navigator.clipboard.writeText(link)
        copying.value.add(link)
        $toast(true, t('copied'))
        setTimeout(() => {
            copying.value.delete(link)
        }, 1000)
    } catch (err) {
        console.log(err)
    }
}

const isCopying = (link) => copying.value.has(link)

const downloadQRPicture = async () => {
    const img = await takeScreenShot(qrCodeModal.value)
    const link = document.createElement('a');
    link.href = img;
    link.download = `screenshot-${new Date().getTime()}.png`;
    nextTick(() => {
        link.click();
    })
}

const faq_display = ref(true);
const textHandler = (e) => {
    faq_display.value = false;
};

const refSummary = ref({})
const loading = ref(false)
const getReferralDashboard = async () => {
    loading.value = true
    const res = await $api('referral/get-referral-dashboard', {
        currency: currency,
    })
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    loading.value = false
    refSummary.value = res.data.web_data
    const total = parseFloat(refSummary.value.achievement_reward) + parseFloat(refSummary.value.betting_rebates) + parseFloat(refSummary.value.invitation_bonus)
    const padded = String(total).padStart(8, '0')
    total_income_paid_out.value = padded.replace(/\B(?=(\d{3})+(?!\d))/g, ",")

}
const getInomePaidOutAmount = async () => {
    const res = await $api('referral/get-income-paid-out-amount', { currency: currency, })
    if (res.status) {
        total_accumulated.value = res.data?.total_accumulated ?? 0;
        claimable.value = res.data?.claimable
    }
    else {
        $toast(res.status, res.msg);
        return
    }


}
const claimReferralRewards = async () => {
    let params = {
        uid: userStore.data.uid,
        currency: currency,
    }
    const res = await $api('referral/claim-referral-rewards', params)
    $toast(res.status, res.msg);
    if (res.status) {
        getInomePaidOutAmount();
    }
}

const currencySymbol = computed(() => {
    return locales.value.find(l => l.code == locale.value)?.symbol
})

// const faqList = ref([
//     {
//         question: "What are V4U points ?",
//         answer: "ILOVEVIP reward points are earned automatically by placing bets on selected games on the gaming site. Points can be used to enjoy to redeem benefits such as Free credits and Merchandises."
//     },
//     {
//         question: "How do I get points ?",
//         answer: "ILOVEVIP reward points are earned automatically by placing bets on selected games on the gaming site. Points can be used to enjoy to redeem benefits such as Free credits and Merchandises."
//     },
//     {
//         question: "How can I get points ?",
//         answer: "ILOVEVIP reward points are earned automatically by placing bets on selected games on the gaming site. Points can be used to enjoy to redeem benefits such as Free credits and Merchandises."
//     },
//     {
//         question: "How can I See My points ?",
//         answer: "ILOVEVIP reward points are earned automatically by placing bets on selected games on the gaming site. Points can be used to enjoy to redeem benefits such as Free credits and Merchandises."
//     },
//     {
//         question: "When will my order arrive ?",
//         answer: "ILOVEVIP reward points are earned automatically by placing bets on selected games on the gaming site. Points can be used to enjoy to redeem benefits such as Free credits and Merchandises."
//     }
// ]);

// const faqActive = ref(null)

// const handlerFaq = (i) => {
//     if (faqActive.value == i) {
//         faqActive.value = null
//     } else {
//         faqActive.value = i
//     }
// }

const incrementCounter = ref(40000000)
let intervalId = null

const total_income_paid_out = computed(() => {
    const total = incrementCounter.value
    const padded = String(total).padStart(8, '0')
    return padded.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
})

const getReferralPaidOut = async () => {
    let params = {
        currency: currency
    }
    const res = await $api('referral/get-referral-paid-out', params)
    if (res.status) {
        incrementCounter.value = res.data.paid_out
    } else {
        $toast(res.status, res.msg)
    }
    
}

onMounted(() => {
    if(!userStore.loggedIn) {
        getReferralPaidOut()
    }
    referralDomain.value = `${window.location.origin}/${locale.value}/?ref=`
    // if (props.isShown) {
    //     getReferralDashboard()
    // }
    if (userStore.loggedIn) {
        getInomePaidOutAmount()
    }
    intervalId = setInterval(() => {
        incrementCounter.value += 3
    }, 1000)
})

onBeforeUnmount(() => {
    clearInterval(intervalId)
})

const displayFriendTeamSection = computed(() => {
    if ([1].includes(config.public?.TMPL_TYPE)) {
        return true
    }
    if (config.public.ENV != 'production') {
        return true
    }
    return false
})

const displayInviteFriendsTask = computed(() => {
    if (['blw99asia','nex191','nex789','nex855','sanuk99','sanuk99asia','yufa88asia'].includes(config.public.MERCHANT)) {
        return true
    }
    if (config.public.ENV != 'production' && ['gcwin99'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})
</script>

<style scoped>
.staging .income-currency-value, .staging .income-currency-empty-default, .staging .income-currency-value i::before,
.staging .income-paid-out .span, .staging .invite-now-text, .staging .invite-now-text i::before {
    color: #fff !important;
}

.modal-invitation-icon {
    width: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.modal-invitation-link-box {
    color: var(--text-base);
    width: calc(100% - 20px - 35px);
    padding: 0px 10px;
}

.modal-invitation-link-text {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

@keyframes shareBounce {

    0%,
    100% {
        transform: translateY(0);
    }

    20% {
        transform: translateY(-3px);
    }

    40% {
        transform: translateY(0);
    }
}

.share-bubble-wrapper {
    animation: shareBounce 1.2s ease-out infinite;
    will-change: transform;
    left: 70%;
    transform: translateX(-50%);
}

.share-btn {
    position: relative;
    text-align: center;
}

.share-arrow {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 5px solid #333230;
}
</style>