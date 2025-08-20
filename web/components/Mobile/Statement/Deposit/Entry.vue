<template>
    <div class="border m-entry px-3 py-4 relative text-xs rounded-md">
        <div class="absolute top-4 right-3 text-xs p-2 text-white status-bg" :class="data.status">
            <span>{{ $t(data.status) }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('requested_time') }}:</span>&nbsp;<span>{{ data.time }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('reference_number') }}:</span>&nbsp;<span>{{ data.reference_number }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('payment_type') }}:</span>&nbsp;<span>{{ data.payment_type || '-'}}</span>
        </div>
        <div class="mb-4">
            <span>{{ $t('payment_method') }}:</span>&nbsp;<span class="capitalize">{{ data.payment_method || '-' }}</span>
        </div>
        <div class="flex justify-between items-center">
            <span>{{ $t('total_deposit') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ $fn(data.amount, 2) }}</span>
        </div>
        <div class="flex justify-between items-center">
            <span>{{ $t('processing_fees') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ $fn(data.processing_fee, 2) }}</span>
        </div>
        <div class="mb-2 flex justify-between items-center">
            <span>{{ $t('receivable_amount') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ $fn(data.received_amount, 2) }}</span>
        </div>
        <div class="o-input !text-[11px]" style="min-height:45px">
            <div>{{ $t('note') }}:</div>
            <div>{{ data.note || '-' }}</div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    data: Object
})
const config = useRuntimeConfig()
const userStore = useUserStore()
</script>