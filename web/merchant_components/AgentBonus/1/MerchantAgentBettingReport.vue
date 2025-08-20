<template>
    <div v-if="initBefore" class="mb-[100px] md:mb-0">
        <RecordTable api="referral/get-agent-bonus-report" :payload="payload" @data="handleData" containerClass="referral_table">
            <template #head>
                <th class="text-left !p-2 min-w-[100px]">{{ $t('start_date') }}</th>
                <th class="text-left !p-2 min-w-[100px]">{{ $t('end_date') }}</th>
                <th class="text-left !p-2">{{ $t('packages') }}</th>
                <th class="text-left !p-2">{{ $t('locked_balance') }}</th>
                <th class="text-left !p-2">{{ $t('team_w_l') }}</th>
                <th class="text-left !p-2">{{ $t('expenses') }}</th>
                <th class="text-left !p-2">{{ $t('bonus_amount') }}</th>
                <th class="text-left !p-2">{{ $t('status') }}</th>
            </template>
            <template #body="{rows}">
                <tr v-for="r in rows" :key="r.id">
                    <td>{{ r.created_at || '-' }}</td>
                    <td>{{ r.exp_date || '-' }}</td>
                    <td>{{ r.ratio || '-'}}</td>
                    <td>{{ $fn(r.lock_balance,2) || '-'}}</td>
                    <td>
                        <div @click="agentModalHandler(r.setting_id,r.created_at,r.exp_date,'winloss')" :class="r.winloss > 0 ? 'text-[--status-green] border-b-[--status-green]' : 'text-[--status-red] border-b-[--status-red]'" class="border-b inline-block cursor-pointer">{{ $fn(r.winloss,2) || '-' }}</div>
                    </td>
                    <td>
                        <div @click="agentModalHandler(r.setting_id,r.created_at,r.exp_date,'expenses')" :class="r.expenses > 0 ? 'text-[--status-green] border-b-[--status-green]' : 'text-[--status-red] border-b-[--status-red]'" class="border-b inline-block cursor-pointer">{{ $fn(r.expenses,2) || '-' }}</div>
                    </td>
                    <td :class="r.bonus_amount > 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ r.bonus_amount == 0 ? '-' : $fn(r.bonus_amount) }}</td>
                    <td class="agent-td-status">
                        <span v-if="r.status == '0'" class="pending rounded-full px-3 py-1.5">{{ $t('pending') }}</span>
                        <span v-if="r.status == '1'" class="approved rounded-full px-3 py-1.5">{{ $t('approved') }}</span>
                        <span v-if="r.status == '2'" class="rejected rounded-full px-3 py-1.5">{{ $t('rejected') }}</span>
                        <span v-if="r.status == '3'" class="inprogress rounded-full px-3 py-1.5">{{ $t('in_progress') }}</span>
                    </td>
                </tr>
            </template>
            <template v-if="!isMobile" #foot>
                <tr>
                    <td><div class="!pl-4">{{ $t('total_bonus') }}:</div></td>
                    <td><div><span class="opacity-0">-</span></div></td>
                    <td><div><span class="opacity-0">-</span></div></td>
                    <td><div><span class="opacity-0">-</span></div></td>
                    <td><div><span class="opacity-0">-</span></div></td>
                    <td><div><span class="opacity-0">-</span></div></td>
                    <td><div><span>{{ $fn(grandTotal?.bonus_amount,2) || '-' }}</span></div></td>
                    <td><div><span class="opacity-0">-</span></div></td>
                </tr>
            </template>
        </RecordTable>
    </div>
    <div v-if="isMobile && initBefore" class="total_table !px-4 !py-3">
        <div class="total_table_content">
            <div class="label">{{$t("total_bonus")}}:</div>
            <div class="text"><span>{{ $fn(grandTotal?.bonus_amount,2) || '-' }}</span></div>
        </div>
    </div>
    <FullScreenOverlay :show="modalDetails" @close="modalDetails = false" classes="px-2" :maxWidth="775">
        <div class="bg-modal rounded-[10px] w-full relative">
            <div class="font-bold text-black bg-primary rounded-tl-[10px] rounded-tr-[10px] py-3 text-center">{{$t(modalName == 'winloss' ? 'team_win_loss' : 'expenses')}}</div>
            <button @click="modalDetails = false" class="absolute top-[16px] right-6">
                <svg class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="#000"></path></svg>
            </button>
            <div class="overflow-x-auto light-scrollbar-h referral_table p-4 sm:px-8 sm:py-6">
                <table class="user-table">
                    <thead class="bg-primary-light">
                        <tr>
                            <th class="text-left min-w-[100px]">{{ $t('date') }}</th>
                            <th class="text-left">{{ $t('direct_downlines') }}</th>
                            <th class="text-left">{{ $t(modalName == 'winloss' ? 'win_loss' : 'rebate') }}</th>
                        </tr>
                    </thead>
                    <tbody v-if="!loader && agentBettingBonus.length > 0" class="relative">
                        <tr v-for="r in agentBettingBonus" :key="r.id">
                            <td>{{ r.date || '-' }}</td>
                            <td>{{ r.downline || '-' }}</td>
                            <td v-if="modalName == 'winloss'" :class="r.winloss > 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(r.winloss) || '-' }}</td>
                            <td v-else :class="r.expenses > 0 ? 'text-[--status-green]' : 'text-[--status-red]'">{{ $fn(r.expenses) || '-' }}</td>
                        </tr>
                    </tbody>
                    <tbody v-if="loader">
                        <tr v-for="i in 4">
                            <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                        </tr>
                    </tbody>
                    <tbody v-if="!loader && agentBettingBonus.length == 0">
                        <tr>
                            <td colspan="100" class="text-center">
                                {{ $t('no_record') }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </FullScreenOverlay>
</template>

<script setup>
const { isMobile } = useDevice();
const { $api, $toast } = useNuxtApp()
const { $fds } = useNuxtApp()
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

const payload = computed(() => {
    return {
        type: reportType.value,
        currency: userStore.data?.currency,
        start_date: startDate.value,
        end_date: endDate.value
    }
})

const modalName = ref()
const modalDetails = ref(false);
const agentBettingBonus = ref([])
const agentBettingBonusTotal = ref()
const loader = ref(false)
const agentModalHandler = async (setting_id,created_at,exp_date,display) => {
    loader.value = true
    modalName.value = display
    const res = await $api('referral/get-agent-bonus-report-details', { id: setting_id, display: modalName.value, type: reportType.value, start_date: created_at, end_date: exp_date, page: 1 })
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    agentBettingBonus.value = res.data.item
    agentBettingBonusTotal.value = res.data.totalSummary
    modalDetails.value = res.status
    loader.value = false
}

const grandTotal = ref()

const handleData = (data) => {
    if (data.status) {
        grandTotal.value = data.data.totalSummary
    }
}
</script>