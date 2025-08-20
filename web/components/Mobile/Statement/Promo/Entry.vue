<template>
    <div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('transaction_date') }}</div>
            <div class="text-sm text-right">{{data.apply_date}}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('end_date') }}</div>
            <div class="text-sm text-right">{{ data.end_date }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('promotion_name') }}</div>
            <div class="text-sm text-right">{{ data.promotion_name }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('bonus_amount') }}</div>
            <div class="text-sm text-right">{{ data.bonus_amount ? $fn(data.bonus_amount, 2) : '-' }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('target_amount') }}</div>
            <div class="text-sm text-right">{{ data.target_amount ? $fn(data.target_amount, 2) : '-' }}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('target_achieved') }}</div>
            <div class="text-sm text-right">{{ data.target_achieved ? $fn(data.target_achieved, 2) : ''}}</div>
        </div>
        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
            <div class="text-xs">{{ $t('status') }}</div>
            <div class="text-sm text-right status-text" :class="data.status">{{ $t(data.status) }}</div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    data: Object
})
</script>