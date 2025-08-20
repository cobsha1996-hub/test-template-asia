<template>
    <div class="border m-entry px-3 py-4 relative text-xs rounded-md">
        <div class="mb-2">
            <span>{{ $t('requested_time') }}:</span>&nbsp;<span>{{ data.created }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('reference_number') }}:</span>&nbsp;<span>{{ data.id }}</span>
        </div>
        <div class="mb-4">
            <span>{{ $t('payment_method') }}:</span>&nbsp;<span class="capitalize">{{ data.trans_type == 'deposit' ? $t('adjustment') : `${$t('adjustment')} (${$t('normal')})` }}</span>
        </div>
        <div class="flex justify-between items-center">
            <span>{{ $t('total_deposit') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ $fn(data.amount, 2) }}</span>
        </div>
        <div class="flex justify-between items-center">
            <span>{{ $t('processing_fees') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ '-' }}</span>
        </div>
        <div class="mb-2 flex justify-between items-center">
            <span>{{ $t('receivable_amount') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ $fn(data.credit, 2) }}</span>
        </div>
        <div class="o-input !text-[11px]" style="min-height:45px">
            <div>{{ $t('note') }}:</div>
            <div>{{ data.remarks || '-' }}</div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    data: Object
})
const userStore = useUserStore()
</script>