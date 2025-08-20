<template>
    <div>
        <div class="referral-overview flex flex-col lg:grid lg:grid-cols-5 gap-4 md:gap-6 lg:bg-content-light lg:py-4 lg:px-6 md:rounded-md">
           <div class="lg:col-span-3">
                <div class="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 h-full">
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">
                                {{
                                    config.public.MERCHANT == '8mbets' ||
                                    config.public.MERCHANT == 'dee99' ||
                                    config.public.MERCHANT == 'pikaclub' ||
                                    config.public.MERCHANT == 'cambo8' ||
                                    config.public.MERCHANT == '66thb' ||
                                    config.public.MERCHANT == 'ng111' ||
                                    config.public.MERCHANT == 'jaya11' ||
                                    config.public.MERCHANT == 'mmyg77' ||
                                    config.public.MERCHANT == 'peso88' ||
                                    config.public.MERCHANT == 'goat77'
                                    ? $t('yesterday_s_referral_bonus')
                                    : $t('yesterday_s_invitation_rewards')
                                }}
                            </div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ currency }}&ensp;{{ $fn(statistics.referral_yesterday_bonus,2,0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">
                                {{
                                    config.public.MERCHANT == '8mbets' ||
                                    config.public.MERCHANT == 'dee99' ||
                                    config.public.MERCHANT == 'pikaclub' ||
                                    config.public.MERCHANT == 'cambo8' ||
                                    config.public.MERCHANT == '66thb' ||
                                    config.public.MERCHANT == 'ng111' ||
                                    config.public.MERCHANT == 'jaya11' ||
                                    config.public.MERCHANT == 'mmyg77' ||
                                    config.public.MERCHANT == 'peso88' ||
                                    config.public.MERCHANT == 'goat77'
                                    ? $t('yesterday_s_team_referral_comm')
                                    : $t('yesterday_s_team_betting_rebate')
                                }}
                            </div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_comm,2,0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">{{$t('yesterday_s_register')}}</div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ $fn(statistics.referral_yesterday_register_count,2,1) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">{{$t('yesterday_s_team_deposit')}}</div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_deposit,2,0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">{{$t('yesterday_s_active_member')}}</div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ $fn(statistics.referral_yesterday_active_member,2,1) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">{{$t('yesterday_s_team_valid_bet')}}</div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_validbet,2,0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center">
                            <div class="text-xs md:text-[13px] referral-overview-entry-title">{{$t('yesterday_s_team_win_loss')}}</div>
                            <div v-if="statistics" class="font-bold text-lg md:text-2xl referral-overview-entry-value">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_winloss || 0,2,0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                </div>
           </div>
           <div v-if="['mr8', 'fastpokies' ,'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="lg:col-span-2 bg-invite-info lg:bg-none p-3 py-4 !lg:bg-transparent lg:p-0 rounded">
                <ReferralMenuBanner @downline="handleSelectedIndex(4)" />   
            </div>
           <div v-else class="lg:col-span-2 bg-invite-info lg:bg-none p-3 py-4 !lg:bg-transparent lg:p-0 rounded">
               <div class="text-lg text-center lg:text-left font-bold mb-3">{{ $t('share_to_your_friends') }}</div>
              <!--  <div class="text-xs md:text-sm md:font-bold text-text-light">{{ $t('referral_code') }}</div>
               <div class="mt-3 border-b pt-3 pb-1 !flex items-center justify-between invite-border-color">
                   <div>{{ userStore.data?.member_id }}</div>
                  <CopyButton :copyText="userStore.data?.member_id" />
               </div> -->
               <div class="mt-3 text-xs lg:text-sm lg:font-bold text-text-light text-center lg:text-left">{{ $t('invitation_url') }}</div>
               <div class="mt-3 px-2 py-2 rounded-md !flex items-center justify-center lg:justify-between invite-bg">
                    <div v-if="!referralDomain" class="skeleton h-5 w-full"></div>
                    <div v-else class="truncate text-center lg:text-left text-sm lg:text-base">{{ referralLink }}</div>
                    <div class="hidden lg:block">
                        <CopyButton :copyText="referralLink" />
                    </div>
               </div>
               <div class="hidden lg:block">
                   <div class="mt-3 flex items-center gap-6">
                        <div class="bg-white p-2 rounded-md">
                            <QRCode id="referralQR" :size="isMobile ? 112 : 96" :content="referralLink" ref="qrCode" />
                        </div>
                        <div class="flex flex-col gap-3">
                            <button @click="downloadQR" class="text-xs md:text-sm border rounded-[5px] px-8 py-2 invite-download-btn">{{ $t('download') }}</button>
                            <button v-if="isMobile" class="block bg-main uppercase px-8 py-2 mx-auto rounded-md merchant_text_color text-sm" style="width:148px" @click="showShareModal=true">
                                {{ $t('share') }}
                            </button>
                        </div>
                   </div>
                   <div v-if="!isMobile" style="max-width:240px">
                        <ShareButtonList :shareLink="referralLink" />
                   </div>
               </div>
               <div class="grid gap-3 grid-cols-2 mt-4 lg:hidden">
                    <button class="btn primary share-link-btn !rounded-md text-xs bg-main !py-3 !px-1 !flex justify-center" @click="showShareModal=true">
                        <svg id="icon" xmlns="http://www.w3.org/2000/svg" width="15.586" height="15.586" viewBox="0 0 15.586 15.586">
                            <path d="M49.014,86.391a.6.6,0,0,1-.4-.567,11.423,11.423,0,0,1,1.635-6.516,7.412,7.412,0,0,1,6.158-3.07V73.224a.6.6,0,0,1,1.013-.434l6.594,6.3a.6.6,0,0,1,0,.868l-6.594,6.3a.6.6,0,0,1-1.013-.434V82.832a9.14,9.14,0,0,0-3.974.849,8.436,8.436,0,0,0-2.747,2.512.6.6,0,0,1-.668.2Z" transform="translate(-48.609 -71.774)" fill="currentColor"/>
                        </svg>
                        <span class="pl-1">{{ $t('share_to_your_friends') }}</span>
                    </button>
                    <button class="copy-link-btn rounded-md text-xs !py-3 !px-1 !flex justify-center items-center" @click="copyReferralLink">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15">
                            <path d="M10.545,17.273H3.727A2.727,2.727,0,0,1,1,14.545V7.727A2.727,2.727,0,0,1,3.727,5h6.818a2.727,2.727,0,0,1,2.727,2.727v6.818A2.727,2.727,0,0,1,10.545,17.273ZM3.727,6.364A1.364,1.364,0,0,0,2.364,7.727v6.818a1.364,1.364,0,0,0,1.364,1.364h6.818a1.364,1.364,0,0,0,1.364-1.364V7.727a1.364,1.364,0,0,0-1.364-1.364Z" transform="translate(-1 -2.273)" fill="currentColor"/>
                            <path d="M14.545,13.273V11.909a1.364,1.364,0,0,0,1.364-1.364V3.727a1.364,1.364,0,0,0-1.364-1.364H7.727A1.364,1.364,0,0,0,6.364,3.727H5A2.727,2.727,0,0,1,7.727,1h6.818a2.727,2.727,0,0,1,2.727,2.727v6.818A2.727,2.727,0,0,1,14.545,13.273Z" transform="translate(-2.273 -1)" fill="currentColor"/>
                            <rect width="10.909" height="10.909" rx="3" transform="translate(11.591 14.318) rotate(180)" fill="currentColor"/>
                        </svg>
                        <span v-if="!copying" class="pl-1">{{ $t('copy_link') }}</span>
                        <span v-if="copying" class="pl-1">{{ $t('copied') }}</span>
                    </button>
               </div>
           </div>
        </div>
        <div class="mt-8">
            <ReferralInfo v-if="!loading" />
        </div>
        <Modal  :show="showShareModal" @close="showShareModal=false">
            <div>
                <div class="flex justify-end">
                    <button @click="showShareModal=false"><img src="~/assets/img/icons/close.svg" alt="close" width="18"></button>
                </div>
                <div class="mt-6">
                    <ShareButtonList :shareLink="referralLink" />
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {isMobile} = useDevice()
const {$api, $toast, $fn} = useNuxtApp()
const userStore = useUserStore()
const {$getCurrency} = useNuxtApp()
const currency = $getCurrency()

const referralDomain = ref()
const {locale} = useI18n()

const handleSelectedIndex = inject('handleSelectedIndex')

onMounted(() => {
    referralDomain.value = `${window.location.origin}/${locale.value}/?ref=`
})
const referralLink = computed(() => {
    return `${referralDomain.value}${userStore.data?.member_id}`
})

const copying = ref(false)
const copyReferralLink = async () => {
    if (copying.value) return
    try {
        await window.navigator.clipboard.writeText(referralLink.value)
        copying.value = true
        setTimeout(() => {
            copying.value = false
        }, 1000)
    }
    catch(err) {
        console.log(err)
    }
}

const qrCode = ref()
const downloadQR = () => {
    qrCode.value.downloadQR()
}

const loading = ref(true)
const referralStatuses = ref([])
const refSummary = ref()
provide('refSummary', refSummary)
const refLeaderboard = ref([])
provide('refLeaderboard', refLeaderboard)
const refReceivedBonus = ref([])
provide('refReceivedBonus', refReceivedBonus)
const getReferralDashboard = async () => {
    loading.value = true
    const res = await $api('referral/get-referral-dashboard', {
        currency: currency,
    })
    loading.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    referralStatuses.value = []
    Object.keys(res.data.referral_status).forEach(k => {
        referralStatuses.value.push({
            slug: k,
            value: res.data.referral_status[k] ? $fn(res.data.referral_status[k], 0) : '0'
        })
    })
    refSummary.value = res.data.web_data
    refLeaderboard.value = res.data.leaderboard
    refReceivedBonus.value = res.data.receive_bonus
}
const props = defineProps({
    isShown: Boolean
})
const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
        getReferralDashboard()
    }
})

onMounted(() => {
    if (props.isShown && !initBefore.value) {
        initBefore.value = true
        getReferralDashboard()
    }
})

const showShareModal = ref(false)
const statistics = inject('statistics')
</script>
