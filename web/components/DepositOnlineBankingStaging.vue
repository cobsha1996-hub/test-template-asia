<template>
    <div>
        <div class="mt-8 hidden md:block deposit-text font-bold mb-4">{{ $t('payment_type') }}</div>
        <!--  <div class="bg-deposit-method-tab rounded-md py-2 px-6 inline-block text-center md:rounded-b-none text-sm md:text-base" style="min-width: 145px;">{{methods[selectedMethodIndex].bank_display}}</div> -->
        <div
            class="md:border deposit-method-border-color md:rounded-b-md md:px-5 py-3 md:py-5 md:bg-[var(--auth-input-wrapper-bg)]">
            <div ref="detailsAnchor" class="text-sm md:text-base">{{ $t('deposit_channel') }}</div>
            <hr class="my-3 md:hidden">
            <div class="md:mt-4 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-5">
                <button v-for="(m, i) in channels" :key="m.type" class="deposit-method"
                    :class="{ selected: i == selectedChannelIndex }" @click="selectChannel(i)">
                    <img :src="`${channelImage(m.bank_image)}`" class="h-full max-h-8 max-w-full md:h-9 mx-auto">
                    <div class="text-xs md:text-sm mt-2">{{ m.bank_display }}</div>
                    <div class="deposit-method-check">
                        <img src="~/assets/img/icons/checkmark.png">
                    </div>
                </button>
            </div>
            <div v-if="selectedChannel.id">
                <hr class="my-4 md:hidden">
                <div class="md:mt-6 grid gap-3 md:gap-5">
                    <div v-if="currency == 'BRL' || (['66thb'].includes(config.public.MERCHANT) && !dashboardStore.data.profile.first_name.trim())" class="mt-4 md:mb-5">
                        <div class="text-xs md:text-sm">{{ $t('full_name') }}</div>
                        <input type="text" @input="$filterNameInput" v-model="fullname" :disabled="requesting"
                            class="o-input !py-3 !text-sm md:!text-base mt-2 md:mt-3" :placeholder="$t('enter_your_full_name_dot')" autocapitalize="off">
                        <div v-if="fullnameError" class="mt-1 _df_ErrMsg !text-xs md:!text-sm">{{ fullnameError }}</div>
                    </div>
                    <div v-if="bankListOption">
                        <div class="text-xs md:text-sm">{{ $t('select_bank') }}</div>
                        <Select v-model="selectedBankList" :options="bankListOption" selectClass="o-input mobile-big mt-1 deposit_input2" />
                    </div>
                    <div class="flex items-center justify-between">
                        <div v-if="['changwin9'].includes(config.public.MERCHANT)" class="text-xs md:text-sm">{{ $t('deposit_quota_changwin9') }}</div>
                        <div v-else class="text-xs md:text-sm">{{ $t('deposit_quota') }}</div>
                        <div class="deposit-quota-value-text md:text-left text-xs md:text-sm font-bold">{{ currency
                        }}&nbsp;{{ $fn(selectedChannel.min_deposit, 2, 0) }}&nbsp;-&nbsp;{{ currency }}&nbsp;{{ $fn(selectedChannel.max_deposit, 2, 0) }}</div>
                    </div>
                    <div>
                        <div class="o-input-wrapper left">
                            <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal">
                                {{ currency }}</div>
                            <input class="o-input !py-3 !pl-12 !text-sm md:!text-base !text-right o-number deposit_input2" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0" :disabled="requesting" />
                        </div>
                        <div v-if="amountError" class="text-right mt-1">
                            <div class="_df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="text-sm">{{ $t('processing_fees') }}</div>
                        <div class="text-xs md:text-sm">{{ displayFee }}</div>
                    </div>
                    <div v-if="selectedChannel.payment_method == 'paykrubpay'" >
                        <div class="text-xs md:text-sm">{{ $t('bank_account_name') }}</div>
                        <input class="o-input mobile-big deposit_input2 mt-1" type="text" v-model="bankAccountName" :placeholder="$t('bank_account_name')" :disabled="requesting" autocapitalize="off"/>
                        <div v-if="bankAccountNameError" class="mt-1 _df_ErrMsg xl:hidden">{{ bankAccountNameError }}</div>
                    </div>
                    <div v-if="selectedChannel.payment_method == 'paykrubpay'" >
                        <div class="text-xs md:text-sm">{{ $t('bank_account_number') }}</div>
                        <input class="o-input mobile-big deposit_input2 mt-1" type="number" v-model="bankAccountNum" @keydown="$filterAmountInput" step="any" inputmode="numeric" :placeholder="$t('bank_account_number')" :disabled="requesting" />
                        <div v-if="bankAccountNumError" class="mt-1 _df_ErrMsg xl:hidden">{{ bankAccountNumError }}</div>
                    </div>
                    <!--<div class="flex items-center justify-between">
                        <div class="text-sm">{{ $t('deposit_fees') }}</div>
                        <div class="text-xs md:text-sm">{{ depositFee }}</div>
                    </div> -->
                    <div class="flex items-center justify-between">
                        <div class="text-sm">{{ $t('receivable_amount') }}</div>
                        <div class="md:text-left deposit-receivable-amount text-xs md:text-sm font-bold mt-2">{{ currency }}&nbsp;{{
                            $fn(finalAmount, 2, 0) }}</div>
                    </div>
                </div>
                <div class="mt-3 md:mt-5" v-if="allowedPresetAmounts.length > 0">
                    <div class="grid grid-cols-4 md:grid-cols-5 2xl:grid-cols-6 gap-3">
                        <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p"
                            class="border bg-deposit-preset-box rounded-[5px] p-2 transition text-xs md:text-base"
                            :class="depositAmount == p ? 'active border-2' : 'my-[1px]'" @click="selectPresetAmount(p)">{{
                                $fn(p) }}</button>
                    </div>
                </div>
                <div v-if="!isMobile" class="mt-3 md:mt-6 mx-auto" style="max-width: 160px;">
                    <button v-if="!requesting" @click="requestDeposit"
                        class=" btn main shining shrink-0 h-full uppercase w-full deposit">{{ $t('deposit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
        </div>
        <div v-if="isMobile">
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" ctaClass="deposit"
                :disabled="typeof amountError == 'string' || typeof fullnameError == 'string'" />
        </div>
        <Modal :show="showQR" @close="showQR=false" clickClose :maxWidth="544">
            <button class="text-3xl leading-none absolute right-4 top-2" @click="showQR=false">&times;</button>
            <div class="mt-10">
                <div class="text-center text-sm text-[15px]">{{$t('please_scan_the_qr_code')}}</div>
                <div class="text-center mt-4 text-[29px] text-[var(--primary)]">{{ currency }}  {{ $fn(depositAmount,2) }}</div>
                <div class="mt-6 flex justify-center mb-4">
                    <div class="qr-canvas-bg">
                        <div class="p-2 bg-white rounded-md" v-if="qrContent">
                            <QRCode id="depQR" :content="qrContent" :size="250" ref="qrCode"/>
                        </div>
                    </div>
                </div>
                <button @click="downloadQR" class="btn main w-full max-w-[320px] mx-auto !flex items-center justify-center gap-2 mt-5">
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
                <div class="text-center mt-7">
                    <h5 class="text-[var(--primary)] text-[19px] mb-1">{{ $t('important') }}</h5>
                    <p class="text-[16px] text-[var(--text-light)] mb-1">{{ $t('qr_can_only_be_scanned_once') }}</p>
                    <p class="text-[16px] text-[var(--text-light)]">{{ $t('do_not_press_back_or_refresh') }}</p>
                </div>
                <div class="max-w-[94px] my-8 mx-auto"><hr class=" border-[var(--text-light)]"></div>
                <div class="text-center mb-5">
                    <button @click="showQR=false" class="w-full max-w-[320px] underline text-[var(--secondary)] mx-auto">{{ $t('cancel_payment') }}</button>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const methods = inject('methods') // from deposit.vue
const selectedMethodIndex = inject('selectedMethodIndex') // from deposit.vue
const channels = inject('channels') // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositMain.vue
const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher') // from MerchantDepositMain.vue

const currency = inject('currency') // from deposit.vue
const selectChannel = inject('selectChannel')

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

const qrCode = ref()
const downloadQR = () => {
    qrCode.value.downloadQR()
}

const channelImage = (bank_image) => {
    if (!bank_image) {
        return `${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`
    }
    return `${config.public.COMMON_BUCKET}bank_image/${bank_image}`;
}

/* Scroll form into view after selecting channel */
const detailsAnchor = ref()
watch(selectedChannelIndexWatcher, () => {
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
})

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

const bankListOption = computed(() => {
    if (selectedChannel.value && Array.isArray(selectedChannel.value.deposit_bank_list)) {
        return selectedChannel.value.deposit_bank_list.filter(b => b.status == "1").map(b => ({
            text: b.bank_name,
            value: b.bank_code,
            icon: `${config.public.COMMON_BUCKET}pg_bank_images/${$getCurrency()}/${b.bank_code}.png`
        }))
    }
    return null
})
const selectedBankList = ref('')

watch(() => bankListOption.value, () => {
    if (Array.isArray(bankListOption.value) && bankListOption.value.length > 0) {
        selectedBankList.value = bankListOption.value[0].value
    }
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
const { $api, $fn, $pub, $toast, $trackEvent, $getCurrency } = useNuxtApp()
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
    if (
        (!['66thb'].includes(config.public.MERCHANT) && currency.value != 'BRL') ||
        (['66thb'].includes(config.public.MERCHANT) && dashboardStore.data.profile.first_name.trim())
    ) { // only when currency = BRL need fullname OR 66thb if no first_name set
        return null
    }
    var fullnameVal = fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "");

    if (!fullnameVal) {
        return t('error_required')
    }
    else if (fullnameVal.length < 3) {
        return t('error_minlength', { n: 3 })
    }
    else if (fullnameVal.length > 128) {
        return t('error_maxlength', { n: 128 })
    }
    return null
}

const bankAccountNum = ref()
const bankAccountNumError = ref('')
watch(bankAccountNum, () => {
    bankAccountNumError.value = bankAccountNumErrorCheck()
})
const bankAccountNumErrorCheck = () => {
    if (!bankAccountNum.value) {
        return t('error_required')
    }
    return null
}

watch(() => bankAccountNum.value, (newValue) => {
    if (/\D/g.test(newValue)) {
        bankAccountNum.value = bankAccountNum.value.replace(/\D/g, '')
        return
    }
})

const bankAccountName = ref()
const bankAccountNameError = ref('')
watch(bankAccountName, () => {
    bankAccountNameError.value = bankAccountNameErrorCheck()
})
const bankAccountNameErrorCheck = () => {
    if (!bankAccountName.value) {
        return t('error_required')
    }
    return null
}

const redirect_locale = useCookie('redirect_locale', {path: '/'});
const emit = defineEmits(['submit'])
const requesting = ref(false)
const requestDeposit = async () => {
    if (requesting.value) return

    amountError.value = amountErrorCheck()
    fullnameError.value = fullnameErrorCheck()
    if (amountError.value || fullnameError.value) return

    requesting.value = true

    let fullNameUpdated = false;
    if (fullname.value.trim()) {
        const res2 = await $api('user/update-fullname', {
            uid: userStore.data.uid,
            fullname: fullname.value
        })
        if (!res2.status) {
            requesting.value = false
            $toast(res2.status, res2.msg)
            return
        }
        fullNameUpdated = true;
    }

    let params = {
        amount: depositAmount.value,
        payment_type: selectedChannel.value.payment_type,
        bank_id: selectedChannel.value.id,
        pay_t: selectedChannel.value.payment_type,
        payment_code: selectedChannel.value.payment_code,
        payment_method: selectedChannel.value.payment_method || selectedChannel.value.payment_type,
        currency: currency.value,
        fullname: fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        method: methods.value[selectedMethodIndex.value].type
    }

    if (selectedChannel.value.payment_method == 'paykrubpay') {
        params.bank_list_code = selectedBankList.value;

        bankAccountNameError.value = bankAccountNameErrorCheck()
        if (bankAccountNameError.value) {
            requesting.value = false
            return
        }
        params.customer_bank_holder = bankAccountName.value
        
        bankAccountNumError.value = bankAccountNumErrorCheck()
        if (bankAccountNumError.value) {
            requesting.value = false
            return
        }
        params.customer_bank_number = `${bankAccountNum.value}`
    }

    const res = await $api('deposit/add-deposit', params)

    if (fullNameUpdated) {
        dashboardStore.init(true)
    }

    if (!res.status) {
        requesting.value = false
        emit('submit', res)
        return
    }

    $trackEvent('deposit')

    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
    else if (res.data.data.qrString) {
        qrContent.value = res.data.data.qrString
        showQR.value = true
        requesting.value = false
    }
}

const showQR = ref(false)
const qrContent = ref()
</script>

<style scoped>
.qr-canvas-bg {
    background: #fff;
    padding: 10px;
}
</style>