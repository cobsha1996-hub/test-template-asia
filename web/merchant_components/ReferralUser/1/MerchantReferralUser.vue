<template>
    <div>
        <div v-if="!Champ191Prod && isMobile" class="flex flex-col h-full sticky z-50" :style="`top: calc(50px + ${redeemBannerHeight}px)`">
            <MobileQuickNav @back="onBack" :title="config.public.MERCHANT == 'mamubaji' ? $t('referral') : $t('invite_friends')"></MobileQuickNav>
        </div>
        <div v-else-if="Champ191Prod && isMobile" class="flex flex-col h-full sticky z-50 top-0">
            <MobileQuickNav @back="onBack" :title="config.public.MERCHANT == 'mamubaji' ? $t('referral') : $t('invite_friends')"></MobileQuickNav>
        </div>
        <div v-if="!isMobile" class="text-lg font-bold uppercase">{{config.public.MERCHANT == 'mamubaji' ? $t('referral') : $t('invite_friends') }}</div>
        <div class="overflow-x-auto flex items-center gap-2 mt-2" :class="`${isMobile ? 'hidden-scrollbar' : ''} ${userStore.loggedIn ? '' : 'hide'}`">
            <button v-for="(t, i) in types" :key="t" class="py-3 px-1 sm:px-3 text-sm whitespace-nowrap tab-link account-tab-button" :class="{'active': selectedTypeIndex == i, 'uppercase': !isMobile}" @click="handleSelectedIndex(i)">{{ $t(t) }}</button>
        </div>
        <div v-if="dashboardStore.ready" class="p-4 md:mt-6" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 3 || selectedTypeIndex == 4">
            <div v-if="!isMobile">
                <DateFilter :hidePresets="selectedTypeIndex == 4  ? true : false" @change="handleDateChange"  @filter="filterHandler">
                    <div v-if="selectedTypeIndex == 4" class="order-4 grid grid-cols-1 md:grid-cols-11 gap-y-3 gap-x-4 md:gap-x-5 text-sm mb-6">
                        <div class="col-span-1 order-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('status') }}</div>
                        <div class="col-span-1 order-3 md:order-2 md:col-span-3 lg:col-span-3">
                            <div class="md:max-w-[300px]">
                                <Select selectClass="mobile-big" v-model="inviteStatus" :options="inviteListStatus" />
                            </div>
                        </div>
                    </div>
                    <div v-if="selectedTypeIndex !== 4" class="order-1 grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                        <div class="col-span-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('type') }}</div>
                        <div class="col-span-1 md:col-span-9">
                            <div class="md:max-w-[250px]">
                                <Select selectClass="mobile-big" v-model="recordType" :options="recordTypesStaging" />
                            </div>
                        </div>
                    </div>
                    <div v-if="recordType == 'bonus' && selectedTypeIndex !== 4" class="order-3 grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                        <div class="col-span-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('status') }}</div>
                        <div class="col-span-1 md:col-span-9">
                            <div v-if="!isMobile" class="grow grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:max-w-[506px] text-xs xl:text-sm">
                                <button v-for="s in bonusStatuses" class="p-3 rounded selection-common" :class="{ 'active' : selectedBonusStatus == s.value }"
                                    @click="selectedBonusStatus = s.value"
                                >{{ s.text }}</button>
                            </div>
                            <Select select-class="mobile-big" v-else v-model="selectedBonusStatus" :options="bonusStatuses" />
                        </div>
                    </div>
                </DateFilter>
            </div>
            <div v-if="isMobile" class="px-2">
                <DateRangeFilter @change="handleDateChange"  @filter="filterHandler">
                    <div class="flex items-center flex-wrap gap-2">
                        <div v-if="selectedTypeIndex == 4" class="filter_box">
                            <Select :minWidth="200" selectClass="mobile-big" v-model="inviteStatus" :options="inviteListStatus" dropdownClass="!min-h-0" />
                        </div>
                        <div v-else class="filter_box">
                            <Select :minWidth="200" selectClass="mobile-big" v-model="recordType" :options="recordTypesStaging" dropdownClass="!min-h-0" />
                        </div>
                        <!-- <div v-if="recordType == 'bonus'" class="filter_box">
                            <Select :minWidth="100" select-class="mobile-big" v-model="selectedBonusStatus" :options="bonusStatuses" />
                        </div> -->
                    </div>
                </DateRangeFilter>
            </div>
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 0">
            <ReferralOverview :isShown="selectedTypeIndex == 0" />
            <!-- <ReferralInvite :isShown="selectedTypeIndex == 0" /> -->
            <!-- no need filter key coz this data not affected by filter -->
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 1">
            <ReferralRewards :isShown="selectedTypeIndex == 1" />
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 2">
            <ReferralStatistics :isShown="selectedTypeIndex == 2" />
        </div>
        <div class="px-6 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 3">
            <div v-show="recordType == 'bonus'">
                <ReferralBonus :isShown="recordType == 'bonus'" :key="filterKey" />
            </div>
            <div v-show="['valid_bet', 'deposit', 'win_loss'].includes(recordType)">
                <ReferralCommission :isShown="['valid_bet', 'deposit', 'win_loss'].includes(recordType)" :key="filterKey" />
            </div>
            <div v-show="recordType == 'achievement_reward'">
                <ReferralAchievementReward :isShown="recordType == 'achievement_reward'" :key="filterKey" />
            </div>
        </div>
        <div class="px-6 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 4">
            <ReferralInviteList :isShown="selectedTypeIndex == 4" :key="filterKey" />
        </div>
    </div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig()
const userStore = useUserStore()
const {$api,$toast} = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const onBack = () => {
    if (!window.history.state.back) {
        if(Champ191Prod.value) {
            router.replace(localePath('/reward-center'))
        } else {
            router.replace(localePath('/account'))
        }
    }
    else {
        router.back()
    }
}

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

// const types = ['invite', 'statistics', 'commission', 'invited_person', 'bonus']
const recordTypes = [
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
            ? t('referral_commission')
            : t('betting_rebate'),
        value: 'commission'
    },
    {text: t('invited_person'), value: 'invited'},
]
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
            handleSelectedIndex(4)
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

let types = ['overview', 'rewards', 'incomes', 'records', 'invite_list'];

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

if (isMobile) {
    watch(inviteStatus, () => {
        filterHandler({startDate: filterStartDate.value, endDate: filterEndDate.value})
    })
}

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
    if (selectedTypeIndex.value == 4 && (currentFilter.inviteStatus != previousFilter.inviteStatus)) {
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
