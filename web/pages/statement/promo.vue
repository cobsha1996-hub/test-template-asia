<template>
    <div>
        <div v-if="!isMobile">
            <ClientOnly>
                <RecordTable v-if="payload.date_from" api="promotion/get-promotion-history" :payload="payload" :key="filterKey"  @data="isV3">
                    <template #head>
                        <th class="text-left">{{ $t('transaction_date') }}</th>
                        <th class="text-left">{{ $t('end_date') }}</th>
                        <th class="text-left">{{ $t('promotion_name') }}</th>
                        <th class="text-left">{{ $t('bonus_amount') }}</th>
                        <th class="text-left">{{ $t('target_amount') }}</th>
                        <th class="text-left">{{ $t('target_achieved') }}</th>
                        <th class="text-left">{{ $t('status') }}</th>
                    </template>
                    <template #body="{rows}">
                        <tr v-for="r in rows" :key="r.id">
                            <td class="whitespace-nowrap">{{ is_v3 ? $fdf(r.apply_date) : (r.apply_date) }}</td>
                            <td class="whitespace-nowrap">{{ is_v3 ? $fdf(r.end_date) : (r.end_date) }}</td>
                            <td class="whitespace-nowrap">{{ r.promotion_name }}</td>
                            <td>{{ r.bonus_amount ? $fn(r.bonus_amount, 2) : '-' }}</td>
                            <td>{{ r.target_amount ? $fn(r.target_amount, 2) : '-' }}</td>
                            <td>{{ r.target_achieved ? $fn(r.target_achieved, 2) : ''}}</td>
                            <td>{{ $t(r.status) }}</td>
                        </tr>
                    </template>
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList :title="$t('promotion_history')" apiUrl="promotion/get-promotion-history" @back="backHandler">
                <template #list="{list}">
                    <div class="mt-2">
                        <div v-for="d in list" class="mb-6">
                            <MobileStatementPromoEntry :data="d"/>
                        </div>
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
const is_v3 = ref(false)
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


/* for mobile */
const router = useRouter()
const localePath = useLocalePath()
const backHandler = ({startDate, endDate}) => {
    router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
}
const isV3 = (e) => {
    is_v3.value = e?.is_v3
}
</script>