<template>
    <div class="pb-6">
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
        <div v-if="selectedBank" class="mt-[20px]">
            <template v-if="selectedBank.is_pin == 1">
                <div>
                    <div class="deposit_label">{{ $t('enter_pin') }}</div>
                    <input class="o-input !py-2 !text-sm md:!text-base o-number deposit_input2 !w-[50%] mt-[10px]" type="text" v-model="pinNumber" @keydown="$filterNumberInput" maxlength="16" :disabled="requesting" />
                    <div v-if="pinError" class="mt-1">
                        <div class="_df_ErrMsg !text-xs md:!text-sm">{{ pinError }}</div>
                    </div>
                </div>

                <div class="flex items-center gap-2 mt-[10px]">
                    <div class="deposit_label">{{ $t('processing_fees') }}</div>
                    <div class="deposit_label_primary">{{ displayFee }}</div>
                </div>
                
            </template>
            <template v-else>
                <div class="deposit_label">{{$t("enter_deposit_amount")}}</div>
                <div class="mt-[5px] o-input-wrapper left">
                    <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal currency-text">{{ currency }}</div>
                    <input class="o-input !py-2 !pl-[50px] !text-sm md:!text-base o-number deposit_input2" :class="`${config.public.ENV != 'production' ? 'staging' : ''}`" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" :placeholder="`${$fn(selectedBank.min_deposit, 2, 0)} - ${$fn(selectedBank.max_deposit, 2, 0)}`" :disabled="requesting" />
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
                <div v-if="currency == 'BRL'" class="mt-4 md:mb-5">
                    <input type="text" @input="$filterNameInput" v-model="fullname" :disabled="requesting" class="o-input !py-2 !text-sm md:!text-base" :placeholder="$t('enter_your_full_name_dot')" autocapitalize="off">
                    <div v-if="fullnameError" class="mt-1 _df_ErrMsg !text-xs md:!text-sm">{{ fullnameError }}</div>
                </div>
            </template>
            <div class="mt-3 md:mt-6 mx-auto" style="max-width: 200px;">
                <button v-if="!requesting" @click="requestDeposit" class="btn w-full merchant_text_color text-sm bg-main mx-auto !block uppercase shining slow deposit">{{ $t('deposit') }}</button>
                <Spinner v-else />
            </div>
        </div>
        <Modal :show="showQR" @close="showQR=false" clickClose :maxWidth="544">
            <button class="text-3xl leading-none absolute right-4 top-2" @click="closeQRmodal">&times;</button>
            <div class="mt-10">
                <div class="text-center text-sm text-[15px]">{{$t('please_scan_the_qr_code')}}</div>
                <div class="text-center mt-4 text-[29px] text-[var(--primary)]">{{ currency }}  {{ $fn(depositAmount,2) }}</div>
                <div class="mt-6 flex justify-center mb-4">
                    <div class="qr-canvas-bg">
                        <img v-if="qrContent && !isManualQr" :src="qrContent" width="236" />
                        <div v-else-if="isManualQr">
                            <QRCode id="depositQR" :size="200" :content="qrContent" ref="qrCode" />
                        </div>
                    </div>
                </div>
                <div v-if="!isManualQr">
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
                </div>
                <div class="text-center mt-7">
                    <h5 class="text-[var(--primary)] text-[19px] mb-1">{{ $t('important') }}</h5>
                    <p class="text-[16px] text-[var(--text-light)] mb-1">{{ $t('qr_can_only_be_scanned_once') }}</p>
                    <p class="text-[16px] text-[var(--text-light)]">{{ $t('do_not_press_back_or_refresh') }}</p>
                </div>
                <div class="max-w-[94px] my-8 mx-auto"><hr class=" border-[var(--text-light)]"></div>
                <div class="text-center mb-5">
                    <button @click="closeQRmodal" class="w-full max-w-[320px] underline text-[var(--primary)] mx-auto">{{ $t('cancel_payment') }}</button>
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
const presetAmountsApi = inject('presetAmountsApi')

const isManualQr = ref(false)
const qrCode = ref()

const channelImage = (bank_image, flag = false) => {
    if (!bank_image) {
        return `${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`
    } else if(bank_image && flag) {
        return `${config.public.COMMON_BUCKET}bank_image3/${bank_image}?v=${config.public.VERSION}`
    } else {
        return `${config.public.COMMON_BUCKET}bank_image/${bank_image}?v=${config.public.VERSION}`
    }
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

    if (config.public.MERCHANT == 'aw8') {
        if (selectedChannel.value == 'rapidpay') {
            if (banks.value[selectedBankIndex.value] && banks.value[selectedBankIndex.value].list && banks.value[selectedBankIndex.value].list[1]) {
                return banks.value[selectedBankIndex.value]?.list?.[1]
            } else {
                return banks.value[selectedBankIndex.value]?.list?.[0]
            }
        } else if (selectedChannel.value == 'truepay2') {
            if (banks.value[selectedBankIndex.value] && banks.value[selectedBankIndex.value].list && banks.value[selectedBankIndex.value].list[2]) {
                return banks.value[selectedBankIndex.value]?.list?.[2]
            } else {
                return banks.value[selectedBankIndex.value]?.list?.[0]
            }
        } else {
            return banks.value[selectedBankIndex.value]?.list?.[0]
        }
    } else {
        return banks.value[selectedBankIndex.value]?.list?.[0]
    }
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

const ratio = computed(() => {
    let display = null
    if (selectedBank.value && config.public.ENV != 'production') {
        if (selectedBank.value.ratio) {
            display = `${selectedBank.value.ratio.split(":").map(n => Number(n.trim()))[0]} : ${currency.value} ${(selectedBank.value.ratio.split(":").map(n => Number(n.trim()))[1])}`
        }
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

const { t } = useI18n()
const { $api, $fn, $pub, $trackEvent } = useNuxtApp()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < selectedBank.value.min_deposit) {
        return t('error_min', { n: $fn(selectedBank.value.min_deposit, 2) })
    }
    else if (depositAmount.value > selectedBank.value.max_deposit) {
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
const showIframe = ref(false)
const iframeUrl = ref('')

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
    if (res.data && res.data.data) {
        if(res.data.data.qr_image){
            qrImg = res.data.data.qr_image;
        }else if(res.data?.data?.data?.qrcode){
            isManualQr.value = true
            qrImg = res?.data?.data?.data?.qrcode
        }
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

const closeQRmodal = () => {
    if(isManualQr){
        isManualQr.value = false
    }
    nextTick(() =>{
        showQR.value = false
    })
}

const closeIframeModal = () => {
    iframeUrl.value = ''
    showIframe.value = false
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


const depositChannelScroll = ref();
const pos2 = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler2 = (e) => {
    depositChannelScroll.value.style.userSelect = 'none';
    pos2.value = {
        // The current scroll
        left: depositChannelScroll.value.scrollLeft,
        top: depositChannelScroll.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler2);
    document.addEventListener('mouseup', mouseUpHandler2);
}
const mouseMoveHandler2 = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos2.value.x;
    const dy = e.clientY - pos2.value.y;

    // Scroll the element
    depositChannelScroll.value.scrollTop = pos2.value.top - dy;
    depositChannelScroll.value.scrollLeft = pos2.value.left - dx;
};
const mouseUpHandler2 = (e) => {
    depositChannelScroll.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler2);
    document.removeEventListener('mouseup', mouseUpHandler2);
};
watch(depositChannelScroll, (el) => {
    if (el) {
        depositChannelScroll.value.addEventListener('mousedown', mouseDownHandler2);
    }
})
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