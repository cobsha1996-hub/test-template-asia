<template>
    <div>
        <div v-if="!isMobile">
            <ClientOnly>
                <RecordTable v-if="payload.date_from" api="user/member-transfer-history"
                    :payload="payload" :key="filterKey">
                    <template #head>
                        <th class="text-left white">{{ $t('date') }}</th>
                        <th class="text-left">{{ $t('to') }}</th>
                        <th class="text-left">{{ $t('from') }}</th>
                        <th class="text-left">{{ $t('type') }}</th>
                        <th class="text-left">{{ $t('amount') }}</th>
                        <th class="text-left">{{ $t('balance') }}</th>
                    </template>
                    <template #body="{ rows }">
                        <tr v-for="r in rows">
                                <td class="whitespace-nowrap">{{ r.transaction_date }}</td>
                                <td>{{ r.to_name || '-' }}</td>
                                <td>{{ r.from_name || '-' }}</td>
                                <td v-if="r.trans_type == 'Transfer In'" class="text-trans-type-green">{{ $t('transfer_in') }}</td>
                                <td v-else class="text-trans-type-red">{{  $t('transfer_out') }}</td>
                                <td>{{ $fn(r.amount, 2) || "-" }}</td>
                                <td>{{ $fn(r.balance, 2) || '-' }}</td>
                        </tr>
                    </template>
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList isCreditTransfer :title="$t('credit_transfer')"
                apiUrl="user/member-transfer-history" @back="backHandler">
                <template #list="{list}">
                    <div v-for="d in list" class="mb-6">
                            <MobileStatementCreditTransferEntry :data="d"/>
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
const creditTransferType = inject('creditTransferType')
const config = useRuntimeConfig()
const userStore = useUserStore()

const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        date_from: startDate.value,
        date_to: endDate.value,
        trans_type: creditTransferType.value,
        uid: userStore.data.uid
    }
})

const filterKey = inject('filterKey')

/* for mobile */
const router = useRouter()
const localePath = useLocalePath()
const backHandler = ({ startDate, endDate }) => {
    router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
}
</script>