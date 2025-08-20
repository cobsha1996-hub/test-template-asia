<template>
    <div v-if="pageReady" class="agent-bonus-page" :class="{ 'mobile' : isMobile }">
        <div v-if="isMobile" class="flex flex-col h-full sticky z-50" :style="`top: calc(50px + ${redeemBannerHeight}px)`">
            <MobileQuickNav @back="onBack" :title="$t('agent_bonus')"></MobileQuickNav>
        </div>
        <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('agent_bonus') }}</div>
        <div class="overflow-x-auto flex items-center gap-2 mt-2" :class="`${isMobile ? 'hidden-scrollbar' : ''}`">
            <button v-for="(t, i) in types" :key="i" class="py-3 px-1 sm:px-3 text-sm whitespace-nowrap tab-link account-tab-button" :class="{'active': selectedTypeIndex == t, 'uppercase': !isMobile}" @click="handleSelectedIndex(t)">{{ $t(t) }}</button>
        </div>
        <div v-if="dashboardStore.ready" class="p-4 md:mt-6" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 'report'">
            <div v-if="!isMobile">
                <DateFilter :transactionDate="'today'" @change="handleDateChange"  @filter="filterHandler">
                    <div v-if="selectedTypeIndex == 'report'" class="grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                        <div class="col-span-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('type') }}</div>
                        <div class="col-span-1 md:col-span-9">
                            <div class="md:max-w-[250px]">
                                <Select selectClass="mobile-big" v-model="reportType" :options="reportList" />
                            </div>
                        </div>
                    </div>
                </DateFilter>
            </div>
            <div v-if="isMobile">
                <DateRangeFilter  @change="handleDateChange"  @filter="filterHandler">
                    <div v-if="selectedTypeIndex == 'report'" class="filter_box">
                        <Select :minWidth="200" selectClass="mobile-big" v-model="reportType" :options="reportList" dropdownClass="!min-h-0" />
                    </div>
                </DateRangeFilter>
            </div>
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 'overview'">
            <MerchantOverview :isShown="selectedTypeIndex == 'overview'" />
        </div>
        <div class="px-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 'report'">
            <div v-show="reportType == 'turnover_bonus_report'">
                <MerchantTurnoverReport :isShown="reportType == 'turnover_bonus_report'" :key="filterKey" />
            </div>
            <div v-show="reportType == 'winloss_bonus_report'">
                <MerchantWinlossReport :isShown="reportType == 'winloss_bonus_report'" :key="filterKey" />
            </div>
            <div v-show="reportType == 'agent_betting_bonus_report'">
                <MerchantAgentBettingReport :isShown="reportType == 'agent_betting_bonus_report'" :key="filterKey" />
            </div>
            <div v-show="reportType == 'rebate_bonus_report'">
                <MerchantRebateReport :isShown="reportType == 'rebate_bonus_report'" :key="filterKey" />
            </div>
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 'downlines'">
            <MerchantDownlines :isShown="selectedTypeIndex == 'downlines'" />
        </div>
        <div class="px-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 'agent_betting_bonus'">
            <div class="agent-betting-bonus xl:w-3/4">
                <div class="list flex flex-col gap-3 md:grid grid-flow-row grid-cols-3 py-6 px-6 relative">
                    <div class="flex md:block items-center justify-between">
                        <p class="text-xs pb-2">{{ $t('wallet_balance') }}</p>
                        <h2 v-if="agentDetails" class="text-md md:text-lg font-bold">{{ agentDetails.available_balance }}</h2>
                        <div v-else class="skeleton h-7 w-full"></div>
                    </div>
                    <div class="flex md:block items-center justify-between">
                        <p class="text-xs pb-2">{{ $t('total_locked_balance')}}</p>
                        <h2 v-if="agentDetails" class="text-md md:text-lg font-bold">{{ agentDetails.total_lock_balance }}</h2>
                        <div v-else class="skeleton h-7 w-full"></div>
                    </div>
                    <div class="flex md:block items-center justify-between">
                        <p class="text-xs pb-2">{{ $t('total_downlines') }}</p>
                        <h2 v-if="agentDetails" class="text-md md:text-lg font-bold">{{ agentDetails.downline_count }}</h2>
                        <div v-else class="skeleton h-7 w-full"></div>
                    </div>
                    <div class="absolute right-3 top-1/2 -translate-y-1/2">
                        <img class="w-24 md:w-20 y-2 opacity-10" :src="$pub('/img/logo-black.png')" alt="logo">
                    </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-12 gap-y-3 gap-x-4 md:gap-x-5 text-sm mt-8 mb-6">
                    <div class="sm:col-span-3 2xl:col-span-2 self-center text-xs md:text-sm">{{ $t('direct_downline') }}</div>
                    <div v-if="dashboardStore.ready && dashboardStore.data.agent_bonus_display?.users" class="sm:col-span-9 2xl:col-span-10">
                        <div class="bg-[--o-disabled] rounded-md px-5 py-3.5 flex flex-wrap">
                            <p>{{ dashboardStore.data.agent_bonus_display?.users }}</p>
                        </div>
                    </div>
                    <div v-else class="sm:col-span-9 2xl:col-span-10">
                        <Select :placeholder="`${t('select_direct_downline')}`" selectClass="mobile-big w-full" v-model="userID" :multiple="true" :options="userIDList" />
                        <p v-show="error && !userID.length > 0" class="text-[--danger] mt-1">{{ $t('error_required') }}</p>
                    </div>
                </div>
                <div v-if="dashboardStore.ready && !dashboardStore.data.agent_bonus_display?.users" class="grid items-start grid-cols-1 sm:grid-cols-12 gap-y-3 gap-x-4 md:gap-x-5 text-sm">
                    <div class="sm:col-span-3 2xl:col-span-2 pt-3">
                        <div v-if="packagesList.length > 0" class="flex gap-1 items-center text-xs md:text-sm">{{ $t('bonus_packages') }} (%) 
                            <Tooltip direction="topleft" :width="275">
                                <p class="text-[11px] leading-4">{{ $t('bonus_packages_1') }}</p>
                                <p class="text-[11px] leading-4 bonus-packages-text font-semibold">{{ $t('bonus_packages_2') }}</p>
                                <p class="text-[11px] leading-4" v-html="$t('bonus_packages_3', { currency: dashboardStore.data?.currency })"></p>
                            </Tooltip>
                        </div>
                    </div>
                    <div class="sm:col-span-9 2xl:col-span-10">
                        <div v-if="packagesList.length > 0">
                            <div class="sm:flex flex-wrap grid grid-flow-row grid-cols-3 gap-2">
                                <div v-for="list in packagesList" @click="bonusPackages(list.id)" :class="{ 'active' : bonusPackagesID == list.id}" class="packages-list relative cursor-pointer rounded sm:min-w-[110px] text-center font-semibold py-4 sm:py-3">
                                    <p>{{ list.ratio }}</p>
                                    <div class="check absolute right-1 top-1 border w-4 h-4 rounded-full"></div>
                                </div>
                            </div>
                            <p v-show="error && !bonusPackagesID" class="text-[--danger] mt-1">{{ $t('error_required') }}</p>
                            <div class="mt-3 min-h-[85px]">
                                <div v-if="bonusPackagesData" class="packages-content p-1.5 rounded inline-block w-full md:w-0 md:min-w-[275px]">
                                    <p class="text-xs pb-1.5">{{ $t('conditions') }}</p>
                                    <ul class="pl-3 text-xs list-decimal">
                                        <li class="pb-1" v-html="$t('agent_conditions_1', { min_balance: bonusPackagesData.min_balance })"></li>
                                        <li class="pb-1" v-html="$t('agent_conditions_2', { min_downline: bonusPackagesData.min_downline })"></li>
                                        <li v-html="$t('agent_conditions_3', {duration: bonusPackagesData.duration})"></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="mt-3">
                            <button @click="handleAgent()" class="btn text-sm w-full sm:w-0 min-w-[120px] !py-3 uppercase bg-main shining slow">{{ $t('submit') }}</button>
                        </div>
                    </div>
                </div>
                <hr class="my-6">
            </div>
            <MerchantAgentBettingBonus :isShown="selectedTypeIndex == 'agent_betting_bonus'" />
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 'company_report'">
            <MerchantCompanyReport :isShown="selectedTypeIndex == 'company_report'" />
        </div>
    </div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const pageReady = ref(false);

const checkPageReady = () => {
    let data = dashboardStore?.data;
    if (dashboardStore.ready) {
        if (data?.agent_bonus_display?.agent_bonus != '1') {
            return navigateTo(localePath('/'))
            // return navigateTo(localePath('/referral-user'))
        } else {
            pageReady.value = true;
        }
    }
};

watch(() => dashboardStore.ready, checkPageReady);

onMounted(checkPageReady);

const types = computed(() => [
    'overview', 
    'report', 
    'downlines',
    ...(dashboardStore.ready && dashboardStore.data.agent_bonus_display?.agent_bonus == '1' && dashboardStore.data.agent_bonus_display?.bonus_setting == '1' ? ['agent_betting_bonus'] : []),
    'company_report'
]);

const selectedTypeIndex = ref('overview')

const handleSelectedIndex = (t) => {
    selectedTypeIndex.value = t
    if (t == 'report' && reportType.value == '') {
        nextTick(()=> {
            reportType.value = agent_share.value == 0 ? 'winloss_bonus_report' : 'turnover_bonus_report'
        })
    }
}

const reportType = ref('')
const userID = ref([])
const agent_share = ref(dashboardStore.data?.agent_bonus_display.agent_share);

const bonus_type = ref({});

watch(() => dashboardStore.data?.agent_bonus_display?.bonus_type,
    (newBonusType) => {
        if (newBonusType) {
        bonus_type.value = newBonusType;
        }
    },
    { immediate: true }
);
    
const allReportList = computed(() => {
    const reports = [];

    if (config.public.ENV != 'production') {
        if (bonus_type.value?.turnover == "1") {
            reports.push({ text: t('turnover_bonus_report'), value: 'turnover_bonus_report' });
        }
        if (bonus_type.value?.winloss == "1") {
            reports.push({ text: t('win_loss_bonus_report'), value: 'winloss_bonus_report' });
        }
        if (bonus_type.value?.bet == "1") {
            reports.push({ text: t('agent_betting_bonus_report'), value: 'agent_betting_bonus_report' });
        }
        if (bonus_type.value?.rebate == "1") {
            reports.push({ text: t('rebate_bonus_report'), value: 'rebate_bonus_report' });
        }
    } 
    else {
        reports.push(
            { text: t('turnover_bonus_report'), value: 'turnover_bonus_report' },
            { text: t('win_loss_bonus_report'), value: 'winloss_bonus_report' },
            { text: t('agent_betting_bonus_report'), value: 'agent_betting_bonus_report' },
            { text: t('rebate_bonus_report'), value: 'rebate_bonus_report' }
        );
    }

    return reports;
});

const reportList = computed(() => {
    const filtered = agent_share.value == 0 ? allReportList.value.filter(r => !['turnover_bonus_report', 'agent_betting_bonus_report'].includes(r.value)) : allReportList.value;
    return filtered;
});

const filterStartDate = ref()
const filterEndDate = ref()

provide('startDate', filterStartDate)
provide('endDate', filterEndDate)
provide('reportType', reportType)

watch(reportType, () => {
    filterHandler({startDate: filterStartDate.value, endDate: filterEndDate.value})
})

const handleDateChange = ({startDate, endDate}) => {
    filterStartDate.value = startDate
    filterEndDate.value = endDate
}

const filterKey = ref(1)
let previousFilter = {
    startDate: '',
    endDate: '',
    reportType: ''
}

const filterHandler = ({startDate, endDate}) => {
    const currentFilter = {
        startDate: startDate,
        endDate: endDate,
        reportType: reportType.value
    }

    let hasDifference = false

    if (currentFilter.startDate != previousFilter.startDate || currentFilter.endDate != previousFilter.endDate) {
        hasDifference = true
    }

    // is reportType tab
    if (selectedTypeIndex.value == 'report' && (currentFilter.reportType != previousFilter.reportType)) {
        hasDifference = true
    }

    if (hasDifference) {
        filterStartDate.value = startDate
        filterEndDate.value = endDate
        previousFilter = {...currentFilter}
        filterKey.value++
    }
}

const userIDList = ref([])
const agentDetails = ref()
const packagesList = ref([])
const bonusPackagesID = ref(0)
const bonusPackagesData = ref()
const sharedData = ref({
    bonusItemData: [],
    loader: false
});
provide('sharedData', sharedData);
const getAgentBettingBonus = async () => {
    sharedData.value.loader = true;
    const res = await $api('referral/get-agent-betting-bonus-setting', {})
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    let userList = [...res.data.user.map(user => ({
        value: user.id,
        text: user.username
    }))]
    userIDList.value = userList
    agentDetails.value = res.data.details
    packagesList.value = res.data.bonus_package
    sharedData.value.bonusItemData = res.data?.item
    sharedData.value.loader = false;
}


const bonusPackages = (id) => {
    bonusPackagesID.value = id
    bonusPackagesData.value = packagesList.value.find(l => l.id == id)
} 

const error = ref(false)
const handleAgent = async () => {
    error.value = true
    if(userID.value.length > 0 && bonusPackagesID.value) {
        const res = await $api('referral/add-agent-betting-bonus', {downline_uid: userID.value, package_id: bonusPackagesData.value.id})
        error.value = false
        userID.value = []
        bonusPackagesID.value = ''
        bonusPackagesData.value = ''
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        else {
            dashboardStore.init(true)
            getAgentBettingBonus()
        }
    }
}

const initBefore = ref(false)

watch(() => selectedTypeIndex.value == 'agent_betting_bonus', (isSeleted) => {
    if (isSeleted && !initBefore.value) {
        getAgentBettingBonus();
        initBefore.value = true
    }

}, {immediate: true})

const redeemBannerHeight = ref(0);
let getRedeemBanner = null;

const initBannerCheck = () => {
    if (getRedeemBanner) { // already added event, skip
        return
    }
    getRedeemBanner = document.querySelector(".redeemBanner");
    if (!getRedeemBanner) { // element not found, skip
        return
    }
    window.addEventListener('resize', resizeHandler);
    resizeHandler();
}

const resizeHandler = () => {
    if (getRedeemBanner) {
        redeemBannerHeight.value = getRedeemBanner.clientHeight;
    } else {
        redeemBannerHeight.value = 0;
    }
}

onMounted(() => {
    if (mainStore.showRedeemBanner) {
        setTimeout(() => {
            initBannerCheck()
        }, 150)
    }
})


watch(() => mainStore.showRedeemBanner, (isTrue) => {
    if (isTrue) {
        nextTick(() => {
            initBannerCheck()
        })
    }
    else {
        window.removeEventListener('resize', resizeHandler);
        resizeHandler();
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandler);
})
</script>
<style scoped>
     @media (min-width: 768px) {
        ::v-deep(.statement_btn.search) {
            padding: 5px !important;
        }
     }
</style>