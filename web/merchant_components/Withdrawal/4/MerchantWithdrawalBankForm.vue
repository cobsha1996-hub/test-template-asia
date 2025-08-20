<template>
    <div>
        <div class="text-xs md:text-base font-bold withdraw-group-label">{{ $t('withdrawal_info') }}</div>
        <div class="mt-4 md:mt-6 text-xs md:text-base">
            <div class="flex justify-between items-center">
                <div>{{ $t('bank_name') }}</div>
                <button class="withdrawal-bank-form-select-text font-bold" @click="emit('promptoptions', 'bank_list')">{{ $t('select') }}</button>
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
        <div v-if="selectedBankDetails.branch_display && selectedBankDetails.branch_display == '1' && selectedBankDetails.bank_bsb" class="mt-4 md:mt-6 text-xs md:text-base">
            <div>{{ bankBranchDisplay }}</div>
            <input class="o-input mt-3 md:mt-2 bg-inp-disabled2 mobile-big" type="text" v-model="selectedBankDetails.bank_bsb" disabled />
        </div>
        <div v-if="['au77'].indexOf(config.public.MERCHANT) > -1 || (['dis88', 'pokiesroad'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data?.currency == 'AUD')" class="mt-4 md:mt-6 text-xs md:text-base">
            <div>{{ $t('pay_id') }}</div>
            <input class="o-input mt-3 md:mt-2 bg-inp-2 mobile-big" type="text" v-model="selectedBankDetails.pay_id" disabled />
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base hidden md:block withdrawal_amount_input">
            <slot />
        </div>
        <!-- <button class="!hidden md:!block btn merchant_text_color text-sm !py-3 bg-main mx-auto uppercase shining slow mt-8" style="min-width:200px;" @click="toSummary" :disabled="typeof amountError == 'string' || selectedBankDetails.id == '-1'">{{ $t('next') }}</button> -->
        <!-- <div class="block md:hidden">
            <MobileSubmitFooter cta="next" @submit="toSummary" :disabled="typeof amountError == 'string' || selectedBankDetails.id == '-1'"/>
        </div> -->
    </div>
</template>

<script setup>
const { t, locale, locales } = useI18n()
const config = useRuntimeConfig()
const emit = defineEmits(['promptoptions'])
const dashboardStore = useDashboardStore()
const props = defineProps({
    selectedBankDetails: Object
})
const amountError = inject('amountError')
const toSummary = inject('toSummary')

const bankBranchDisplay = computed(() => {
    if (props.selectedBankDetails.branch_display && props.selectedBankDetails.branch_display == '1' && props.selectedBankDetails.bank_bsb) {
        var getLang = locale.value.split("-")[0]
        if (props.selectedBankDetails.bank_column_display && props.selectedBankDetails.bank_column_display[getLang]) {
            return props.selectedBankDetails.bank_column_display[getLang]
        }
        return '';
    }

    return '';
})

</script>