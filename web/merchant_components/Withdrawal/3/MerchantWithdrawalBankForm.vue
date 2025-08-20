<template>
    <div>
        <div class="text-xs md:text-base text-secondary font-bold">{{ $t('withdrawal_info') }}</div>
        <div class="mt-4 md:mt-6 text-xs md:text-base">
            <div class="flex justify-between items-center">
                <div>{{ $t('bank_name') }}</div>
                <button class="text-secondary font-bold" @click="emit('promptoptions', 'bank_list')">{{ $t('select') }}</button>
            </div>
            <input class="o-input mt-3 md:mt-2 bg-inp-disabled2 mobile-big" type="text" v-model="selectedBankDetails.bank_name" disabled />
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base">
            <div>{{ $t('bank_account_name') }}</div>
            <input class="o-input mt-3 md:mt-2 bg-inp-disabled2 mobile-big" type="text" v-model="selectedBankDetails.account_name" disabled />
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base">
            <div>{{ $t('bank_account_number') }}</div>
            <input class="o-input mt-3 md:mt-2 bg-inp-2 mobile-big" type="text" v-model="selectedBankDetails.account_number" disabled />
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base">
            <slot />
        </div>
    </div>
</template>

<script setup>
const emit = defineEmits(['promptoptions'])
const props = defineProps({
    selectedBankDetails: Object
})
</script>