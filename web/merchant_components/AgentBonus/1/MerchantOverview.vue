<template>
    <div class="agent-bonus-overview">
        <div v-if="overview" class="month-company-turnover rounded-md px-4 py-2.5 flex flex-col sm:flex-row gap-1 sm:gap-4 items-center mb-2.5 sm:mb-5">
            <p class="text-xs flex">{{$t('this_month_company_turnover')}} <span class="hidden sm:block">:</span></p>
            <div class="font-bold text-lg">{{ currency }} {{ $fn(overview.this_month_company_winloss, 2) }}</div>
        </div>
        <div class="referral-overview flex flex-col lg:grid lg:grid-cols-5 gap-4 xl:gap-6 lg:bg-content-light lg:py-4 lg:px-3 xl:px-6 md:rounded-md">
           <div class="lg:col-span-3">
                <div class="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 h-full">
                    <div class="group agent-overview-entry min-h-[105px] lg:min-h-[125px] 2xl:min-h-[150px] relative px-1 py-4 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div :class="overviewHover ? 'group-hover:opacity-0' : ''" class="flex flex-col justify-center content-transition">
                            <div class="text-xs md:text-[13px] agent-overview-entry-title pb-3">{{ $t('total_bonus_payout') }}</div>
                            <div v-if="overview" class="font-bold text-lg xl:text-2xl agent-overview-entry-value">{{ overview.total_bonus_payout != '-' ? $fn(overview.total_bonus_payout,2) : '-' }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                        <div v-if="overviewHover" class="agent-overview-content opacity-0 group-hover:opacity-100 absolute flex flex-col px-2 sm:px-3 gap-y-[2px] lg:gap-y-2 w-full">
                            <div class="content-list flex justify-between items-center">
                                <p class="text-xs 2xl:text-base">{{ $t('turnover_bonus') }}</p>
                                <p class="text-xs 2xl:text-base font-bold">{{ $fn(overviewHover?.referral_agent_turnover_bonus,2) }}</p>
                            </div>
                            <div class="content-list flex justify-between items-center">
                                <p class="text-xs 2xl:text-base">{{ $t('w_l_bonus') }}</p>
                                <p class="text-xs 2xl:text-base font-bold">{{ $fn(overviewHover?.referral_agent_winloss_bonus,2) }}</p>
                            </div>
                            <div class="content-list flex justify-between items-center">
                                <p class="text-xs 2xl:text-base">{{ $t('bet_user_bonus') }}</p>
                                <p class="text-xs 2xl:text-base font-bold">{{ $fn(overviewHover?.referral_agent_betting_bonus,2) }}</p>
                            </div>
                            <div class="content-list flex justify-between items-center">
                                <p class="text-xs 2xl:text-base">{{ $t('rebate_bonus') }}</p>
                                <p class="text-xs 2xl:text-base font-bold">{{ $fn(overviewHover?.referral_agent_rebate_bonus,2) }}</p>
                            </div>
                        </div>
                    </div>
                    <div class="group agent-overview-entry min-h-[105px] lg:min-h-[125px] 2xl:min-h-[150px] relative px-1 py-4 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center content-transition">
                            <div class="text-xs md:text-[13px] agent-overview-entry-title pb-3">{{ $t('last_month_team_turnover') }}</div>
                            <div v-if="overview" class="font-bold text-lg xl:text-2xl agent-overview-entry-value">{{ overview.sum_last_month_turnover != '-' ? $fn(overview.sum_last_month_turnover,2) : '-' }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="group agent-overview-entry min-h-[105px] lg:min-h-[125px] 2xl:min-h-[150px] relative px-1 py-4 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center content-transition">
                            <div class="text-xs md:text-[13px] agent-overview-entry-title pb-3">{{$t('last_month_team_win_loss')}}</div>
                            <div v-if="overview" class="font-bold text-lg xl:text-2xl agent-overview-entry-value">{{ overview.sum_last_month_winloss != '-' ? $fn(overview.sum_last_month_winloss,2) : '-' }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="group agent-overview-entry min-h-[105px] lg:min-h-[125px] 2xl:min-h-[150px] relative px-1 py-4 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center content-transition">
                            <div class="text-xs md:text-[13px] agent-overview-entry-title pb-3">{{$t('this_month_team_turnover')}}</div>
                            <div v-if="overview" class="font-bold text-lg xl:text-2xl agent-overview-entry-value">{{ overview.sum_this_month_turnover != '-' ? $fn(overview.sum_this_month_turnover,2) : '-' }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="group agent-overview-entry min-h-[105px] lg:min-h-[125px] 2xl:min-h-[150px] relative px-1 py-4 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center content-transition">
                            <div class="text-xs md:text-[13px] agent-overview-entry-title pb-3">{{$t('this_month_team_win_loss')}}</div>
                            <div v-if="overview" class="font-bold text-lg xl:text-2xl agent-overview-entry-value">{{ overview.sum_this_month_winloss != '-' ? $fn(overview.sum_this_month_winloss,2) : '-' }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="group agent-overview-entry min-h-[105px] lg:min-h-[125px] 2xl:min-h-[150px] relative px-1 py-4 md:p-3 text-center flex md:gap-3 flex-col items-center justify-center">
                        <div class="flex flex-col justify-center content-transition">
                            <div class="text-xs md:text-[13px] agent-overview-entry-title pb-3">{{$t('total_downlines')}}</div>
                            <div v-if="overview" class="font-bold text-lg xl:text-2xl agent-overview-entry-value">{{ overview.downline_count }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="lg:col-span-2 bg-invite-info lg:bg-none p-3 py-4 !lg:bg-transparent lg:p-0 rounded">
                <div class="text-lg text-center lg:text-left font-bold mb-5 lg:mb-3">{{ $t('share_to_your_friends') }}</div>
                <div class="flex flex-col gap-3 lg:gap-6">
                    <div class="order-2 lg:order-1">
                        <div class="text-xs lg:text-sm lg:font-bold text-text-light text-center lg:text-left hidden lg:block">{{ $t('referral_link') }}</div>
                        <div class="lg:mt-3 px-2 py-2 !flex items-center justify-center lg:justify-between agent-invite-bg">
                            <div v-if="!referralDomain" class="skeleton h-5 w-full"></div>
                            <div v-else class="truncate text-center lg:text-left text-sm lg:text-base">{{ referralLink }}</div>
                            <div class="hidden lg:block">
                                <CopyButton :copyText="referralLink" />
                            </div>
                        </div>
                    </div>
                    <div class="order-1 lg:order-2 flex flex-col lg:flex-row items-center gap-5 lg:gap-8">
                        <QRCode id="referralQR" :size="isMobile ? 112 : 96" :content="referralLink" ref="qrCode" />
                        <div class="text-center">
                            <button @click="downloadQR" class="text-xs md:text-sm border rounded-[5px] px-12 lg:px-8 py-2 invite-download-btn">{{ $t('download') }}</button>
                        </div>
                    </div>
                </div>
                <div class="hidden lg:block">
                    <div v-if="!isMobile" style="max-width:240px">
                        <ShareButtonList :shareLink="referralLink" />
                    </div>
                </div>
                <div class="grid gap-2 sm:gap-3 grid-cols-2 mt-4 lg:hidden">
                    <button class="btn primary share-link-btn !rounded-md text-xs bg-main !py-3 !px-1 !flex justify-center" @click="showShareModal=true">
                        <svg id="icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15">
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
        <div class="pt-4">
            <div class="text-center lg:text-left font-bold">{{ $t("reward_released_so_far") }}</div>
            <div class="mt-4 grid gap-2 2xl:gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div v-if="rewardRelease?.referral_agent_turnover_bonus" class="bg-reward-info p-3 2xl:px-4 2xl:py-3 flex gap-3 rounded-md items-center">
                    <div class="2xl:w-[80px] flex items-center justify-center">
                        <img src="~/assets/img/referral/turnover-bonus.png" class="w-[60px]" alt="turnover-bonus" />
                    </div>
                    <div>
                        <div class="text-sm">{{ $t("turnover_bonus") }}</div>
                        <div v-if="rewardRelease" class="text-lg font-bold agent-info-amount">{{ currency }} {{ $fn(rewardRelease.referral_agent_turnover_bonus,2) }}</div>
                        <div v-else class="skeleton h-[28px]"></div>
                    </div>
                </div>
                <div v-if="rewardRelease?.referral_agent_winloss_bonus" class="bg-reward-info p-3 2xl:px-4 2xl:py-3 flex gap-3 rounded-md items-center">
                    <div class="2xl:w-[80px] flex items-center justify-center">
                        <img src="~/assets/img/referral/win-loss-bonus.png" class="w-[60px]" alt="win-loss-bonus" />
                    </div>
                    <div>
                        <div class="text-sm">{{ $t("win_loss_bonus") }}</div>
                        <div v-if="rewardRelease" class="text-lg font-bold agent-info-amount">{{ currency }} {{ $fn(rewardRelease.referral_agent_winloss_bonus,2) }}</div>
                        <div v-else class="skeleton h-[28px]"></div>
                    </div>
                </div>
                <div v-if="rewardRelease?.referral_agent_betting_bonus" class="bg-reward-info p-3 2xl:px-4 2xl:py-3 flex gap-3 rounded-md items-center">
                    <div class="2xl:w-[80px] flex items-center justify-center">
                        <img src="~/assets/img/referral/agent-betting-bonus.png" class="w-[60px]" alt="agent-betting-bonus" />
                    </div>
                    <div>
                        <div class="text-sm">{{ $t("agent_betting_bonus") }}</div>
                        <div v-if="rewardRelease" class="text-lg font-bold agent-info-amount">{{ currency }} {{ $fn(rewardRelease.referral_agent_betting_bonus,2) }}</div>
                        <div v-else class="skeleton h-[28px]"></div>
                    </div>
                </div>
                <div v-if="rewardRelease?.referral_agent_rebate_bonus" class="bg-reward-info p-3 2xl:px-4 2xl:py-3 flex gap-3 rounded-md items-center">
                    <div class="2xl:w-[80px] flex items-center justify-center">
                        <img src="~/assets/img/referral/rebate-bonus.png" class="w-[60px]" alt="rebate-bonus" />
                    </div>
                    <div>
                        <div class="text-sm">{{ $t("rebate_bonus") }}</div>
                        <div v-if="rewardRelease" class="text-lg font-bold agent-info-amount">{{ currency }} {{ $fn(rewardRelease.referral_agent_rebate_bonus,2) }}</div>
                        <div v-else class="skeleton h-[28px]"></div>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="faqContent" class="mt-5 agent-info-faq rounded py-4 px-5">
            <div class="text-center lg:text-left font-bold mb-4" id="refTncAnchor">{{ $t("faq") }}</div>
            <div class="html-content-wrapper" v-html="faqContent"></div>
        </div>
        <Modal :show="showShareModal" @close="showShareModal=false" wrapperClass="!items-center !p-3">
            <button @click="showShareModal=false" class="absolute right-3 top-4"><img src="~/assets/img/icons/close.svg" alt="close" width="18"></button>
            <div class="py-4">
                <div class="text-lg text-center font-bold mb-6">{{ $t('share_to_your_friends') }}</div>
                <div>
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

const props = defineProps({
    isShown: Boolean
})

const showShareModal = ref(false)
const overview = ref()
const overviewHover = ref()
const rewardRelease = ref()
const faqContent = ref()

const getOverview = async () => {
    const res = await $api('referral/get-agent-bonus-overview', {})
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    overview.value = res.data.details
    overviewHover.value = res.data.user_payout_details
    rewardRelease.value = res.data.reward_release
    faqContent.value = res.data.tnc.text
}

onMounted(() => {
    getOverview()
})
</script>
<style scoped>
@media (max-width: 1023px) {
    ::v-deep(.share-button-list) {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        max-width: 100% !important;
    }
    ::v-deep(.share-button-list img) {
        width: 30px;
    }
    ::v-deep(.share-button-list span) {
        display: none;
    }
}
</style>