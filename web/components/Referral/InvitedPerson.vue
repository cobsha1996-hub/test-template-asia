<template>
    <div>
        <div v-if="initBefore">
            <RecordTable api="referral/direct-member-info" :payload="payload" @data="handleData">
                <template #head>
                    <th class="text-left">{{ $t('date') }}</th>
                    <th class="text-left">{{ $t('user') }}</th>
                    <th class="text-left">{{ $t('valid_bet_amount') }}</th>
                    <th class="text-left">{{ $t('commission_amount') }}</th>
                    <th class="text-left">{{ $t('deposited') }}</th>
                </template>
                <template #body="{rows}">
                    <tr v-for="r in rows" :key="r.id">
                        <td>{{ r.registered }}</td>
                        <td>{{ r.username }}</td>
                        <td><span>{{userStore.data?.currency}}</span> &nbsp; {{ r.bet_amount ? $fn(r.bet_amount, 2) : '-' }}</td>
                        <td><span>{{userStore.data?.currency}}</span> &nbsp; {{ r.commission_amount ? $fn(r.commission_amount, 2) : '-' }}</td>
                        <td>{{ r.deposited }}</td>
                    </tr>
                </template>
                <template #foot>
                    <tr>
                        <td><div class="!pl-4">{{ $t('total') }}</div></td>
                        <td><div><span class="opacity-0">-</span></div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ $fn(total.bet_amount, 2) }}</div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ $fn(total.commission_amount, 2) }}</div></td>
                        <td><div><span class="opacity-0">-</span></div></td>
                    </tr>
                    <tr>
                        <td><div class="!pl-4">{{ $t('grand_total') }}</div></td>
                        <td><div><span class="opacity-0">-</span></div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ $fn(grand_total.bet_amount, 2) }}</div></td>
                        <td><div><span>{{userStore.data?.currency}}</span> &nbsp; {{ $fn(grand_total.commission_amount, 2) }}</div></td>
                        <td><div><span class="opacity-0">-</span></div></td>
                    </tr>
                </template>
            </RecordTable>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const props = defineProps({
    isShown: Boolean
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

const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        from_date: startDate.value,
        to_date: endDate.value
    }
})

const total = ref({
    bet_amount: 0,
    commission_amount: 0
})

const grand_total = ref({
    bet_amount: 0,
    commission_amount: 0
})

const handleData = (data) => {
    if (data.status) {
        total.bet_amount = data.data.pageSummary.bet_amount
        total.commission_amount = data.data.pageSummary.commission_amount
        grand_total.bet_amount = data.data.totalSummary.bet_amount
        grand_total.commission_amount = data.data.totalSummary.commission_amount
    }
}

</script>