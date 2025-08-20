<template>
    <div class="pb-6">
        <div>
            <div class="text-sm md:text-base">{{ $t('deposit_channel') }}</div>
            <div class="flex flex-wrap gap-2 mt-2">
                <button v-for="(c, k) in channels" :key="k" class="deposit-channel-btn text-sm md:text-base py-1 px-2 rounded-md min-w-[100px]" :class="{ selected: k == selectedChannel }" @click="selectedChannel = k">
                   <span v-if="channelNames?.[k]">{{ channelNames[k] }}</span>
                </button>
                <!-- <button v-for="(m, i) in channels" :key="i" class="deposit-method deposit-method-new !rounded-md !p-0" :class="{ selected: i == selectedChannel }" @click="selectedChannel = i">
                    <img :src="`${channelImage(i, 'png')}`" class="h-full max-h-11 max-w-full md:h-9 mx-auto">
                </button> -->
            </div>
        </div>
        <hr class="mt-4 mt:my-6 mb-2 md:mb-4">
        <div v-if="banks.length > 0">
            <div class="text-sm md:text-base">{{ $t('select_bank') }}</div>
            <div class="flex flex-wrap gap-2 mt-2">
                <button v-for="(b, i) in banks" class="deposit-method deposit-method-new !rounded-md !p-0" :class="{ selected: i == selectedBankIndex }" @click="selectBank(i)">
                    <div>
                        <img :src="`${channelImage(b.bank_image)}`" class="h-full max-h-11 max-w-full md:h-9 mx-auto">
                    </div>
                </button>
            </div>
        </div>
        <div v-if="selectedBank">
            <hr class="mt-4 mt:my-6 mb-2 md:mb-4">
            <template v-if="selectedBank.is_pin == 1">
                <div>
                    <LongPin :disabled="requesting" v-model="pinNumber" />
                    <div v-if="pinError" class="mt-1">
                        <div class="_df_ErrMsg !text-xs md:!text-sm">{{ pinError }}</div>
                    </div>
                </div>
                <div class="mt-2 flex items-center gap-2 justify-between max-w-[300px] md:max-w-[336px]">
                    <div class="text-sm">{{ $t('processing_fees') }}</div>
                    <div class="text-xs md:text-sm">{{ displayFee }}</div>
                </div>
                <!-- <div>
                    <div class="text-xs md:text-sm">{{ $t('telco_deposit_pin') }}</div>
                    <input class="mt-1 o-input !py-3 !text-sm md:!text-base " type="text" v-model="pinNumber" step="any" inputmode="decimal" :disabled="requesting" />
                    <div v-if="pinError" class="mt-1">
                        <div class="_df_ErrMsg !text-xs md:!text-sm">{{ pinError }}</div>
                    </div>
                </div> -->
            </template>
            <template v-else>
                <div class="flex items-center justify-between">
                    <div class="text-xs md:text-sm">{{ $t('deposit_quota') }}</div>
                    <div class="deposit-quota-value-text md:text-left text-xs md:text-sm font-bold">{{ currency
                    }}&nbsp;{{ $fn(selectedBank.min_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(selectedBank.max_deposit, 2, 0) }}</div>
                </div>
                <div class="mt-1 o-input-wrapper left">
                    <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal">{{ currency }}</div>
                    <input class="o-input !py-3 !pl-12 !text-sm md:!text-base !text-right o-number deposit_input2" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0" :disabled="requesting" />
                </div>
                <div v-if="amountError" class="mt-1 text-right">
                    <div class="_df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                </div>
                <div class="mt-2 flex items-center justify-between">
                    <div class="text-sm">{{ $t('processing_fees') }}</div>
                    <div class="text-xs md:text-sm">{{ displayFee }}</div>
                </div>
                <!--<div class="mt-2 flex items-center justify-between">
                    <div class="text-sm">{{ $t('deposit_fees') }}</div>
                    <div class="text-xs md:text-sm">{{ depositFee }}</div>
                </div> -->
    
                <div class="mt-2 flex items-center justify-between">
                    <div class="text-sm">{{ $t('receivable_amount') }}</div>
                    <div class="md:text-left deposit-receivable-amount text-xs md:text-sm font-bold mt-2">{{ currency }}&nbsp;{{
                        $fn(finalAmount, 2, 0) }}</div>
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
            </template>
            <div v-if="!isMobile" class="mt-3 md:mt-6 mx-auto" style="max-width: 160px;">
                <button v-if="!requesting" @click="requestDeposit"
                    class=" btn main shining shrink-0 h-full uppercase w-full deposit">{{ $t('deposit') }}</button>
                <Spinner v-else />
            </div>
        </div>
        <div v-if="isMobile">
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" ctaClass="deposit"
                :disabled="!selectedBank || (selectedBank.is_pin ? typeof pinError == 'string' : typeof amountError == 'string') || typeof fullnameError == 'string'" />
        </div>
        <Modal :show="showQR" @close="showQR=false" clickClose :maxWidth="544">
            <button class="text-3xl leading-none absolute right-4 top-2" @click="showQR=false">&times;</button>
            <div class="mt-10">
                <div class="text-center text-sm text-[15px]">{{$t('please_scan_the_qr_code')}}</div>
                <div class="text-center mt-4 text-[29px] text-[var(--primary)]">{{ currency }}  {{ $fn(depositAmount,2) }}</div>
                <div class="mt-6 flex justify-center mb-4">
                    <div class="qr-canvas-bg">
                        <img v-if="qrContent" :src="qrContent" width="236" />
                    </div>
                </div>
                <button v-if="!donwloadingQR" @click="downloadQR" class="btn main w-full max-w-[320px] mx-auto !flex items-center justify-center gap-2 mt-5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16.024" height="17.359" viewBox="0 0 20.024 21.359">
                        <g transform="translate(0)">
                            <g transform="translate(4.672)">
                                <path  d="M138.617,9.736a.666.666,0,0,0-.607-.391h-2.67V.667A.668.668,0,0,0,134.673,0H132a.668.668,0,0,0-.667.667V9.344h-2.67a.667.667,0,0,0-.5,1.107l4.672,5.34a.666.666,0,0,0,1,0l4.672-5.34A.665.665,0,0,0,138.617,9.736Z" transform="translate(-127.998)" fill="currentColor"/>
                            </g>
                            <g transform="translate(0 14.684)">
                            <g transform="translate(0)">
                                <path d="M33.354,352v4H18.67v-4H16v5.34a1.335,1.335,0,0,0,1.335,1.335H34.689a1.334,1.334,0,0,0,1.335-1.335V352Z" transform="translate(-16 -352)" fill="currentColor"/>
                            </g>
                            </g>
                        </g>
                    </svg>
                    {{ $t('download') }}
                </button>
                <Spinner v-else />
                <div class="text-center mt-7">
                    <h5 class="text-[var(--primary)] text-[19px] mb-1">{{ $t('important') }}</h5>
                    <p class="text-[16px] text-[var(--text-light)] mb-1">{{ $t('qr_can_only_be_scanned_once') }}</p>
                    <p class="text-[16px] text-[var(--text-light)]">{{ $t('do_not_press_back_or_refresh') }}</p>
                </div>
                <div class="max-w-[94px] my-8 mx-auto"><hr class=" border-[var(--text-light)]"></div>
                <div class="text-center mb-5">
                    <button @click="showQR=false" class="w-full max-w-[320px] underline text-[var(--primary)] mx-auto">{{ $t('cancel_payment') }}</button>
                </div>
            </div>
        </Modal>
        <Modal v-if="channels[selectedChannel]?.[selectedBankIndex]?.iframe" :show="showIframe" @close="closeIframeModal" clickClose :containerClass="'border border-primary'" :maxWidth="450">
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

const currency = inject('currency') // from deposit.vue

const showIframe = ref(false)
const iframeUrl = ref('')

const channelImage = (bank_image) => {
    if (!bank_image) {
        return `${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`
    }
    return `${config.public.COMMON_BUCKET}bank_image/${bank_image}`;
}

const channelNames = inject('channelNames')

const selectedChannel = ref('')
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

const selectedBankIndex = ref(0)
const selectedBank = computed(() => {
    if (!banks.value || !banks.value[selectedBankIndex.value]) return null
    return banks.value[selectedBankIndex.value]?.list?.[0]
})

const displayFee = computed(() => {
    let display = ''
    if (selectedBank.value.processing_fee_percent) {
        if (parseFloat(selectedBank.value.processing_fee_percent)) {
            display += `${parseFloat(selectedBank.value.processing_fee_percent)}%`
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

// deposit fee display
/* const depositFee = computed(() => {
    let display = ''
    if (selectedBank.value.deposit_fee_percent) {
        if (parseFloat(selectedBank.value.deposit_fee_percent)) {
            display += `${parseFloat(selectedBank.value.deposit_fee_percent)}%`
        }

        if (parseFloat(selectedBank.value.deposit_fee_amount)) {
            if (display) {
                display += '+'
            }
            display += `${currency.value} ${$fn(parseFloat(selectedBank.value.deposit_fee_amount), 2, 0)}`
        }
    }
    if (display == '') {
        display = '0.00'
    }
    return display
}) */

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
        return presetAmounts.value.filter(p => p >= selectedBank.value.min_deposit && p <= selectedBank.value.max_deposit)
    }
})

/* Scroll form into view after selecting channel */
/* const detailsAnchor = ref()
watch(selectedBankIndex, () => {
    nextTick(() => {
        if (detailsAnchor.value) {
            const rect = detailsAnchor.value.getBoundingClientRect()
            let targetPosition = rect.top - (isMobile ? 60 : 150) + document.documentElement.scrollTop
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
}) */



const depositAmount = ref()
const selectPresetAmount = (amount) => {
    depositAmount.value = amount
}


const amountError = ref('')
watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})

const { t, locale, locales } = useI18n()
const { $api, $fn, $pub, $trackEvent } = useNuxtApp()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < parseFloat(selectedBank.value.min_deposit)) {
        return t('error_min', { n: $fn(selectedBank.value.min_deposit, 2) })
    }
    else if (depositAmount.value > parseFloat(selectedBank.value.max_deposit)) {
        return t('error_max', { n: $fn(selectedBank.value.max_deposit, 2) })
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

const redirect_locale = useCookie('redirect_locale', {path: '/'});
const emit = defineEmits(['submit'])
const requesting = ref(false)
const showQR = ref(false)
const qrContent = ref('')
const requestDeposit = async () => {
    if (requesting.value) return

    if (selectedBank.value.is_pin) {
        pinError.value = pinErrorErrorCheck()
        if (pinError.value) return
    }
    else {
        amountError.value = amountErrorCheck()
        if (amountError.value) return
    }

    fullnameError.value = fullnameErrorCheck()
    if (fullnameError.value) return

    let params = {
        payment_type: selectedBank.value.payment_type,
        bank_id: selectedBank.value.id,
        pay_t: selectedBank.value.payment_type,
        payment_code: selectedBank.value.payment_code,
        payment_method: selectedBank.value.payment_method || selectedBank.value.payment_type,
        currency: currency.value,
        fullname: fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        method: methods.value[selectedMethodIndex.value].type
    }

    if (selectedBank.value.is_pin) {
        params.pin = pinNumber.value
        params.is_pin = 1
        params.amount = ""
    }
    else {
        params.amount = depositAmount.value
    }

    requesting.value = true
    const res = await $api('deposit/add-deposit', params)
    if (!res.status) {
        requesting.value = false
        emit('submit', res)
        return
    }

    $trackEvent('deposit')
    
    var qrImg = '';
    if (res.data && res.data.data && res.data.data.qr_image) {
        qrImg = res.data.data.qr_image;
    }

    if (res.data?.url) {
        if(channels.value[selectedChannel.value]?.[selectedBankIndex.value]?.iframe){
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
    else if (selectedBank.value.is_pin) {
        emit('submit', res)
        requesting.value = false
        return
    }
    if (qrImg){
        showQR.value = true
        qrContent.value = qrImg
        requesting.value = false
    }
    else if (res.data?.data?.post_data) {
        const form = document.createElement("form");
        form.setAttribute("target", "_blank");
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

// const obQrCode = ref()
const donwloadingQR = ref(false)
const downloadQR =async () => {
    if (donwloadingQR.value) return
    try {
        donwloadingQR.value = true
        const image = await fetch(qrContent.value)
        const imageBlog = await image.blob()
        const imageURL = URL.createObjectURL(imageBlog)
        
        const link = document.createElement('a')
        link.href = imageURL
        link.download = 'qr.png'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        donwloadingQR.value = false
    }
    catch(err) {
        console.log(err)
        donwloadingQR.value = false
    }
    // obQrCode.value.downloadQR()
}

const closeIframeModal = () => {
    iframeUrl.value = ''
    showIframe.value = false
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

.qr-canvas-bg {
    background: #fff;
    padding: 10px;
}
</style>