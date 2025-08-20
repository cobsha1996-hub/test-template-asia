<template>
    <div>
        <div v-if="!isMobile">
            <ClientOnly>
                <RecordTable v-if="payload.date_from" api="deposit/get-deposit-history" :payload="payload" :modifier3="updateRows" :key="filterKey">
                    <template #head>
                        <th class="text-center">{{ $t('date') }}</th>
                        <th class="text-center">{{ $t('reference_number') }}</th>
                        <th class="text-center">{{ $t('payment_method') }}</th>
                        <th class="text-center">{{ $t('note') }}</th>
                        <th class="text-center">{{ $t('total_deposit') }}</th>
                        <th class="text-center">{{ $t('processing_fees') }}</th>
                        <th class="text-center">{{ $t('receivable_amount') }}</th>
                        <th class="text-center">{{ $t('status') }}</th>
                    </template>
                    <template #body="{rows}">
                        <tr v-for="r in rows" :key="r.id">
                            <template v-if="r.data_type !== 'adjustment'">
                                <td class="text-center whitespace-nowrap">{{ r.time }}</td>
                                <td class="text-center">{{ r.reference_number || '-' }}</td>
                                <td class="text-center capitalize">{{ r.payment_method }}</td>
                                <td class="text-center truncate">{{ r.note || '-' }}</td>
                                <td class="text-center">{{ $fn(r.amount, 2) }}</td>
                                <td class="text-center">{{ $fn(r.processing_fee, 2) }}</td>
                                <td class="text-center">{{ $fn(r.received_amount, 2) }}</td>
                                <td class="text-center capitalize">{{ $t(r.status) }}</td>
                            </template>
                            <template v-else>
                                <td class="text-center whitespace-nowrap">{{ $UTCdateFormat(r.created) }}</td>
                                <td class="text-center">{{ r.id }}</td>
                                <td class="text-center whitespace-nowrap capitalize">{{ r.trans_type == 'deposit' ? $t('adjustment') : `${$t('adjustment')} (${$t('normal')})` }}</td>
                                <td class="text-center truncate">{{ r.remarks || "-" }}</td>
                                <td class="text-center">{{ $fn(r.amount, 2) || "-" }}</td>
                                <td class="text-center">{{ '-' }}</td>
                                <td class="text-center">{{ $fn(r.credit, 2) || '-' }}</td>
                                <td class="text-center capitalize">{{ '-' }}</td>
                            </template>
                        </tr>
                    </template>
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList hidePresets :modifier3="updateRows" :title="$t('deposit_records')" apiUrl="deposit/get-deposit-history" summary @back="backHandler">
                <template #list="{list}">
                    <div v-for="d in list" class="mb-4">
                        <MobileStatementDepositEntry v-if="d.data_type !== 'adjustment'" :data="d" />
                        <MobileStatementDepositAdjustEntry :data="d" />
                    </div>
                </template>
            </MobileStatementList>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    middleware: ['auth']
})

const { $fdl , $UTCdateFormat } = useNuxtApp()
const { isMobile } = useDevice()

/* for desktop */
const startDate = inject('startDate')
const endDate = inject('endDate')

const userStore = useUserStore()
const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        date_from: startDate.value,
        date_to: endDate.value
    }
})

const filterKey = inject('filterKey')
const updateRows = (res) => {
    if(res.is_v3){
        let row = []

        if (res.status && res.data) {
            row = [
                ...res.data.map((d) => ({
                    ...d,
                    data_type: d.type == '0' ? 'item' : 'adjustment',
                    id: d.ref_id,
                    created: $fdl(d.time) || '-',
                    credit: d.received_amount,
                    trans_type: d.payment_method,
                    remarks: d.note
                }))
            ]
        }

        return row ?? []
    } else {
        let row = []
        if (res.status && res.data && res.data.item) {
            row = [...res.data.item.map((d) => ({ ...d, data_type: 'item' }))]
        }
        if (res.status && res.data && res.data.adjustmentItem) {
            row = [...row, ...res.data.adjustmentItem.map((d) => ({ ...d, data_type: 'adjustment' }))];   
        }
        return row ?? []
    }
}

/* for mobile */
const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()
const backHandler = ({startDate, endDate}) => {
    if (route.query.fromDeposit) {
        router.replace(localePath('/deposit'))
    }
    else {
        router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
    }
}
</script>