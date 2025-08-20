<template>
    <div>
        <div class="flex flex-col h-full sticky z-50 top-0">
            <MobileQuickNav @back="onBack" :title="$t(titleText)"></MobileQuickNav>
        </div>
        <div v-if="!['nepal-lite'].includes(config.public.MERCHANT)" class="overflow-x-auto flex items-center gap-2 mt-2" :class="`${isMobile ? 'hidden-scrollbar' : ''}`">
            <button v-for="(t, i) in types" :key="t" class="py-3 px-1 text-sm whitespace-nowrap tab-link account-tab-button" :class="{'active': selectedTypeIndex == i}" @click="handleSelectedIndex(i)">{{ $t(t) }}</button>
        </div>
        <div v-if="dashboardStore.ready" class="p-4" v-show="selectedTypeIndex == 1">
            <div class="px-2">
                <DateRangeFilter @change="handleDateChange"  @filter="filterHandler">
                    <div class="flex items-center flex-wrap gap-2">
                        <div v-if="selectedTypeIndex == 1" class="filter_box">
                            <Select :minWidth="200" selectClass="mobile-big" v-model="inviteStatus" :options="inviteListStatus" dropdownClass="!min-h-0" />
                        </div>
                        <div v-else class="filter_box">
                            <Select :minWidth="200" selectClass="mobile-big" v-model="recordType" :options="recordTypesStaging" dropdownClass="!min-h-0" />
                        </div>
                    </div>
                </DateRangeFilter>
            </div>
        </div>
        <div class="p-4 pb-4" v-show="selectedTypeIndex == 0">
            <ReferralOverviewLite :isShown="selectedTypeIndex == 0" :key="filterKey" />
        </div>
        <div class="px-6 pb-4" v-show="selectedTypeIndex == 1">
            <ReferralInviteListLite :isShown="selectedTypeIndex == 1" :key="filterKey" />
        </div>
        <div class="p-4 pb-4" v-show="selectedTypeIndex == 2">
            <ReferralStatisticsLite :isShown="selectedTypeIndex == 2" :key="filterKey" />
        </div>
        <div class="p-4 pb-4" v-show="selectedTypeIndex == 'FAQ'">
            <ReferralPreviewFAQLite :isShown="selectedTypeIndex == 'FAQ'" :key="filterKey"/>
        </div>
    </div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig()
const {$api,$toast} = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const onBack = () => {
    if (selectedTypeIndex.value == 0) {
        router.replace(localePath('/'))
    }
    selectedTypeIndex.value = 0
}

const titleText = computed(() => {
    if (selectedTypeIndex.value == 0) {
        return 'refer_a_friend'
    } else if (selectedTypeIndex.value == 1) {
        return 'invite_list'
    } else if (selectedTypeIndex.value == 'FAQ') {
        return 'faq'
    }
    return types[selectedTypeIndex.value]
})

const recordTypesStaging = [
    {
        text: 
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
            ? t('referral_bonus')
            : t('invitation_rewards'),
        value: 'bonus'
    },
    {text: t('achievement_rewards'), value: 'achievement_reward'},
]

const recordType = ref('')

const handleSelectedIndex = (i) => {
    selectedTypeIndex.value = i
    filterKey.value++;
    if (i == 3 && recordType.value == '') {
        //default to comm when click Record tab.
        recordType.value = 'bonus'
    }
}
provide('handleSelectedIndex', handleSelectedIndex)

const route = useRoute()
const loadInitialTab = () => {
    setTimeout(() => {
        const tab = route.query.tab
        if (tab == 'invitee') {
            handleSelectedIndex(1)
        }
        let getQuery = { ...route.query };
        delete getQuery.tab;
        router.replace({ query: getQuery });
    }, 100)
}
onMounted(() => {
    if (dashboardStore.ready) {
        loadInitialTab()
    }
})

let types = ['overview', 'invite_list', 'incomes'];
const selectedTypeIndex = ref(0)
const typeIndicatorPosition = computed(() => {
    return {
        width: `${100 / types.length}%`, 
        left: `${selectedTypeIndex.value / types.length * 100}%`
    }
})

const bonusStatuses = [{
    text: t('all'),
    value: ''
}, {
    text: t('pending'),
    value: 'pending'
}, {
    text: t('completed'),
    value: 'completed'
}]

const selectedBonusStatus = ref('')
provide('selectedBonusStatus', selectedBonusStatus)

const filterStartDate = ref()
const filterEndDate = ref()

provide('startDate', filterStartDate)
provide('endDate', filterEndDate)
provide('recordType', recordType)

const inviteStatus = ref('')
const inviteListStatus = [
    {text: t('all'), value: ''},
    {text: t('qualified'), value: '1'},
    {text: t('not_qualified'), value: '0'}
]
provide('InviteStatus', inviteStatus)

watch(inviteStatus, () => {
    filterHandler({startDate: filterStartDate.value, endDate: filterEndDate.value})
})

watch(recordType, (value) => {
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
    bonus_status: '',
    recordType: ''
}

const filterHandler = ({startDate, endDate}) => {
    const currentFilter = {
        startDate: startDate,
        endDate: endDate,
        bonus_status: selectedBonusStatus.value,
        inviteStatus: inviteStatus.value,
        recordType: recordType.value
    }

    let hasDifference = false
    if (currentFilter.startDate != previousFilter.startDate || currentFilter.endDate != previousFilter.endDate) {
        hasDifference = true
    }

    // is bonus tab
    if (selectedTypeIndex.value == 3 && recordType.value == 'bonus' && (currentFilter.bonus_status != previousFilter.bonus_status)) {
        hasDifference = true
    }

    // is invite tab
    if (selectedTypeIndex.value == 1 && (currentFilter.inviteStatus != previousFilter.inviteStatus)) {
        hasDifference = true
    }

    // is recordType tab
    if (selectedTypeIndex.value == 3 && (currentFilter.recordType != previousFilter.recordType)) {
        hasDifference = true
    }
    if (hasDifference) {
        filterStartDate.value = startDate
        filterEndDate.value = endDate
        previousFilter = {...currentFilter}
        filterKey.value++
    }
}

//get statistics
const statistics = ref()
provide('statistics', statistics)
const getStatistics = async () => {
    const res = await $api('referral/referral-statistics-new', {})
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    statistics.value = res.data
}

watch(() => dashboardStore.ready, (isReady) => {
    if (isReady) {
        joinReferralSetting();
    } 
})

//join referral setting
const joinReferralSetting = async () => {
    const dashboardReferral = dashboardStore.data.referral_setting
    if (dashboardReferral !== undefined && dashboardReferral.length > 0) {
        for (let i = 0; i < dashboardReferral.length; i++) {
            recordTypesStaging.push({
                text: 
                        config.public.MERCHANT == '8mbets' ||
                        config.public.MERCHANT == '96ace' ||
                        config.public.MERCHANT == 'dee99' ||
                        config.public.MERCHANT == 'pikaclub' ||
                        config.public.MERCHANT == 'cambo8' ||
                        config.public.MERCHANT == '66thb' ||
                        config.public.MERCHANT == 'ng111' ||
                        config.public.MERCHANT == 'jaya11' ||
                        config.public.MERCHANT == 'mmyg77' ||
                        config.public.MERCHANT == 'peso88' ||
                        config.public.MERCHANT == 'goat77'
                        ? `${t('referral_commission')} (${t(dashboardReferral[i])})`
                        : `${t('betting_rebates')} (${t(dashboardReferral[i])})`,
                value: dashboardReferral[i]
            })
        }
    }
}

onMounted(() => {
    getStatistics()
    if (dashboardStore.ready){
        joinReferralSetting()
    }
})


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
