<template>
    <div class="pb-6">
        <div v-if="step == 1" class="mt-[20px] flex flex-col justify-between">
            <div class="deposit_label">{{ $t('deposit_channel') }}</div>
            <div class="flex flex-wrap items-center gap-[20px] mt-[10px]" ref="depositChannelScroll">
                <button v-for="(c, k) in channels" :key="k" class="deposit_channel_button" :class="`${k == selectedChannel ? 'active' : ''}`" @click="selectedChannel = k">
                    <div class="deposit_channel_circle">
                        <div class="deposit_channel_circle_inner"></div>
                    </div>
                    <div v-if="channelNames?.[k]" class="deposit_channel_text">{{ channelNames[k] }}</div>
                </button>
            </div>
            <div v-if="banks.length > 0" class="mt-[20px]">
                <div class="deposit_label">{{ $t('select_bank') }}</div>
                <div class="mt-[10px] grid grid-cols-4 md:grid-cols-5 2xl:grid-cols-6 gap-3" ref="bankListScroll">
                    <button v-for="(b, i) in banks" :key="i" class="select_bank_button" :class="`${i == selectedBankIndex ? 'active' : ''}`" @click="selectBank(i)">
                        <div class="select_bank_button_circle">
                            <div class="select_bank_button_circle_inner"></div>
                        </div>               
                        <div>
                            <img v-if="b.channel_image && [1].includes(config.public?.TMPL_TYPE)" :src="`${channelImage(b.channel_image, [1].includes(config.public?.TMPL_TYPE))}`" class="select_bank_img">
                            <img v-else :src="`${channelImage(b.bank_image)}`" class="select_bank_img">
                        </div>
                    </button>
                </div>
            </div>
            <div class="mt-[20px]">
                <div class="deposit_label">{{$t("enter_deposit_amount")}}</div>
                <div class="mt-[5px] o-input-wrapper left">
                    <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal currency-text">{{ currency }}</div>
                    <input class="o-input !py-2 !pl-[50px] !text-sm md:!text-base o-number deposit_input2" :class="`${config.public.ENV != 'production' ? 'staging' : ''}`" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" :placeholder="`${$fn(selectedBank?.min_deposit, 2, 0)} - ${$fn(selectedBank?.max_deposit, 2, 0)}`" :disabled="requesting" />
                </div>
                <div v-if="amountError">
                    <div class="_df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                </div>

                <div class="flex items-center gap-2 mt-[10px]">
                    <div class="deposit_label">{{ $t('processing_fees') }}</div>
                    <div class="deposit_label_primary">{{ displayFee }}</div>
                </div>
                <div class="flex items-center gap-2">
                    <div class="deposit_label">{{ $t('receivable_amount') }}</div>
                    <div class="deposit_label_primary">{{ currency }}&nbsp;{{$fn(finalAmount, 2, 0) }}</div>
                </div>
                <div v-if="ratio" class="flex items-center gap-2">
                    <div class="deposit_label">{{ $t('remark') }}</div>
                    <div class="deposit_label_primary">{{ratio}}</div>
                </div>
                <div class="mt-[20px]" v-if="allowedPresetAmounts.length > 0">
                    <div class="deposit_label">{{ $t('quick_select') }}</div>
                    <div class="grid grid-cols-4 md:grid-cols-5 2xl:grid-cols-6 gap-3 mt-[10px]">
                        <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p" class="bg-deposit-preset-box rounded-[5px] px-2 py-3 transition text-base" :class="`${config.public.ENV != 'production' ? 'staging' : ''} ${depositAmount == p ? 'active border-2' : 'my-[1px]'}`" @click="selectPresetAmount(p)">
                            <div class="deposit_amount_circle">
                                <div class="deposit_amount_circle_inner"></div>
                            </div>
                            <div>{{ $fn(p) }}</div>
                        </button>
                    </div>
                </div>
            </div>
            <div class="mt-3 md:mt-6 mx-auto">
                <button v-if="!requesting" type="button" @click="goToCreditCardPage" class="btn w-[200px] merchant_text_color text-sm bg-main mx-auto !block uppercase shining slow deposit">{{ $t('deposit') }}</button>
                <Spinner v-else />
            </div>
        </div>
        <div v-if="step == 2" class="mt-[20px]">
            <div>
                <DForm @submit="handleSubmit">
                    <div class="grid grid-cols-1 gap-5">
                        <div class="flex flex-col gap-2">
                            <div class="text-base font-semibold">{{ $t('deposit_amount') }}</div>
                            <input v-model="depositAmount" class="o-input !py-3 !text-xs md:!text-base o-number " type="number"
                                @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0" :disabled="true"/>
                            <DError v-model="form.amount" required />    
                        </div>
                        <div class="flex justify-between mt-3">
                            <div class="text-base font-semibold">{{ $t('credit_debit_card') }}</div>
                            <div class="flex justify-center items-center gap-1">
                                <img class="w-[25px]" src="~/assets/img/VISA.png" />
                                <img class="w-[30px] h-[20px]" src="~/assets/img/master.png" />
                            </div>
                        </div>
                        <div class="flex flex-col gap-2">
                            <div class="text-base font-semibold">{{ $t('card_number') }}</div>
                            <input v-model="form.card_number" class="o-input !py-3 !text-xs md:!text-base o-number " type="number"
                                @keydown="$filterAmountInput" step="any" inputmode="decimal" :placeholder="$t('card_number')" />
                            <DError v-model="form.card_number" required />
                        </div>
                        <div class="flex flex-col gap-2">
                            <div class="text-base font-semibold">{{ $t('name_on_card') }}</div>
                            <input v-model="form.name_on_card" class="o-input !py-3 !text-xs md:!text-base " step="any" :placeholder="$t('name_on_card')" />
                            <DError v-model="form.name_on_card" required />    
                        </div>
                        <div>
                            <div class="flex w-full gap-2">
                                <div class="flex w-1/2 gap-2">
                                    <div class="flex flex-col gap-2 w-full">
                                        <div class="text-base font-semibold">{{ $t('expired_date') }}</div>
                                        <div class="w-full flex gap-2">
                                            <div class="w-1/2">
                                                <input v-model="form.expired_date_month" class="o-input !py-3 !text-xs md:!text-base o-number " @keydown="$filterAmountInput" step="any" :maxlength="2"
                                                    :placeholder="$t('mm')" />
                                                <DError v-model="form.expired_date_month" required />   
                                            </div>
                                            <div class="w-1/2">
                                                <input v-model="form.expired_date_year" class="o-input !py-3 !text-xs md:!text-base o-number " @keydown="$filterAmountInput" step="any" maxlength="2"
                                                    :placeholder="$t('yy')" />
                                                <DError v-model="form.expired_date_year" required />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col gap-2 w-1/2">
                                    <div class="text-base font-semibold">{{ $t('cvv') }}</div>
                                    <input v-model="form.cvv" class="o-input !py-3 !text-xs md:!text-base o-number "
                                        @keydown="$filterAmountInput" step="any" :placeholder="$t('cvv')" :maxlength="3"/>
                                    <DError v-model="form.cvv" required />
                                </div>
                            </div>
                        </div>
                        <div class="text-center mt-3">
                            <button type="submit" :disabled="requesting" class="btn text-sm bg-main w-[200px] uppercase mx-auto !merchant_text_color shining">{{ $t('deposit') }}</button>
                        </div>
                    </div>
                </DForm>
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const redirect_locale = useCookie('redirect_locale', {path: '/'});

//injects
const methods = inject('methods') // from deposit.vue
const selectedMethodIndex = inject('selectedMethodIndex') // from deposit.vue
const channels = inject('channels') // from deposit.vue
const currency = inject('currency') // from deposit.vue
const presetAmountsApi = inject('presetAmountsApi')
const channelNames = inject('channelNames')

//emits
const emit = defineEmits(['submit'])

//default imports
const { t } = useI18n()
const { $api, $fn, $pub, $trackEvent, $toast } = useNuxtApp()

//refs
const selectedBankIndex = ref(0)
const selectedChannel = ref('')
const step = ref(1)
const depositAmount = ref()
const amountError = ref('')
const requesting = ref(false)
const form = ref({
    card_number: '',
    name_on_card: '',
    expired_date_month: '',
    expired_date_year: '',
    cvv: ''
})

onMounted(() => {
    const channelKeys = Object.keys(channels.value)
    if (channelKeys.length > 0) {
        selectedChannel.value = channelKeys[0]
    }
})

watch(selectedMethodIndex, () => {
    if (selectedMethodIndex.value != -1) {
        const channelKeys = Object.keys(channels.value)
        if (channelKeys.length > 0) {
            selectedChannel.value = channelKeys[0]
        }
    }
})
const banks = computed(() => {
    if (!channels.value || !selectedChannel.value) {
        return []
    }
    return channels.value?.[selectedChannel.value] || []
})

const selectBank = (bankIndex) => {
    if (!requesting.value) {
        selectedBankIndex.value = bankIndex
    }
}

const selectedBank = computed(() => {
    if (!banks.value || !banks.value[selectedBankIndex.value]) return null
    return banks.value[selectedBankIndex.value]?.list?.[0]
})

const displayFee = computed(() => {
    let display = ''
    if (selectedBank.value?.processing_fee_percent) {
        if (parseFloat(selectedBank.value?.processing_fee_percent)) {
            display += `${parseFloat(selectedBank.value?.processing_fee_percent)}%`
        }

        if (parseFloat(selectedBank.value.processing_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(selectedBank.value.processing_fee_amount), 2, 0)}`
        }
    }
    if (display == '') {
        display = '0.00'
    }
    return display
})

const ratio = computed(() => {
    let display = null
    if (selectedBank.value && config.public.ENV != 'production') {
        if (selectedBank.value.ratio) {
            display = `${selectedBank.value.ratio.split(":").map(n => Number(n.trim()))[0]} : ${currency.value} ${selectedBank.value.ratio.split(":").map(n => Number(n.trim()))[1]}`
        }
    }
    return display
})

const finalAmount = computed(() => {
    if (selectedBank.value && depositAmount.value) {
        const depositAmountValue = parseFloat(depositAmount.value);
        const processingFeePercent = parseFloat(selectedBank.value.processing_fee_percent) || 0;
        const processingFeeAmount = parseFloat(selectedBank.value.processing_fee_amount) || 0;
        /* const depositFeePercent = parseFloat(channels.value[selectedBankIndex.value].deposit_fee_percent) || 0;
        const depositFeeAmount = parseFloat(channels.value[selectedBankIndex.value].deposit_fee_amount) || 0; */

        let finalAmount = depositAmountValue
        finalAmount -= ((depositAmountValue * (processingFeePercent / 100))/*  + (depositAmountValue * (depositFeePercent / 100)) */)
        finalAmount -= (processingFeeAmount /* + depositFeeAmount */)

        return finalAmount
    }

    return 0;
});

const presetAmounts = computed(() => {
    if(presetAmountsApi.value.length > 0){
        return presetAmountsApi.value
    }
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

    try {
        if (selectedBank.value && parseInt(selectedBank.value.suggestion_amount_status) == 1 && selectedBank.value.suggestion_amount) {
            let presetDataArray = selectedBank.value.suggestion_amount.trim().split(',').map(a => parseFloat(a))
            presetDataArray = presetDataArray.filter(a => !isNaN(a))
            
            if (presetDataArray.length > 0) {
                presets = presetDataArray
            }
        }
    }
    catch(err) {

    }
    finally {
        return presets
    }
})


const allowedPresetAmounts = computed(() => {
    if (!selectedBank.value) {
        return presetAmounts.value
    }
    else {
        return presetAmounts.value.filter(p => p >= selectedBank.value?.min_deposit && p <= selectedBank.value?.max_deposit)
    }
})


const selectPresetAmount = (amount) => {
    depositAmount.value = amount
}


watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})

const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < selectedBank.value?.min_deposit) {
        return t('error_min', { n: $fn(selectedBank.value?.min_deposit, 2) })
    }
    else if (depositAmount.value > selectedBank.value.max_deposit) {
        return t('error_max', { n: $fn(selectedBank.value.max_deposit, 2) })
    }
    return null
}

const goToCreditCardPage = () => {
    amountError.value = amountErrorCheck()
    if (amountError.value) return
    nextTick(() => {
        step.value = 2
    })
}


const handleSubmit = async (e) => {
    if(!e.isValid || requesting.value) return

    // error checking
    amountError.value = amountErrorCheck()
    if (amountError.value) return
    requesting.value = true

    const params = {
        amount: depositAmount.value,
        currency: currency.value,
        pay_t: selectedBank.value.payment_type,
        payment_type: selectedBank.value.payment_type,
        payment_code: selectedBank.value.payment_code,
        payment_method: selectedBank.value.payment_method || selectedBank.value.payment_type,
        bank_id: selectedBank.value.id,
        card_number: form.value.card_number,
        card_name: form.value.name_on_card,
        exp_month: form.value.expired_date_month,
        exp_year: form.value.expired_date_year,
        cvv: form.value.cvv,
        method: selectedBank.value.payment_method || selectedBank.value.payment_type,
        fullname: form.value.name_on_card
    }

    const res = await $api('deposit/add-deposit', params)
    if(!res.status) {
        requesting.value = false
        emit('submit', res)
        return
    }

    $trackEvent('deposit')

    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
}

const channelImage = (bank_image, flag = false) => {
    if (!bank_image) {
        return `${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`
    } else if(bank_image && flag) {
        return `${config.public.COMMON_BUCKET}bank_image3/${bank_image}?v=${config.public.VERSION}`
    } else {
        return `${config.public.COMMON_BUCKET}bank_image/${bank_image}?v=${config.public.VERSION}`
    }
}

</script>

<style scoped>
.deposit-channel-btn {
    border: 1px solid var(--text-light);
}

.deposit-channel-btn.selected {
    border: 1px solid var(--primary);
    color: var(--primary);
}
</style>