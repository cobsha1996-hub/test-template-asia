<template>
    <div>
        <div v-if="!isMobile" class="state-adjustment">
            <ClientOnly>
                <RecordTable v-if="payload.date_from" api="instant-rebate/get-instant-rebate-history" :payload="payload"
                    :key="filterKey">
                    <template #head>
                        <th>{{ $t('instant_rebate_date') }}</th>
                        <th>{{ $t('instant_rebate_amount') }}</th>
                        <th>{{ $t('claimed_date') }}</th>
                    </template>
                    <template #body="{ rows }">
                        <tr v-for="r in rows" :key="r.id" class="text-center">
                            <td class="whitespace-nowrap">{{ $fdf(r.created_dt) || "-" }} - {{ $fdf(r.updated) || '-' }}</td>
                            <td class="underline text-primary cursor-pointer" @click="openDetailsModal(r)">{{ $fn(r.release_amount || 0, 2) }}</td>
                            <td>{{ $fdl(r.updated) || "-" }}</td>
                        </tr>
                    </template>
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList hidePresets :title="$t('instant_rebate')"
                apiUrl="instant-rebate/get-instant-rebate-history" @back="backHandler">
                <template #list="{ list }">
                    <div v-for="d in list" class="mb-4 border rounded-md bg-content-light">
                        <div class="m-4 pb-2 space-y-2 text-xs border-b border-[var(--line)]">
                            <div class="flex justify-start items-center gap-2">
                                <span>{{ $t('instant_rebate_date') }}:</span>
                                <span>{{ $fdf(r.created_dt) || "-" }} - {{ $fdf(r.updated) || '-' }}</span>
                            </div>
                            <div class="flex justify-start items-center gap-2">
                                <div>{{ $t('instant_rebate_amount') }}:</div>
                                <div class="underline text-primary cursor-pointer" @click="openDetailsModal(d)">{{ $fn(d.release_amount || 0, 2) }}</div>
                            </div>
                            <div class="flex justify-start items-center gap-2">
                                <div>{{ $t('claimed_date') }}:</div>
                                <div>{{ $fdl(d.updated) }}</div>
                            </div>
                        </div>
                    </div>
                </template>
            </MobileStatementList>
        </div>
        <Modal :show="detailsmodal.show" @close="detailsmodal.show = false" :maxWidth="1000">
            <div>
                <div class="flex justify-end py-2">
                    <button @click="detailsmodal.show = false"><img src="~/assets/img/icons/close.svg" alt="close"
                            width="18"></button>
                </div>
                <InstantRebateClaimHistory2 v-if="detailsmodal.show" :payload="detailsmodal"/>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const { $fdl, $fn ,$fdf } = useNuxtApp();
const dashboardStore = useDashboardStore();
const showDetailsModal = ref(false)
definePageMeta({
    middleware: ['auth', 
        () => {
            const menuStore = useMenuStore()
            const dashboardStore = useDashboardStore()

            return menuStore.ready && dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && typeof menuStore.data.instant_rebate !== 'undefined' && menuStore.data.instant_rebate[dashboardStore.data.currency] == '1'
        }
    ]
})

/* for desktop */
const startDate = inject('startDate')
const endDate = inject('endDate')

const userStore = useUserStore()
const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        date_from: startDate.value,
        date_to: endDate.value,
    }
})

const detailsmodal = ref({
    show: false,
    rebate_date: '',
    start_iro_id: '',
    last_iro_id: '',
})

const openDetailsModal = (r) => {
    detailsmodal.value.rebate_date = $fdf(r.rebate_date);
    detailsmodal.value.start_iro_id = r.start_iro_id;
    detailsmodal.value.last_iro_id = r.last_iro_id;
    detailsmodal.value.show = true
}

const filterKey = inject('filterKey')

/* for mobile */
const router = useRouter()
const localePath = useLocalePath()
const backHandler = ({ startDate, endDate }) => {
    router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
}
</script>