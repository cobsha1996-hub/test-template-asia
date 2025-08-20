<template>
    <div>
        <div v-if="!isMobile && initBefore" class="mb-[100px] md:mb-0">
            <RecordTable api="referral/referral-commission" :payload="payload" @data="handleData" containerClass="referral_table">
                <template #head>
                    <th class="text-left !p-2">{{ $t('comm_generate_date') }}</th>
                    <th class="text-left !p-2">{{ $t('comm_release_date') }}</th>
                    <th class="text-left !p-2">{{ $t(recordType == "deposit" ? 'direct_deposit' : recordType == 'win_loss' ? 'direct_win_loss' : 'direct_valid_bet') }}</th>
                    <th class="text-left !p-2">{{ $t(recordType == "deposit" ? 'team_deposit' : recordType == 'win_loss' ? 'team_win_loss' : config.public.MERCHANT != 'won66npr' ? 'team_valid_bet' : 'teamTurnover') }}</th>
                    <th class="text-left !p-2">{{ $t('total_commission') }}</th>
                </template>
                <template #body="{rows}">
                    <tr v-for="r in rows" :key="r.id">
                        <td>{{ r.comm_generate_date || '-' }}</td>
                        <td>{{ r.comm_release_date || '-' }}</td>
                        <td><span>{{userStore.data?.currency}}</span> &nbsp;{{ r.direct_valid_bet ? $fn(r.direct_valid_bet, 2) : '-' }} </td>
                        <td><span>{{userStore.data?.currency}}</span> &nbsp;{{ r.team_valid_bet ? $fn(r.team_valid_bet, 2) : '-' }}</td>
                        <td><span>{{userStore.data?.currency}}</span> &nbsp; {{ r.total_comm ? $fn(r.total_comm, 2) : '-' }}</td>
                    </tr>
                </template>
                <template #foot>
                    <tr>
                        <td><div class="!pl-4">{{ $t('total') }}</div></td>
                        <td colspan="1"><div><span class="opacity-0">-</span></div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ grandTotal.direct_valid_bet }}</div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ grandTotal.team_valid_bet }}</div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ grandTotal.total_comm }}</div></td>
                    </tr>
                </template>
            </RecordTable>
        </div>
        <div v-if="isMobile && initBefore" class="mb-[100px] md:mb-0">
            <MobileScrollTable api="referral/referral-commission" :payload="payload" @data="handleData" containerClass="referral_table">
                <template #head>
                    <th class="text-center !w-1/3 !p-2">{{ $t('date') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('username') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('amount') }}</th>
                </template>
                <template #body="{rows}">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-center">{{ r.comm_generate_date || '-' }}</td>
                        <td class="text-center">{{ r.username || '-' }}</td>
                        <td class="text-center">
                            <div @click="openModalDetails(r)" class="cursor-pointer underline"><span>{{userStore.data?.currency}}</span> &nbsp; {{ r.total_comm ? $fn(r.total_comm, 2) : '-' }}</div>
                        </td>
                    </tr>
                </template>
            </MobileScrollTable>
            <div class="total_table">
                <div class="total_table_content">
                    <div class="label">{{$t("total")}}</div>
                    <div class="text"><span>{{userStore.data?.currency}}</span> &nbsp; {{ grandTotal.total_comm }}</div>
                </div>
            </div>
        </div>

        <FullScreenOverlay :show="modalDetails" @close="modalDetails = false" :maxWidth="300">
            <div class="bg-modal p-[20px] rounded-[10px] w-full">
                <div class="font-bold text-md text-primary text-center">{{$t("details")}}</div>
                <div v-if="modalDetailsList">
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{$t("username")}}</div>
                        <div class="text-xs">{{ modalDetailsList.username || '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{$t("date_and_symbol_time")}}</div>
                        <div class="text-xs">{{ modalDetailsList.comm_generate_date || '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{$t(recordType == "deposit" ? 'direct_deposit' : 'direct_valid_bet')}}</div>
                        <div class="text-xs"><span>{{userStore.data?.currency}}</span> &nbsp; {{ modalDetailsList.direct_valid_bet ? $fn(modalDetailsList.direct_valid_bet, 2) : '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{$t(recordType == "deposit" ? 'team_deposit' : 'team_valid_bet')}}</div>
                        <div class="text-xs"><span>{{userStore.data?.currency}}</span> &nbsp; {{ modalDetailsList.team_valid_bet ? $fn(modalDetailsList.team_valid_bet, 2) : '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">
                            {{
                                config.public.MERCHANT == "8mbets" ||
                                config.public.MERCHANT == "dee99" ||
                                config.public.MERCHANT == "pikaclub" ||
                                config.public.MERCHANT == "cambo8" ||
                                config.public.MERCHANT == "66thb" ||
                                config.public.MERCHANT == "ng111" ||
                                config.public.MERCHANT == "jaya11" ||
                                config.public.MERCHANT == "mmyg77" ||
                                config.public.MERCHANT == "peso88" ||
                                config.public.MERCHANT == "goat77"
                                    ? $t("referral_commission")
                                    : $t("betting_rebate")
                            }}
                        </div>
                        <div class="text-xs"><span>{{userStore.data?.currency}}</span> &nbsp; {{ modalDetailsList.total_comm ? $fn(modalDetailsList.total_comm, 2) : '-' }}</div>
                    </div>
                </div>
                <div class="w-full flex items-center justify-center mt-5">
                    <button type="button" class="btn primary text-xs" @click="modalDetails = false">{{$t("close")}}</button>
                </div>
            </div>
        </FullScreenOverlay>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const props = defineProps({
    isShown: Boolean,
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
const recordType = inject('recordType')
// const recordType = ref('deposit')

const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        from_date: startDate.value,
        to_date: endDate.value,
        type: ['deposit', 'win_loss'].includes(recordType.value) ? recordType.value : undefined
    }
})


const total = ref({
    direct_valid_bet: 0,
    team_valid_bet: 0,
    total_comm: 0
})
const grandTotal = ref({
    direct_valid_bet: 0,
    team_valid_bet: 0,
    total_comm: 0 
})

const handleData = (data) => {
    if (data.status) {
        total.value = data.data.pageSummary
        grandTotal.value = data.data.totalSummary
    }
}

const modalDetails = ref(false);
const modalDetailsList = ref({});
const openModalDetails = (e) => {
    modalDetailsList.value = e;
    modalDetails.value = true;
}
</script>