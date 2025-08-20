<template>
    <div v-if="initBefore" class="mb-[100px] md:mb-0">
        <div class="overflow-x-auto light-scrollbar-h referral_table">
            <table class="user-table">
                <thead class="bg-primary-light">
                    <tr>
                        <th class="text-left !p-2 min-w-[100px]">{{ $t('start_date') }}</th>
                        <th class="text-left !p-2 min-w-[100px]">{{ $t('end_date') }}</th>
                        <th class="text-left !p-2">{{ $t('packages') }}</th>
                        <th class="text-left !p-2">{{ $t('locked_balance') }}</th>
                        <th class="text-left !p-2">{{ $t('team_w_l') }}</th>
                        <th class="text-left !p-2">{{ $t('expenses') }}</th>
                        <th class="text-left !p-2">{{ $t('bonus_amount') }}</th>
                        <th class="text-left !p-2">{{ $t('status') }}</th>
                    </tr>
                </thead>
                <tbody v-if="sharedData?.bonusItemData.length > 0" class="relative">
                    <tr v-for="r in sharedData?.bonusItemData" :key="r.id">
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
                        <td :class="r.bonus_amount > 0 ? 'text-[--status-green]' : r.bonus_amount == 0 ? 'text-black text-center' : 'text-[--status-red]'">{{ r.bonus_amount == 0 ? '-' : $fn(r.bonus_amount,2) }}</td>
                        <td class="agent-td-status">
                            <span v-if="r.status == '0'" class="pending rounded-full px-3 py-1.5">{{ $t('pending') }}</span>
                            <span v-if="r.status == '1'" class="approved rounded-full px-3 py-1.5">{{ $t('approved') }}</span>
                            <span v-if="r.status == '2'" class="rejected rounded-full px-3 py-1.5">{{ $t('rejected') }}</span>
                            <span v-if="r.status == '3'" class="inprogress rounded-full px-3 py-1.5">{{ $t('in_progress') }}</span>
                        </td>
                    </tr>
                </tbody>
                <tbody v-if="sharedData?.loader">
                    <tr v-for="i in 4">
                        <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                    </tr>
                </tbody>
                <tbody v-if="!sharedData?.loader && sharedData?.bonusItemData.length == 0">
                    <tr>
                        <td colspan="100" class="text-center">
                            {{ $t('no_record') }}
                        </td>
                    </tr>
                </tbody>
            </table>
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

const sharedData = inject('sharedData');

const modalName = ref()
const modalDetails = ref(false);
const agentBettingBonus = ref([])
const loader = ref(false)
const agentModalHandler = async (setting_id,created_at,exp_date,display) => {
    loader.value = true
    modalName.value = display
    const res = await $api('referral/get-agent-bonus-report-details', { id: setting_id, display: modalName.value, type: 'agent_betting_bonus_report', start_date: created_at, end_date: exp_date, page: 1 })
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    agentBettingBonus.value = res.data.item
    modalDetails.value = res.status
    loader.value = false
}
</script>