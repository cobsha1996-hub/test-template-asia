<template>
    <div class="deposit-content">
        <div class="flex items-center text-xs md:text-lg font-medium mb-4 md:mb-6" v-if="methods && selectedMethodIndex != null">
            {{ $t('express_deposit') }}
        </div>

        <MerchantDepositBonusSelect class="mb-4 md:mb-0" />

        <div class="md:mt-4">
            <div class="deposit-content-method text-xs md:text-base mb-2 md:mb-4">{{ $t('payment_method') }}</div>
            <div class="mb-4 overflow-hidden rounded-xl" v-for="(m, i) in channels" :key="m.type">
                <button class="w-full flex items-center justify-between px-3 py-2 md:px-4 md:py-3 transition-all duration-300 bank_title_bg" @click="pageDirSelected = 2">
                    <div class="flex items-center gap-3">
                        <div>
                            <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full md:h-9">
                        </div>
                        <div class="text-xs md:text-sm">{{ m.bank_name }}</div>
                    </div>
                    <div>
                        <!-- <img v-if="selectedChannelIndex == i" src="~/assets/img/stickers/success.svg" class="w-6 h-6 md:w-7 md:h-7"> -->
                        <svg class="w-[7px] h-[12px] md:w-[12px] md:h-[20px]" v-if="selectedChannelIndex == i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.586 19.999">
                            <path d="M286.051,130.758l-8.225-7.951a1.171,1.171,0,0,1,0-1.7,1.271,1.271,0,0,1,1.755,0l9.1,8.8a1.171,1.171,0,0,1,0,1.7l-9.1,8.8a1.271,1.271,0,0,1-1.755,0,1.171,1.171,0,0,1,0-1.7Z" transform="translate(-277.462 -120.759)" fill="#b7b4b4"/>
                        </svg>
                    </div>
                </button>

                <div v-if="settings && settings.express_minimum_deposit && settings.express_maximum_deposit" class="flex justify-between align-center">
                    <div class="text-sm mt-3 md:mt-8 md:font-bold md:mb-4 md:text-base" :class="{ 'deposit-text': !isMobile }">{{ $t('bank_details') }}</div>
                    <div class="text-sm mt-3 md:mt-8 md:font-bold md:mb-4 md:text-base deposit-quota-value-text">
                        {{ currency }}&nbsp;{{ $fn(settings.express_minimum_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(settings.express_maximum_deposit, 2, 0) }}
                    </div>
                </div>
                <div class="overflow-hidden max-h-0" :class="{'max-h-[500px]': selectedChannelIndex == i}" style="transition: max-height 0.3s;">
                    <div class="deposit-provider-entry p-4 rounded-b-xl flex flex-col items-center md:flex-row gap-4">
                        <div v-if="m.qr_img" class="w-[120px] md:w-[160px] flex-shrink-0">
                            <div class="deposit-qr-bg">
                                <img :src="`${config.public.PUBLIC_FE_BUCKET}${m.qr_img}`" class="w-full" />
                            </div>
                        </div>
                        <div class="flex-grow w-full">
                            <div class="deposit_list_bg rounded-md flex items-center justify-between px-4 py-3">
                                <div class="uppercase text-xs md:text-base">{{ m.account_holder_name }}</div>
                                <CopyButton :copyText="m.account_holder_name" />
                            </div>
                            <div class="deposit_list_bg rounded-md flex items-center justify-between px-4 py-3 mt-4">
                                <div class="uppercase text-xs md:text-base">{{ m.account_number }}</div>
                                <CopyButton :copyText="m.account_number" />
                            </div>
                        </div>
                    </div>
                </div>

                <template v-if="isRapidAuto">
                    <div class="mt-3 md:mt-8 text-sm md:text-base md:font-bold" :class="{ 'deposit-text': !isMobile }">{{$t('deposit_info') }}</div>
                    <div class="pb-3 mb-3" :class="isMobile ? 'mobile_view' : 'bg-[var(--content)] rounded-b-md px-5 py-5 mt-4'">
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
            </div>
        </div>

        <div class="bank_express_bank_box">
            <div class="bank_express_notices">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path id="Path_35119" data-name="Path 35119" d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="#d7443e"/>
                </svg>
                <div class="text text-[10px] md:text-sm">{{$t("bank_express_notices")}}</div>
            </div>
            <div v-if="userBankList.length > 0">
                <div class="grid grid-cols-1 md:grid-cols-2 mt-3 mb-5 gap-5">
                    <div v-for="n in userBankList" :key="n.id" class="bank_express_bank_content w-full">
                        <!-- <img class="icon" src="~/assets/img/icons/icon_bank.png" /> -->
                        <div class="text_content">
                            <label class="text_2 mb-2">{{ n.bank_name }}</label>
                            <label class="font-bold">{{ n.account_name }}</label>
                            <label class="text_1">{{ n.account_number }}</label>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col p-2 rounded bg-[var(--content)]">
                    <span class="w-full font-bold text-sm md:text-base">{{ $t('reminder') }}:</span>
                    <NuxtLink class="text-xs md:text-base" :to="localePath('/promo-center')">{{ $t('express_deposit_reminder_text') }}</NuxtLink>
                </div>
            </div>
            <div v-else class="mt-3 mb-5 flex items-center justify-center">
                <NuxtLink :to="localePath('/bank')" class="btn_add_bank_account btn shining">{{ $t('add_bank_account') }}</NuxtLink>
            </div>

            <div v-if="isMobile && isRapidAuto">
                <MobileSubmitFooter :loading="requesting" @submit="requestRapidDeposit" :disabled="typeof receiptError == 'string'" />
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    userBankList: Array,
})
const { isMobile } = useDevice()
const currency = inject('currency')
const channels = inject('channels')  // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositOnlineBanking.vue
const config = useRuntimeConfig()
const { $api, $upload, $fn, $trackEvent, $pub, $toast } = useNuxtApp()

const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')

const pageDirSelected = inject('pageDirSelected');
const minDepositCalc = inject('minDepositCalc');

const settings = inject('settings');

/* Scroll form into view after selecting channel */
const detailsAnchor = ref()
watch(selectedChannelIndex, () => {
    nextTick(() => {
        if (detailsAnchor.value) {
            const rect = detailsAnchor.value.getBoundingClientRect()
            let targetPosition = rect.top - (isMobile ? 60 : 190) + document.documentElement.scrollTop
            const maxPosition = window.document.documentElement.scrollHeight - targetPosition - 1
            if (targetPosition > maxPosition) {
                targetPosition = maxPosition
            }
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            })
        }
    })
})

const {t} = useI18n()
const depositChannels = [{
    text: t('online_banking'),
    value: 'online_banking'
}, {
    text: 'ATM',
    value: 'atm'
}]

const selectedDepositChannel = ref('online_banking')


const presetAmounts = computed(() => {
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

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
        return presetAmounts.value.slice(0, 5)
    }
    else {
        return presetAmounts.value.filter(p => p >= minDepositCalc(channels.value[selectedChannelIndex.value].min_deposit) && p <= channels.value[selectedChannelIndex.value].max_deposit).slice(0, 5)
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
    else if (depositAmount.value < minDepositCalc(channels.value[selectedChannelIndex.value].min_deposit)) {
        return t('error_min', {n: $fn(minDepositCalc(channels.value[selectedChannelIndex.value].min_deposit), 2, true)})
    }
    else if (depositAmount.value > minDepositCalc(channels.value[selectedChannelIndex.value].max_deposit)) {
        return t('error_max', {n: $fn(minDepositCalc(channels.value[selectedChannelIndex.value].max_deposit), 2, true)})
    }
    return null
}

const transactionId = ref('')
const transactionIDError = ref('')
watch(transactionId, () => {
    transactionIDError.value = transactionIDErrorCheck()
})
const transactionIDErrorCheck = () => {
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
    if (currency.value == "BDT"){
        transactionIDError.value = transactionIDErrorCheck()
    }
    receiptError.value = receiptErrorCheck()
    if (amountError.value || transactionIDError.value || receiptError.value) return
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
        txid: transactionId.value,
        method: methods.value[selectedMethodIndex.value].type
    })
    requesting.value = false
    emit('submit', res)
}


/* rapid auto */
const isRapidAuto = computed(() => {
    return channels.value[0]?.rapid_auto == '1'
})

const requestRapidDeposit = async() => {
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
        // amount: depositAmount.value,
        payment_method: 'bank',
        // txid: transactionId.value,
        bank_id: channels.value[0].id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: channels.value[0].bank_type,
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