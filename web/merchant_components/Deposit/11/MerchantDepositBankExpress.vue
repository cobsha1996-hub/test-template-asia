<template>
    <div>
        <div class="mt-8 hidden md:block deposit-text font-bold mb-4">{{ $t('payment_type') }}</div>
        <div class="md:border deposit-method-border-color md:rounded-b-md md:px-5 py-3 md:py-5 md:bg-[var(--auth-input-wrapper-bg)]">
            <div ref="detailsAnchor" class="text-sm md:text-base">{{ $t('deposit_channel') }}</div>
            <hr class="my-3 md:hidden">
            <div class="flex flex-wrap gap-2 md:mt-3">
                <button v-for="(m, i) in channels" :key="m.type" class="deposit-method deposit-method-new !rounded-md !p-0" :class="{ selected: i == selectedChannelIndex }" @click="selectChannel(i)">
                    <img :src="`${channelImage(m.bank_image)}`" class="h-full max-h-11 max-w-full md:h-9 mx-auto">
                    <!-- <div class="text-xs md:text-sm mt-2">{{ m.bank_name }}</div> -->
                    <div class="deposit-method-check">
                        <img src="~/assets/img/icons/checkmark.png">
                    </div>
                </button>
            </div>
        </div>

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
                            <path id="Path_35119" data-name="Path 35119" d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="#d7443e"/>
                        </svg>
                        {{$t("reminder")}}
                    </div>
                    <div class="text">1. {{$t("only_can_transfer_by_your_registered_bank_account")}}</div>
                    <div class="text">2. <span v-html="$t('if_deposit_doesn_succes_in_5minute', {line_id: '@66thb2', link: 'https://lin.ee/wEfNt8E'})"></span></div>
                    <div v-if="settings && settings.express_minimum_deposit" class="text">3. {{ $t("kindly_follow_the_minimmum_deposit_limit", {amount: $fn(settings.express_minimum_deposit, 2, 0), currency: currency})}}</div>
                </div>
            </div>
            <div v-else class="bank_express_notices">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path id="Path_35119" data-name="Path 35119" d="M10.8,10.8H9.2V6h1.6m0,8H9.2V12.4h1.6M10,2a8,8,0,1,0,8,8,8,8,0,0,0-8-8Z" transform="translate(-2 -2)" fill="#d7443e"/>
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

const currency = inject('currency') // from deposit.vue
const selectChannel = inject('selectChannel')

const settings = inject('settings');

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

/* Scroll form into view after selecting channel */
const detailsAnchor = ref()
const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher')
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

// const presetAmounts = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]
const presetAmounts = computed(() => {
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

    if (config.public.MERCHANT == 'jw8' && currency.value == 'THB') {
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
const { $api, $fn, $trackEvent } = useNuxtApp()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < parseFloat(selectedChannel.value.min_deposit)) {
        return t('error_min', { n: $fn(selectedChannel.value.min_deposit, 2) })
    }
    else if (depositAmount.value > parseFloat(selectedChannel.value.max_deposit)) {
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
const emit = defineEmits(['submit'])
const requesting = ref(false)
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

    $trackEvent('deposit')

    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
}
</script>