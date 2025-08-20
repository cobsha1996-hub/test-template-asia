<template>
    <div>
        <div class="xl:col-span-3">
            <MobileQuickNav v-if="isMobile" @back="onBack" :title="$t('instant_rebate')"></MobileQuickNav>
            <div v-if="isMobile" class="p-4">
                <div class="flex flex-wrap justify-between gap-3">
                    <div class="text-lg font-bold uppercase">{{ $t('instant_rebate') }}</div>
                    <NuxtLink class="text-sm btn outline-primary" :to="localePath('/statement/instant-rebate')">
                        {{ $t('instant_rebate_history') }}
                    </NuxtLink>
                </div>

                <div class="mt-3 flex flex-wrap justify-between items-center gap-3">
                    <div class="flex items-center gap-3 w-full sm:w-auto">
                        <div class="amount-box !text-sm !py-3 flex items-center gap-2">
                            <span>{{ $t('total_pending_claims') }}:</span>
                            <span class="font-bold" v-if="!loadingTotalClaim">
                                {{ dashboardStore?.data?.currency }} {{ $fn(totalPendingClaims, 2) }}
                            </span>
                            <div v-else class="skeleton h-5 w-8"></div>
                        </div>
                        <!-- <div v-if="tablerows.length > 0" class="flex items-center gap-2">
                            <button type="button" class="btn primary !text-xs !w-[70px]" @click="getTotalPendingClaims">
                                {{ $t('claim_all') }}
                            </button>
                        </div> -->
                    </div>
                </div>

                <div class="mt-3 flex gap-3 justify-between items-center">
                    <div v-if="last_updated" class="flex flex-col items-center gap-2 text-xs">
                        <p class="text-xs">{{ $t('last_updated') }}</p>
                        <p class="text-xs">{{ $fdf(last_updated) }}</p>
                    </div>
                    <div v-if="last_claimed" class="flex flex-col items-center gap-2 text-xs">
                        <p class="text-xs">{{ $t('last_claimed') }}</p>
                        <p class="text-xs">{{ $fdf(last_claimed) }}</p>
                    </div>
                </div>

                <div class="mt-6 overflow-auto">
                    <RecordTable api="instant-rebate/instant-pending-rebate-list" @data="e => totalPendingClaims = e.additional.total_pending_claim" :payload="payload" :key="refreshKey"
                        containerClass="withdrawal_table table-fixed w-full">
                        <template #head>
                            <th class="!w-1/3">{{ $t('instant_rebate_date') }}</th>
                            <th class="!w-1/3">{{ $t('final_release_amount') }}</th>
                            <th class="!w-1/3">{{ $t('action') }}</th>
                        </template>
                        <template #body="{ rows }">
                            <span class="hidden" v-if="(tablerows = rows.map((item) => ({...item, claiming: false})))"></span>
                            <tr v-for="(r, i) in rows" :key="i" >
                                <td v-if="r.is_active != 0 " class="whitespace-nowrap text-center">{{ r.created || "-" }} - {{ r.updated || '-' }}</td>
                                <td v-else></td>
                                <td v-if="r.is_active != 0 "  class="text-center">
                                    <button class="text-primary underline" @click="openDetailsModal(r)">{{ $fn(r.release_amount, 2) }}</button>
                                </td>
                                <td v-else>{{ $t('no_record') }}</td>
                                <td v-if="r.is_active != 0 "  class="text-center">
                                    <span v-if="r.release_method !== 'player-manual'">
                                        {{ $t('pending_approve') }}
                                    </span>
                                    <button v-else type="button" @click="claimOne(r, i)" class="!p-2 btn btn-primary leading-[10px]">
                                        {{ $t('claim_now') }}
                                    </button>
                                </td>
                                <td v-else></td>
                            </tr>
                        </template>
                    </RecordTable>
                </div>
            </div>
            <div v-if="!isMobile">
                <div class="flex justify-between">
                    <div class="text-lg font-bold uppercase">{{ $t('instant_rebate') }}</div>
                    <NuxtLink class="text-sm btn outline-primary" :to="localePath('/statement/instant-rebate')">{{
                        $t('instant_rebate_history') }}</NuxtLink>
                </div>
                <div class="mt-3 flex gap-3 justify-between items-center">
                    <div
                        class="!text-sm amount-box !py-3 !flex w-full items-center justify-between flex-wrap gap-x-2 sm:max-w-[300px]">
                        <span>{{ $t('total_pending_claims') }}:</span>
                        <span class="font-bold" v-if="!loadingTotalClaim">{{ dashboardStore?.data?.currency }} {{ " " }}
                            {{
                                $fn(totalPendingClaims, 2) }}</span>
                        <div v-else class="skeleton h-5 w-8"></div>
                    </div>
                    <!-- <div v-if="tablerows.length > 0 && tablerows.some(row => row.release_method === 'player-manual')" class="flex justify-center items-center gap-4">
                        <button type="button" class="btn primary" @click="getTotalPendingClaims">{{ $t('claim_all') }}</button>
                    </div> -->
                </div>
                <div class="mt-3 flex gap-3 justify-between items-center">
                    <div v-if="last_updated" class="flex justify-center items-center gap-2">
                        <p>{{ $t('last_updated') }}</p>
                        <p>{{ $fdf(last_updated) }}</p>
                    </div>
                    <div v-if="last_claimed" class="flex justify-center items-center gap-2">
                        <p>{{ $t('last_claimed') }}</p>
                        <p>{{ $fdf(last_claimed) }}</p>
                    </div>
                </div>
                <div class="mt-6">
                    <RecordTable api="instant-rebate/instant-pending-rebate-list" @data="e => totalPendingClaims = e.additional.total_pending_claim" :payload="payload" :key="refreshKey"
                        containerClass="withdrawal_table table-fixed w-full">
                        <template #head>
                            <th class="!w-1/3">{{ $t('instant_rebate_date') }}</th>
                            <th class="!w-1/3">{{ $t('final_release_amount') }}</th>
                            <th class="!w-1/3">{{ $t('action') }}</th>
                        </template>
                        <template #body="{ rows }">
                            <span class="hidden" v-if="(tablerows = rows.map((item) => ({...item, claiming: false})))"></span>
                            <tr v-for="(r, i) in rows" :key="i" >
                                <td v-if="r.is_active != 0 " class="whitespace-nowrap text-center">{{ r.created || "-" }} - {{ r.updated || '-' }}</td>
                                <td v-else></td>
                                <td v-if="r.is_active != 0 " class="text-center">
                                    <button class="text-primary underline " @click="openDetailsModal(r)">{{ $fn(r.release_amount, 2) }}</button>
                                </td>
                                <td v-else class="text-center">{{ $t('no_record') }}</td>
                                <td v-if="r.is_active != 0 " class="text-center">
                                    <span v-if="r.release_method !== 'player-manual'">
                                        {{ $t('pending_approve') }}
                                    </span>
                                    <button v-else type="button" @click="claimOne(r, i)" class="!p-2 btn btn-primary leading-[10px]">
                                        {{ $t('claim_now') }}
                                    </button>
                                </td>
                                <td v-else></td>
                            </tr>
                        </template>
                    </RecordTable>
                </div>
            </div>
            <div class="mt-5 px-4 sm:px-0">
                <InstantRebateInfo />
            </div>
        </div>
        <Modal :show="showClaimSuccessModal" @close="showClaimSuccessModal = false">
            <div>
                <div class="flex justify-end">
                    <button @click="showClaimSuccessModal = false"><img src="~/assets/img/icons/close.svg" alt="close"
                            width="18"></button>
                </div>
                <Lottie file="emoji_celebration.json" :width="300" />
                <div class="text-center flex flex-col gap-4">
                    <span class="font-bold">{{ $t('successful_claim') }}</span>
                    <span class="text-sm text-light">{{ $t('go_to_history_page') }}</span>
                </div>
                <div class="pt-4 items-center justify-center flex px-28">
                    <button @click="showClaimSuccessModal = false" type="submit" class="btn primary grow">{{
                        $t('confirm')
                    }}</button>
                </div>
            </div>
        </Modal>

        <Modal :show="detailsmodal.show" @close="detailsmodal.show = false" :maxWidth="1000">
            <div>
                <div class="flex justify-end py-2">
                    <button @click="detailsmodal.show = false"><img src="~/assets/img/icons/close.svg" alt="close"
                            width="18"></button>
                </div>
                <InstantRebateClaimHistory v-if="detailsmodal.show" :payload="detailsmodal" />
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const {t} =useI18n()
const { $api, $fdf, $toast } = useNuxtApp()
const { isMobile } = useDevice()
const localePath = useLocalePath()
const last_updated = ref('')
const last_claimed = ref('')
const dashboardStore = useDashboardStore()
const refreshKey = ref(0)
const tablerows = ref([])
const showClaimSuccessModal = ref()

definePageMeta({
    layout: 'account',
    middleware: ['auth',
        () => {
            const menuStore = useMenuStore()
            const dashboardStore = useDashboardStore()

            return menuStore.ready && dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && typeof menuStore.data.instant_rebate !== 'undefined' && menuStore.data.instant_rebate[dashboardStore.data.currency] == '1'
        }
    ]
})

const payload = ref({})
const loadingTotalClaim = ref(false)
const totalPendingClaims = ref(0)
const getTotalPendingClaims = async () => {
    loadingTotalClaim.value = true
    const res = await $api('instant-rebate/total-pending-claim')
    loadingTotalClaim.value = false
    if (res.status) {
        showClaimSuccessModal.value = true;
        refreshKey.value++
        dashboardStore.init(true)
    } else {
        $toast(res.status, res.msg)
    }
}

const claimOne = async (data, index) => {
    if (config.public.ENV == 'production') {
        if (tablerows.value[index].claiming) return
    }
    tablerows.value[index].claiming = true;
    const res = await $api('instant-rebate/claim-rebate', { rebate_date: data.date, release_method: '2', summary_id: [data.id] })
    if (res.status) {
        // getTotalPendingClaims()
        showClaimSuccessModal.value = true;
        refreshKey.value++;
        await dashboardStore.init(true)
    } else {
        $toast(res.status, res.msg)
    }
    tablerows.value[index].claiming = false;
}

const detailsmodal = ref({
    show: false,
    rebate_date: '',
    start_iro_id: '',
    last_iro_id: '',
})

const openDetailsModal = (r) => {
    detailsmodal.value.rebate_date = r.date;
    detailsmodal.value.start_iro_id = r.start_iro_id;
    detailsmodal.value.last_iro_id = r.last_iro_id;
    detailsmodal.value.show = true
}

const getPendingDetails = async () => {
    const res = await $api('instant-rebate/pending')
    if (res.status && res?.data) {
        last_claimed.value = res?.data?.last_claimed
        last_updated.value = res?.data?.last_updated
    }
}
const router = useRouter()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

onMounted(async () => {
    getPendingDetails()
})
</script>