<template>
    <div>
        <div v-if="!isMobile && initBefore" class="mb-[100px] md:mb-0">
            <RecordTable api="user/referral-list" :payload="payload" @data="handleData" containerClass="referral_table">
                <template #head>
                    <th class="text-left !p-2">{{ $t('date') }}</th>
                    <th class="text-left !p-2">{{ $t('username') }}</th>
                    <th class="text-left !p-2">{{ $t('invitation_rewards') }}</th>
                    <th class="text-left !p-2">{{ $t('deposited') }}</th>
                    <th class="text-left !p-2">{{ $t('valid_bet_amount') }}</th>
                    <th class="text-left !p-2">{{ $t('status') }}</th>
                </template>
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td>{{ $fds(r.date) || '-' }}</td>
                        <td>{{ r.username || '-' }}</td>
                        <td><span>{{ userStore.data?.currency }}</span> &nbsp; {{ r.ref_bonus ? $fn(r.ref_bonus, 2) :
                            '-'
                        }}</td>
                        <td>{{ r.deposited || '-' }}</td>
                        <td><span>{{ userStore.data?.currency }}</span> &nbsp; {{ r.valid_bet_amount ?
                            $fn(r.valid_bet_amount, 2) : '-' }}</td>
                        <td>{{ r.status ? $t(r.status) : '-' }}</td>
                    </tr>
                </template>
                <template #foot>
                    <tr>
                        <td>
                            <div class="!pl-4">{{ $t('total') }}</div>
                        </td>
                        <td>
                            <div><span class="opacity-0">-</span></div>
                        </td>
                        <td>
                            <div><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.ref_bonus }}</div>
                        </td>
                        <td>
                            <div><span class="opacity-0">-</span></div>
                        </td>
                        <td>
                            <div><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.valid_bet_amount }}
                            </div>
                        </td>
                        <td>
                            <div><span class="opacity-0">-</span></div>
                        </td>
                    </tr>
                </template>
            </RecordTable>
        </div>
        <div v-if="isMobile && initBefore && !([1].includes(config.public?.TMPL_TYPE) && config.public.ENV === 'staging')"
            class="mb-[100px] md:mb-0">
            <MobileScrollTable api="user/referral-list" :payload="payload" @data="handleData">
                <template #head>
                    <th class="text-center !w-1/3 !p-2">{{ $t('registration_date') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('username') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('amount') }}</th>
                </template>
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-center">{{ $fds(r.date) || '-' }}</td>
                        <td class="text-center">{{ r.username || '-' }}</td>
                        <td class="text-center">
                            <div @click="openModalDetails(r)" class="cursor-pointer underline">
                                <span>{{ userStore.data?.currency }}</span> &nbsp; {{ r.ref_bonus ? $fn(r.ref_bonus, 2)
                                    :
                                    '-' }}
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
                        <div v-if="showExtra" class="invite-content !flex !flex-col gap-2">
                            <div class="total_table_content">
                                <div class="label">{{ $t("total_invite_members") }}</div>
                                <div class="text">0</div>
                            </div>
                            <div class="total_table_content">
                                <div class="label">{{ $t("total_invite_bonus") }}</div>
                                <div class="text"><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.ref_bonus }}</div>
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
                    <div class="label">{{ $t('total') }}</div>
                    <div class="text">
                        <span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.ref_bonus }}
                    </div>
                </div>
            </div>

        </div>
        <div v-if="isMobile && initBefore && [1].includes(config.public?.TMPL_TYPE) && config.public.ENV == 'staging'">
            <BonusMobileScrollTable api="user/referral-list" :payload="payload" :useCardLayout="true" @data="handleData">
                <template #body="{ rows }">
                    <div v-for="(r, index) in rows" :key="r.id"
                        :class="['p-3 mb-3 text-sm text-white flex flex-col gap-1', index % 2 == 0 ? 'bonus-dark' : 'bonus-light']">
                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('date') }}</span>
                            <span class="text-xs">{{ $fds(r.date) || '-' }}</span>
                        </div>
                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('username') }}</span>
                            <span class="text-xs">{{ r.username || '-' }}</span>
                        </div>
                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('invitation_rewards') }}</span>
                            <span class="text-xs">{{ $fn(r.ref_bonus, 2) || '-' }}</span>
                        </div>
                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('deposited') }}</span>
                            <span class="text-xs">{{ r.deposited }}</span>
                        </div>
                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('valid_bet_amount') }}</span>
                            <span class="text-xs">{{ $fn(r.valid_bet_amount, 2) || '-' }}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-xs">{{ $t('status') }}</span>
                            <span class="text-xs bonus-status-text"
                                :class="r.status == 'completed' ? 'completed' : 'non-completed'">
                                {{ r.status ? $t(r.status.toLowerCase()) : '-' }}
                            </span>
                        </div>
                    </div>
                </template>
            </BonusMobileScrollTable>

            

            <div v-if="displayNewTotal" class="w-full" >
                <div class="floating-area">
                    <div class="arrow-container" @click="toggleExtra">
                        <div class="arrow-container-icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="arrow-container-icon" :class="`${showExtra ? 'active' : ''}`">
                                <path fill="currentColor" d="M12 17.414 3.293 8.707l1.414-1.414L12 14.586l7.293-7.293 1.414 1.414L12 17.414z" />
                            </svg>
                        </div>
                    </div>
                    <transition name="fade-slide">
                        <div v-if="showExtra" class="invite-content !flex !flex-col gap-2">
                            <div class="total_table_content">
                                <div class="label">{{ $t("total_invite_bonus") }}</div>
                                <div class="text"><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.ref_bonus }}</div>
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
                    <div class="label">{{ $t('total') }}</div>
                    <div class="text">
                        <span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.ref_bonus }}
                    </div>
                </div>
            </div>

        </div>
        <FullScreenOverlay :show="modalDetails" @close="modalDetails = false" :maxWidth="300">
            <div class="bg-modal p-[20px] rounded-[10px] w-full">
                <div class="font-bold text-md text-primary text-center">{{ $t("details") }}</div>
                <div v-if="modalDetailsList">
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("username") }}</div>
                        <div class="text-xs">{{ modalDetailsList.username }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("registration_date") }}</div>
                        <div class="text-xs">{{ modalDetailsList.date }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("status") }}</div>
                        <div class="text-xs">{{ modalDetailsList.status ? $t(modalDetailsList.status) : '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("deposited") }}</div>
                        <div class="text-xs">{{ modalDetailsList.deposited || '-' }}</div>
                    </div>
                    <div class="flex items-center justify-between my-2">
                        <div class="text-xs">{{ $t("valid_bet_amount") }}</div>
                        <div class="text-xs"><span>{{ userStore.data?.currency }}</span> &nbsp; {{
                            modalDetailsList.valid_bet_amount ? $fn(modalDetailsList.valid_bet_amount, 2) : '-' }}</div>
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
                                    ? $t("referral_bonus")
                                    : $t("invitation_rewards")
                            }}
                        </div>
                        <div class="text-xs"><span>{{ userStore.data?.currency }}</span> &nbsp; {{
                            modalDetailsList.ref_bonus ?
                                $fn(modalDetailsList.ref_bonus, 2) : '-' }}</div>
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
const selectedBonusStatus = inject('selectedBonusStatus')
const showExtra = ref(false)

const toggleExtra = () => {
    showExtra.value = !showExtra.value
}
const payload = computed(() => {
    if (isMobile) {
        // when in mobile view only display completed status record
        return {
            type: 'bonus',
            currency: userStore.data?.currency,
            date_from: startDate.value,
            date_to: endDate.value,
            status: "completed"
        }
    } else {
        return {
            type: 'bonus',
            currency: userStore.data?.currency,
            date_from: startDate.value,
            date_to: endDate.value,
            status: selectedBonusStatus.value
        }
    }

})

const total = ref({
    ref_bonus: 0,
    valid_bet_amount: 0
})
const grandTotal = ref({
    ref_bonus: 0,
    valid_bet_amount: 0
})

const handleData = (data) => {
    if (data.status) {
        total.value = data?.is_v3 ? data.additional.pageSummary : data.data.pageSummary
        grandTotal.value = data?.is_v3 ? data.additional.totalSummary : data.data.totalSummary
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