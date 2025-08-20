<template>
    <div>
        <MobileQuickNav :title="title" @back="onBack">
            <button v-if="!isFilter" @click="isFilter = true" class="btn !p-0 quick-nav-statement btn-size-32">
                <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-search"></i>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="19.686" height="19.692" viewBox="0 0 19.686 19.692"><path d="m19.515 18.69-4.782-4.771a8.4 8.4 0 1 0-.829.827l4.782 4.772a.594.594 0 0 0 .415.174.575.575 0 0 0 .415-.174.588.588 0 0 0 0-.827ZM1.187 8.429a7.212 7.212 0 1 1 7.212 7.2 7.212 7.212 0 0 1-7.212-7.2Zm0 0" fill="currentColor"/></svg>
            </button>
            <button v-else @click="isFilter = false" class="btn !p-0 quick-nav-statement btn-size-32">
                <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-close"></i>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><g><path d="M15 1.179 13.821 0 7.5 6.322 1.179 0 0 1.179 6.321 7.5 0 13.821 1.179 15 7.5 8.679 13.821 15 15 13.821 8.679 7.5Z" fill="currentColor"/></g></svg>
            </button>
        </MobileQuickNav>
        <div class="overflow-hidden max-h-0" :class="{'max-h-[500px]': isFilter}" style="transition: max-height 0.3s;">
            <div class="p-4 md:p-0 md:mt-6">
                <div v-if="isReward" class="text-sm mb-6">
                    <div class="text-xs mb-2">{{ $t('category') }}</div>
                    <div>
                        <Select select-class="mobile-big" v-model="rewardCategory" :options="rewardCategories" />
                    </div> 
                </div>
                <div v-else-if="isCreditTransfer" class="text-sm mb-6">
                    <div class="text-xs mb-2">{{ $t('type') }}</div>
                    <div>
                        <Select select-class="mobile-big" v-model="creditTransferType" :options="creditTransferTypes" />
                    </div> 
                </div>
                <DateFilter :hidePresets="hidePresets" @change="handleDateChange"  @filter="filterHandler" />
            </div>
        </div>
        <div v-if="dateRangeReady">
            <div class="p-4" v-if="summary">
                <div class="summary_box">
                    <div class="flex items-center justify-between px-3 pt-3">
                        <div class="text-xs">{{ $t('date') }}</div>
                        <div class="text-sm" @click="isFilter=true">{{ $t('date_range_desc', {start_date: filteredStartDate, end_date: filteredEndDate})}}</div>
                    </div>
                    <hr class="my-3">
                    <div class="flex items-center justify-between px-3 pb-3">
                        <div class="text-xs">{{ $t('total') }}</div>
                        <div class="text-sm">{{ $fn(total, 2) }}</div>
                    </div>
                </div>
            </div>
            <div class="px-4">
                <div v-if="gettingList">
                    <div v-for="i in 4" class="skeleton h-5 rounded w-full mb-3"></div>
                </div>
                <div v-if="!gettingList && list.length > 0">
                    <slot name="list" :list="list"></slot>
                </div>
                <div v-if="!gettingList && list.length == 0">
                    <div class="text-center text-sm py-6">{{ $t('no_record') }}</div>
                </div>
            </div>
            <div v-if="!gettingList && list.length > 0" class="px-4">
                <Pagination v-model="page" :totalPages="totalPages" />
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    title: {
        type: String,
        required: true
    },
    apiUrl: {
        type: String,
        required: true
    },
    summary: Boolean,
    hidePresets: Boolean,
    modifier2: Function,
    modifier3: Function,
    isReward: {
        type: Boolean,
        default: false
    },
    isCreditTransfer: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['back', 'data'])
const onBack = () => {
    emit('back', {
        startDate: filteredStartDate.value,
        endDate: filteredEndDate.value
    })
}

const isFilter = ref(false)

const filteredStartDate = ref('')
const filteredEndDate = ref('')

const dateRangeReady = ref(false)
watch(dateRangeReady, (isReady) => {
    if (isReady) {
        getList()
    }
})

// this will be triggered when DateFilter component is mounted
const handleDateChange = ({startDate, endDate}) => {
    filteredStartDate.value = startDate
    filteredEndDate.value = endDate
    nextTick(() => { // nextTick to prevent hydration mismatch
        if (!dateRangeReady.value) {
            dateRangeReady.value = true
        }
    })
}

const { t } = useI18n()
const rewardCategories = [{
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
    }/* , {
        text: t('angpow'),
        value: 'angpow'
} */]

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

// const rewardCategory = ref('daily')
const rewardCategory = inject('rewardCategory')
const creditTransferType = inject('creditTransferType')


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
    if (props.isReward && !hasDifference && currentFilter.rewardCategory != previousFilter.rewardCategory) {
        hasDifference = true
    }

    if (props.isCreditTransfer && !hasDifference && currentFilter.creditTransferType != previousFilter.creditTransferType) {
        hasDifference = true
    }
    
    if (hasDifference) {
        filteredStartDate.value = startDate
        filteredEndDate.value = endDate
        previousFilter = {...currentFilter}
        page.value = 1
        getList()
    }
}

const {$api, $toast} = useNuxtApp()
const userStore = useUserStore()
const body = ref([])

const list = ref([])
const totalPages = ref(0)
const total = ref(0)
const gettingList = ref(false)
const page = ref(1)
const getList = async() => {
    if (gettingList.value) return
    gettingList.value = true

    let params = {
        currency: userStore.data?.currency,
        date_from: filteredStartDate.value,
        date_to: filteredEndDate.value,
        page: page.value
    }

    if (props.isReward) {
        params = {
            currency: userStore.data?.currency,
            start_date: filteredStartDate.value,
            end_date: filteredEndDate.value,
            category: rewardCategory.value,
            page: page.value
        }
    }

    if (props.isCreditTransfer) {
        params = {
            currency: userStore.data?.currency,
            date_from: filteredStartDate.value,
            date_to: filteredEndDate.value,
            trans_type: creditTransferType.value,
            uid: userStore.data.uid,
            page: page.value
        }
    }

    const res = await $api(props.apiUrl, params)
    gettingList.value = false
    if (!res.status) {
        emit('data', res)
        $toast(false, res.msg)
        return
    }
    if (res?.is_v3) {
        if (props.modifier3) { // 6011
            let pageBody = []
            pageBody = props.modifier3(res)
            list.value = pageBody;
        }
        else if (!props.isReward) {
            list.value = res.data
            if ('total' in res) {
                total.value = res.total
            }
            totalPages.value = res.pagination.last_page
        }
        else  {
            let newList = []
            body.value = res.data.body;
    
            if (props.modifier2) {    
                let pageBody = []
                body.value.forEach(entry2 => {
                    pageBody.push(props.modifier2(entry2))
                })
                body.value = pageBody;
            }
    
            body.value.forEach(bodyEntry => {
                let newEntry = []
                for (let bodyEntryIndex = 0; bodyEntryIndex < bodyEntry.length; bodyEntryIndex++) {
                    newEntry.push([res.data.headers[bodyEntryIndex], bodyEntry[bodyEntryIndex]])
                }
                newList.push(newEntry)
            })
            list.value = newList
        }
    } else {
        if (props.modifier3) { // 6011
            let pageBody = []
            pageBody = props.modifier3(res)
            list.value = pageBody;
        }
        else if (!props.isReward) {
            list.value = res.data.item
            if ('total' in res.data) {
                total.value = res.data.total
            }
            totalPages.value = res.data.pagination.pageCount
        }
        else  {
            let newList = []
            body.value = res.data.body;
    
            if (props.modifier2) {    
                let pageBody = []
                body.value.forEach(entry2 => {
                    pageBody.push(props.modifier2(entry2))
                })
                body.value = pageBody;
            }
    
            body.value.forEach(bodyEntry => {
                let newEntry = []
                for (let bodyEntryIndex = 0; bodyEntryIndex < bodyEntry.length; bodyEntryIndex++) {
                    newEntry.push([res.data.headers[bodyEntryIndex], bodyEntry[bodyEntryIndex]])
                }
                newList.push(newEntry)
            })
            list.value = newList
        }
    }
    emit('data', res)
}

watch(page, (n) => {
    getList()
})
</script>