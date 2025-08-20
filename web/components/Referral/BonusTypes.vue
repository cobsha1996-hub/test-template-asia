<template>
    <div>
        <div v-if="!isMobile && initBefore" class="mb-[100px] md:mb-0">
            <BonusRecordTable api="referral/referral-bonus" :payload="payload" dataPath="data.referree_list"
                @data="handleData" containerClass="referral_table">
                <template #head>
                    <th class="text-left !p-2">{{ $t('date') }}</th>
                    <th class="text-left !p-2">{{ $t('username') }}</th>
                    <th class="text-left !p-2">{{ $t('downline_level') }}</th>
                    <th class="text-left !p-2">{{ $t('comission_percentage') }}</th>
                    <th class="text-left !p-2">{{ $t('comission_amount') }}</th>

                </template>
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td>{{ r.date || '-' }}</td>
                        <td>{{ r.username || '-' }}</td>
                        <td>{{ r.level || '-' }}</td>
                        <td>{{ r.commission_percentage || '-' }}</td>
                        <td> <span>{{ userStore.data?.currency }}</span> &nbsp;{{ $fn(r.commission, 2) || '-' }}</td>
                    </tr>
                </template>
                <template #foot>
                    <tr>
                        <td>
                            <div class="!pl-4 text-center">{{ $t('total') }}</div>
                        </td>
                        <td>
                            <div><span></span> &nbsp;
                            </div>
                        </td>
                        <td>
                            <div><span></span> &nbsp;
                            </div>
                        </td>
                        <td>
                            <div><span></span> &nbsp;
                            </div>
                        </td>
                        <td>
                            <div>
                                <span>{{ userStore.data?.currency }}</span>
                                <span></span> {{ $fn(grandTotal.comission, 2) || '-' }}
                            </div>
                        </td>

                    </tr>
                </template>
            </BonusRecordTable>
        </div>
        <div v-if="displayNewTotal">
            <BonusMobileScrollTable api="referral/referral-bonus" :payload="payload" :useCardLayout="true" @data="handleData">
                <template #body="{ rows }">
                    <div v-for="(r, index) in rows" :key="r.id" :class="[
                        'p-3 mb-3 text-sm text-white flex flex-col gap-1 rounded',
                        index % 2 == 0 ? 'bonus-dark' : 'bonus-light'
                    ]">
                         <td class="text-left">
                            <div class="text-[12px] pt-1">{{ $t("username") }}</div>
                            <div class="text-[16px]"><b>{{ r.username }}</b></div>
                        </td>
                        <div class="flex justify-between mb-1 pt-2">
                            <span class="text-xs">{{ $t('commission_date') }}</span>
                            <span class="text-xs">{{ $fds(r.date) || '-' }}</span>
                        </div>

                        <!-- <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('username') }}</span>
                            <span class="text-xs">{{ r.username || '-' }}</span>
                        </div> -->

                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('downline_level') }}</span>
                            <span class="text-xs">{{ r.level || '-' }}</span>
                        </div>

                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('comission_percentage') }}</span>
                            <span class="text-xs">{{ r.commission_percentage || '-' }}</span>
                        </div>

                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('comission_amount') }}</span>
                            <span class="text-xs">{{ $fn(r.commission, 2) || '-' }}</span>
                        </div>
                    </div>

                </template>
            </BonusMobileScrollTable>
            <div class="w-full">
                <div class="floating-area">
                    <div class="arrow-container" @click="toggleExtra">
                        <div class="arrow-container-icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="arrow-container-icon" :class="`${showExtra ? 'active' : ''}`">
                                <path fill="currentColor" d="M12 17.414 3.293 8.707l1.414-1.414L12 14.586l7.293-7.293 1.414 1.414L12 17.414z" />
                            </svg>
                        </div>
                    </div>
                    <transition name="fade-slide">
                        <div v-if="showExtra" class="invite-content !flex !flex-col !gap-2">
                            <div class="total_table_content">
                                <div class="label">{{ $t('gross_comission_amount') }}</div>
                                <div class="text font-bold">{{ $fn(grandTotal.comission, 2) || '-' }}</div>
                            </div>
                            <div class="total_table_content">
                                <div class="label">{{ $t('total_admin_fee') }}</div>
                                <div class="text">{{ $fn(grandTotal.admin_fee, 2) || '-' }}</div>
                            </div>
                            <div class="total_table_content">
                                <div class="label">{{ $t('total_processing_fee') }}</div>
                                <div class="text">{{ $fn(grandTotal.processing_fee, 2) || '-' }}</div>
                            </div>
                            <div class="total_table_content">
                                <div class="label">{{ $t('final_comission_amount') }}</div>
                                <div class="text font-bold">{{ $fn(grandTotal.issued_com, 2) || '-' }}</div>
                            </div>
                        </div>

                    </transition>
                </div>
                <div class="total_table_bottom">
                    <span class="text-xs">{{ $t('data_calculated') }}</span>
                </div>
            </div>
        </div>

        <FullScreenOverlay :show="modalDetails" @close="modalDetails = false" :maxWidth="300">
            <div class="bg-modal p-[20px] rounded-[10px] w-full">
                <div class="font-bold text-md text-primary text-center">{{ $t("details") }}</div>
                <div v-if="modalDetailsList">
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("username") }}</div>
                        <div class="text-xs">{{ modalDetailsList.username || '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("date_and_symbol_time") }}</div>
                        <div class="text-xs">{{ modalDetailsList.comm_generate_date || '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t(recordType == "deposit" ? 'direct_deposit' : 'direct_valid_bet') }}
                        </div>
                        <div class="text-xs"><span>{{ userStore.data?.currency }}</span> &nbsp; {{
                            modalDetailsList.direct_valid_bet ? $fn(modalDetailsList.direct_valid_bet, 2) : '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t(recordType == "deposit" ? 'team_deposit' : 'team_valid_bet') }}</div>
                        <div class="text-xs"><span>{{ userStore.data?.currency }}</span> &nbsp; {{
                            modalDetailsList.team_valid_bet
                                ? $fn(modalDetailsList.team_valid_bet, 2) : '-' }}</div>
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
                        <div class="text-xs"><span>{{ userStore.data?.currency }}</span> &nbsp; {{
                            modalDetailsList.total_comm ?
                                $fn(modalDetailsList.total_comm, 2) : '-' }}</div>
                    </div>
                </div>
                <div class="w-full flex items-center justify-center mt-5">
                    <button type="button" class="btn primary text-xs" @click="modalDetails = false">{{ $t("close")
                        }}</button>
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
const showExtra = ref(false)

const toggleExtra = () => {
    showExtra.value = !showExtra.value
}
watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }

}, { immediate: true })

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
        type: recordType.value
    }
})


const total = ref({
    direct_valid_bet: 0,
    team_valid_bet: 0,
    total_comm: 0
})
const grandTotal = ref({
    admin_fee: 0,
    processing_fee: 0,
    comission: 0,
    issued_com :0
})

const handleData = (data) => {
    if (data.status) {
        grandTotal.value.comission = data.data.summary?.commission || 0;
        grandTotal.value.admin_fee = data.data.summary?.admin_fee || 0;
        grandTotal.value.processing_fee = data.data.summary?.processing_fee || 0;
        grandTotal.value.issued_com = data.data.summary?.issued_comm || 0;
    }
}


const modalDetails = ref(false);
const modalDetailsList = ref({});
const openModalDetails = (e) => {
    modalDetailsList.value = e;
    modalDetails.value = true;
}

const displayNewTotal = computed(() => {
    if (['aw8', 'dis88', 'finbet8', 'jaya11', 'jolibet', 'jw8', 'khalti88', 'nex8v2', 'siam345', 'siam369', 'beta345', 'beta911', 'beta855', 'blw99asia', 'mafa191asia', 'mafa365', 'mafa789', 'nex191', 'nex289', 'nex345', 'nex369v2', 'nex789', 'nex855', 'sanuk99asia', 'siam212', 'yufa88asia', 'sing55asia', 'beta289', 'mafa99', 'mafa168', 'nex212', 'tasmama', 'jit99', 'win22new'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})
</script>