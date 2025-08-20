<template>
    <div>
        <div v-if="!isMobile">
            <ClientOnly>
                <RecordTable v-if="payload.date_from" api="withdraw/withdraw-history" :modifier3="updateRows"
                    :payload="payload" :key="filterKey">
                    <template #head>
                        <th class="text-left white">{{ $t('date') }}</th>
                        <th class="text-left">{{ $t('username') }}</th>
                        <th class="text-left">{{ $t('account_name') }}</th>
                        <th class="text-left">{{ $t('account_number') }}</th>
                        <th class="text-left">{{ $t('bank_name') }}</th>
                        <th class="text-left">{{ $t('currency') }}</th>
                        <th class="text-left">{{ $t('amount') }}</th>
                        <th class="text-left">{{ $t('status') }}</th>
                        <!-- <th class="text-left">{{ $t('remarks') }}</th> -->
                    </template>
                    <template #body="{ rows }">
                        <tr v-for="r in rows" :key="r.id">
                            <template v-if="r.data_type  !== 'adjustment'">
                                <td class="whitespace-nowrap">{{ r.created_at }}</td>
                                <td>{{ r.username }}</td>
                                <td>{{ r.account_name }}</td>
                                <td>{{ r.account_number }}</td>
                                <td>{{ r.bank_name }}</td>
                                <td>{{ r.currency }}</td>
                                <td>{{ $fn(r.amount, 2) }}</td>
                                <td>{{ $t(r.status) }}</td>
                                <!-- <td>{{ r.remark || '-' }}</td> -->
                            </template>
                            <template v-else>
                                <td class="whitespace-nowrap">{{ r.created }}</td>
                                <td>{{ r.username || '-' }}</td>
                                <td>{{ r.username || '-' }}</td>
                                <td>{{ '-' }}</td>
                                <td>{{ '-' }}</td>
                                <td>{{ r.currency || "-" }}</td>
                                <td>{{ $fn(r.amount, 2) || "-" }}</td>
                                <td class="truncate">{{ "-" }}</td>
                                <!-- <td class="truncate">{{ r.remarks    || "-" }}</td> -->
                            </template>
                        </tr>
                    </template>
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList hidePresets :modifier3="updateRows" :title="$t('withdrawal_history')"
                apiUrl="withdraw/withdraw-history" summary @back="backHandler">
                <template #list="{ list }">
                    <div v-for="d in list" class="mb-4">
                        <MobileStatementWithdrawalEntry v-if="d.data_type !== 'adjustment'" :data="d" />
                        <MobileStatementWithdrawalAdjustEntry v-else :data="d" />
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

const { isMobile } = useDevice()
const { $fdl } = useNuxtApp()
/* for desktop */
const startDate = inject('startDate')
const endDate = inject('endDate')
const config = useRuntimeConfig()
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
    let row = []
    
    if (res.status && res.data) {
        if (res.is_v3) {
            // Handle v3 data mapping
            row = [
                ...res.data.map((d) => ({
                    data_type: d.type == '0' ? 'item' : 'adjustment',
                    username: d.username,
                    currency: d.currency,
                    amount: d.amount,
                    bank_name: d.bank_name, // maps to trans_type
                    status: d.status,
                    remark:d.remarks,
                    account_name: d.account_name, // maps to acc_name
                    account_number: d.account_number, // maps to acc_number
                    created_at: $fdl(d.created_at) || "-",
                    created: $fdl(d.created_at) || "-", // maps to created_at
                    remarks:d.remark,
                }))
            ]
        } else {
            // Handle v1/v2 data mapping
            row = [
                ...res.data.item.map((d) => ({
                    ...d,
                    data_type: 'item',
                    account_name: d.account_name, // maps to acc_name
                    account_number: d.account_number, // maps to acc_number
                })),
                ...res.data.adjustmentItem.map((d) => ({
                    ...d,
                    data_type: 'adjustment',
                    bank_name: d.trans_type, // maps to bank_name -- PS - trans_type not needed to show in the table
                    account_name: '-', // acc_name not available for adjustments
                    account_number: '-', // acc_number not available for adjustments
                }))
            ]
        }
    }
    return row ?? []
}


/* for mobile */
const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()
const backHandler = ({ startDate, endDate }) => {
    if (route.query.fromWithdrawal) {
        router.replace(`${localePath('/withdrawal')}?fromStatement=1`)
    }
    else {
        router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
    }
}
</script>