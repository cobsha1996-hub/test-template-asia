<template>
    <div v-if="initBefore" class="mb-[100px] md:mb-0 overflow-x-auto light-scrollbar-h">
        <div class="turnover-bonus-report winloss-bonus-report w-[750px] md:w-full">
            <div class="turnover-report-thead bg-primary-light rounded-tl-md rounded-tr-md py-3.5 grid grid-flow-row grid-cols-5">
                <div class="text-center text-xs sm:text-base font-semibold">{{ $t('date') }}</div>
                <div class="text-center text-xs sm:text-base font-semibold">{{ $t('team_w_l') }}</div>
                <div class="text-center text-xs sm:text-base font-semibold">{{ $t('payout') }}</div>
                <div class="text-center text-xs sm:text-base font-semibold">{{ $t('bonus_amount') }}</div>
                <div class="text-center text-xs sm:text-base font-semibold">{{ $t('status') }}</div>
            </div>
            <div v-if="!loader && rows.length > 0" class="turnover-report-body">
                <div v-for="(r, i) in rows" :key="i" class="turnover-body">
                    <div class="content grid grid-flow-row grid-cols-5 items-center py-3 cursor-pointer">
                        <div @click="toggleTable(i)" class="pl-3 xl:px-3 text-xs xl:text-sm flex justify-center w-full gap-3 xl:gap-5 items-center">
                            <div :class="{ 'rotate-180' : tableShow == i}" class="icon-dropdown text-base sm:text-sm"></div>
                            <p>{{ r.date || '-' }}</p>
                        </div>
                        <div class="text-center px-3 text-xs xl:text-sm">
                            <div @click="winLossHandler(r.date)" :class="r.winloss > 0 ? 'text-[--status-green] border-b-[--status-green]' : 'text-[--status-red] border-b-[--status-red]'" class="border-b inline-block cursor-pointer">{{ $fn(r.winloss,2) || '-' }}</div>
                        </div>
                        <div class="text-center px-3 text-xs xl:text-sm">{{ r.payout == 0 ? '-' : $fn(r.payout,2) }}</div>
                        <div class="text-center px-3 text-xs xl:text-sm">{{ r.bonus_amount == 0 ? '-' : $fn(r.bonus_amount,2) }}</div>
                        <div class="text-center px-3 text-xs xl:text-sm agent-td-status">
                            <span v-if="r.status == '0'" class="pending rounded-full px-3 py-1.5">{{ $t('pending') }}</span>
                            <span v-if="r.status == '1'" class="approved rounded-full px-3 py-1.5">{{ $t('approved') }}</span>
                            <span v-if="r.status == '2'" class="rejected rounded-full px-3 py-1.5">{{ $t('rejected') }}</span>
                            <span v-if="r.status == '3'" class="inprogress rounded-full px-3 py-1.5">{{ $t('in_progress') }}</span>
                        </div>
                    </div>
                    <div v-if="tableShow == i" class="winloss-body-content">
                        <div class="flex gap-2 items-center py-3 xl:pl-4">
                            <p class="text-sm lg:text-base">{{ $t('tier') }}</p>
                            <Tooltip questionIcon direction="topright" :width="200">
                                <p class="text-[11px] leading-4">{{ $t('tier_tooltip_content') }}</p>
                            </Tooltip>
                        </div>
                        <div class="grid grid-flow-row grid-cols-5">
                            <div class="tier-content text-center">
                                <div class="text-start px-4 py-2 min-h-[55px] grid place-content-center justify-start text-xs xl:text-sm font-semibold border">{{ $t('range_team_win_loss') }}</div>
                                <div class="text-start px-4 py-4 text-xs xl:text-sm font-semibold border-b border-r">{{ $t('loss_payout') }}</div>
                                <div class="text-start px-4 py-4 text-xs xl:text-sm font-semibold border-b border-r">{{ $t('win_payout') }}</div>
                            </div>
                            <div v-for="e in r?.bonus_rate_list" :key="e.id" class="tier-content text-center">
                                <div class="px-3 py-4 text-xs xl:text-sm border border-l-0">≤ {{ e.range }}</div>
                                <div class="px-3 py-4 text-xs xl:text-sm border-b border-r">{{ e.lose_payout }}</div>
                                <div class="px-3 py-4 text-xs xl:text-sm border-b border-r">{{ e.win_payout }}</div>
                            </div>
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
            <div v-if="!isMobile" class="turnover-total py-2.5 grid grid-flow-row grid-cols-5 mt-8 mb-3">
                <div class="pl-5 xl:pl-10 pr-5 font-semibold text-sm xl:text-base">{{ $t('total_bonus') }}:</div>
                <div class="px-5"><span class="opacity-0">-</span></div>
                <div class="px-5"><span class="opacity-0">-</span></div>
                <div class="px-5 text-center font-semibold text-sm xl:text-base"><span>{{ $fn(grandTotal?.bonus_amount,2) || '-' }}</span></div>
                <div class="px-5"><span class="opacity-0">-</span></div>
            </div>
        </div>
        <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems"/>
    </div>
    <div v-if="isMobile && initBefore" class="total_table !px-3 !py-3">
        <div class="total_table_content">
            <div class="label">{{$t("total_bonus")}}:</div>
            <div class="text"><span>{{ $fn(grandTotal?.bonus_amount,2) || '-' }}</span></div>
        </div>
    </div>
    <FullScreenOverlay :show="modalDetails" @close="modalDetails = false" classes="px-2" :maxWidth="775">
        <div class="bg-modal rounded-[10px] w-full relative">
            <div class="font-bold text-black bg-primary rounded-tl-[10px] rounded-tr-[10px] py-3 text-center">{{$t("team_win_loss")}}</div>
            <button @click="modalDetails = false" class="absolute top-[16px] right-6">
                <svg class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="#000"></path></svg>
            </button>
            <div class="overflow-x-auto light-scrollbar-h referral_table p-4 sm:px-8 sm:py-6">
                <table class="user-table">
                    <thead class="bg-primary-light">
                        <tr>
                            <th class="text-left min-w-[100px]">{{ $t('date') }}</th>
                            <th class="text-left">{{ $t('direct_downlines') }}</th>
                            <th class="text-left">{{ $t('w_l') }}</th>
                        </tr>
                    </thead>
                    <tbody v-if="!loading && winLoss.length > 0" class="relative">
                        <tr v-for="r in winLoss" :key="r.id">
                            <td>{{ $fds(r.date) || '-' }}</td>
                            <td>{{ r.downlines || '-' }}</td>
                            <td :class="r.winloss > 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(r.winloss,2) || '-' }}</td>
                        </tr>
                    </tbody>
                    <tbody v-if="loading">
                        <tr v-for="i in 4">
                            <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                        </tr>
                    </tbody>
                    <tbody v-if="!loading && winLoss.length == 0">
                        <tr>
                            <td colspan="100" class="text-center">
                                {{ $t('no_record') }}
                            </td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td><div class="!pl-4">{{ $t('total') }}:</div></td>
                            <td><div><span class="opacity-0">-</span></div></td>
                            <td><div><span>{{ $fn(winLossTotal?.winloss,2) || '-' }}</span></div></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    </FullScreenOverlay>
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
const winlossHandler = async (id) => {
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
        winlossHandler()
    }
})

/* pagination and items */
const pages = ref([])
const page = ref(1)
watch(page, (n) => {
	if (!pages.value[page.value - 1]) {
		winlossHandler()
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

const modalDetails = ref(false);
const winLoss = ref([])
const winLossTotal = ref()
const loading = ref(false)
const winLossHandler = async (id) => {
    loading.value = true
    const res = await $api('referral/get-agent-bonus-report-details', { date: id, type: reportType.value, start_date: startDate.value, end_date: endDate.value, page: 1 })
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    winLoss.value = res.data.item
    winLossTotal.value = res.data.totalSummary
    modalDetails.value = res.status
    loading.value = false
}
</script>