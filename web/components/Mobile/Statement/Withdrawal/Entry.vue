<template>
    <div class="border m-entry px-3 py-4 relative text-xs rounded-md">
        <div class="absolute top-4 right-3 text-xs p-2 text-white status-bg" :class="data.status">
            <span>{{ $t(data.status) }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('requested_time') }}:</span>&nbsp;<span>{{ data.created_at}} </span>
        </div>
        <div class="mb-2 text-sm">
            <span>{{ $t('account_name') }}:</span>&nbsp;<span>{{ data.account_name }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('bank') }}:</span>&nbsp;<span>{{ data.bank_name }}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('account_no') }}:</span>&nbsp;<span>{{ data.account_number }}</span>
        </div>
        <div class="flex justify-between items-center mb-2">
            <span>{{ $t('amount') }} / {{ userStore.data?.currency }}</span>&nbsp;<span class="text-base">{{ $fn(data.amount, 2)}}</span>
        </div>
        <div class="mb-2">
            <span>{{ $t('remarks') }}:</span>&nbsp;<span>{{ data.remark || '-' }}</span>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    data: Object
})

const userStore = useUserStore()
</script>