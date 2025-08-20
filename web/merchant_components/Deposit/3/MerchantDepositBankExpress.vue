<template>
    <div>
        <div class="mt-8 hidden md:block deposit-text font-bold mb-4">{{ $t('payment_type') }}</div>
        <div class="md:border deposit-method-border-color md:rounded-b-md md:px-5 py-3 md:py-5 md:bg-[var(--auth-input-wrapper-bg)]">
            <div class="text-sm md:text-base">{{ $t('deposit_channel') }}</div>
            <hr class="my-3 md:hidden">
            <div class="md:mt-4 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-5">
                <button v-for="(m, i) in channels" :key="m.type" class="deposit-method" :class="{ selected: i == selectedChannelIndex }" @click="selectChannel(i)">
                    <div>
                        <img :src="`${channelImage(m.bank_image)}`" class="h-full max-h-8 max-w-full md:h-9 mx-auto">
                    </div>
                    <div class="text-xs md:text-sm mt-2">{{ m.bank_name }}</div>
                    <div class="deposit-method-check">
                        <img src="~/assets/img/icons/checkmark.png">
                    </div>
                </button>
            </div>
        </div>

        <template v-if="isRapidAuto">
            <div v-if="settings && settings.express_minimum_deposit && settings.express_maximum_deposit" class="flex justify-between align-center">
                <div class="text-sm mt-3 md:mt-8 md:font-bold md:mb-4 md:text-base" :class="{ 'deposit-text': !isMobile }">{{ $t('bank_details') }}</div>
                <div class="text-sm mt-3 md:mt-8 md:font-bold md:mb-4 md:text-base deposit-quota-value-text">
                    {{ currency }}&nbsp;{{ $fn(settings.express_minimum_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(settings.express_maximum_deposit, 2, 0) }}
                </div>
            </div>
            <hr class="my-3 md:hidden">
            <div class="border deposit-method-border-color rounded-md md:rounded-t-none md:rounded-b-md px-3 md:px-5 py-4 md:py-5 bg-[var(--auth-input-wrapper-bg)]">
                <div v-if="channels[selectedChannelIndex].qr_img" class="pb-5 md:pb-6 flex justify-center items-center">
                    <div class="deposit-qr-bg">
                        <img :src="`${config.public.PUBLIC_FE_BUCKET}${channels[selectedChannelIndex].qr_img}`" class="mx-auto w-[130px] md:w-[160px]" />
                    </div>
                </div>
                <div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3">
                        <div class="uppercase text-sm md:text-base">{{ channels[selectedChannelIndex].account_holder_name }}
                        </div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_holder_name" />
                    </div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3 mt-4">
                        <div class="uppercase text-sm md:text-base">{{ channels[selectedChannelIndex].account_number }}
                        </div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_number" />
                    </div>
                </div>
            </div>
            <div class="mt-3 md:mt-8 text-sm md:text-base md:font-bold" :class="{ 'deposit-text': !isMobile }">{{$t('deposit_info') }}</div>
            <div class="pb-3" :class="isMobile ? 'mobile_view' : 'bg-[var(--auth-input-wrapper-bg)] border deposit-method-border-color rounded-b-md px-5 py-5 mt-4'">
                <div>
                    <ReceiptInput :disabled="requesting" @change="handleReceipts" :maxFiles="1" />
                    <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                </div>
                <div v-if="!isMobile" class="mx-auto mt-6 mb-4" style="max-width: 160px;">
                    <button v-if="!requesting" @click="requestRapidDeposit"
                        class="btn w-full merchant_text_color text-sm !py-[13px] bg-main mx-auto !block uppercase shining slow deposit">{{$t('submit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
        </template>

        <template v-else>
            <div v-if="settings && settings.express_minimum_deposit && settings.express_maximum_deposit" class="flex justify-between align-center">
                <div class="text-sm mt-3 md:mt-8 md:font-bold md:mb-4 md:text-base" :class="{ 'deposit-text': !isMobile }">{{ $t('bank_details') }}</div>
                <div class="text-sm mt-3 md:mt-8 md:font-bold md:mb-4 md:text-base deposit-quota-value-text">
                    {{ currency }}&nbsp;{{ $fn(settings.express_minimum_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(settings.express_maximum_deposit, 2, 0) }}
                </div>
            </div>
            <hr class="my-3 md:hidden">
            <div v-if="channels[selectedChannelIndex]" class="border deposit-method-border-color rounded-md md:rounded-t-none md:rounded-b-md px-3 md:px-5 py-4 md:py-5 bg-[var(--auth-input-wrapper-bg)]">
                <div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3">
                        <div class="uppercase text-sm md:text-base">{{ channels[selectedChannelIndex].account_holder_name }}</div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_holder_name" />
                    </div>
                    <div class="deposit-input-disabled rounded-md flex items-center justify-between px-4 py-3 mt-4">
                        <div class="uppercase text-sm md:text-base">{{ channels[selectedChannelIndex].account_number }}
                        </div>
                        <CopyButton :copyText="channels[selectedChannelIndex].account_number" />
                    </div>
                </div>
            </div>

            <div class="bank_express_bank_box">
                <div v-if="config.public.MERCHANT == '66thb'" class="bank_express_notices mt-1">
                    <div>
                        <div class="text flex">
                            <svg class="mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="#d7443e"/>
                            </svg>
                            {{$t("reminder")}}
                        </div>
                        <div class="text">1. {{$t("only_can_transfer_by_your_registered_bank_account")}}</div>
                        <div class="text">2. <span v-html="$t('if_deposit_doesn_succes_in_5minute', {line_id: '@66thba', link: 'https://lin.ee/ig1iAYj'})"></span></div>
                        <div v-if="settings && settings.express_minimum_deposit" class="text">3. {{ $t("kindly_follow_the_minimmum_deposit_limit", {amount: $fn(settings.express_minimum_deposit, 2, 0), currency: currency})}}</div>
                    </div>
                </div>
                <div v-else class="bank_express_notices">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="#d7443e"/>
                    </svg>
                    <div class="text">{{$t("bank_express_notices")}}</div>
                </div>
                <div v-if="userBankList.length > 0" class="grid grid-cols-1 md:grid-cols-2 mt-3 mb-5">
                    <div v-for="n in userBankList" :key="n.id" class="bank_express_bank_content">
                        <img class="icon" src="~/assets/img/icons/icon_bank.png" />
                        <div class="text_content">
                            <label class="text_1">{{ n.account_number }}</label>
                            <label class="text_2">{{ n.account_name }}</label>
                            <label class="text_2">{{ n.bank_name }}</label>
                        </div>
                    </div>
                </div>
                <div v-else class="mt-3 mb-5 flex items-center justify-center">
                    <NuxtLink :to="localePath('/profile/bank')" class="btn_add_bank_account btn shining">{{ $t('add_bank_account') }}</NuxtLink>
                </div>
            </div>
        </template>

        <div v-if="isMobile && isRapidAuto">
            <MobileSubmitFooter :loading="requesting" @submit="requestRapidDeposit" ctaClass="deposit"/>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    userBankList: Array,
})
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const methods = inject('methods') // from deposit.vue
const selectedMethodIndex = inject('selectedMethodIndex') // from deposit.vue
const channels = inject('channels') // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositMain.vue
const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher') // from MerchantDepositMain.vue

const currency = inject('currency') // from deposit.vue
const selectChannel = inject('selectChannel')

const settings = inject('settings');
const emit = defineEmits(['submit'])

const { t } = useI18n()
const { $api, $fn, $trackEvent, $toast, $upload } = useNuxtApp()

/* rapid auto */
const isRapidAuto = computed(() => {
    return channels.value[selectedChannelIndex.value]?.rapid_auto == '1'
})
const requesting = ref(false)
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
    emit('submit', {...res, rapid_auto: '1'})

    // if (!res.status) {
    //     $toast(false, res.msg)
    //     return
    // }

    if (res.status) {
        $trackEvent('deposit', {
            currency: currency.value,
            // value: depositAmount.value
        })
    }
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
    return `${config.public.COMMON_BUCKET}bank_image/${bank_image}?v=${config.public.VERSION}`
}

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

    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
}
</script>