<template>
    <div class="deposit-content">
        <div class="flex items-center text-xs md:text-lg font-medium mb-4 md:mb-6" v-if="methods && selectedMethodIndex != null">
            {{ $t('bank_transfer') }}
        </div>

        <MerchantDepositBonusSelect v-if="showPromotion" class="mb-4 md:mb-0" />

        <div class="md:mt-4">
            <div class="text-text-light text-xs md:text-base mb-2 md:mb-4">{{ $t('payment_method') }}</div>
            <div class="mb-4 overflow-hidden rounded-xl" v-for="(m, i) in channels" :key="m.type">
                <button class="w-full flex items-center justify-between px-3 py-2 md:px-4 md:py-3 transition-all duration-300 bank_title_bg" @click="pageDirSelected = 2">
                    <div class="flex items-center gap-3">
                        <div>
                            <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-5 max-h-8 max-w-full md:h-9">
                        </div>
                        <div class="text-xs md:text-base font-semibold">{{ m.bank_name }}</div>
                       <!--  <div v-if="m.is_online == '0'" class="bg-[#F40B0B] rounded-[4rem] px-2 py-[2px] flex items-center max-w-[80px]">
                            <svg width="9" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9.273 9.273">
                                <path d="M13.273,5.686,11.586,4,8.636,6.95,5.686,4,4,5.686l2.95,2.95L4,11.586l1.686,1.686,2.95-2.95,2.95,2.95,1.686-1.686-2.95-2.95Z" transform="translate(-4 -4)" fill="#fff"/>
                            </svg>
                            <span class="ml-2 text-[10px] md:text-xs text-white">{{ $t('offline') }}</span>
                        </div> -->
                        <!-- <div class="bg-[#3ECA00] rounded-[4rem] px-2 py-[2px] flex items-center max-w-[80px]">
                            <svg width="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g> <path fill-rule="evenodd" clip-rule="evenodd" d="M21.2287 6.60355C21.6193 6.99407 21.6193 7.62723 21.2287 8.01776L10.2559 18.9906C9.86788 19.3786 9.23962 19.3814 8.84811 18.9969L2.66257 12.9218C2.26855 12.5349 2.26284 11.9017 2.64983 11.5077L3.35054 10.7942C3.73753 10.4002 4.37067 10.3945 4.7647 10.7815L9.53613 15.4677L19.1074 5.89644C19.4979 5.50592 20.1311 5.50591 20.5216 5.89644L21.2287 6.60355Z" fill="#ffffff"></path> </g></svg>
                            <span class="ml-2 text-[10px] md:text-xs text-white">{{ $t('online') }}</span>
                        </div> -->
                    </div>
                    <div>
                        <!-- <img v-if="selectedChannelIndex == i" src="~/assets/img/stickers/success.svg" class="w-6 h-6 md:w-7 md:h-7"> -->
                        <svg class="w-[7px] h-[12px] md:w-[12px] md:h-[20px]" v-if="selectedChannelIndex == i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.586 19.999">
                            <path d="M286.051,130.758l-8.225-7.951a1.171,1.171,0,0,1,0-1.7,1.271,1.271,0,0,1,1.755,0l9.1,8.8a1.171,1.171,0,0,1,0,1.7l-9.1,8.8a1.271,1.271,0,0,1-1.755,0,1.171,1.171,0,0,1,0-1.7Z" transform="translate(-277.462 -120.759)" fill="#b7b4b4"/>
                        </svg>
                    </div>
                </button>
                <div v-if="isRapidAuto && settings && settings.express_minimum_deposit && settings.express_maximum_deposit" class="flex justify-between align-center">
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
                            <div v-if="m.branch_display && m.branch_display == '1' && m.bank_branch" class="deposit_list_bg rounded-md flex items-center justify-between px-4 py-3 mt-4">
                                <div class="uppercase text-xs md:text-base">{{ m.bank_branch }}</div>
                                <CopyButton :copyText="m.bank_branch" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="mt-6 md:mt-10" v-if="selectedChannelIndex != -1">
            <!-- <div v-if="!isMobile" class=" font-medium deposit-text">{{ $t('deposit_info') }}</div> -->
            <div class="md:mt-6">
                <template v-if="!isRapidAuto">
                    <div class="flex flex-col gap-2">
                        <div class="text-text-light text-xs md:text-base">{{ $t('deposit_amount') }}</div>
                        <div class="flex-grow">
                            <div class="relative">
                                <input class="o-input !py-3 !text-xs md:!text-base o-number"
                                    type="number"
                                    v-model="depositAmount"
                                    @keydown="$filterAmountInput"
                                    step="any"
                                    inputmode="numeric"
                                    :placeholder="`${$t('minimum_deposit_amount', {amount: `${currency} ${$fn(minDepositCalc(channels[selectedChannelIndex].min_deposit), 2, 0)}`})}`"
                                    :disabled="requesting"/>
                                <div class="deposit-bonus-text absolute bottom-1/2 right-0 translate-y-1/2 pe-3 text-xs md:text-base">
                                    {{ 
                                        bonusObj.reward_type == 'Fixed Amount' && Number(depositAmount) ? $t('extra_n', { n: $fn(bonusObj.bonus_amount) }) 
                                        : bonusObj.reward_type == 'Bonus Rate' && Number(depositAmount) ? $t('extra_n', { n: Number(bonusObj.bonus_rate)*Number(depositAmount || 100) })
                                        : bonusObj.reward_type == 'Random Amount' && Number(depositAmount) ? `${$fn(bonusObj.min_bonus)} - ${$fn(bonusObj.max_bonus)}`  : ''
                                    }}
                                </div>
                            </div>
                            <div>
                                <div v-if="amountError" class="mt-1 _df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-3 md:mt-8 flex flex-col gap-2">
                        <div class="flex-grow grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-4">
                            <div v-for="p in allowedPresetAmounts" class="relative">
                                <button :disabled="requesting"
                                    class="border bg-deposit-preset-box p-2 transition text-[10px] md:text-base w-full"
                                    :class="depositAmount == p ? 'active': ''"
                                    @click="selectPresetAmount(p)"
                                >{{ $fn(p) }}</button>
                                <div class="absolute top-0 right-0 -translate-y-1/2 px-2 mx-2 text-[10px] md:text-xs bg-deposit-preset-box-promo">
                                    {{ 
                                        bonusObj.reward_type == 'Fixed Amount' ? `+${$fn(bonusObj.bonus_amount)}`
                                        : bonusObj.reward_type == 'Bonus Rate' ?  `+${Number(bonusObj.bonus_rate)*Number(p)}` 
                                        : bonusObj.reward_type == 'Random Amount' ? `${$fn(bonusObj.min_bonus)} - ${$fn(bonusObj.max_bonus)}` : ''
                                    }}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-6 md:mt-8 flex flex-col gap-2">
                        <div class="text-text-light text-xs md:text-base">{{ $t('deposit_channel') }}</div>
                        <div class="flex-grow">
                            <Select v-model="selectedDepositChannel" :options="depositChannels" selectClass="!py-3 !text-xs md:!text-base" />
                        </div>
                    </div>
                    <div v-if="currency == 'BDT'" class="mt-6 md:mt-8 flex flex-col gap-2">
                        <div class="text-text-light text-xs md:text-base">{{ $t('transaction_id') }} <span>/ TRX ID</span></div>
                        <div class="flex-grow">
                                <input class="o-input !py-3 !text-xs md:!text-base o-number"
                                type="text" v-model="transactionId" :placeholder="$t('please_enter_transaction_id')" />
                            <div>
                                <div v-if="transactionIDError" class="mt-1 _df_ErrMsg !text-xs md:!text-sm">{{ transactionIDError }}</div>
                            </div>
                        </div>
                    </div>
                </template>

                <div class="mt-6 md:mt-8 flex flex-col gap-2">
                    <div class="flex-grow">
                        <ReceiptInput :disabled="requesting" @change="handleReceipts" :maxFiles="isRapidAuto ? 1 : 2" />
                        <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                    </div>
                </div>
                <div v-if="!isMobile" class="mx-auto mt-6 mb-4" style="max-width: 160px;">
                    <template v-if="!requesting">
                        <button v-if="!isRapidAuto" type="button" @click="requestDeposit" class="btn w-full merchant_text_color text-sm !py-[13px] bg-main mx-auto !block uppercase shining slow">{{ $t('submit') }}</button>
                        <button v-else type="button" @click="requestRapidDeposit" class="btn w-full merchant_text_color text-sm !py-[13px] bg-main mx-auto !block uppercase shining slow">{{ $t('submit') }}</button>
                    </template>
                    <Spinner v-else />
                </div>
            </div>
            <div v-if="isMobile">
                <MobileSubmitFooter v-if="!isRapidAuto" :loading="requesting" @submit="requestDeposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string'" />
                <MobileSubmitFooter v-else :loading="requesting" @submit="requestRapidDeposit" :disabled="typeof receiptError == 'string'" />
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
const { $api, $upload, $fn, $trackEvent, $pub, $toast } = useNuxtApp()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')

const bonusSelected = inject('bonusSelected');
const bonusObj = inject('bonusObj');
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
    else if (depositAmount.value > channels.value[selectedChannelIndex.value].max_deposit) {
        return t('error_max', {n: $fn(channels.value[selectedChannelIndex.value].max_deposit, 2, true)})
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
    // TODO: check if mobilie verified
    if (['joybaji9'].includes(config.public.MERCHANT) && !dashboardStore?.data?.verified?.mobile_verified) {
        userStore.verifyPhoneModal = true;
        return
    }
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

const showPromotion = computed(() =>{
    if(config.public.MERCHANT == 'won66npr' && ['staging','production'].includes(config.public.ENV)){
        return false
    }
    return true
})
</script>