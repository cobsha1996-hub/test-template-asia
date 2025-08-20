<template>
    <div>
        <div class="mt-8 hidden md:block deposit-text font-bold mb-4">{{ $t('payment_type') }}</div>
        <div class="md:border deposit-method-border-color md:rounded-b-md md:px-5 py-3 md:py-5 md:bg-[var(--auth-input-wrapper-bg)]">
            <div class="text-sm md:text-base">{{ $t('deposit_channel') }}</div>
            <hr class="my-3 md:hidden">
            <div class="md:mt-4 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-5">
                <button v-for="(m, i) in channels" :key="m.type" class="deposit-method"
                    :class="{ selected: i == selectedChannelIndex }" @click="selectChannel(i)">
                    <div>
                        <img :src="`${channelImage(m.bank_image)}`" class="h-full max-h-8 max-w-full md:h-9 mx-auto">
                    </div>
                    <div class="text-xs md:text-sm mt-2">{{ m.bank_display }}</div>
                    <div class="deposit-method-check">
                        <img src="~/assets/img/icons/checkmark.png">
                    </div>
                </button>
            </div>
            <div v-if="selectedChannel.id">
                <hr class="my-4 md:hidden">
                <div v-if="selectedChannel.is_pin && selectedChannel.is_pin == 1" class="mt-6">
                    <LongPin :disabled="requesting" v-model="pinNumber" />
                    <div v-if="pinError" class="mt-1">
                        <div class="_df_ErrMsg !text-xs md:!text-sm">{{ pinError }}</div>
                    </div>
                    <div class="flex items-center justify-between mt-2">
                        <div class="text-sm">{{ $t('processing_fees') }}</div>
                        <div class="text-xs md:text-sm">{{ displayFee }}</div>
                    </div>
                </div>
                <div v-else>
                    <div class="md:mt-6 grid gap-3">
                        <div class="flex items-center justify-between">
                            <div v-if="['changwin9'].includes(config.public.MERCHANT)" class="text-xs md:text-sm">{{ $t('deposit_quota_changwin9') }}</div>
                            <div v-else class="text-xs md:text-sm">{{ $t('deposit_quota') }}</div>
                            <div class="deposit-quota-value-text md:text-left text-xs md:text-sm font-bold">{{ currency
                            }}&nbsp;{{ $fn(selectedChannel.min_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(selectedChannel.max_deposit, 2, 0) }}</div>
                        </div>
                        <div>
                            <div class="o-input-wrapper left">
                                <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal deposit_quota_currency">{{ currency }}</div>
                                <input class="o-input !py-3 !pl-12 !text-sm md:!text-base !text-right o-number deposit_input2" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0" :disabled="requesting" />
                            </div>
                            <div v-if="currency == 'IDR'" class="text-sm md:text-base flex justify-end">= {{ currency }} {{depositAmount ? $fn(depositAmount * 1000, 2) : '0.00'}}</div>
                        </div>
                        <div v-if="amountError" class="text-right">
                            <div class="_df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                        </div>
                        <div class="flex items-center justify-between">
                            <div class="text-sm">{{ $t('processing_fees') }}</div>
                            <div class="text-xs md:text-sm">{{ displayFee }}</div>
                        </div>
                        <!--<div class="flex items-center justify-between">
                            <div class="text-sm">{{ $t('deposit_fees') }}</div>
                            <div class="text-xs md:text-sm">{{ depositFee }}</div>
                        </div> -->
                        <div class="flex items-center justify-between">
                            <div class="text-sm">{{ $t('receivable_amount') }} <span v-if="currency == 'IDR'">({{$t('scale')}} 1:1000)</span></div>
                            <div class="md:text-left deposit-receivable-amount text-xs md:text-sm font-bold mt-2">{{ currency }}&nbsp;{{
                                $fn(finalAmount, 2, 0) }}</div>
                        </div>
                    </div>
                    <div class="mt-3 md:mt-5" v-if="allowedPresetAmounts.length > 0">
                        <div class="grid grid-cols-4 md:grid-cols-5 2xl:grid-cols-6 gap-3">
                            <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p" class="border bg-deposit-preset-box-2 rounded-[5px] p-2 transition text-xs md:text-base" :class="depositAmount == p ? 'active border-2' : 'my-[1px]'" @click="selectPresetAmount(p)">{{ $fn(p) }}</button>
                        </div>
                    </div>
                    <div v-if="currency == 'BRL'" class="mt-4 md:mb-5">
                        <input type="text" @input="$filterNameInput" v-model="fullname" :disabled="requesting"
                            class="o-input !py-3 !text-sm md:!text-base" :placeholder="$t('enter_your_full_name_dot')" autocapitalize="off">
                        <div v-if="fullnameError" class="mt-1 _df_ErrMsg !text-xs md:!text-sm">{{ fullnameError }}</div>
                    </div>
                </div>
                <div v-if="!isMobile" class="mt-3 md:mt-6 mx-auto" style="max-width: 160px;">
                    <button v-if="!requesting" @click="requestDeposit" class=" btn main shining shrink-0 h-full uppercase w-full deposit">{{ $t('deposit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
        </div>
        <div v-if="isMobile">
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" ctaClass="deposit" :disabled="typeof amountError == 'string' || typeof fullnameError == 'string'" />
        </div>
        <Modal :show="showQRModal" @close="showQRModal = false">
            <div class="w-full h-full p-4">
                <div class="flex items-center justify-center px-4 py-2 text-sm md:text-base">
                    {{ $t('deposit_qr_code_scan') }}
                </div>
                <button type="button" class="absolute top-0 right-0 p-4" @click="showQRModal = false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"/>
                </button>
                <div v-if="qrcodeContent && !requesting" class="w-[55%] mx-auto bg-white p-2 rounded-md mt-4">
                    <QRCode id="depositQR" :size="200" :content="qrcodeContent" ref="qrCode" />
                </div>
                <div class="mt-6 text-primary font-semibold text-center text-sm">{{ $t('scan_qr_warning') }}</div>
            </div>
        </Modal>
        <Modal v-if="channels[selectedChannelIndex]?.iframe" :show="showIframe" @close="closeIframeModal" clickClose :containerClass="'border border-primary'" :maxWidth="450">
            <div class="relative flex justify-center items-center mb-2">
                <div class="text-base md:text-lg font-medium text-center">{{ $t('deposit_money') }}</div>
                <button type="button" class="absolute right-2 btn-size-32" @click="showIframe=false">
                    <Icon iconClass="icon-close"></Icon>
                </button>
            </div>
            <div class="flex justify-center pt-[20px]" :class="`${ isMobile ? '' : 'px-5'}`">
            <iframe v-if="iframeUrl" class="h-[70vh] min-h-[500px] w-full" :class="`${ isMobile ? 'min-w-[330px]' : ''}`"
                sandbox="allow-forms allow-scripts allow-same-origin" :src="iframeUrl"
                frameborder="0">
            </iframe>
            </div>
        </Modal>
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

const qrcodeContent = ref('')
const showQRModal = ref(false)
const showIframe = ref(false)
const iframeUrl = ref('')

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

const pinNumber = ref('')
const pinError = ref('')
watch(pinNumber, () => {
    pinError.value = pinErrorErrorCheck()
})

const pinErrorErrorCheck = () => {
    if (!pinNumber.value) {
        return t('error_required')
    }
    else if (pinNumber.value.length > 50) {
        return t('error_maxlength', {n: 50})
    }
    return null
}

const closeIframeModal = () => {
    iframeUrl.value = ''
    showIframe.value = false
}

const redirect_locale = useCookie('redirect_locale', {path: '/'});
const emit = defineEmits(['submit'])
const requesting = ref(false)
const requestDeposit = async () => {
    if (requesting.value) return

    if (selectedChannel.value.is_pin && selectedChannel.value.is_pin == 1) {
        pinError.value = pinErrorErrorCheck()
        if (pinError.value) return
    } else {
        amountError.value = amountErrorCheck()
        if (amountError.value) return

    }

    fullnameError.value = fullnameErrorCheck()
    if (fullnameError.value) return

    requesting.value = true

    var params = {
        payment_type: selectedChannel.value.payment_type,
        bank_id: selectedChannel.value.id,
        pay_t: selectedChannel.value.payment_type,
        payment_code: selectedChannel.value.payment_code,
        payment_method: selectedChannel.value.payment_method || selectedChannel.value.payment_type,
        currency: currency.value,
        fullname: fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        method: methods.value[selectedMethodIndex.value].type
    }

    if (selectedChannel.value.is_pin && selectedChannel.value.is_pin == 1) {
        params.pin = pinNumber.value
        params.is_pin = 1
        params.amount = ""
    } else {
        params.amount = depositAmount.value
    }

    const res = await $api('deposit/add-deposit', params)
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
        if(channels.value[selectedChannelIndex.value]?.iframe){
            showIframe.value = true
            iframeUrl.value = res.data.url;
            requesting.value = false
            return
        }else{
            try {
                redirect_locale.value = locale.value;
            }
            catch (err) {}
            window.location.href = res.data.url
        }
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
    }else if(res.data?.data?.data?.qrcode){
        showQRModal.value = true
        qrcodeContent.value = res.data?.data?.data?.qrcode
        requesting.value = false
    }
}
</script>