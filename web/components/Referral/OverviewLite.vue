<template>
    <div>
        <div class="referral-overview flex flex-col gap-4">
            <div v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)"
                class="bg-invite-info p-3 py-4">
                <ReferralMenuBanner @downline="handleSelectedIndex(4)" />
            </div>
            <div v-else class="bg-invite-info p-3 py-4">
                <div class="text-center font-semibold text-lg mb-3">{{ $t('share_to_your_friends') }}</div>
                <div class="mt-3 text-xs text-text-light text-center">{{ $t('invitation_url') }}</div>
                <div class="mt-3 px-2 py-2 rounded-md !flex items-center justify-center invite-bg">
                    <div v-if="!referralDomain" class="skeleton h-5 w-full"></div>
                    <div v-else class="truncate font-semibold text-center text-xs">{{ referralLink }}</div>
                </div>
                <div class="grid gap-3 grid-cols-2 mt-4">
                    <button
                        class="btn primary share-link-btn !rounded-md text-sm  bg-main !py-3 !px-1 !flex justify-center items-center gap-1"
                        @click="showShareModal = true">
                        <svg id="icon" xmlns="http://www.w3.org/2000/svg" width="15.586" height="15.586"
                            viewBox="0 0 15.586 15.586">
                            <path
                                d="M49.014,86.391a.6.6,0,0,1-.4-.567,11.423,11.423,0,0,1,1.635-6.516,7.412,7.412,0,0,1,6.158-3.07V73.224a.6.6,0,0,1,1.013-.434l6.594,6.3a.6.6,0,0,1,0,.868l-6.594,6.3a.6.6,0,0,1-1.013-.434V82.832a9.14,9.14,0,0,0-3.974.849,8.436,8.436,0,0,0-2.747,2.512.6.6,0,0,1-.668.2Z"
                                transform="translate(-48.609 -71.774)" fill="currentColor" />
                        </svg>
                        <span class="pl-1">{{ $t('share_to_your_friends') }}</span>
                    </button>
                    <button class="copy-link-btn rounded-md text-sm !py-3 !px-1 !flex justify-center items-center"
                        @click="copyReferralLink">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15">
                            <path
                                d="M10.545,17.273H3.727A2.727,2.727,0,0,1,1,14.545V7.727A2.727,2.727,0,0,1,3.727,5h6.818a2.727,2.727,0,0,1,2.727,2.727v6.818A2.727,2.727,0,0,1,10.545,17.273ZM3.727,6.364A1.364,1.364,0,0,0,2.364,7.727v6.818a1.364,1.364,0,0,0,1.364,1.364h6.818a1.364,1.364,0,0,0,1.364-1.364V7.727a1.364,1.364,0,0,0-1.364-1.364Z"
                                transform="translate(-1 -2.273)" fill="currentColor" />
                            <path
                                d="M14.545,13.273V11.909a1.364,1.364,0,0,0,1.364-1.364V3.727a1.364,1.364,0,0,0-1.364-1.364H7.727A1.364,1.364,0,0,0,6.364,3.727H5A2.727,2.727,0,0,1,7.727,1h6.818a2.727,2.727,0,0,1,2.727,2.727v6.818A2.727,2.727,0,0,1,14.545,13.273Z"
                                transform="translate(-2.273 -1)" fill="currentColor" />
                            <rect width="10.909" height="10.909" rx="3" transform="translate(11.591 14.318) rotate(180)"
                                fill="currentColor" />
                        </svg>
                        <span v-if="!copying" class="pl-1 text-sm">{{ $t('copy_link') }}</span>
                        <span v-if="copying" class="pl-1 text-sm">{{ $t('copied') }}</span>
                    </button>
                </div>
            </div>
            <div class="referral-overview-nav">
                <div class="nav-links text-sm" @click="handleSelectedIndex(1)">
                    <div>{{ $t('member') }}</div>
                </div>
                <div class="nav-links text-sm" @click="handleSelectedIndex(2)">
                    <div>{{ $t('commission') }}</div>
                </div>
                <div class="nav-links text-sm" @click="handleSelectedIndex('FAQ')">
                    {{ $t('faq') }}
                </div>
            </div>
            <div>
                <div class="grid grid-cols-2 gap-2 h-full referral-overview-entry-container">
                    <div class="referral-overview-entry p-2 text-center flex flex-col items-center justify-center">
                        <div class="flex flex-col justify-center items-center">
                            <div class="referral-overview-entry-title text-sm">
                                {{ $t('yesterday_s_invitation_rewards') }}
                            </div>
                            <div v-if="statistics" class="referral-overview-entry-value text-sm">{{ currency
                                }}&ensp;{{ $fn(statistics.referral_yesterday_bonus, 2, 0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 text-center flex flex-col items-center justify-center">
                        <div class="flex flex-col justify-center items-center">
                            <div class="referral-overview-entry-title text-sm">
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
                            <div v-if="statistics" class="referral-overview-entry-value text-sm">{{ currency
                                }}&ensp;{{ $fn(statistics.team_yesterday_comm, 2, 0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 text-center flex flex-col items-center justify-center">
                        <div class="flex flex-col justify-center items-center">
                            <div class="referral-overview-entry-title text-sm">{{ $t('yesterday_s_register') }}</div>
                            <div v-if="statistics" class="referral-overview-entry-value text-sm">{{
                                $fn(statistics.referral_yesterday_register_count,2,1) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 text-center flex flex-col items-center justify-center">
                        <div class="flex flex-col justify-center items-center">
                            <div class="referral-overview-entry-title text-sm">{{ $t('yesterday_s_team_deposit') }}</div>
                            <div v-if="statistics" class="referral-overview-entry-value text-sm">{{ currency
                                }}&ensp;{{ $fn(statistics.team_yesterday_deposit, 2, 0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 text-center flex flex-col items-center justify-center">
                        <div class="flex flex-col justify-center items-center">
                            <div class="referral-overview-entry-title text-sm">{{ $t('yesterday_s_active_member') }}</div>
                            <div v-if="statistics" class="referral-overview-entry-value text-sm">{{
                                $fn(statistics.referral_yesterday_active_member,2,1) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                    <div class="referral-overview-entry p-2 text-center flex flex-col items-center justify-center">
                        <div class="flex flex-col justify-center items-center">
                            <div class="referral-overview-entry-title text-sm">{{ $t('yesterday_s_team_valid_bet') }}
                            </div>
                            <div v-if="statistics" class="referral-overview-entry-value text-sm">{{ currency
                                }}&ensp;{{ $fn(statistics.team_yesterday_validbet, 2, 0) }}</div>
                            <div v-else class="skeleton h-5 w-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <Modal :show="showShareModal" @close="showShareModal = false">
            <div>
                <div class="flex justify-end">
                    <button @click="showShareModal = false"><img src="~/assets/img/icons/close.svg" alt="close" width="18"></button>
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
const { $api, $toast, $fn } = useNuxtApp()
const userStore = useUserStore()
const { $getCurrency } = useNuxtApp()
const currency = $getCurrency()
const emit = defineEmits(['selected'])
const referralDomain = ref()
const { locale } = useI18n()

const handleSelectedIndex = inject('handleSelectedIndex')

onMounted(() => {
    referralDomain.value = `${window.location.origin}/${locale.value}?ref=`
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
    catch (err) {
        console.log(err)
    }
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
    isShown: Boolean,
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
