<template>
    <div>
        <div v-if="initBefore" class="mb-[100px] md:mb-0 overflow-x-auto light-scrollbar-h">
            <div class="turnover-bonus-report  w-[750px] md:w-full">
                <div class="turnover-report-thead bg-primary-light rounded-tl-md rounded-tr-md py-3.5 grid grid-cols-12">
                    <div class="col-span-2 text-center text-xs sm:text-base font-semibold">{{ $t('date') }}</div>
                    <div class="col-span-2 text-center text-xs sm:text-base font-semibold">{{ $t('downlines') }}</div>
                    <div class="col-span-2 text-center text-xs sm:text-base font-semibold">{{ $t('teamTurnover') }}</div>
                    <div class="col-span-2 text-center text-xs sm:text-base font-semibold">{{ $t('shares') }}</div>
                    <div class="col-span-2 text-center text-xs sm:text-base font-semibold">{{ $t('bonus_amount') }}</div>
                    <div class="col-span-2 text-center text-xs sm:text-base font-semibold">{{ $t('status') }}</div>
                </div>
                <div v-if="!loader && rows.length > 0" class="turnover-report-body">
                    <div v-for="(r, i) in rows" :key="i" class="turnover-body">
                        <div @click="toggleTable(i)" class="content grid grid-cols-12 items-center py-3 cursor-pointer">
                            <div class="col-span-2 pl-3 xl:px-3 text-xs xl:text-sm flex justify-center w-full gap-3 xl:gap-5 items-center">
                                <div :class="{ 'rotate-180' : tableShow == i}" class="icon-dropdown text-base sm:text-sm"></div>
                                <p>{{ r.created_at || '-' }}</p>
                            </div>
                            <div class="col-span-2 text-center px-3 text-xs xl:text-sm">{{ r.username || '-' }}</div>
                            <div class="col-span-2 text-center px-3 text-xs xl:text-sm">{{ $fn(r.list?.total_turnover_amount,2) || '-'}}</div>
                            <div class="col-span-2 text-center px-3 text-xs xl:text-sm">{{ r.shares || '-' }}</div>
                            <div class="col-span-2 text-center px-3 text-xs xl:text-sm" :class="r.list?.total_payable_amount > 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(r.list?.total_payable_amount, 2) || '-'}}</div>
                            <div class="col-span-2 text-center px-3 text-xs xl:text-sm agent-td-status">
                                <span v-if="r.status == '0'" class="pending rounded-full px-3 py-1.5">{{ $t('pending') }}</span>
                                <span v-if="r.status == '1'" class="approved rounded-full px-3 py-1.5">{{ $t('approved') }}</span>
                                <span v-if="r.status == '2'" class="rejected rounded-full px-3 py-1.5">{{ $t('rejected') }}</span>
                                <span v-if="r.status == '3'" class="inprogress rounded-full px-3 py-1.5">{{ $t('in_progress') }}</span>
                            </div>
                        </div>
                        <div v-if="tableShow == i" class="report-body-content py-2">
                            <div class="thead grid grid-cols-5 grid-flow-row">
                                <div class="px-5 py-2 text-xs sm:text-base grid place-content-center h-full leading-4 sm:leading-5 font-semibold border-r-2 report-tab-border-r">{{ $t('all_categories') }}</div>
                                <div class="px-5 py-2 text-xs sm:text-base grid place-content-center h-full leading-4 sm:leading-5 font-semibold border-r-2 report-tab-border-r">{{ $t('total_company_turnover') }}</div>
                                <div class="px-5 py-2 text-xs sm:text-base grid place-content-center h-full leading-4 sm:leading-5 font-semibold border-r-2 report-tab-border-r">{{ $t('total_company_w_l') }}</div>
                                <div class="px-5 py-2 text-xs sm:text-base grid place-content-center h-full leading-4 sm:leading-5 font-semibold border-r-2 report-tab-border-r">{{ $t('teamTurnover') }}</div>
                                <div class="px-5 py-2 text-xs sm:text-base grid place-content-center h-full leading-4 sm:leading-5 font-semibold">{{ $t('agent_bonus') }}</div>
                            </div>
                            <div class="tbody">
                                <div v-for="e in r?.details" :key="e.id" class="grid grid-cols-5 grid-flow-row py-4 sm:py-5 border-b border-b-[--line] last:border-b-0">
                                    <div class="text-xs sm:text-base px-5 capitalize">{{ $t(e.category) || '-' }}</div>
                                    <div class="text-xs sm:text-base px-5">{{ $fn(e.company_turnover,2) || '-' }}</div>
                                    <div class="text-xs sm:text-base px-5">{{ $fn(e.company_win_loss,2) || '-' }}</div>
                                    <div class="text-xs sm:text-base px-5">{{ $fn(e.turnover_amount,2) || '-' }}</div>
                                    <div class="text-xs sm:text-base px-5">{{ $fn(e.bonus_amount,2) || '-' }}</div>
                                </div>
                            </div>
                            <div class="tfoot bg-primary-light grid grid-cols-5 grid-flow-row">
                                <div class="px-5 py-4 text-xs sm:text-base font-semibold border-r report-tab-border-r">{{ $t('total') }}:</div>
                                <div class="px-5 py-4 text-xs sm:text-base font-semibold border-r report-tab-border-r">{{ $fn(r.list?.total_company_turnover,2) }}</div>
                                <div class="px-5 py-4 text-xs sm:text-base font-semibold border-r report-tab-border-r">{{ $fn(r.list?.total_company_win_loss,2) }}</div>
                                <div class="px-5 py-4 text-xs sm:text-base font-semibold border-r report-tab-border-r">{{ $fn(r.list?.total_turnover_amount,2) }}</div>
                                <div class="px-5 py-4 text-xs sm:text-base font-semibold">{{ $fn(r.list?.total_payable_amount,2) }}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="loader" class="turnover-report-body">
                    <div v-for="i in 4" class="turnover-body">
                        <div class="skeleton content w-full h-8 my-2"></div>
                    </div>
                </div>
                <div v-if="!loader && rows.length == 0" class="text-center py-3">{{ $t('no_record') }}</div>
            </div>
            <div v-if="!isMobile" class="turnover-total py-2.5 grid grid-cols-12 mt-8 mb-3">
                <div class="col-span-2 pl-5 xl:pl-10 pr-5 font-semibold text-sm xl:text-base">{{ $t('total_bonus') }}:</div>
                <div class="col-span-2 px-5"><span class="opacity-0">-</span></div>
                <div class="col-span-2 px-5"><span class="opacity-0">-</span></div>
                <div class="col-span-2 px-5"><span class="opacity-0">-</span></div>
                <div class="col-span-2 px-5 text-center font-semibold text-sm xl:text-base"><span>{{ $fn(grandTotal?.total_bonus,2) || '-' }}</span></div>
                <div class="col-span-2 px-5"><span class="opacity-0">-</span></div>
            </div>
            <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems"/>
        </div>
        <div v-if="isMobile && initBefore" class="total_table !px-3 !py-3">
            <div class="total_table_content">
                <div class="label">{{$t("total_bonus")}}:</div>
                <div class="text"><span>{{ $fn(grandTotal?.total_bonus,2) || '-' }}</span></div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const { $api, $toast } = useNuxtApp()
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }
}, {immediate: true})

const userStore = useUserStore()
const startDate = inject('startDate')
const endDate = inject('endDate')
const reportType = inject('reportType')

const payload = {
    type: reportType.value,
    currency: userStore.data?.currency,
    start_date: startDate.value,
    end_date: endDate.value,
}

const loader = ref(false)

const totalPages = ref(0)
const totalItems = ref(0)
const grandTotal = ref()
const turnoverHandler = async (id) => {
    loader.value = true
    const res = await $api('referral/get-agent-bonus-report', {  page: page.value, ...payload })
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    let itemList = []
    if (res?.is_v3) {
        itemList = res.data
        const currentPage = parseInt(res.pagination.current_page)
        totalPages.value = res.pagination.last_page
        totalItems.value = res.pagination.total
        pages.value[currentPage - 1] = itemList
        grandTotal.value = res.totalSummary
        loader.value = false
    } else {
        itemList = res.data.item
        const currentPage = parseInt(res.data.pagination.current)
        totalPages.value = res.data.pagination.pageCount
        totalItems.value = res.data.pagination.totalItemCount
        pages.value[currentPage - 1] = itemList
        grandTotal.value = res.data.totalSummary
        loader.value = false
    }
}

onMounted(() => {
    if(props.isShown) {
        turnoverHandler()
    }
})

/* pagination and items */
const pages = ref([])
const page = ref(1)
watch(page, (n) => {
	if (!pages.value[page.value - 1]) {
		turnoverHandler()
	}
})

const rows = computed(() => {
	if (pages.value[page.value - 1]) {
		return pages.value[page.value - 1]
	}
	return []
})

const tableShow = ref(null)

const toggleTable = async (id) => {
    if (tableShow.value == id) {
        tableShow.value = null;
        return;
    }
    tableShow.value = id
}
</script>