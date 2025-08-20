<template>
    <div>
        <div v-if="isMobile" class="flex flex-col h-full sticky z-50 top-0">
            <MobileQuickNav @back="onBack" :title="$t('invite_friends')" />
        </div>
        <div v-else class="text-lg font-bold uppercase pb-2">
            {{ $t('invite_friends') }}
        </div>

        <div class="overflow-x-auto flex items-center gap-2 none-scrollbar" ref="referralTabList">
            <button v-for="(t, i) in types" :key="t" class="py-2.5 px-4 md:px-6 text-sm md:text-base whitespace-nowrap border-b-2 border-b-transparent referral-invitation-tab" :class="{'active text-primary font-semibold !border-b-primary': selectedTypeIndex == i, 'uppercase': !isMobile}" @click="handleSelectedIndex(i)">{{ $t(t) }}</button>
        </div>

        <div v-if="dashboardStore.ready" class="pt-6 md:mt-6" :class="{ 'md:p-0': !isMobile }"
            v-show="['invite_bonus', 'deposit_bonus', 'win_loss_bonus', 'turnover_bonus', 'achievement_bonus', 'subordinate_data'].includes(types[selectedTypeIndex])">
            <div v-if="!isMobile">
                <DateFilter :hidePresets="types[selectedTypeIndex] === 'subordinate_data'" @change="handleDateChange"
                    @filter="filterHandler">
                    <div v-if="types[selectedTypeIndex] === 'subordinate_data'"
                        class="order-4 grid grid-cols-1 md:grid-cols-11 gap-y-3 gap-x-4 md:gap-x-5 text-sm mb-6">
                        <div class="col-span-1 order-1 md:col-span-2 self-center text-xs md:text-sm">
                            {{ $t('status') }}
                        </div>
                        <div class="col-span-1 order-3 md:order-2 md:col-span-3 lg:col-span-3">
                            <div class="md:max-w-[300px]">
                                <Select selectClass="mobile-big" v-model="inviteStatus" :options="inviteListStatus" />
                            </div>
                        </div>
                    </div>

                    <div v-if="recordType === 'bonus' && types[selectedTypeIndex] !== 'subordinate_data'"
                        class="order-3 grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                        <div class="col-span-1 md:col-span-2 self-center text-xs md:text-sm">
                            {{ $t('status') }}
                        </div>
                        <div class="col-span-1 md:col-span-9">
                            <div v-if="!isMobile"
                                class="grow grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:max-w-[506px] text-xs xl:text-sm">
                                <button v-for="s in bonusStatuses" :key="s.value" class="p-3 rounded selection-common"
                                    :class="{ 'active': selectedBonusStatus === s.value }"
                                    @click="selectedBonusStatus = s.value">
                                    {{ s.text }}
                                </button>
                            </div>
                            <Select v-else select-class="mobile-big" v-model="selectedBonusStatus"
                                :options="bonusStatuses" />
                        </div>
                    </div>
                </DateFilter>
            </div>

            <div v-if="isMobile" :class="[1].includes(config.public?.TMPL_TYPE) ? '' : 'px-2'" >
                <div class="flex justify-between items-center px-2">
                    <DateRangeFilter2 @change="handleDateChange" @filter="filterHandler" >
                    </DateRangeFilter2>
                    <div class="flex flex-wrap gap-2 ">
                            <div v-if="types[selectedTypeIndex] === 'subordinate_data'" class="filter_box">
                                <Select :minWidth="200" selectClass="mobile-big" v-model="inviteStatus"
                                    :options="inviteListStatus" dropdownClass="!min-h-0" />
                            </div>
                        </div>
                </div>
            </div>
        </div>

        <div class="mt-5 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }"
            v-show="types[selectedTypeIndex] === 'invitation'">
            <ReferralInvitation :isShown="true" @updateSelectedTypeIndex="handleUpdateSelectedType"
                @update:showBonuses="handleShowBonuses" />
        </div>

        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-show="types[selectedTypeIndex] === 'my_data'">
            <ReferralMyDataStaging v-if="config.public.ENV != 'production' && ['nex191','beta345','beta911','beta855','blw99asia','mafa191asia','mafa789','nex345','mafa365','nex289','nex369v2','nex855','sanuk99asia','siam212','yufa88asia','sing55asia','beta289','win22new','mafa99','mafa168','nex212','tasmama','jit99'].includes(config.public.MERCHANT)" @changeTab="changeTab" />
            <ReferralMyData v-else :isShown="true" :dataList="getStatistics"/>
        </div>

        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }"
            v-show="types[selectedTypeIndex] === 'rewards_center'">
            <ReferralRewards :isShown="true" />
        </div>

        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }"
            v-show="types[selectedTypeIndex] === 'invite_bonus'">
            <ReferralBonus :isShown="true" :key="filterKey" />
        </div>

        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }"
            v-show="['deposit_bonus', 'win_loss_bonus', 'turnover_bonus'].includes(types[selectedTypeIndex])">
            <ReferralBonusTypes :isShown="true" :key="`${recordType}-${filterKey}`" />
        </div>

        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }"
            v-show="types[selectedTypeIndex] === 'achievement_bonus'">
            <ReferralAchievementReward :isShown="true" :key="filterKey" />
        </div>

        <div class="p-4 pb-4 md:mt-8" :class="{ 'md:p-0': !isMobile }"
            v-show="types[selectedTypeIndex] === 'subordinate_data'">
            <ReferralInviteList :isShown="true" :key="filterKey" />
        </div>
    </div>
</template>


<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const showBonuses = ref([])

const handleShowBonuses = (val) => {
    showBonuses.value = val
}

const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    } else {
        router.back()
    }
}

const recordType = ref('')

const typeMap = {
    deposit_bonus: 'deposit',
    win_loss_bonus: 'winloss',
    turnover_bonus: 'turnover',
}

const handleSelectedIndex = (i) => {
    selectedTypeIndex.value = i
    const currentType = types.value[i]
    recordType.value = typeMap[currentType] || ''
}

provide('handleSelectedIndex', handleSelectedIndex)

const changeTab = (e) => {
    const getTypeIndex = types.value.indexOf(e);
    if (getTypeIndex) {
        handleSelectedIndex(getTypeIndex)
    }
}

const route = useRoute()
const loadInitialTab = () => {
    setTimeout(() => {
        const tab = route.query.tab
        if (tab == 'invitee') {
            const index = types.value.indexOf('deposit_bonus')
            if (index !== -1) handleSelectedIndex(index)
        }
        let getQuery = { ...route.query }
        delete getQuery.tab
        router.replace({ query: getQuery })
    }, 100)
}

const handleUpdateSelectedType = () => {
    const index = types.value.indexOf('invite_bonus')
    if (index !== -1) {
        selectedTypeIndex.value = index
        recordType.value = 'bonus'
    }
}

onMounted(() => {
    if (dashboardStore.ready) {
        loadInitialTab()
    }
})

const types = computed(() => {
    const baseTypes = ['invitation', 'my_data', 'rewards_center','subordinate_data', 'invite_bonus']

    if (showBonuses?.value?.deposit == '1') {
        baseTypes.push('deposit_bonus')
    }

    if (showBonuses?.value?.win_loss == '1') {
        baseTypes.push('win_loss_bonus')
    }

    if (showBonuses?.value?.valid_bet == '1') {
        baseTypes.push('turnover_bonus')
    }

    baseTypes.push('achievement_bonus')

    return baseTypes
})

const selectedTypeIndex = ref(0)

const bonusStatuses = [
    { text: t('all'), value: '' },
    { text: t('pending'), value: 'pending' },
    { text: t('completed'), value: 'completed' }
]

const selectedBonusStatus = ref('')
provide('selectedBonusStatus', selectedBonusStatus)

const filterStartDate = ref()
const filterEndDate = ref()

provide('startDate', filterStartDate)
provide('endDate', filterEndDate)
provide('recordType', recordType)

const inviteStatus = ref('')
const inviteListStatus = [
    { text: t('all'), value: '' },
    { text: t('qualified'), value: '1' },
    { text: t('not_qualified'), value: '0' }
]
provide('InviteStatus', inviteStatus)

if (isMobile) {
    watch(inviteStatus, () => {
        filterHandler({ startDate: filterStartDate.value, endDate: filterEndDate.value })
    })
}

watch(recordType, () => {
    filterHandler({ startDate: filterStartDate.value, endDate: filterEndDate.value })
})

const handleDateChange = ({ startDate, endDate }) => {
    filterStartDate.value = startDate
    filterEndDate.value = endDate
}

const filterKey = ref(1)
let previousFilter = {
    startDate: '',
    endDate: '',
    bonus_status: '',
    inviteStatus: '',
    recordType: ''
}

const filterHandler = ({ startDate, endDate }) => {
    const currentType = types.value[selectedTypeIndex.value]

    const currentFilter = {
        startDate,
        endDate,
        bonus_status: selectedBonusStatus.value,
        inviteStatus: inviteStatus.value,
        recordType: recordType.value
    }

    let hasDifference = false

    if (
        currentFilter.startDate !== previousFilter.startDate ||
        currentFilter.endDate !== previousFilter.endDate
    ) {
        hasDifference = true
    }

    if (currentType === 'invite_bonus' && currentFilter.bonus_status !== previousFilter.bonus_status) {
        hasDifference = true
    }

    if (currentType === 'deposit_bonus' && currentFilter.inviteStatus !== previousFilter.inviteStatus) {
    hasDifference = true
  }

  if (currentType === 'invite_bonus' && currentFilter.recordType !== previousFilter.recordType) {
    hasDifference = true
  }

  if (hasDifference) {
    filterStartDate.value = startDate
    filterEndDate.value = endDate
    previousFilter = { ...currentFilter }
    filterKey.value++
  }
}

const statistics = ref({ loading: true })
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

// Scroll for mobile tabs
const referralTabList = ref()
const pos = ref({ top: 0, left: 0, x: 0, y: 0 })

const mouseDownHandler = (e) => {
  referralTabList.value.style.userSelect = 'none'
  pos.value = {
    left: referralTabList.value.scrollLeft,
    top: referralTabList.value.scrollTop,
    x: e.clientX,
    y: e.clientY,
  }
  document.addEventListener('mousemove', mouseMoveHandler)
  document.addEventListener('mouseup', mouseUpHandler)
}

const mouseMoveHandler = (e) => {
  const dx = e.clientX - pos.value.x
  const dy = e.clientY - pos.value.y
  referralTabList.value.scrollTop = pos.value.top - dy
  referralTabList.value.scrollLeft = pos.value.left - dx
}

const mouseUpHandler = () => {
  referralTabList.value.style.removeProperty('user-select')
  document.removeEventListener('mousemove', mouseMoveHandler)
  document.removeEventListener('mouseup', mouseUpHandler)
}

watch(referralTabList, (el) => {
  if (el) {
    referralTabList.value.addEventListener('mousedown', mouseDownHandler)
  }
})
</script>

