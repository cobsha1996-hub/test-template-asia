<template>
    <div class="company-report-filter pb-8">
        <DateFilter v-if="!isMobile" :transactionDate="'today'" @change="handleDateChange"  @filter="filterHandler(1, $event)"></DateFilter>
        <DateRangeFilter v-else @change="handleDateChange"  @filter="filterHandler(1, $event)">
            <div v-if="isMobile" class="filter_box">
                <Select :minWidth="200" allSelect selectClass="mobile-big" v-model="categoryType" :multiple="true" :options="categoryList" dropdownClass="!min-h-0" />
            </div>
        </DateRangeFilter>
        <div v-if="!isMobile" class="grid xl:max-w-[75%] grid-cols-1 md:grid-cols-11 gap-y-3 gap-x-4 md:gap-x-5 text-sm mt-6">
            <div class="col-span-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('categories') }}</div>
            <div class="col-span-1 md:col-span-9">
                <Select selectClass="mobile-big w-full" allSelect v-model="categoryType" :multiple="true" :options="categoryList" />
            </div>
        </div>
    </div>
    <div v-if="initBefore" class="mb-[100px] md:mb-0">
        <div class="overflow-x-auto light-scrollbar-h referral_table">
            <table class="user-table">
                <thead class="bg-primary-light">
                    <tr>
                        <th class="text-left">{{ $t('categories') }}</th>
                        <th class="text-left">{{ $t('total_company_turnover') }}</th>
                        <th class="text-left">{{ $t('total_company_w_l') }}</th>
                    </tr>
                </thead>
                <tbody v-if="!loader && companyCategory.length > 0" class="relative">
                    <tr v-for="r in companyCategory" :key="r.id">
                        <td>{{ t(r.category) || '-' }}</td>
                        <td>{{ $fn(r.total_company_turnover,2) || '-' }}</td>
                        <td>{{ $fn(r.total_company_winloss,2) || '-' }}</td>
                    </tr>
                </tbody>
                <tbody v-if="loader">
                    <tr v-for="i in 4">
                        <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                    </tr>
                </tbody>
                <tbody v-if="!loader && companyCategory.length == 0">
                    <tr>
                        <td colspan="100" class="text-center">
                            {{ $t('no_record') }}
                        </td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td><div class="!pl-4">{{ $t('total') }}:</div></td>
                        <td><div><span>{{ $fn(companyCategoryTotal?.total_company_turnover,2) || '' }}</span></div></td>
                        <td><div><span>{{ $fn(companyCategoryTotal?.total_company_winloss,2) || '' }}</span></div></td>
                    </tr>
                </tfoot>
            </table>
        </div>
        <div :class="{ 'flex justify-between flex-wrap gap-2 pt-8 pb-5' : isMobile }">
            <h2 :class="{ 'pt-8' : !isMobile }" class="text-[15px] sm:text-base font-bold">{{ $t('personal_bonus_summary') }}</h2>
            <div :class="{ 'pb-8 pt-5' : !isMobile }">
                <DateFilter v-if="!isMobile" :transactionDate="'today'" @change="handleDateChange"  @filter="filterHandler(2, $event)"></DateFilter>
                <DateRangeFilter v-else @change="handleDateChange"  @filter="filterHandler(2, $event)"></DateRangeFilter>
            </div>
        </div>
        <RecordTable api="referral/get-agent-bonus-total-bonus" :payload="payload" @data="handleData" :key="filterKey" containerClass="referral_table">
            <template #head>
                <th class="text-left min-w-[100px]">{{ $t('date') }}</th>
                <th class="text-left">{{ $t('turnover_bonus') }}</th>
                <th class="text-left">{{ $t('win_loss_bonus') }}</th>
                <th class="text-left">{{ $t('agent_bet_bonus') }}</th>
                <th class="text-left">{{ $t('rebate_bonus') }}</th>
                <th class="text-left">{{ $t('total_bonus') }}</th>
            </template>
            <template #body="{rows}">
                <tr v-for="r in rows" :key="r.id">
                    <td>{{ r.date }}</td>
                    <td>{{ $fn(r.turnover_bonus,2) }}</td>
                    <td>{{ $fn(r.winloss_bonus,2) }}</td>
                    <td>{{ $fn(r.betting_bonus,2) }}</td>
                    <td>{{ $fn(r.rebate_bonus,2) }}</td>
                    <td>{{ $fn(r.total,2) }}</td>
                </tr>
            </template>
            <template #foot>
                <tr>
                    <td><div class="!pl-4">{{ $t('total') }}:</div></td>
                    <td><div><span>{{ $fn(grandTotal?.turnover_bonus,2) || '' }}</span></div></td>
                    <td><div><span>{{ $fn(grandTotal?.winloss_bonus,2) || '' }}</span></div></td>
                    <td><div><span>{{ $fn(grandTotal?.betting_bonus,2) || '' }}</span></div></td>
                    <td><div><span>{{ $fn(grandTotal?.rebate_bonus,2) || '' }}</span></div></td>
                    <td><div><span>{{ $fn(grandTotal?.total,2) || '' }}</span></div></td>
                </tr>
            </template>
        </RecordTable>
    </div>
</template>
<script setup>
const { isMobile } = useDevice()
const { $api, $toast } = useNuxtApp()
const menuStore = useMenuStore()
const { t, locale } = useI18n()
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
        companyReport()
    }

}, {immediate: true})

const categoryType = ref([])
const categoryList = ref([])
const menuList = () => {
	if (menuStore.data.game_category[locale.value]) {
		Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
			categoryList.value.push({
				text: m.message,
				value: m.type,
			});
		})
	}

}

watchEffect(() => {
	if(menuStore.ready) {
		menuList();
	}
}, {
	flush: 'post'
})

const userStore = useUserStore()

const payload = computed(() => {
    return {
        uid: userStore.data.uid,
        start_date: filterStartDate.value,
        end_date: filterEndDate.value
    }
})

const companyCategory = ref([])
const companyCategoryTotal = ref({})
const loader = ref(false)
const companyReport = async () => {
    loader.value = true
    try {
        const res = await $api('referral/get-agent-bonus-company-report', { 
            uid: userStore.data.uid, 
            start_date: filterStartDate.value, 
            end_date: filterEndDate.value, 
            category : categoryList.value.length ==  categoryType.value.length ? '' : categoryType.value.map(item => `${item}`).join(',')
        })
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        companyCategory.value = res.data?.company_report || []
        companyCategoryTotal.value = res.data?.total_company_report || {}
    } catch (error) {
        console.error("Error fetching company report:", error)
    } finally {
        loader.value = false
    }
}

watch(categoryType, (type)=> {
    if(initBefore.value) {
        companyReport()
    }
})

const filterStartDate = ref()
const filterEndDate = ref()
const filterKey = ref(1)

const handleDateChange = ({ startDate, endDate }) => {
    filterStartDate.value = startDate
    filterEndDate.value = endDate
}

let previousFilters = {
    1: { startDate: '', endDate: '' },
    2: { startDate: '', endDate: '' }
}

const filterHandler = (type, { startDate, endDate }) => {
    const currentFilter = { startDate, endDate }

    if (currentFilter.startDate !== previousFilters[type].startDate || currentFilter.endDate !== previousFilters[type].endDate) {
        filterStartDate.value = startDate
        filterEndDate.value = endDate
        previousFilters[type] = { ...currentFilter }

        if (type === 1) {
            companyReport()
        } else if (type === 2) {
            filterKey.value++
        }
    }
}

const grandTotal = ref()

const handleData = (data) => {
    if (data.status) {
        grandTotal.value = data.data.totalSummary
    }
}
</script>