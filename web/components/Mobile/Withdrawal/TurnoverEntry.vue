<template>
    <Collapse>
        <template #head="{opened}">
            <div class="border border-line withdrawal_turnover_box" :class="{'rounded-b-md': !opened}">
                <div class="flex p-3 items-center justify-between">
                    <div>
                        <div class="text-xs">{{data.created}}</div>
                        <div class="text-sm mt-1">{{ config.public.MERCHANT == 'aw8' && data.type == 'rebate' ? $t('rebate_3') : $t(data.type)}}</div>
                    </div>
                    <div class="text-white status-bg p-2 text-sm" :class="data.status">{{ $t(data.status) }}</div>
                </div>
                <div v-show="!opened" class="bg-content-light-2 text-center p-2 text-sm turnover_entry_more_text">{{ $t('more') }}</div>
            </div>
        </template>
        <template #body>
            <div class="p-3 text-xs border border-line border-t-0 rounded-b-md turnover_entry_collapse_box">
                <div class="flex items-center justify-between mb-2">
                    <div>{{ $t('deposit') }}</div>
                    <div>{{$fn(data.deposit_amount, 2)}}</div>
                </div>
                <div class="flex items-center justify-between mb-2">
                    <div>{{ $t('bonus') }}</div>
                    <div>{{ $fn(data.bonus_amount, 2) }}</div>
                </div>
                <div class="flex items-center justify-between mb-2">
                    <div>{{ $t('valid_bets') }}</div>
                    <div>{{ $fn(data.valid_bet, 2)}}</div>
                </div>
                <div class="flex items-center justify-between mb-2">
                    <div>{{ $t('valid_bets_condition_dot') }}</div>
                    <div>{{ $fn(data.valid_bet_cond, 2) }}</div>
                </div>
                <div class="flex items-center justify-between">
                    <div>{{ $t('remarks') }}</div>
                    <div>{{ data.remark || '-' }}</div>
                </div>
            </div>
        </template>
    </Collapse>
</template>

<script setup>
const config = useRuntimeConfig();
const props = defineProps(({
    data: Object
}))
</script>