<template>
    <div >
        <MobileQuickNav @back="onBack" :title="$t('bet_history')"></MobileQuickNav>
        
        <div class="px-3 py-0 pt-4 bet-history-form">
            <DateRangeFilter @change="handleDateChange"  @filter="filterHandler" :disabled="dis.date">
                <div class="flex items-center flex-wrap gap-2">
                    <div class="filter_box">
                        <Select :minWidth="200" select-class="mobile-big o-input-2" v-model="category_id" :options="category_list" dropdownClass="!min-h-0" />
                    </div>
                    <div class="filter_box">
                        <Select :minWidth="200" select-class="mobile-big o-input-2" v-model="payload.provider_id" :options="provider_list" :disabled="dis.provider_id" dropdownClass="!min-h-0" />
                    </div>
                </div>
            </DateRangeFilter>
        </div>

        <div class="px-3 py-3 md:mt-8 bet-history-table">
            <RecordTemplate v-if="showRecord" api="user/get-bet-history-asian-template" :key="filterKey" :payload="payload" @data="getSummary">
                <template #body="{columns,headers,body,summary_header,loading}">
                    <div v-if="loading">
                        <div class="skeleton h-8 mb-3"></div>
                        <div class="skeleton h-8 mb-3"></div>
                        <div class="skeleton h-8 mb-3"></div>
                        <div class="skeleton h-8 mb-3"></div>
                        <div class="skeleton h-8"></div>
                    </div>
                    <div v-else-if="!loading && body.length == 0" class="text-center my-5">
                        {{ $t('no_record') }}
                    </div>
                    <div v-else class="row-container">
                        <div v-for="(r, i) in body" class="overflow-hidden">
                            <div class="flex justify-between overflow-hidden text-[11px] font-semibold p-[12px]" :class="{'max-h-[60px]': openedId != r[columns.indexOf('id')], 'max-h-[500px]': openedId == r[columns.indexOf('id')]}" style="transition: max-height 0.3s;">
                                <div style="width: calc(100% - 30px)">
                                    <div class="bet-summary" :class="{ 'hidden': openedId == r[columns.indexOf('id')] }">
                                        <div class="flex justify-between mb-1">
                                            <div class="grow truncate mr-2">{{ headers[columns.indexOf(summary_header[0])] }}:&nbsp;{{ r[columns.indexOf(summary_header[0])] }}</div>
                                            <div v-if="r[columns.indexOf(summary_header[2])]" class="flex items-center flex-shrink-0 truncate" :class="winLossSign(r[columns.indexOf(summary_header[2])]) ? 'text-bet-green' : 'text-bet-value'">
                                                <div class="text-white font-bold text-[10px] text-center w-[16px] h-[16px] rounded-full me-1" :class="winLossSign(r[columns.indexOf(summary_header[2])]) ? 'text-bet-green-bg' : 'text-bet-value-bg'">{{ winLossSign(r[columns.indexOf(summary_header[2])]) ? $t("bet_history_win_abbr") : $t("bet_history_lose_abbr") }}</div>
                                                <div>{{ winLostAmt(r[columns.indexOf(summary_header[2])]) }}</div>
                                            </div>
                                        </div>
                                        <div class="flex justify-between">
                                            <div class="truncate mr-2">
                                                {{ headers[columns.indexOf(summary_header[1])] }}:&nbsp;{{ r[columns.indexOf(summary_header[1])] }}
                                            </div>
                                            <button v-if="summary_header[1] == 'round_id'" class="btn-table-copy grow me-10" ref="copyBtnRef" @click="copyTicketId(r[columns.indexOf(summary_header[1])], i)">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14.641" height="16.105" viewBox="0 0 14.641 16.105">
                                                    <path d="M86.8,58.772a1.468,1.468,0,0,1-1.464-1.464V47.059A1.468,1.468,0,0,1,86.8,45.595h8.785a1.468,1.468,0,0,1,1.464,1.464V57.308a1.468,1.468,0,0,1-1.464,1.464Zm1.1-3.66a.692.692,0,0,0,.732.732h5.124a.732.732,0,0,0,0-1.464H88.628A.692.692,0,0,0,87.9,55.112Zm0-2.928a.692.692,0,0,0,.732.732h5.124a.732.732,0,0,0,0-1.464H88.628A.692.692,0,0,0,87.9,52.183Zm0-2.928a.692.692,0,0,0,.732.732h5.124a.732.732,0,0,0,0-1.464H88.628A.692.692,0,0,0,87.9,49.255Zm9.883,6.589V46.327a1.468,1.468,0,0,0-1.464-1.464H88.262v-.732a1.468,1.468,0,0,1,1.464-1.464H98.51a1.468,1.468,0,0,1,1.464,1.464V54.38a1.468,1.468,0,0,1-1.464,1.464h-.732Z" transform="translate(-85.333 -42.667)"/>
                                                </svg>
                                            </button>
                                            <div class="flex-shrink-0 truncate">{{ summary_header[3] == 'settle_time' ? $t('time') : headers[columns.indexOf(summary_header[3])] }}:&nbsp;{{ r[columns.indexOf(summary_header[3])] }}</div>
                                        </div>
                                    </div>
                                    <div class="bet-detail overflow-hidden" :class="{ 'max-h-[0px]': openedId != r[columns.indexOf('id')], 'max-h-[500px]': openedId == r[columns.indexOf('id')] }" style="transition: max-height 0.3s;">
                                        <template v-for="d in columns">
                                            <div class="flex justify-between mb-1">
                                                <div class="whitespace-nowrap mr-2">{{ headers[columns.indexOf(d)] }}:&nbsp;</div>
                                                <div class="text-right">{{ r[columns.indexOf(d)] }}</div>
                                            </div>
                                        </template>
                                    </div>
                                </div>
                                <div class="circle-bet-toggle text-white aspect-square w-[20px] h-[20px] rounded-full flex items-center justify-center mt-1" @click="toggleOpen(r[columns.indexOf('id')])">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16" :class="openedId == r[columns.indexOf('id')] && 'origin-center rotate-180'" style="transition: all 0.3s;">
                                        <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
                <template #foot="{summary}">
                    <div class="pt-[80px]"></div>
                    <div class="max-w-[418px] mx-auto total-fixed-bg fixed left-1/2 -translate-x-1/2 bottom-0 w-full text-xs">
                        <div class="grid grid-cols-2 gap-1 px-4 py-2 shadow-[0px_0px_20px_2px_#00000024]">
                            <div class="flex flex-col bet-history-item">
                                <div class="font-bold title">{{ $t("bet_amount") }}</div>
                                <div class="font-bold text-bet-value value">{{ $fn(total_summary.bet_amount, 2) }}</div>
                            </div>
                            <div class="flex flex-col bet-history-item">
                                <div class="font-bold title">{{ $t("valid_bet") }}</div>
                                <div v-if="config.public.ENV !== 'production'" class="font-bold text-bet-value value">{{ $fn(total_summary.turnover, 2) }}</div>
                                <div v-else class="font-bold text-bet-value value">{{ $fn(total_summary.valid_bet_amount, 2) }}</div>
                            </div>
                            <div class="flex flex-col bet-history-item">
                                <div class="font-bold title">{{ $t("winnings") }}</div>
                                <div class="font-bold text-bet-value value">{{ $fn(total_summary.settle_amount, 2) }}</div>
                            </div>
                            <div class="flex flex-col bet-history-item">
                                <div class="font-bold title">{{ $t("profit_and_loss") }}</div>
                                <div class="font-bold text-bet-value value">{{ $fn(total_summary.winloss, 2) }}</div>
                            </div>
                        </div>
                    </div>
                </template>
            </RecordTemplate>
            <div id="betHistoryFooter"></div>
            <div id="betHistoryPagination" class="mt-4"></div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { t, locale } = useI18n()
const { isMobile } = useDevice()
const { $api, $toast, $categoryName, $fn } = useNuxtApp()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const typeEmpty = ref(false);
const providerEmpty = ref(false);

const pagePagination = ref(1)
const updateModelValue = (e) => {
    pagePagination.value = e;
}

const openedId = ref("");
const toggleOpen = (id) => {
    openedId.value == id ? openedId.value = "" : openedId.value = id;
}

const winLostAmt = (e) => {
    return $fn(Math.abs(parseFloat(e, 10)), 2)
}

const winLossSign = (e) => {
    return parseFloat(e) > 0 ? true : false
}

const columnList = ref(['game_code','game_provider','game_category','round_id','bet_amount','settle_amount','turnover','settle_time','winloss'])

const copyBtnRef = ref([])
const copyTicketId = async (copyText, idx) => {
    try {
        await window.navigator.clipboard.writeText(copyText)
        copyBtnRef.value[idx].classList.add('opacity-50')
        setTimeout(() => {
            copyBtnRef.value[idx].classList.remove('opacity-50')
        }, 1000)
    }
    catch(err) {
        console.log(err)
    }
}


const total_summary = ref({
    bet_amount: 0,
    turnover: 0,
    valid_bet_amount:0,
    settle_amount: 0,
    winloss: 0
});

const resetSummary = (e) => {
    total_summary.value = {
        bet_amount: 0,
        turnover: 0,
        valid_bet_amount:0,
        settle_amount: 0,
        winloss: 0
    }
}

const getSummary = (e) => {
    total_summary.value = e.data.total_summary
}

const router = useRouter()
const localePath = useLocalePath()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

// Category List
const menuStore = useMenuStore()
const category_list = computed(() => {
    if (menuStore.ready && menuStore.data.game_category) {
        let list = [{text: t('please_select'), value: ''}];
        for (const [key, value] of Object.entries(menuStore.data.game_category[locale.value])) {
            list.push({
                text: value.message,
                value: value.cat_id,
                type: value.type
            })
        }
        return list
    }
    return [{text: t('please_select'), value: ''}]
})

const category_id = ref('');

const category_type = computed(() => {
    return category_list.value.filter((f) => f.value == category_id.value)[0]?.type;
})

// Provider List
const provider_list = computed(() => {
    if(providerStore.ready && category_type.value) {
        let list = []

        for (const [key, value] of Object.entries(providerStore.data)) {
            let objLst = []
            if (key == category_type.value) {
                if (key == 'bingo') { // for bingo, dont push JILI and JOKER
                    objLst = value.filter(v => v.providerName.toUpperCase() != 'JILI' && v.providerName.toUpperCase() != 'JOKER') 
                }
                else {
                    objLst = value.map(i => ({
                        text: i.display_name,
                        value: i.id
                    }))
                }
            }
            list = [...list, ...objLst]
        }
        payload.value.provider_id = ''
        return [{text: t('please_select'), value: ''}, ...list]
    }
    payload.value.provider_id = ''
    return [{text: t('please_select'), value: ''}]
})

// Search Var
const showRecord = ref(false);

//provider list
const providerStore = useProviderStore()
const providers = computed(() => {
    if(providerStore.ready) {
        let list = []
        for (const [key, value] of Object.entries(providerStore.data)) {
            let objLst = []
            if (key == 'bingo') { // for bingo, dont push JILI and JOKER
                objLst = value.filter(v => v.providerName.toUpperCase() != 'JILI' && v.providerName.toUpperCase() != 'JOKER') 
            }
            else {
                objLst = value.map(i => ({
                    text: i.display_name,
                    value: i.id
                }))
            }
            list = [...list, ...objLst]
        }
        return [{text: t('please_select'), value: ''}, ...list]
    }
    return [{text: t('please_select'), value: ''}]
})

const filterStartDate = ref()
const filterEndDate = ref()

const dis = computed(() => {
    if(payload.value.provider_id != ''){
        providerEmpty.value = false;
    }

    if (category_id.value != '' && payload.value.provider_id != '') return { provider_id: false, date: false };
    if (category_id.value != '') {
        showRecord.value = false;
        typeEmpty.value = false;
        return { provider_id: false, date: true }
    };
    showRecord.value = false;
    return { 
        provider_id: true, date: true
    };
})

const handleDateChange = ({startDate, endDate}) => {
    filterStartDate.value = startDate
    filterEndDate.value = endDate
}

const filterKey = ref(1)
const payload = ref({
    provider_id: '',
    date_from: computed(() => filterStartDate.value),
    date_to: computed(() => filterEndDate.value)
})

let previousFilter = {
    provider_id: '',
    date_from: filterStartDate.value,
    date_to: filterEndDate.value
}

const filterHandler = ({startDate, endDate}) => {
    const currentFilter = {
        provider_id: payload.value.provider_id,
        date_from: startDate,
        date_to: endDate
    }

    if (category_id.value == ''){
        typeEmpty.value = true;
    }else{
        typeEmpty.value = false;
    }

    if (payload.value.provider_id == ''){
        providerEmpty.value = true;
    }else{
        providerEmpty.value = false;
    }

    let hasDifference = false
    if (currentFilter.provider_id != previousFilter.provider_id || currentFilter.date_from != previousFilter.date_from || currentFilter.date_to != previousFilter.date_to) {
        hasDifference = true
    }

    if (hasDifference) {
        filterStartDate.value = startDate
        filterEndDate.value = endDate
        previousFilter = {...currentFilter}
        if (showRecord.value) {
            filterKey.value++
            resetSummary()
        }
    }

    if (!showRecord.value && !providerEmpty.value && !typeEmpty.value) {
        showRecord.value = true;
        return;
    }
}
</script>

<style scoped>

.row-container > div:nth-child(odd) {
	background-color: var(--table-odd-bg);
}

.row-container > div:nth-child(even) {
	background-color: var(--table-even-bg);
}

::v-deep(.o-input.mobile-big), ::v-deep(.o-select-value-label) {
    font-size: 12px;
}
</style>