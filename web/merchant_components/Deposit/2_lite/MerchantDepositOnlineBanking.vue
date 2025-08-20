<template>
    <div>
        <div class="deposit-method-border-color py-3">
            <div ref="detailsAnchor" class="text-sm">{{ $t('deposit_channel') }}</div>
            <hr class="my-3">
            <div class="grid gap-3 grid-cols-3">
                <button v-for="(m, i) in channels" :key="m.type" class="deposit-method" :class="{ selected: i == selectedChannelIndex }" @click="selectChannel(i)">
                    <div>
                        <img :src="`${channelImage(m.bank_image)}`" class="h-full max-h-8 max-w-full mx-auto">
                    </div>
                    <div class="text-xs mt-2">{{ m.bank_display }}</div>
                    <div class="deposit-method-check">
                        <img src="~/assets/img/icons/checkmark.png">
                    </div>
                </button>
            </div>
            <div v-if="selectedChannel.id">
                <hr class="my-4">
                <div class="grid gap-3">
                    <div class="flex items-center justify-between">
                        <div v-if="['changwin9'].includes(config.public.MERCHANT)" class="text-xs">{{ $t('deposit_quota_changwin9') }}</div>
                        <div v-else class="text-xs">{{ $t('deposit_quota') }}</div>
                        <div class="deposit-quota-value-text text-xs font-bold">{{ currency }}&nbsp;{{ $fn(selectedChannel.min_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(selectedChannel.max_deposit, 2, 0) }}</div>
                    </div>
                    <div>
                        <div class="o-input-wrapper left">
                            <div class="o-icon left !text-text-base text-sm !left-7 font-bold">{{ currency }}</div>
                            <input class="o-input !py-3 !pl-12 !text-sm !text-right o-number deposit_input2" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0" :disabled="requesting" />
                        </div>
                        <div v-if="currency == 'IDR'" class="text-sm flex justify-end">= {{ currency }} {{depositAmount ? $fn(depositAmount * 1000, 2) : '0.00'}}</div>
                    </div>
                    <div v-if="amountError" class="text-right">
                        <div class="_df_ErrMsg !text-xs">{{ amountError }}</div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="text-sm">{{ $t('processing_fees') }}</div>
                        <div class="text-xs">{{ displayFee }}</div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="text-sm">{{ $t('receivable_amount') }} <span v-if="currency == 'IDR'">({{$t('scale')}} 1:1000)</span></div>
                        <div class="deposit-receivable-amount text-xs font-bold mt-2">{{ currency }}&nbsp;{{ $fn(finalAmount, 2, 0) }}</div>
                    </div>
                </div>
                <div class="mt-3" v-if="allowedPresetAmounts.length > 0">
                    <div class="grid grid-cols-4 gap-3">
                        <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p" class="border bg-deposit-preset-box-2 rounded-[5px] p-2 transition text-xs" :class="depositAmount == p ? 'active border-2' : 'my-[1px]'" @click="selectPresetAmount(p)">{{ $fn(p) }}</button>
                    </div>
                </div>
                <div v-if="currency == 'BRL'" class="mt-4">
                    <input type="text" @input="$filterNameInput" v-model="fullname" :disabled="requesting"
                        class="o-input !py-3 !text-sm" :placeholder="$t('enter_your_full_name_dot')" autocapitalize="off">
                    <div v-if="fullnameError" class="mt-1 _df_ErrMsg !text-xs">{{ fullnameError }}</div>
                </div>
            </div>
        </div>
        <div>
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" ctaClass="deposit" :disabled="typeof amountError == 'string' || typeof fullnameError == 'string'" />
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const methods = inject('methods') // from deposit.vue
const selectedMethodIndex = inject('selectedMethodIndex') // from deposit.vue
const channels = inject('channels') // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositMain.vue
const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher') // from MerchantDepositMain.vue

const currency = inject('currency') // from deposit.vue
const selectChannel = inject('selectChannel')
const handleApplyPromotion = inject('handleApplyPromotion')

/* processing fee display */
const displayFee = computed(() => {
    let display = ''
    if (selectedChannel.value.processing_fee_percent) {
        if (parseFloat(selectedChannel.value.processing_fee_percent)) {
            display += `${parseFloat(selectedChannel.value.processing_fee_percent)}%`
        }

        if (parseFloat(selectedChannel.value.processing_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(selectedChannel.value.processing_fee_amount), 2, 0)}`
        }
    }
    if (display == '') {
        display = '0.00'
    }
    return display
})

// deposit fee display
const depositFee = computed(() => {
    let display = ''
    if (selectedChannel.value.deposit_fee_percent) {
        if (parseFloat(selectedChannel.value.deposit_fee_percent)) {
            display += `${parseFloat(selectedChannel.value.deposit_fee_percent)}%`
        }

        if (parseFloat(selectedChannel.value.deposit_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(selectedChannel.value.deposit_fee_amount), 2, 0)}`
        }
    }
    if (display == '') {
        display = '0.00'
    }
    return display
})

//  calculate final amount 
const finalAmount = computed(() => {
    if (selectedChannel.value && depositAmount.value) {
        const depositAmountValue = parseFloat(depositAmount.value);
        const processingFeePercent = parseFloat(selectedChannel.value.processing_fee_percent) || 0;
        const processingFeeAmount = parseFloat(selectedChannel.value.processing_fee_amount) || 0;
        /* const depositFeePercent = parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_percent) || 0;
        const depositFeeAmount = parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_amount) || 0; */

        let finalAmount = depositAmountValue
        finalAmount -= ((depositAmountValue * (processingFeePercent / 100))/*  + (depositAmountValue * (depositFeePercent / 100)) */)
        finalAmount -= (processingFeeAmount /* + depositFeeAmount */)

        return finalAmount
    }

    return 0;
});


const channelImage = (bank_image) => {
    if (!bank_image) {
        return `${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`
    }
    return `${config.public.COMMON_BUCKET}bank_image/${bank_image}`;
}
/* Scroll form into view after selecting channel */
// const detailsAnchor = ref()
// watch(selectedChannelIndexWatcher, () => {
//     nextTick(() => {
//         if (detailsAnchor.value) {
//             const rect = detailsAnchor.value.getBoundingClientRect()
//             let targetPosition = rect.top - 60 + document.documentElement.scrollTop
//             const maxPosition = window.document.documentElement.scrollHeight - targetPosition - 1
//             if (targetPosition > maxPosition) {
//                 targetPosition = maxPosition
//             }
//             window.scrollTo({
//                 top: targetPosition,
//                 behavior: 'smooth'
//             })
//         }
//     })
// })

const selectedChannel = computed(() => {
    if (selectedChannelIndex.value > -1) {
        if (methods.value[selectedMethodIndex.value].type == 'fpay-crypto') {
            return channels.value[selectedChannelIndex.value]
        }
        else {
            return channels.value[selectedChannelIndex.value].list[0]
        }
        
    }
    return {}
})

// const presetAmounts = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]
const presetAmounts = computed(() => {
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

    if (['jw8','champ191'].includes(config.public.MERCHANT) && currency.value == 'THB') {
        presets = [100,300,500,1000,3000]
    }
    if (config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'jaya11') {
        presets = [50, 100, 200, 300, 400, 500, 1000, 1500, 2000, 2500]
    }
    if (config.public.MERCHANT == 'mr8' || config.public.MERCHANT == 'pokiesroad' || config.public.MERCHANT == 'fastpokies') {
        presets = [10, 20, 30, 50, 100, 200, 300, 500, 1000, 2000]
    }
    try {
        if (selectedChannel.value && parseInt(selectedChannel.value.suggestion_amount_status) == 1 && selectedChannel.value.suggestion_amount) {
            let presetDataArray = selectedChannel.value.suggestion_amount.trim().split(',').map(a => parseFloat(a))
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
    if (!selectedChannel.value.id) {
        return presetAmounts.value
    }
    else {
        return presetAmounts.value.filter(p => p >= selectedChannel.value.min_deposit && p <= selectedChannel.value.max_deposit)
    }
})

const depositAmount = ref()
const selectPresetAmount = (amount) => {
    depositAmount.value = amount
}

const amountError = ref('')
watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})

const { t } = useI18n()
const { $api, $fn, $pub, $trackEvent } = useNuxtApp()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < selectedChannel.value.min_deposit) {
        return t('error_min', { n: $fn(selectedChannel.value.min_deposit, 2) })
    }
    else if (depositAmount.value > selectedChannel.value.max_deposit) {
        return t('error_max', { n: $fn(selectedChannel.value.max_deposit, 2) })
    }
    return null
}

const fullname = ref('')
const fullnameError = ref(null)
watch(fullname, () => {
    fullnameError.value = fullnameErrorCheck()
})
const fullnameErrorCheck = () => {
    if (currency.value != 'BRL') { // only when currency = BRL need fullname
        return null
    }

    var fullname = fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "");

    if (!fullname) {
        return t('error_required')
    }
    else if (fullname.length < 3) {
        return t('error_minlength', { n: 3 })
    }
    else if (fullname.length > 128) {
        return t('error_maxlength', { n: 128 })
    }
    return null
}

const redirect_locale = useCookie('redirect_locale', {path: '/'});
const emit = defineEmits(['submit'])
const requesting = ref(false)
const requestDeposit = async () => {
    if (requesting.value) return

    amountError.value = amountErrorCheck()
    if (amountError.value) return

    fullnameError.value = amountErrorCheck()
    if (fullnameError.value) return

    requesting.value = true
    const res = await $api('deposit/add-deposit', {
        amount: depositAmount.value,
        payment_type: selectedChannel.value.payment_type,
        bank_id: selectedChannel.value.id,
        pay_t: selectedChannel.value.payment_type,
        payment_code: selectedChannel.value.payment_code,
        payment_method: selectedChannel.value.payment_method || selectedChannel.value.payment_type,
        currency: currency.value,
        fullname: fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        method: methods.value[selectedMethodIndex.value].type
    })
    if (!res.status) {
        requesting.value = false
        emit('submit', res)
        return
    }

    $trackEvent('deposit', {
        currency: currency.value,
        value: depositAmount.value
    })
    const promotion = await handleApplyPromotion()
    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
    else if (res.data?.data?.post_data) {
        const form = document.createElement("form");
        // form.setAttribute("target", "_blank");
        // form.setAttribute("id","pompayform");
        form.setAttribute("action",res.data.data.url);
        form.setAttribute("method","POST");
        for (const [key, value] of Object.entries(res.data.data.post_data)){
            let hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value || "");
            form.appendChild(hiddenField);
        }

        document.body.appendChild(form);
        form.submit();
        requesting.value = false
    }
}
</script>