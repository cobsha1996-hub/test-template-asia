<template>
    <div>
        <MobileQuickNav v-if="isMobile" @back="onBack" :title="$t('rebate')">
            <div v-if="userStore.loggedIn && !['wic11'].includes(config.public.MERCHANT)" @click="copyUserIdToClipboard" class="flex flex-col items-center">
                <div class="rebate-share-container gap-1 bounce">
                    <span class="text-xs font-bold reward-center-share-text">{{ $t('share') }}</span>
                    <img :src="$pub(`/img/rebate/daily.png`)" class="w-3 h-3 mt-[1px]">
                </div>
                <icon class="icon-referral text-lg" :class="['mr8'].includes(config.public.MERCHANT) ? 'text-white' : 'text-[var(--primary)]'"></icon>
            </div>
        </MobileQuickNav>
        <div class="md:grid xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <div v-if="!isMobile" class="ml-2 text-lg font-bold uppercase">{{ $t('rebate') }}</div>
                <div>
                    <div v-if="loading"
                        class="grid grid-cols-2 md:grid-cols-3 gap-2.5 px-2 py-5">
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                    </div>
                    <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-2.5 px-2 py-5">
                        <div v-for="d in rebateData" :key="d.value"
                            class="relative rebate-option-container flex flex-col justify-center items-center gap-2 px-3 sm:px-[14px] py-[10px] sm:py-3 text-center rounded-md group overflow-hidden">
                            <div class="rebate-text text-sm">{{ config.public.MERCHANT === 'aw8' && d.value === 'daily' ? $t('daily_2') : $t(d.value) }}</div>
                            <img class="w-[66px] h-[66px] flex items-center justify-center"
                                :src="$pub(`/img/rebate/${d.value}.png`)" :alt="`icon-${d.value}`">
                            <div v-if="userStore.loggedIn" class="value font-bold text-sm currency-value">{{ $fn(d.total, 2) || 0  }}&nbsp;{{userStore.data.currency}}</div>
                            <div v-else class="value font-bold text-sm currency-value">$$$$</div>
                            <div class="relative w-full">
                                <NuxtLink v-if="d.total == 0 && userStore.loggedIn" :to="localePath('/')" type="button"
                                    class="btn primary !overflow-visible w-full !p-[0.4rem] !font-bold !rounded-[5px]"
                                    :class="isMobile ? 'text-xs' : ''">
                                    {{ $t("play_now") }}
                                </NuxtLink>
                                <button v-else type="button"
                                    :disabled="apiCalling"
                                    class="relative btn primary !overflow-visible w-full !p-[0.4rem] !font-bold !rounded-[5px]"
                                    :class="isMobile ? 'text-xs' : ''" @click="d.value == 'instant' ? claimOne(d): cliamAllHandler(d)">
                                    {{ $t("claim") }}
                                    <div class="absolute -top-6 -right-3">
                                        <Lottie file="coin-flip.json" :width="50" />
                                    </div>
                                </button>
                                <div
                                    class="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] ">
                                    <Spinner v-if="apiCalling" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div v-if="!isMobile" class="hidden sm:block xl:col-span-2">
                <PromotionList />
            </div>
        </div>

        <StatusModal :show="showClaimFailed" :success="false" @close="showClaimFailed=false" :cta="$t('close')">
            <div class="text-center mb-4">{{$t("friendly_reminder")}}</div>
            <div class="text-center">{{ claimError }}</div>
        </StatusModal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { t, locale } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const triggerLogin = inject('triggerLogin')
const loading = ref(false)
const apiCalling = ref(false)
const referralDomain = ref()

const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/reward-center'))
    }
    else {
        router.back()
    }
}

const rebateData = ref([])
const setupRewardCenter = async (e) => {
    loading.value = true
    let params = {}
    const res = await $api('reward/reward-center', params)
    if (!res.status) {
        return
    }
    const hasRebateData = res?.data?.display_setting.find(item => item.name == 'rebate')
    if (hasRebateData) {
        rebateData.value = Object.entries(hasRebateData.item).map(([key, value]) => {
            if (key === 'instant') {
                return {
                    value: key,
                    count: value.count,
                    total: value.total,
                    id: value.id,
                    release_method: value.release_method,
                    release_date: value.release_date
                }
            } else {
                return {
                    value: key,
                    count: value.count,
                    total: value.total,
                    item: value.items
                }
            }
        })
    }
    loading.value = false
}

const claimError = ref(null)
const showClaimFailed = ref(false)
const claimOne = async (d) => {
    if(!userStore.loggedIn) {
        triggerLogin()
        return
    }
    if (apiCalling.value) return
    if (d.count == 0) return
    apiCalling.value = true
    let params = {
        rebate_date: d.release_date,
        release_method: d.release_method,
        summary_id: [d.id]
    }
    const res = await $api('instant-rebate/claim-rebate', params)
    apiCalling.value = false
    if (!res.status) {
        showClaimFailed.value = true
        claimError.value = res.msg
        return
    } else {
        setupRewardCenter()
    }
}

const cliamAllHandler = async (d) => {
    if(!userStore.loggedIn) {
        triggerLogin()
        return
    }
    if (apiCalling.value) return
    if (d.count == 0) return
    apiCalling.value = true
    let id = d.item.map(i => i.id).join(', ')
    const res = await $api('promotion/claim-pending-rebate-new', {
        user_id: userStore.data.uid,
        rebate_id: id
    })
    apiCalling.value = false
    if (!res.status) {
        showClaimFailed.value = true
        claimError.value = res.msg
        return
    } else {
        setupRewardCenter()
    }
}

const referralLink = computed(() => {
    return `${referralDomain.value}${userStore.data?.member_id}`
})

const copyUserIdToClipboard = async () => {
    try {
        await window.navigator.clipboard.writeText(referralLink.value)
        $toast(true, t('copy_referral_link'));
    }
    catch(err) {
        console.log(err)
    }
}

onMounted(async () => {
    referralDomain.value = `${window.location.origin}/${locale.value}/reward-center/?ref=`
    await setupRewardCenter();
})

</script>

<style scoped>
@keyframes subtle-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}

.bounce {
  animation: subtle-bounce 1.2s infinite ease-in-out;
}

.currency-value{
    font-weight: 500 !important;
    font-size:1.375rem !important
}
</style>