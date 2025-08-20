<template>
    <div class="pb-6">
        <div class="deposit_label">{{ $t('deposit_channel') }}</div>
        <div class="flex flex-wrap items-center gap-[20px] mt-[10px]" ref="depositChannelScroll">
            <button v-for="c in depositChannels" :key="c.value" class="deposit_channel_button" :class="`${c.value == selectedDepositChannel ? 'active' : ''}`" @click="selectedDepositChannel = c.value">
                <div class="deposit_channel_circle">
                    <div class="deposit_channel_circle_inner"></div>
                </div>
                <div class="deposit_channel_text">{{ c.text }}</div>
            </button>
        </div>
        <div class="deposit_label mt-[20px]">{{ $t('select_bank') }}</div>
        <div class="mt-[10px] grid grid-cols-4 md:grid-cols-5 2xl:grid-cols-6 gap-3" ref="bankListScroll">
            <button v-for="(m, i) in channels" :key="m.type" class="select_bank_button" :class="`${i == selectedChannelIndex ? 'active' : ''}`" @click="selectChannel(i)">
                <div class="select_bank_button_circle">
                    <div class="select_bank_button_circle_inner"></div>
                </div>
                <div>
                    <img v-if="m.channel_image && [1].includes(config.public?.TMPL_TYPE)" :src="`${config.public.COMMON_BUCKET}bank_image/${m.channel_image}?v=${config.public.VERSION}`" class="select_bank_img">
                    <img v-else-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="select_bank_img">
                    <img v-else :src="`${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`" class="select_bank_img">
                </div>
            </button>
        </div>
        
        <div v-if="selectedChannelIndex != -1" class="mt-[20px]">
            <div v-if="['aw8'].includes(config.public.MERCHANT)" class="deposit_information_title mb-2">{{$t("deposit_information")}}</div>
            
            <div v-if="['aw8'].includes(config.public.MERCHANT)" class="deposit_information_box mt-[10px]">
                <div class="deposit_information_content">
                    <div class="deposit_information_content_label">{{$t("bank_name")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].bank_name }}</div>
                    </div>
                </div>
                <div class="deposit_information_content_line"></div>
                <div class="deposit_information_content ">
                    <div class="deposit_information_content_label">{{$t("account_name")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].account_holder_name }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="channels[selectedChannelIndex].account_holder_name" /></div>
                    </div>
                </div>
                <div class="deposit_information_content_line"></div>
                <div class="deposit_information_content ">
                    <div class="deposit_information_content_label">{{$t("account_number")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].account_number }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="channels[selectedChannelIndex].account_number" /></div>
                    </div>
                </div>
                <div v-if="channels[selectedChannelIndex].branch_display && channels[selectedChannelIndex].branch_display == '1' && channels[selectedChannelIndex].bank_branch" class="deposit_information_content_line"></div>
                <div v-if="channels[selectedChannelIndex].branch_display && channels[selectedChannelIndex].branch_display == '1' && channels[selectedChannelIndex].bank_branch" class="deposit_information_content">
                    <div class="deposit_information_content_label">{{$t("bank_branch")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].bank_branch }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="channels[selectedChannelIndex].bank_branch" /></div>
                    </div>
                </div>
                <div class="deposit_information_content_line"></div>
                <div class="deposit_information_content ">
                    <div class="deposit_information_content_label">{{$t("reference_number")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ refId }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="refId" /></div>
                    </div>
                </div>
                <div v-if="channels[selectedChannelIndex].qr_img" class="pb-5 md:pb-6 flex justify-center items-center">
                    <div class="deposit-qr-bg">
                        <img :src="`${config.public.PUBLIC_FE_BUCKET}${channels[selectedChannelIndex].qr_img}`" class="mx-auto w-[130px] md:w-[160px]" />
                    </div>
                </div>
            </div>

            <div v-else class="deposit_information_box">
                <div v-if="['siam345','siam369','jw8','wic11'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)" class="deposit_information_title mb-2">{{$t("deposit_information")}}</div>
                <div class="deposit_information_content mt-[10px]">
                    <div class="deposit_information_content_label">{{$t("bank_name")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].bank_name }}</div>
                    </div>
                </div>
                <div class="deposit_information_content mt-[10px]">
                    <div class="deposit_information_content_label">{{$t("account_name")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].account_holder_name }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="channels[selectedChannelIndex].account_holder_name" /></div>
                    </div>
                </div>
                <div class="deposit_information_content mt-[10px]">
                    <div class="deposit_information_content_label">{{$t("account_number")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].account_number }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="channels[selectedChannelIndex].account_number" /></div>
                    </div>
                </div>
                <div v-if="channels[selectedChannelIndex].branch_display && channels[selectedChannelIndex].branch_display == '1' && channels[selectedChannelIndex].bank_branch" class="deposit_information_content mt-[10px]">
                    <div class="deposit_information_content_label">{{$t("bank_branch")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ channels[selectedChannelIndex].bank_branch }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="channels[selectedChannelIndex].bank_branch" /></div>
                    </div>
                </div>
                <div class="deposit_information_content mt-[10px]">
                    <div class="deposit_information_content_label">{{$t("reference_number")}}</div>
                    <div class="deposit_information_content_display">
                        <div class="text">{{ refId }}</div>
                        <div class="copy"><CopyButtonDeposit :copyText="refId" /></div>
                    </div>
                </div>
                <div class="pb-5 md:pb-6 flex justify-center items-center" v-if="channels[selectedChannelIndex].qr_img">
                    <div class="deposit-qr-box">
                        <img :src="`${config.public.PUBLIC_FE_BUCKET}${channels[selectedChannelIndex].qr_img}`" class="mx-auto w-[130px] md:w-[160px]" />
                    </div>
                </div>
            </div>

            <div class="mt-[20px]">
                <div class="deposit_label">{{$t("enter_deposit_amount")}}</div>
                <div class="o-input-wrapper left mt-[10px]">
                    <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal currency-text">{{ currency }}</div>
                    <input class="o-input !py-2 !pl-[50px] !text-sm md:!text-base o-number deposit_input" :class="`${config.public.ENV != 'production' ? 'staging' : ''}`" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" :placeholder="`${$fn(channels[selectedChannelIndex].min_deposit, 2, 0)} - ${$fn(channels[selectedChannelIndex].max_deposit, 2, 0)}`" :disabled="requesting" />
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
                <div v-if="currency == 'BDT'" class="mt-4 md:mt-7 grid gap-3">
                    <div class="flex items-center justify-between">
                        <div class="text-xs md:text-sm">{{ $t('transaction_id') }} <span>/ TRX ID</span></div>
                    </div>
                    <div class="o-input-wrapper">
                        <input class="o-input !py-2 !text-sm md:!text-base !text-left o-number deposit_input" type="text" v-model="transactionId" :placeholder="$t('please_enter_transaction_id')" />
                    </div>
                    <div v-if="transactionIDError" class="mt-1 _df_ErrMsg">{{ transactionIDError }}</div>
                </div>
                
                <div class="mt-[10px] md:mt-6">
                    <ReceiptInput2 :disabled="requesting" @change="handleReceipts" />
                    <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                </div>
                <div class="mx-auto mt-6" :style="['aw8','papua'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV) ? '' : 'max-width: 200px;'" :class="['aw8','papua'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV) ? '' : 'mb-4'">
                    <template v-if="!requesting && refId != ' - '">
                        <button v-if="!isRapidAuto" @click="requestDeposit" class="btn w-full merchant_text_color text-sm bg-main mx-auto !block uppercase shining slow deposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string' || refId == ' - '">{{ $t('submit') }}</button>
                        <button v-else @click="requestRapidDeposit" class="btn w-full merchant_text_color text-sm bg-main mx-auto !block uppercase shining slow deposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string' || refId == ' - '">{{ $t('submit') }}</button>
                    </template>
                    <Spinner v-else />
                </div>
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
const FRTicket8431 = config.public.ENV !== 'production' && config.public.MERCHANT == 'pokiesroad'
const page = inject('page')
const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')
const receiptInputKey = ref(1)
const presetAmountsApi = inject('presetAmountsApi')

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

const ratio = computed(() => {
    let display = null
    if (channels.value[selectedChannelIndex.value] && config.public.ENV != 'production') {
        if (channels.value[selectedChannelIndex.value].ratio) {
            display = `${channels.value[selectedChannelIndex.value].ratio.split(":").map(n => Number(n.trim()))[0]} : ${currency.value} ${$fn(channels.value[selectedChannelIndex.value].ratio.split(":").map(n => Number(n.trim()))[1], 2, 0)}`
        }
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

const { t } = useI18n()
const depositChannels = [{
    text: t('online_banking'),
    value: 'online_banking'
}, {
    text: 'ATM',
    value: 'atm'
}]

const selectedDepositChannel = ref('online_banking')

const refId = ref(' - ')
const getReferenceId = async () => {
    const res = await $api('deposit/get-user-deposit-ref-number')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    refId.value = res.data
}

onMounted(() => {
    getReferenceId()
})

const { $api, $fn, $upload, $toast, $trackEvent } = useNuxtApp()

// const presetAmounts = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]
const presetAmounts = computed(() => {
    if(presetAmountsApi.value.length > 0){
        return presetAmountsApi.value
    }
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

    if (config.public.MERCHANT == 'jw8' && currency.value == 'THB') {
        presets = [100,300,500,1000,3000]
    }
    if (config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'jaya11') {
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
    if (config.public.MERCHANT == 'pokiesroad') {
        presets = [10, 20, 50, 100, 200, 500, 1000, 2000, 4000, 8000]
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
    if (currency.value == 'BDT'){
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
    const res = await $api('deposit/add-deposit', {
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
        ref_number: refId.value
        // processing_fee_percent: 10.2,
        // processing_fee_amount: 10

    })
    requesting.value = false
    emit('submit', res)

    if (res.status) {
        $trackEvent('deposit')
        getReferenceId(true)
    }
}


const bankListScroll = ref();
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    bankListScroll.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: bankListScroll.value.scrollLeft,
        top: bankListScroll.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    bankListScroll.value.scrollTop = pos.value.top - dy;
    bankListScroll.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    bankListScroll.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(bankListScroll, (el) => {
    if (el) {
        bankListScroll.value.addEventListener('mousedown', mouseDownHandler);
    }
})

const isRapidAuto = computed(() => {
    return channels.value[0]?.rapid_auto == '1'
})

const requestRapidDeposit = async() => {
    // TODO: check if mobilie verified
    if (['joybaji9'].includes(config.public.MERCHANT) && !dashboardStore?.data?.verified?.mobile_verified) {
        userStore.verifyPhoneModal = true;
        return
    }
    if (requesting.value) return

    // error checking
    receiptError.value = receiptErrorCheck()

    if (receiptError.value) return
    requesting.value = true

    // upload receipts
    const uploads = await Promise.all(receipts.map(r => $upload(r, 1, {bankId: channels.value[0].id})))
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
        payment_method: 'bank',
        bank_id: channels.value[selectedChannelIndex.value].id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: methods.value[selectedMethodIndex.value].type,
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

    emit('submit', res)

    if (res.status) {
        $trackEvent('deposit', {
            currency: currency.value,
            // value: depositAmount.value
        })
    }
}
</script>

<style scoped>
.deposit-channel-wrapper :deep(.o-select-container) {
    background-color: #fff;
}

.deposit-qr-box {
    background: #fff;
    padding: 10px;
    display: inline-block;
    margin-top: 10px;
}
</style>