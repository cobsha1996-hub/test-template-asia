<template>
    <div>
        <div class="text-sm" v-if="methods && selectedMethodIndex != null">{{ ['8mbets','mamubaji','majubaji'].includes(config.public.MERCHANT) ? $t('mobile_banking') : $t('bank_transfer') }}</div>
        <hr class="my-3">
        <div class="grid gap-3 grid-cols-3">
            <button v-for="(m, i) in channels" :key="m.type" class="deposit-method" :class="{selected: i == selectedChannelIndex}" @click="selectChannel(i)">
                <div>
                    <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full mx-auto">
                    <img v-else :src="`${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full mx-auto">
                </div>
                <div class="text-xs mt-2">{{ m.bank_name }}</div>
                <div class="deposit-method-check">
                    <img src="~/assets/img/icons/checkmark.png">
                </div>
            </button>
        </div>
        <div v-if="selectedChannelIndex != -1">
            <hr class="my-4">
            <div ref="detailsAnchor" class="text-sm mt-3">{{ $t('bank_details') }}</div>
            <hr class="my-3">
            <div class="border deposit-method-border-color rounded-md px-3 py-4 bg-[var(--auth-input-wrapper-bg)]">
                <div class="pb-5" v-if="channels[selectedChannelIndex].qr_img">
                    <img :src="`${config.public.PUBLIC_FE_BUCKET}${channels[selectedChannelIndex].qr_img}`" class="mx-auto w-[130px] rounded-[5px] border deposit-method-border-color" />
                </div>
                <div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3">
                        <div class="uppercase text-sm">{{ channels[selectedChannelIndex].account_holder_name }}</div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_holder_name" />
                    </div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3 mt-4">
                        <div class="uppercase text-sm">{{ channels[selectedChannelIndex].account_number }}</div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_number" />
                    </div>
                </div>
            </div>
            <div class="mt-3 text-sm">{{ $t('deposit_info') }}</div>
            <hr class="my-3">
            <div class="pb-3 mobile_view">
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
                        <div class="deposit-quota-value-text text-xs font-bold">{{ currency }}&nbsp;{{ $fn(channels[selectedChannelIndex].min_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(channels[selectedChannelIndex].max_deposit, 2, 0) }}</div>
                    </div>
                    <div class="o-input-wrapper left">
                        <div class="o-icon left !text-text-base text-sm !left-7 font-bold">{{currency}}</div>
                        <input class="o-input !py-3 !pl-12 !text-sm !text-right o-number deposit_input" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0" :disabled="requesting"/>
                    </div>
                    <div v-if="amountError" class="text-right">
                        <div class="_df_ErrMsg !text-xs">{{ amountError }}</div>
                    </div>
                </div>
                <div class="mt-3" v-if="allowedPresetAmounts.length > 0">
                    <div class="grid grid-cols-4 gap-3">
                        <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p" class="border bg-deposit-preset-box rounded-[5px] p-2 transition text-xs" :class="depositAmount == p ? 'active border-2': 'my-[1px]'" @click="selectPresetAmount(p)">{{ $fn(p) }}</button>
                    </div>
                </div>
                <div class="mt-3 flex flex-col">
                    <div>
                        <hr class="my-3">
                        <div>
                            <ReceiptInput :disabled="requesting" @change="handleReceipts" />
                            <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string'" ctaClass="deposit" />
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const currency = inject('currency')
const channels = inject('channels')  // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositOnlineBanking.vue
const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher') // from MerchantDepositOnlineBanking.vue
const config = useRuntimeConfig()

const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')

/* processing fee display */
const displayFee = computed(() => {
    let display = ''
    if (channels.value[selectedChannelIndex.value]) {
        if (parseFloat(channels.value[selectedChannelIndex.value].processing_fee_percent)) {
            display += `${parseFloat(channels.value[selectedChannelIndex.value].processing_fee_percent) * 100}%`
        } 
        
        if (parseFloat(channels.value[selectedChannelIndex.value].processing_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(channels.value[selectedChannelIndex.value].processing_fee_amount),2,0)}`
        }
    } 

    if (display == '') {
        display = '0.00'
    }
    
    return display
})

/* calculate final amount */
const finalAmount = computed(() => {
    if (channels.value[selectedChannelIndex.value] && depositAmount.value) {
        let finalAmount = 0
        let percent = parseFloat(channels.value[selectedChannelIndex.value].processing_fee_percent) || 0
        let amount = parseFloat(channels.value[selectedChannelIndex.value].processing_fee_amount) || 0
        finalAmount = depositAmount.value - (depositAmount.value * percent)
        finalAmount = finalAmount - amount
        return finalAmount
    }
    return 0
})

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

const {t} = useI18n()
const depositChannels = [{
    text: t('online_banking'),
    value: 'online_banking'
}, {
    text: 'ATM',
    value: 'atm'
}]

const selectedDepositChannel = ref('online_banking')

const {$api, $fn, $upload, $toast, $trackEvent} = useNuxtApp()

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
        return t('error_min', {n: $fn(channels.value[selectedChannelIndex.value].min_deposit, 2)})
    }
    else if (depositAmount.value > channels.value[selectedChannelIndex.value].max_deposit) {
        return t('error_max', {n: $fn(channels.value[selectedChannelIndex.value].max_deposit, 2)})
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
    if (amountError.value) return
    receiptError.value = receiptErrorCheck()
    if (receiptError.value) return
    requesting.value = true
    
    // upload receipts
    const uploads = await Promise.all(receipts.map(r => $upload(r)))
    let hasUploadError = false
    uploads.forEach(u => {
        if (!u.status) hasUploadError = true
    })
    if(hasUploadError) {
        requesting.value = false
        $toast(false, t('upload_failed'))
        return
    }

    // compile receipt params
     let receiptToSend = null
   /* if (uploads.length == 1) {
        receiptToSend = uploads[0].data.key
    }
    else if (uploads.length > 1) { */
        receiptToSend = uploads.map(u => u.data.key).join(',') // seems weird, but following lucky dragon, is sending string instead of array...
    // }

    const res = await $api('deposit/add-deposit', {
        amount: depositAmount.value,
        payment_method: 'bank',
        bank_id: channels.value[selectedChannelIndex.value].id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: methods.value[selectedMethodIndex.value].type
    })
    requesting.value = false
    emit('submit', res)

    if (res.status) {
       $trackEvent('deposit', {
            currency: currency.value,
            value: depositAmount.value
        })
    }
}
</script>

<style scoped>
.deposit-channel-wrapper :deep(.o-select-container) {
    background-color: #fff;
}
</style>