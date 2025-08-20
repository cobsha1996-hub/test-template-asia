<template>
    <div class="border m-entry px-3 py-4 relative text-xs rounded-md">
        <div class="mb-2">
            <span>{{ $t('requested_time') }}:</span>&nbsp;<span>{{ data.created || '-' }} </span>
        </div>
        <div class="mb-2 text-sm">
            <span>{{ $t('account_name') }}:</span>&nbsp;<span>{{ data.username || '-' }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('bank') }}:</span>&nbsp;<span>{{ '-' }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('account_no') }} :</span>&nbsp;<span>{{ '-' }}</span>
        </div>
        <div class="flex justify-between items-center mb-2">
            <span>{{ $t('amount') }} / {{ data.currency }} :</span>&nbsp;<span class="text-base">{{
                $fn(data.amount, 2)}}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('remarks') }}:</span>&nbsp;<span>{{ data.remarks || '-' }}</span>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    data: Object
})
</script>