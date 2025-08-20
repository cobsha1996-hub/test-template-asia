<template>
    <div>
        <div v-if="isMobile" class="flex flex-col h-full sticky z-50 top-0">
            <MobileQuickNav @back="onBack" :title="$t('invite_friends')"></MobileQuickNav>
        </div>
        <div v-if="!isMobile" class="text-lg font-bold uppercase pb-2">{{ $t('invite_friends') }}</div>
        <div class="overflow-x-auto flex items-center gap-2 none-scrollbar" ref="referralTabList">
            <button v-for="(t, i) in types" :key="t" class="py-2.5 px-4 md:px-6 text-sm md:text-base whitespace-nowrap border-b-2 border-b-transparent referral-invitation-tab" :class="{'active text-primary font-semibold !border-b-primary': selectedTypeIndex == i, 'uppercase': !isMobile}" @click="handleSelectedIndex(i)">{{ $t(t) }}</button>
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
                    </div>
                </DateRangeFilter>
            </div>
        </div>
        <div class="mt-5 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 0">
            <ReferralInvitation :isShown="selectedTypeIndex == 0" @updateSelectedTypeIndex="handleUpdateSelectedType" />
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 1">
            <ReferralMyData :isShown="selectedTypeIndex == 1" />
        </div>
        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="selectedTypeIndex == 2">
            <ReferralRewards :isShown="selectedTypeIndex == 2" />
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
const config = useRuntimeConfig()
const {$api,$toast} = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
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

const recordTypesStaging = [
    {text: t('invitation_rewards'), value: 'bonus'},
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
const handleUpdateSelectedType = ()=> {
  selectedTypeIndex.value = 3;
  recordType.value = 'bonus';
}
onMounted(() => {
    if (dashboardStore.ready) {
        loadInitialTab()
    }
})

let types = ['invitation', 'my_data', 'rewards_center', 'record', 'invite_list'];

const selectedTypeIndex = ref(0)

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
const statistics = ref({
    loading: true,
})
provide('statistics', statistics)
const getStatistics = async () => {
    const res = await $api('referral/referral-statistics-new', {})
    statistics.value = {
        loading: false,
        ...res
    }
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
}

onMounted(() => {
    getStatistics()
})


const referralTabList = ref();
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    referralTabList.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: referralTabList.value.scrollLeft,
        top: referralTabList.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    referralTabList.value.scrollTop = pos.value.top - dy;
    referralTabList.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    referralTabList.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(referralTabList, (el) => {
    if (el) {
        referralTabList.value.addEventListener('mousedown', mouseDownHandler);
    }
})
</script>
