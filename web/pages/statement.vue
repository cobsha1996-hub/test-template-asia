<template>
    <div>
        <!--Desktop-->
        <div v-if="!isMobile">
            <div class="text-lg font-bold uppercase">{{ $t('statement') }}</div>
            <div class="grid relative grid-flow-col auto-cols-fr gap-3 overflow-x-auto statement-tab-section">
                <NuxtLink :to="localePath(`/statement/${page}`)" v-for="({name, page}, i) in types" :key="i" class="p-3 text-sm uppercase truncate text-center tab-link">{{ $t(name) }}</NuxtLink>
                <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
            </div>
            <div class="p-4 md:p-0 md:mt-6">
                <div v-if="onRewardPage" class="grid xl:max-w-[75%]">
                    <div class="grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                        <div class="col-span-1 md:col-span-2 self-center text-xs md:text-base">{{ $t('category') }}</div>
                        <div class="col-span-1 md:col-span-9">
                            <div class="md:max-w-[250px]">
                                <Select select-class="mobile-big o-input-2" v-model="rewardCategory" :options="rewardCategories" />
                            </div>
                        </div> 
                    </div>
                </div>
                <div v-else-if="onCreditTransferPage" class="grid xl:max-w-[75%]">
                    <div class="grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                        <div class="col-span-1 md:col-span-2 self-center text-xs md:text-base">{{ $t('type') }}</div>
                        <div class="col-span-1 md:col-span-9">
                            <div class="md:max-w-[250px]">
                                <Select select-class="mobile-big o-input-2" v-model="creditTransferType" :options="creditTransferTypes" />
                            </div>
                        </div>
                    </div>
                </div>
                <div class="date_filter_bg">
                    <DateFilter maxOneMonthDate @change="handleDateChange"  @filter="filterHandler" />
                </div>
            </div>
            <div class="mt-8">
                <NuxtPage />
            </div>
        </div>

        <!-- Mobile -->
        <div v-else class="mb-10">
            <div v-if="baseRouteName == 'statement'">
                <MobileQuickNav :title="$t('statement')" @back="backHandler"></MobileQuickNav>
                <div class="px-4 mt-5">
                    <div>
                        <DateFilter maxOneMonth maxOneMonthDate hidePresets @change="handleDateChange"  @filter="filterHandler" />
                    </div>
                    <div class="grid grid-cols-2 mt-6">
                        <div class="text-center p-5 border-r border-color-line">
                            <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-deposit statement-deposit-icon"></i>
                            <img v-else class="w-[30px] mx-auto" src="~assets/img/icons/cashin.png" />
                            <div class="text-[10px] mt-2">{{ $t('total_deposit') }}</div>
                            <div class="text-[15px]">{{totals.total_deposit}}</div>
                        </div>
                        <div class="text-center p-5">
                            <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-withdrawal statement-withdrawal-icon" :src="$pub('/img/icons/withdrawal.png')" />
                            <img v-else class="w-[30px] mx-auto" src="~assets/img/icons/cashout.png" />
                            <div class="text-[10px] mt-2">{{ $t('total_withdrawal') }}</div>
                            <div class="text-[15px]">{{totals.total_withdraw}}</div>
                        </div>
                    </div>
                    <template v-for="({name, page, total_slug}, i) in types" :key="i">
                        <NuxtLink v-if="name == 'bet_history'" :to="localePath('/bet-history')" class="flex justify-between items-center w-full border-b border-color-line p-4 !text-text-base text-[13px] statement-option-btn">
                            <span>{{ $t(name) }}</span>
                            <div class="flex items-center">
                                <svg class="ml-3" xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#939698"/></svg>
                            </div>
                        </NuxtLink>
                        <NuxtLink v-else :to="localePath(`/statement/${page}?startDate=${filterStartDate}&endDate=${filterEndDate}`)" class="flex justify-between items-center w-full border-b border-color-line p-4 !text-text-base text-[13px] statement-option-btn">
                            <span>{{ $t(name) }}</span>
                            <div class="flex items-center">
                                <div class="text-[15px]">{{ totals[total_slug] }}</div>
                                <svg class="ml-3" xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#939698"/></svg>
                            </div>
                        </NuxtLink>
                    </template>
                </div>
            </div>
            <div v-else>
                <NuxtPage />
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const { t } = useI18n()

const randomRebateSetting = ref()

const inHouseMerchants = ['aw8','dis88','finbet8','gcwin99','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','champ191','jaya11','sanuk99']

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const showInstantRebate = computed(() => {
    if (
        dashboardStore.ready &&
        dashboardStore.data &&
        dashboardStore.data.currency &&
        menuStore.ready &&
        menuStore.data &&
        menuStore.data.instant_rebate &&
        menuStore.data.instant_rebate[dashboardStore.data.currency] &&
        menuStore.data.instant_rebate[dashboardStore.data.currency] == '1'
    ) {
        return true;
    }
    return false;
})

const menuStore = useMenuStore()
const dashboardStore = useDashboardStore()
const types = computed(() => {
    let t = [
        /*     {
            name: 'transfer', 
            page: 'transfer'
        }, */
        {
            name: 'deposit', 
            page: 'deposit',
            total_slug: 'total_deposit'
        },
        {
            name: 'withdrawal', 
            page: 'withdrawal',
            total_slug: 'total_withdraw'
        },
        {
            name: 'promo_apply', 
            page: 'promo',
            total_slug: 'total_promotion'
        },
        {
            name: 'rewards', 
            page: 'rewards',
            total_slug: 'total_reward'
        },
        {
            name: 'instant_rebate',
            page: 'instant-rebate',
            total_slug: 'total_instant_rebate'
        },
    ].filter(item => !showInstantRebate.value ? item.name !== 'instant_rebate' : true)

    if(config.public.MERCHANT != 'goat77'){
        t.push({
            name: 'adjustment',  
            page: 'adjustment', 
            total_slug: 'total_adjustment'
        })
    }

    if(menuStore.ready && dashboardStore.ready) {
        if (typeof menuStore.data.rebate !== 'undefined' && menuStore.data.rebate[dashboardStore.data.currency] == '1'){
            t.push({
                name: 'rebate', 
                page: 'rebate',
                total_slug: 'total_rebate'
            })
            // return t
        }
    }

    if((inHouseMerchants && config.public.ENV == 'production' && randomRebateSetting.value?.status == '1') || ([1].includes(config.public?.TMPL_TYPE) && config.public.ENV == 'production' && randomRebateSetting.value?.status == '1') || (config.public.ENV != 'production' && randomRebateSetting.value?.status == '1')) {
        t.push({
            name: randomRebateSetting.value?.settingname || 'random_rebate', 
            page: 'random-rebate',
            // total_slug: 'total_random_rebate'
        })
    }

    if([1].includes(config.public?.TMPL_TYPE) && isMobile) {
        t.push({
            name: 'bet_history',
            page: 'bet-history'
        })
    }

    if(config.public.MERCHANT === 'm3') {
        t.push({
            name: 'credit_transfer', 
            page: 'credit-transfer',
        })
        return t
    }

    return t
})

const localePath = useLocalePath()
const router = useRouter()
const backHandler = () => {    
    if (window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const route = useRoute()
const getRouteBaseName = useRouteBaseName()
const baseRouteName = computed(() => {
    return getRouteBaseName(route)
})

const typeIndicatorPosition = computed(() => {
    const pageName = baseRouteName.value.replace('statement-', '')
    const pageIndex = types.value.findIndex(t => t.page == pageName)
    return {
        width: pageIndex > -1 ? `${100 / types.value.length}%` : 0, 
        left: `${pageIndex / types.value.length * 100}%`
    }
})


const filterStartDate = ref()
const filterEndDate = ref()

provide('startDate', filterStartDate)
provide('endDate', filterEndDate)

let isFirstChange = true
const handleDateChange = ({startDate, endDate}) => {
    filterStartDate.value = startDate
    filterEndDate.value = endDate
    if (isFirstChange) {
        isFirstChange = null
        nextTick(() => {
            getTotal()
        })
    }
}

const isInHouseMerchant = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldebet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    } else if (!['production'].includes(config.public.ENV)) {
        return true
    }
    return false
})

const rewardCategories = isInHouseMerchant.value ?
    [{
        text: t('lucky_spin'),
        value: 'spin'
    }, {
        text: t('verify_reward'),
        value: 'verifyReward'
    }, {
        text: t('daily_mission'),
        value: 'daily'
    }, {
        text: t('accumulative_mission'),
        value: 'accumative'
    }, {
        text: t('period_mission'),
        value: 'period'
    }, {
        text: t('tournament'),
        value: 'tournament'
    }, {
        text: t('sign_in'),
        value: 'sign_in'
    }, {
        text: t('cashback'),
        value: 'cashback'
    }] : 
    [{
        text: t('lucky_spin'),
        value: 'spin'
    }, {
        text: t('verify_reward'),
        value: 'verifyReward'
    }, {
        text: t('daily_mission'),
        value: 'daily'
    }, {
        text: t('accumulative_mission'),
        value: 'accumative'
    }, {
        text: t('period_mission'),
        value: 'period'
    }, {
        text: t('tournament'),
        value: 'tournament'
    }, {
        text: t('sign_in'),
        value: 'sign_in'
    }] 

const creditTransferTypes =
    [{
        text: t('all'),
        value: 'all'
    }, {
        text: t('transfer_in'),
        value: 'transfer-in'
    }, {
        text: t('transfer_out'),
        value: 'transfer-out'
    }
]

const rewardCategory = ref('daily')
provide('rewardCategory', rewardCategory)
const onRewardPage = computed(() => {
    return route.path.indexOf('rewards') > -1
})

const creditTransferType = ref('all')
provide('creditTransferType', creditTransferType)
const onCreditTransferPage = computed(() => {
    return route.path.indexOf('credit-transfer') > -1
})

const filterKey = ref(1)
provide('filterKey', filterKey) // for desktop to re-render table in page
let previousFilter = {
    startDate: '',
    endDate: '',
    rewardCategory: 'daily',
    creditTransferType: 'all'
}


const filterHandler = ({startDate, endDate}) => {
    const currentFilter = {
        startDate: startDate,
        endDate: endDate,
        rewardCategory: rewardCategory.value,
        creditTransferType: creditTransferType.value
    }

    let hasDifference = false
    if (currentFilter.startDate != previousFilter.startDate || currentFilter.endDate != previousFilter.endDate) {
        hasDifference = true
    }

    // check if category has difference
    if (onRewardPage.value && !hasDifference && currentFilter.rewardCategory != previousFilter.rewardCategory) {
        hasDifference = true
    }

    if (onCreditTransferPage.value && !hasDifference && currentFilter.creditTransferType != previousFilter.creditTransferType) {
        hasDifference = true
    }

    if (hasDifference) {
        filterStartDate.value = startDate
        filterEndDate.value = endDate
        previousFilter = {...currentFilter}
        filterKey.value++
        getTotal()
    }
}

const { $api, $toast, $fn, ssrContext } = useNuxtApp()
const totals = reactive({
    total_deposit: '-',
    total_promotion: '-',
    total_rebate: '-',
    total_reward: '-',
    total_withdraw: '-',
    total_adjustment: '-',
})
const getTotal = async () => {
    if (!isMobile || ssrContext) return
    const res = await $api('user/get-history', {
        date_from: filterStartDate.value,
        date_to: filterEndDate.value
    })
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    totals.total_deposit = $fn(res.data.total_deposit, 2)
    totals.total_promotion = $fn(res.data.total_promotion, 2)
    totals.total_rebate = $fn(res.data.total_rebate, 2)
    totals.total_reward = $fn(res.data.total_reward, 2)
    totals.total_withdraw = $fn(res.data.total_withdraw, 2)
    totals.total_adjustment = $fn(res.data.total_adjustment, 2)
    totals.total_instant_rebate = $fn(res.data.total_instant_rebate,2)
}

const fetchRandomRebateSetting = async() => {
  const res = await $api('promotion/get-random-rebate-setting', {
    currency: dashboardStore.data.currency
  })
  if (res.status) {
    randomRebateSetting.value = res.data
  }
}
watch(() => dashboardStore.ready, (ready) => {
    if (ready) {
      fetchRandomRebateSetting()
    }
},{ immediate: true })

</script>
