<template>
    <div>
        <div class="xl:col-span-3">
            <MobileQuickNav v-if="isMobile" @back="onBack" :title="$t('cashback')">
            </MobileQuickNav>
            <div v-if="isMobile" class="mb-2 sticky top-[48px] z-20"
                :class="['champ191'].includes(config.public.MERCHANT) ? '' : 'bg-[var(--body)]'">
                <div class="grid relative" :class="`grid-cols-${headers.length}`">
                    <button v-for="t in headers" class="cashback-sub-header text-sm px-4 py-3"
                        :class="{ 'active': selectedTab == t.value }" @click="changeTab(t)">
                        <div class="flex gap-2 justify-center">
                            <div>{{ t.text }}</div>
                        </div>
                    </button>
                </div>
            </div>
            <div v-if="!isMobile" class="grid relative mb-2" :class="`grid-cols-${headers.length}`">
                <button v-for="t in headers" class="cashback-sub-header text-sm px-4 py-3" :class="{ 'active': selectedTab == t.value }" @click="changeTab(t)">{{ t.text }}</button>
            </div>
            <div v-if="selectedTab == 'overview'">
                <!-- Desktop -->
                <div v-if="cashbackType.length > 0 && !isMobile">
                    <div v-for="(type, i) in cashbackType" :key="type.value">
                        <div class="flex justify-between">
                            <div class="text-lg font-bold uppercase ml-2">
                                <span>{{ $t('cashback') }}</span> - <span>{{ $t(type.value) }}</span>
                            </div>
                            <div v-if="i == 0 && !isEmptyDiv" @click="openCashbackTerms"
                                class="flex flex-col items-center justify-center mr-3">
                                <svg class="cursor-pointer tooltip_icon" xmlns="http://www.w3.org/2000/svg" width="18"
                                    viewBox="0 0 16 16">
                                    <path d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z"
                                        transform="translate(-2 -2)" fill="#9c9a9e" />
                                </svg>
                            </div>
                        </div>

                        <div class="grid grid-cols-2 md:grid-cols-3 gap-2.5 px-2 py-5">
                            <div v-if="loading">
                                <div v-for="i in 3" :key="i" class="skeleton h-36" />
                            </div>
                            <template v-else>
                                <div v-for="d in PromotionData[type.value]" :key="`${d.display_name}_${type.value}`"
                                    class="relative rebate-option-container flex flex-col justify-center items-center gap-2 px-3 sm:px-[14px] py-[10px] sm:py-3 text-center rounded-md group overflow-hidden">
                                    <div class="rebate-text text-xs md:text-sm">
                                        {{ $t(d.display_name) }}
                                        <span v-if="isMobile">({{ $t(type.value) }})</span>
                                    </div>
                                    <img class="w-[66px] h-[66px]"
                                        :src="$pub(`/img/cashback/${d.display_name}_${type.value}.png`)"
                                        :alt="`${d.display_name}_${type.value}`" />
                                    <div class="value font-bold text-sm">
                                        {{ $fn(d.amount, 2) || 0 }}&nbsp;{{ userStore?.data?.currency }}
                                    </div>
                                    <div class="relative w-full">
                                        <NuxtLink v-if="d.amount == 0" :to="localePath('/')"
                                            class="btn primary !overflow-visible  w-full !p-[0.4rem] !font-bold !rounded-[5px]"
                                            :class="isMobile ? 'text-xs' : ''">
                                            {{ $t('play_now') }}
                                        </NuxtLink>
                                        <button v-else type="button" :disabled="claiming"
                                            class="relative btn primary !overflow-visible  w-full !p-[0.4rem] !font-bold !rounded-[5px]"
                                            :class="isMobile ? 'text-xs' : ''" @click="claim(d)">
                                            {{ $t('claim') }}
                                            <div class="absolute -top-[1.6rem] -right-[1.1rem]">
                                                <Lottie file="coin-flip.json" :width="50" />
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </template>
                        </div>
                    </div>
                </div>

                <!-- Mobile -->
                <div v-else-if="isMobile">
                    <div v-if="loading" class="grid grid-cols-2 gap-2.5 px-2 py-5">
                        <div v-for="i in 9" :key="i" class="skeleton h-36" />
                    </div>

                    <div v-else-if="flattenedCashbackItems.length > 0" class="grid grid-cols-2 gap-2.5 px-2 py-5">
                        <div v-for="d in flattenedCashbackItems" :key="`${d.display_name}_${d.type}`"
                            class="relative rebate-option-container flex flex-col justify-center items-center gap-2 px-3 sm:px-[14px] py-[10px] sm:py-3 text-center rounded-md group overflow-hidden">
                            <div class="rebate-text text-xs md:text-sm">
                                {{ $t(d.display_name) }}
                                <span v-if="isMobile"> ({{ $t(d.type) }})</span>
                            </div>
                            <img class="w-[66px] h-[66px]" :src="$pub(`/img/cashback/${d.display_name}_${d.type}.png`)"
                                :alt="`${d.display_name}_${d.type}`" />
                            <div class="value font-bold text-sm">
                                <template v-if="userStore.loggedIn">
                                    {{ $fn(d.amount, 2) || 0 }}&nbsp;{{ userStore?.data?.currency }}
                                </template>
                                <template v-else>
                                    $$$$
                                </template>
                            </div>
                            <div class="relative w-full">
                                <NuxtLink v-if="d.amount == 0 && userStore.loggedIn" :to="localePath('/')"
                                    class="btn primary !overflow-visible w-full !p-[0.4rem] !font-bold !rounded-[5px]"
                                    :class="isMobile ? 'text-xs' : ''">
                                    {{ $t('play_now') }}
                                </NuxtLink>
                                <button v-else type="button" :disabled="claiming"
                                    class="relative btn primary !overflow-visible w-full !p-[0.4rem] !font-bold !rounded-[5px]"
                                    :class="isMobile ? 'text-xs' : ''" @click="claim(d)">
                                    {{ $t('claim') }}
                                    <div class="absolute -top-[1.6rem] -right-[1.1rem]">
                                        <Lottie file="coin-flip.json" :width="50" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div v-else class="flex items-center justify-center">
                        {{ $t('no_record') }}
                    </div>
                </div>
                <div v-else-if="loading">
                    <Spinner />
                </div>
                <div v-else class="flex items-center justify-center">
                    {{ $t('no_record') }}
                </div>
            </div>
            <div v-else>
                <div v-if="cashbackTermsData[locale]" class="relative mx-auto">
                    <div class="cashback-content html-content-wrapper overflow-x-auto p-2"
                        v-html="cashbackTermsData[locale]">
                    </div>
                </div>
                <div v-else class="flex items-center justify-center mt-5">
                    {{ $t('no_record') }}
                </div>
            </div>
        </div>

        <Modal :show="showClaimSuccessModal" @close="showClaimSuccessModal = false">
            <div>
                <div class="flex justify-end">
                    <button @click="closeClaimModal">
                        <img src="~/assets/img/icons/close.svg" alt="close" width="18" />
                    </button>
                </div>
                <Lottie file="emoji_celebration.json" :width="300" />
                <div class="text-center flex flex-col gap-4">
                    <span class="font-bold">{{ $t('successful_claim') }}</span>
                </div>
                <div class="pt-4 flex justify-center px-28">
                    <button @click="closeClaimModal()" class="btn primary grow">
                        {{ $t("okay") }}
                    </button>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const { t, locale } = useI18n()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const { $api, $toast } = useNuxtApp()
const triggerLogin = inject('triggerLogin')
const { isMobile } = useDevice()
const router = useRouter()
const route = useRoute()

definePageMeta({
    layout: 'account',
    middleware: ['not-mobile', 'cashback']
})

const selectedTab = ref('overview')
const headers = ref([])

const changeTab = async (t) => {
    selectedTab.value = t.value
}

const loading = ref(false)
const claiming = ref(false)
const showClaimSuccessModal = ref(false)

const PromotionData = ref({})
const cashbackType = ref([])

const onBack = () => {
    const previous = window.history.state?.back
    router.replace(previous || localePath('/'))
}

const cashbackTermsData = ref([])
const showCashbackTermsModal = ref(false)
const openCashbackTerms = () => {
    showCashbackTermsModal.value = true
}

const flattenedCashbackItems = computed(() =>
    cashbackType.value.flatMap(type => {
        const data = PromotionData.value?.[type.value] || {}
        return Object.values(data).map(item => ({ ...item, type: type.value }))
    })
)

const reorderKeys = (obj) => {
    return ['loss', 'profit', 'turnover'].reduce((acc, key) => {
        if (obj?.[key]) acc[key] = obj[key]
        return acc
    }, {})
}

const isEmptyHTML = (el) => {
    if (!el) return true;
    const clone = el.cloneNode(true);
    const text = clone.textContent.replace(/\u00A0/g, '').trim();
    return text === '';
};

const hasCount = computed(() => {
    return route?.query?.count == '1' || !Object.keys(route.query).length
})

const isEmptyDiv = ref(false)
const getCashbackList = async () => {
    loading.value = true
    try {
        const res = await $api('promotion/cashback-promotion-list-new')
        if (!res.status) return $toast(false, res.msg)

        const data = res.data || {}
        PromotionData.value = data
        cashbackType.value = []
        cashbackTermsData.value = res?.data?.cashback_terms_conditions || null

        nextTick(() => {
            if (cashbackTermsData.value) {
                const cashbackDiv = document.getElementsByClassName('cashback-content')
                const isAllCashbackDivsEmpty = Array.from(cashbackDiv).every(div => isEmptyHTML(div));
                if (isAllCashbackDivsEmpty) {
                    isEmptyDiv.value = true
                }
            }
        })

        let hasValidCashback = false
        for (const period of ['daily', 'weekly', 'monthly']) {
            if (data[period] && Object.keys(data[period]).length > 0) {
                PromotionData.value[period] = reorderKeys(data[period])
                cashbackType.value.push({ value: period })
                hasValidCashback = true
            }
        }

        const hasTerms = !!cashbackTermsData.value

        if (hasValidCashback) {
            headers.value = [{ text: t('overview'), value: 'overview' }]
            if (hasTerms) {
                headers.value.push({ text: t('how_to_earn'), value: 'how_to_earn' })
            }
        } else if (hasTerms) {
            headers.value = [{ text: t('how_to_earn'), value: 'how_to_earn' }]
        } else {
            headers.value = []
        }

        if (hasCount.value) {
            selectedTab.value = 'overview'
        } else if (headers.value.length > 0) {
            selectedTab.value = 'how_to_earn'
        }

    } catch (err) {
        $toast(false, 'Failed to fetch cashback data')
    } finally {
        loading.value = false
    }
}

const claim = async (d) => {
    if (!userStore.loggedIn) return triggerLogin()

    claiming.value = true
    try {
        const res = await $api('promotion/cashback-promotion-update', {
            cashback_ids: d.ids
        })
        if (!res.status) return $toast(false, res.msg)
        showClaimSuccessModal.value = true
    } finally {
        claiming.value = false
    }
}

const closeClaimModal = () => {
    getCashbackList()
    showClaimSuccessModal.value = false
}

onMounted(() => {
    getCashbackList()
})

</script>

<style scoped>
.cashback-sub-header {
	min-width: 110px;
	min-height: 35px;
    text-transform: capitalize;
}

.cashback-sub-header.active {
	color: var(--primary);
	border-bottom: 2px solid var(--primary);
}
</style>