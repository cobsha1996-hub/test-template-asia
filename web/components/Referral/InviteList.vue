<template>
    <div>
        <div v-if="!isMobile && initBefore" class="mb-[100px] md:mb-0">
            <RecordTable api="referral/get-referral-list" :payload="payload" @data="handleData"
                containerClass="referral_table">
                <template #head>
                    <th class="text-center !p-2">{{ $t('registration_date') }}</th>
                    <th class="text-center !p-2">{{ $t('username') }}</th>
                    <th class="text-center !p-2">{{ $t('target_deposit') }}</th>
                    <th class="text-center !p-2">{{ $t('target_valid_bet') }}</th>
                    <th class="text-center !p-2">{{ $t('status') }}</th>
                </template>
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-center">{{ $fds(r.register_date) || '-' }}</td>
                        <td class="text-center">{{ r.referee || '-' }}</td>
                        <td class="text-center">
                            <img class="m-auto"
                                :src="`${config.public.STATIC_ROOT}img/referral/${r.deposit_status == 1 ? 'check' : 'cross'}.svg`"
                                alt="status">
                        </td>
                        <td class="text-center">
                            <img class="m-auto"
                                :src="`${config.public.STATIC_ROOT}img/referral/${r.bet_status == 1 ? 'check' : 'cross'}.svg`"
                                alt="status">
                        </td>
                        <td class="text-center status"><span
                                :class="r.qualified_status == '1' ? 'qualified' : 'not-qualified'">{{
                                    r.qualified_status == '1' ? $t("qualified") : $t("not_qualified")}}</span></td>
                    </tr>
                </template>
                <template #foot>
                    <tr>
                        <td colspan="6">
                            <div class="!pl-4">{{ $t('total') }}: {{ total }}</div>
                        </td>
                    </tr>
                    <tr>
                        <td colspan="6">
                            <div class="!pl-4">{{ $t('grand_total') }}: {{ grandTotal }}</div>
                        </td>
                    </tr>
                </template>
            </RecordTable>
        </div>
        <div v-if="isMobile && initBefore" class="pb-10 md:mb-0">
            <MobileScrollTable api="referral/get-referral-list" :payload="payload" @data="handleData">
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-left">
                            <div class="text-[12px] pt-1">{{ $t("username") }}</div>
                            <div class="text-[16px]"><b>{{ r.referee }}</b></div>
                            <div class="details text-[12px] pb-1 mt-1">
                                <p>{{ $t("registration_date") }}</p>
                                <p>{{ $t("target_deposit") }}</p>
                                <p>{{ $t("target_valid_bet") }}</p>
                            </div>
                        </td>
                        <td class="text-right">
                            <div></div>
                            <div class="flex justify-end status">
                                <div :class="r.qualified_status == '1' ? 'qualified' : 'not-qualified'"
                                    class="text-white py-2 px-3 text-[12px]">{{ r.qualified_status == '1' ?
                                        $t("qualified") : $t("not_qualified") }}</div>
                            </div>
                            <div class="text-right mt-2">
                                <p>{{ $fds(r.register_date) || '-' }}</p>
                                <div class="flex justify-end mt-1">
                                    <div class="btn-size-32">
                                        <img class="w-[16px] "
                                            :src="`${config.public.STATIC_ROOT}img/referral/${r.deposit_status == '1' ? 'check' : 'cross'}.svg`"
                                            alt="status"></div>
                                    </div>
                                <div class="flex justify-end mt-1">
                                    <div class="btn-size-32">
                                    <img class="w-[16px]"
                                        :src="`${config.public.STATIC_ROOT}img/referral/${r.bet_status == '1' ? 'check' : 'cross'}.svg`"
                                        alt="status"></div>
                                    </div>
                            </div>
                        </td>
                    </tr>
                </template>
            </MobileScrollTable>
            
            <div v-if="displayNewTotal" class="w-full">
                <div class="floating-area">
                    <div class="arrow-container" @click="toggleExtra">
                        <div class="arrow-container-icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="arrow-container-icon" :class="`${showExtra ? 'active' : ''}`">
                                <path fill="currentColor" d="M12 17.414 3.293 8.707l1.414-1.414L12 14.586l7.293-7.293 1.414 1.414L12 17.414z" />
                            </svg>
                        </div>
                    </div>
                    <transition name="fade-slide">
                        <div v-if="showExtra" class="invite-content">
                            <div class="total_table_content">
                                <div class="label">{{ $t("total_subordinate") }}</div>
                                <div class="text">{{ grandTotal }}</div>
                            </div>
                        </div>
                    </transition>
                </div>
                <div class="total_table_bottom">
                    <span class="text-xs">{{ $t('data_calculated') }}</span>
                </div>
            </div>
            <div v-else class="total_table">
                <div class="total_table_content">
                    <div class="label">{{ $t("total") }}</div>
                    <div class="text">{{ grandTotal }}</div>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const { $fds } = useNuxtApp()
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }

}, { immediate: true })

const userStore = useUserStore()
const startDate = inject('startDate')
const endDate = inject('endDate')
const InviteStatus = inject('InviteStatus')

const payload = computed(() => {
    if (isMobile) {
        // when in mobile view only display completed status record
        return {
            register_from: startDate.value,
            register_to: endDate.value,
            qualified_status: InviteStatus.value
        }
    } else {
        return {
            register_from: startDate.value,
            register_to: endDate.value,
            qualified_status: InviteStatus.value
        }
    }

})

const total = ref()
const grandTotal = ref()

const handleData = (data) => {
    if (data.status) {
        total.value = data?.is_v3 ? data.additional.totalSummary.total : data.data.totalSummary.total
        grandTotal.value = data?.is_v3 ? data.additional.totalSummary.grant_total : data.data.totalSummary.grant_total
    }
}

const modalDetails = ref(false);
const modalDetailsList = ref({});
const openModalDetails = (e) => {
    modalDetailsList.value = e;
    modalDetails.value = true;
}
const showExtra = ref(false)

const toggleExtra = () => {
    showExtra.value = !showExtra.value
}

const displayNewTotal = computed(() => {
    if (['aw8', 'dis88', 'finbet8', 'jaya11', 'jolibet', 'jw8', 'khalti88', 'nex8v2', 'siam345', 'siam369', 'beta345', 'beta911', 'beta855', 'blw99asia', 'mafa191asia', 'mafa365', 'mafa789', 'nex191', 'nex289', 'nex345', 'nex369v2', 'nex789', 'nex855', 'sanuk99asia', 'siam212', 'yufa88asia', 'sing55asia', 'beta289', 'mafa99', 'mafa168', 'nex212', 'tasmama', 'jit99', 'win22new'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})
</script>