<template>
    <div>
        <div class="text-sm capitalize" v-if="methods && selectedMethodIndex != null">{{ page == 'bank_transfer' ? (['8mbets','mamubaji', 'majubaji'].includes(config.public.MERCHANT) ? $t('mobile_banking') : $t('bank_transfer')) : page == 'qr_code' ? 'QR Code' : page }}</div>
        <hr class="my-3">
        <div class="grid gap-3 grid-cols-3">
            <button v-for="(m, i) in channels" :key="m.type" class="deposit-method"
                :class="{ selected: i == selectedChannelIndex }" @click="selectChannel(i)">
                <div>
                    <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full mx-auto">
                    <img v-else :src="`${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full mx-auto">
                </div>
                <div class="text-xs mt-2">{{ m.bank_name }}</div>
                <div class="deposit-method-check">
                    <img src="~/assets/img/icons/c
                    heckmark.png">
                </div>
            </button>
        </div>
        <div v-if="selectedChannelIndex != -1">
            <hr class="my-4">
            <div v-if="!isRapidAuto" ref="detailsAnchor" class="text-sm mt-3">{{ $t('bank_details') }}</div>
            <div v-else-if="isRapidAuto && settings && settings.express_minimum_deposit && settings.express_maximum_deposit" class="flex justify-between align-center" ref="detailsAnchor">
                <div class="text-sm mt-3">{{ $t('bank_details') }}</div>
                <div class="text-sm mt-3 deposit-quota-value-text">
                    {{ currency }}&nbsp;{{ $fn(settings.express_minimum_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(settings.express_maximum_deposit, 2, 0) }}
                </div>
            </div>
            <hr class="my-3">
            <div class="border deposit-method-border-color rounded-md px-3 py-4 bg-[var(--auth-input-wrapper-bg)]">
                <div class="pb-5" v-if="channels[selectedChannelIndex].qr_img">
                    <img :src="`${config.public.PUBLIC_FE_BUCKET}${channels[selectedChannelIndex].qr_img}`" class="mx-auto w-[130px] rounded-[5px] border deposit-method-border-color" />
                </div>
                <div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3">
                        <div class="uppercase text-sm">{{ channels[selectedChannelIndex].account_holder_name }}
                        </div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_holder_name" />
                    </div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3 mt-4">
                        <div class="uppercase text-sm">{{ channels[selectedChannelIndex].account_number }}
                        </div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_number" />
                    </div>
                    <div v-if="channels[selectedChannelIndex].branch_display && channels[selectedChannelIndex].branch_display == '1' && channels[selectedChannelIndex].bank_branch" class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3 mt-4">
                        <div class="uppercase text-sm">{{ channels[selectedChannelIndex].bank_branch }}
                        </div>
                        <CopyButton :copyText="channels[selectedChannelIndex].bank_branch" />
                    </div>
                </div>
            </div>
            <div class="mt-3 text-sm">{{
                $t('deposit_info') }}</div>
            <hr class="my-3">
            <div class="pb-3 mobile_view">
                <template v-if="!isRapidAuto">
                    <div>
                        <div class="text-sm">{{ $t('deposit_channel') }}</div>
                        <div class="mt-2 deposit-channel-wrapper">
                            <Select v-model="selectedDepositChannel" :options="depositChannels" selectClass="bg-inp-2-imp !py-3" />
                        </div>
                    </div>
                    <div class="mt-4 grid gap-3">
                        <div class="flex items-center justify-between">
                            <div v-if="['changwin9'].includes(config.public.MERCHANT)" class="text-xs">{{ $t('deposit_quota_changwin9') }}</div>
                            <div v-else class="text-xs">{{ $t('deposit_quota') }}</div>
                            <div class="deposit-quota-value-text text-xs font-bold">{{ currency
                            }}&nbsp;{{ $fn(channels[selectedChannelIndex].min_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(channels[selectedChannelIndex].max_deposit, 2, 0) }}</div>
                        </div>
                        <div>
                            <div class="o-input-wrapper left">
                                <div class="o-icon left !text-text-base text-sm !left-7 font-bold deposit_quota_currency">
                                    {{ currency }}</div>
                                <input class="o-input !py-3 !pl-12 !text-sm !text-right o-number deposit_input" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any"
                                    inputmode="decimal" placeholder="0" :disabled="requesting" />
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
                            <div class="deposit-receivable-amount text-xs font-bold mt-2">{{ currency }}&nbsp;{{
                                $fn(finalAmount, 2, 0) }}</div>
                        </div>
                    </div>
                    <div class="mt-3" v-if="allowedPresetAmounts.length > 0">
                        <div class="grid grid-cols-4 gap-3">
                            <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p"
                                class="border bg-deposit-preset-box rounded-[5px] p-2 transition text-xs"
                                :class="depositAmount == p ? 'active border-2' : 'my-[1px]'" @click="selectPresetAmount(p)">{{
                                    $fn(p) }}</button>
                        </div>
                    </div>
                    <div v-if="showTransactionID && ['8mbets'].includes(config.public.MERCHANT) &&  dashboardStore?.data?.currency == 'NPR'" class="my-4">
                        <img class="max-w-full" :src="$pub(`/img/transaction_id_img_${dashboardStore.data.currency}.jpg`)"/>
                    </div>
                    <div v-if="showTransactionID" class="mt-4 mb-3 grid gap-3">
                        <div class="flex items-center justify-between">
                            <div class="text-xs">{{ $t('transaction_id') }} <span>/ TRX ID</span></div>
                        </div>
                        <div class="o-input-wrapper">
                            <input class="o-input !py-3 !text-sm !text-left o-number deposit_input" type="text" v-model="transactionId" :placeholder="$t('please_enter_transaction_id')" />
                        </div>
                        <div v-if="transactionIDError" class="mt-1 _df_ErrMsg">{{ transactionIDError }}</div>
                    </div>
                </template>

                <div class="flex flex-col">
                    <div>
                        <hr class="my-3">
                        <div>
                            <ReceiptInput :key="receiptInputKey" :disabled="requesting" @change="handleReceipts" :maxFiles="isRapidAuto ? 1 : 2" />
                            <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <MobileSubmitFooter v-if="!isRapidAuto" :loading="requesting" @submit="requestDeposit" ctaClass="deposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string'" />
                <MobileSubmitFooter v-else :loading="requesting" @submit="requestRapidDeposit" ctaClass="deposit" :disabled="typeof receiptError == 'string'" />
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const currency = inject('currency')
const channels = inject('channels')  // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositOnlineBanking.vue
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()

const page = inject('page')
const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')
const settings = inject('settings');

const receiptInputKey = ref(1)

//  processing fee display
const displayFee = computed(() => {
    let display = ''
    if (channels.value[selectedChannelIndex.value]) {
        if (parseFloat(channels.value[selectedChannelIndex.value].processing_fee_percent)) {
            display += `${parseFloat(channels.value[selectedChannelIndex.value].processing_fee_percent)}%`
        }

        if (parseFloat(channels.value[selectedChannelIndex.value].processing_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(channels.value[selectedChannelIndex.value].processing_fee_amount), 2, 0)}`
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
    if (channels.value[selectedChannelIndex.value]) {
        if (parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_percent)) {
            display += `${parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_percent)}%`
        }

        if (parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_amount), 2, 0)}`
        }
    }
    if (display == '') {
        display = '0.00'
    }
    return display
})

//show or hide transaction_id input
// const showTransactionID = computed(() => {
//     if(channels.value[selectedChannelIndex.value]) {
//         if(parseInt(channels.value[selectedChannelIndex.value].telegram_bot) == 1 && config.public.ENV != 'production' && config.public.MERCHANT == '8mbets') {
//             return true
//         }
//         return false
//     }
// })

//  calculate final amount 
const finalAmount = computed(() => {
    if (channels.value[selectedChannelIndex.value] && depositAmount.value) {
        const depositAmountValue = parseFloat(depositAmount.value);
        const processingFeePercent = parseFloat(channels.value[selectedChannelIndex.value].processing_fee_percent) || 0;
        const processingFeeAmount = parseFloat(channels.value[selectedChannelIndex.value].processing_fee_amount) || 0;
       /*  const depositFeePercent = parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_percent) || 0;
        const depositFeeAmount = parseFloat(channels.value[selectedChannelIndex.value].deposit_fee_amount) || 0; */

        let finalAmount = depositAmountValue
        finalAmount -= ((depositAmountValue * (processingFeePercent / 100)) /* + (depositAmountValue * (depositFeePercent / 100)) */)
        finalAmount -= (processingFeeAmount /* + depositFeeAmount */)

        return finalAmount
    }

    return 0;
});


/* Scroll form into view after selecting channel */
// const detailsAnchor = ref()
// const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher')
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

const { t } = useI18n()
const depositChannels = [{
    text: t('online_banking'),
    value: 'online_banking'
}, {
    text: 'ATM',
    value: 'atm'
}]

const selectedDepositChannel = ref('online_banking')

const { $api, $fn, $upload, $toast, $trackEvent,  $pub} = useNuxtApp()

// const presetAmounts = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]
const presetAmounts = computed(() => {
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

    if (['jw8','champ191'].includes(config.public.MERCHANT) && currency.value == 'THB') {
        presets = [100,300,500,1000,3000]
    }
    if ((config.public.MERCHANT == '8mbets' && currency.value != 'NPR') || config.public.MERCHANT == 'jaya11') {
        presets = [50, 100, 200, 300, 400, 500, 1000, 1500, 2000, 2500]
    }
    if (config.public.MERCHANT == 'mamubaji') {
        presets = [300, 500, 1000, 2000, 5000, 10000, 25000]
    }
    if (config.public.MERCHANT == 'majubaji') {
        presets = [300, 500, 1000, 2000, 5000, 10000, 25000]
    }
    if (config.public.MERCHANT == 'cambo8' && currency.value == 'SGD') {
        presets = [50, 100, 200, 300, 500, 1000, 1500, 2000, 2500, 5000]
    }
    if (config.public.MERCHANT == '8mbets' && currency.value == 'NPR') {
        presets = [300, 500, 600, 1200, 1500, 2000, 2500]
    }
    if (config.public.MERCHANT == 'mr8' || config.public.MERCHANT == 'pokiesroad' || config.public.MERCHANT == 'fastpokies') {
        presets = [10, 20, 30, 50, 100, 200, 300, 500, 1000, 2000]
    }

    try {
        if (selectedChannelIndex.value != -1 && parseInt(channels.value[selectedChannelIndex.value].suggestion_amount_status) == 1 && channels.value[selectedChannelIndex.value].suggestion_amount) {
            let presetDataArray = channels.value[selectedChannelIndex.value].suggestion_amount.trim().split(',').map(a => parseFloat(a))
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
    if (!selectedChannelIndex.value == -1) {
        return presetAmounts.value
    }
    else {
        return presetAmounts.value.filter(p => p >= channels.value[selectedChannelIndex.value].min_deposit && p <= channels.value[selectedChannelIndex.value].max_deposit)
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
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < channels.value[selectedChannelIndex.value].min_deposit) {
        return t('error_min', { n: $fn(channels.value[selectedChannelIndex.value].min_deposit, 2) })
    }
    else if (depositAmount.value > channels.value[selectedChannelIndex.value].max_deposit) {
        return t('error_max', { n: $fn(channels.value[selectedChannelIndex.value].max_deposit, 2) })
    }
    return null
}

const transactionId = ref('')
const transactionIDError = ref('')
watch(transactionId, () => {
    transactionIDError.value = transactionIDErrorCheck()
})
const transactionIDErrorCheck = () => {
    if (transactionId.value && transactionId.value.includes(' ')) {
        transactionId.value = transactionId.value.replace(/\s/g, '')
    }

    if(config.public.MERCHANT == '8mbets' && dashboardStore?.data?.currency == 'NPR'){
        if (transactionId.value && transactionId.value.length < 6) {
            return t('error_minlength', { n: 6 })
        }
        if (transactionId.value && transactionId.value.length > 30) {
            return t('error_maxlength', { n: 30 })
        }
        return null
    }

    if (!transactionId.value) {
        return t('error_required')
    }
    
    if (transactionId.value && transactionId.value.length < 8) {
        return t('error_minlength', { n: 8 })
    }
    if (transactionId.value && transactionId.value.length > 30) {
        return t('error_maxlength', { n: 30 })
    }
    return null
}

let receipts = []
const handleReceipts = (files) => {
    receipts = []
    files.forEach(receipt => {
        receipts.push(receipt.file)
    })
    receiptError.value = receiptErrorCheck()
}
const clearReceipts = () => {
    handleReceipts([])
    receiptError.value = ''
}
const receiptError = ref('')
const receiptErrorCheck = () => {
    if (receipts.length == 0) {
        return t('error_required')
    }
    return null
}

const emit = defineEmits(['submit'])
const requesting = ref(false)
const requestDeposit = async () => {
    if (requesting.value) return

    // error checking
    amountError.value = amountErrorCheck()
    receiptError.value = receiptErrorCheck()
    // mamubaji,8mbets,jaya11,majubaji
    if (showTransactionID.value){
        transactionIDError.value = transactionIDErrorCheck()
    }

    if (amountError.value || transactionIDError.value || receiptError.value) return
    requesting.value = true

    // upload receipts
    const uploads = await Promise.all(receipts.map(r => $upload(r, 1, {bankId: channels.value[selectedChannelIndex.value].id})))
    let hasUploadError = false
    uploads.forEach(u => {
        if (!u.status) hasUploadError = true
    })
    if (hasUploadError) {
        requesting.value = false
        $toast(false, t('upload_failed'))
        return
    }

    requesting.value = true
    // compile receipt params
    let receiptToSend = null
    /* if (uploads.length == 1) {
         receiptToSend = uploads[0].data.key
     }
     else if (uploads.length > 1) { */
    receiptToSend = uploads.map(u => u.data.key).join(',') // seems weird, but following lucky dragon, is sending string instead of array...
    // }

    let res = null
    const params = {
        amount: depositAmount.value,
        payment_method: 'bank',
        txid: transactionId.value,
        bank_id: channels.value[selectedChannelIndex.value].id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: methods.value[selectedMethodIndex.value].type,
        // processing_fee_percent: 10.2,
        // processing_fee_amount: 10
    }

    if (parseInt(channels.value[selectedChannelIndex.value].rapid_auto)) {
        const mainStore = useMainStore()
        const route = useRoute()
        const isApp = useCookie('isApp')
        params.language = mainStore.lang
        params.langCountry = `${mainStore.lang}-${mainStore.country}`
        
        const formData = new FormData()
        for (let p in params) {
            formData.append(p, params[p])
        }
   
        for (let r in receipts) { 
            formData.append('receipt_file', receipts[r])
        }
        res = await $fetch('/api/deposit/add-deposit', {
            method: 'POST',
            body: formData,
            headers: {
                page: route.path,
                domain: typeof window == 'object' ? window.location.host : '',
                device: isApp.value ? 'app' : isMobile ? 'mobile' : 'desktop',
            }
        })
    }
    else {
        res = await $api('deposit/add-deposit', params)
    }
    requesting.value = false
    emit('submit', res)

    if (!res.status) {
        $toast(false, res.msg)
        receiptInputKey.value += 1
        clearReceipts()
        return
    }

    if (res.status) {
        $trackEvent('deposit', {
            currency: currency.value,
            value: depositAmount.value
        })
    }
}




/* rapid auto */
const isRapidAuto = computed(() => {
    return channels.value[selectedChannelIndex.value]?.rapid_auto == '1'
})

const requestRapidDeposit = async() => {
    if (requesting.value) return

    // error checking
    receiptError.value = receiptErrorCheck()

    if (receiptError.value) return
    requesting.value = true

    // upload receipts
    const uploads = await Promise.all(receipts.map(r => $upload(r, 1, {bankId: channels.value[selectedChannelIndex.value].id})))
    let hasUploadError = false
    uploads.forEach(u => {
        if (!u.status) hasUploadError = true
    })
    if (hasUploadError) {
        requesting.value = false
        $toast(false, t('upload_failed'))
        return
    }

    requesting.value = true
    // compile receipt params
    let receiptToSend = null
    receiptToSend = uploads.map(u => u.data.key).join(',') // seems weird, but following lucky dragon, is sending string instead of array...
    const params = {
        // amount: depositAmount.value,
        payment_method: 'bank',
        // txid: transactionId.value,
        bank_id: channels.value[selectedChannelIndex.value].id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: channels.value[selectedChannelIndex.value].bank_type,
        rapid_auto: '1'
    }

    const mainStore = useMainStore()
    const route = useRoute()
    const isApp = useCookie('isApp')
    
    params.language = mainStore.lang
    params.langCountry = `${mainStore.lang}-${mainStore.country}`

    const formData = new FormData()
    for (let p in params) {
        formData.append(p, params[p])
    }

    for (let r in receipts) { 
        formData.append('receipt_file', receipts[r])
    }
    
    const res = await $fetch('/api/deposit/add-deposit', {
        method: 'POST',
        body: formData,
        headers: {
            page: route.path,
            domain: typeof window == 'object' ? window.location.host : '',
            device: isApp.value ? 'app' : isMobile ? 'mobile' : 'desktop',
        }
    })
    requesting.value = false

    if (res.status) {
        $trackEvent('deposit', {
            currency: currency.value,
            // value: depositAmount.value
        })
    }

    if (!res.status) {
        receiptInputKey.value += 1
        clearReceipts()
    }

    emit('submit', res)
}

//show or hide transaction_id input
const showTransactionID = computed(() => {
    if ((selectedChannelIndex.value > -1 && channels.value[selectedChannelIndex.value]?.telegram_bot == 1) || currency.value == 'BDT') {
        return true
    }
    return false
})
</script>

<style scoped>
.deposit-channel-wrapper :deep(.o-select-container) {
    background-color: #fff;
}
</style>