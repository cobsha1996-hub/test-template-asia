<template>
    <div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('transaction_date') }}</div>
            <div class="text-sm text-right">{{data.transaction_date}}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('to') }}</div>
            <div class="text-sm text-right">{{ data.to_name }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('from') }}</div>
            <div class="text-sm text-right">{{ data.from_name }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('type') }}</div>
            <div class="text-sm text-right text-trans-type-green" v-if="data.trans_type == 'Transfer In'">{{ $t('transfer_in') }}</div>
            <div class="text-sm text-right text-trans-type-red" v-else>{{  $t('transfer_out') }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('amount') }}</div>
            <div class="text-sm text-right">{{ data.amount ? $fn(data.amount, 2) : '-' }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('balance') }}</div>
            <div class="text-sm text-right">{{ data.balance ? $fn(data.balance, 2) : '-' }}</div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    data: Object
})
</script>