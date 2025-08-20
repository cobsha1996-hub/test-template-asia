<template>
    <div>
        <div class="text-sm md:text-base" v-if="methods && selectedMethodIndex != null">{{ $t('deposit_channel') }} new</div>
        <hr class="my-3 md:hidden">
        <div class="md:mt-3 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-5">
            <button v-for="(m, i) in channels" :key="m.type" class="deposit-method" :class="{selected: i == selectedChannelIndex}" @click="selectChannel(i)">
                <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full md:h-9 mx-auto">
                <div v-else :src="`${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full md:h-9 mx-auto"></div>
                <div class="text-xs md:text-sm mt-2">{{ m.bank_name }}</div>
                <div class="deposit-method-check">
                    <img src="~/assets/img/icons/checkmark.png">
                </div>
            </button>
        </div>
        <div v-if="selectedChannelIndex != -1">
            <div class="mt-6 md:mt-8 text-sm md:text-base md:font-bold" :class="{ 'deposit-text': !isMobile }">{{ $t('deposit_info') }}</div>
            <hr class="my-3 md:hidden">
            <div ref="detailsAnchor" class="pb-3" :class="isMobile ? 'mobile_view' : 'bg-[var(--auth-input-wrapper-bg)] border deposit-method-border-color rounded-b-md px-5 py-5 mt-4'">
                <div class="grid gap-3">
                    <div class="flex items-center justify-between">
                        <div class="text-xs md:text-sm">{{ $t('currency_rate') }}</div>
                        <div class="md:text-left text-primary text-xs md:text-sm font-bold">{{ $fn(rate, 2, 0) }}</div>
                    </div>

                    <div class="o-input-wrapper left">
                        <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal">{{ currency }}</div>
                        <input class="o-input !py-3 !pl-12 !text-sm md:!text-base !text-right o-number deposit_input" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0"/>
                    </div>
                    <div v-if="amountError" class="text-right">
                        <div class="_df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="text-xs md:text-sm">{{ $t('crypto_amount') }}</div>
                        <div class="md:text-left text-primary text-xs md:text-sm font-bold">{{ $fn(convertedAmount, 2, 0) }}</div>
                    </div>
                </div>
                <div class="mt-4 md:mt-6 flex flex-col md:flex-row items-center gap-6">
                    <div v-if="!canSubmit && selectedChannel.address && selectedChannel.address !== ''" class="grid gap-3">
                        <div class="bg-white p-2 rounded-md">
                            <QRCode id="addressQR" :content="selectedChannel.address" ref="qrCode" />
                        </div>
                        <div class="flex flex-col gap-3">
                            <button @click="downloadQR" class="text-xs md:text-sm border rounded-[5px] px-4 py-1 invite-download-btn uppercase">{{ $t('click_to_save_qr') }}</button>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <img class="w-[45px] md:w-[65px]" src="~/assets/img/stickers/danger.png" />
                        <div class="text-xs md:text-sm">
                            <div class="font-bold">{{ $t('mininum_deposit', {n: `${currency} ${$fn(selectedChannel.min_deposit, 2, true)}`}) }}</div>
                            <div>{{ $t('crypto_current_exchange_rate', {from: `1 ${selectedChannel.coin}`, to: `${currency} ${$fn(rate, 2, 0)}`}) }}</div>
                        </div>
                    </div>
                </div>
                <template v-if="!canSubmit">
                    <div class="mt-4 md:mt-6 text-xs md:text-sm pb-3">{{ $t('wallet_address') }}</div>
                    <div class="bg-inp-disabled rounded-md flex items-center justify-between px-4 py-3">
                        <div class="text-sm md:text-base truncate">{{ selectedChannel.address }}</div>
                        <CopyButton :copyText="selectedChannel.address" />
                    </div>
                </template>
                <div v-if="!isMobile && canSubmit" class="mt-3 md:mt-6 mx-auto" style="max-width: 160px;">
                    <button v-if="!requesting" @click="requestDepositFpay"
                        class=" btn main shining shrink-0 h-full uppercase w-full">{{ $t('deposit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
        </div>
        <div v-if="isMobile && canSubmit">
            <MobileSubmitFooter :loading="requesting" @submit="requestDepositFpay" :disabled="typeof amountError == 'string'" />
        </div>
    </div>
</template>

<script setup>
const {$api,$fn,$getCurrency} = useNuxtApp()
const {t} = useI18n()
const {isMobile} = useDevice()
const config = useRuntimeConfig()
const channels = inject('channels')
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositOnlineBanking.vue
const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')
const selectedChannel = computed(() => {
    if (selectedChannelIndex.value > -1) {
        if (methods.value[selectedMethodIndex.value].type == 'fpay-crypto') { 
            return channels.value[selectedChannelIndex.value].list[0]
        }
        else {
            return channels.value[selectedChannelIndex.value]
        }
        
    }
    return {}
})
const page = inject('page')
const canSubmit = computed(() => {
    return (page.value == 'fpay-crypto') || (selectedChannel.value['is_submit'] == 1)
})
const qrCode = ref()
const downloadQR = () => {
    qrCode.value.downloadQR()
}

const currency = $getCurrency()
const depositAmount = ref()
const rate = computed(() => {
    return selectedChannel.value.rate || 0
})
const convertedAmount = computed(() => {
    return parseFloat(depositAmount.value) / rate.value || 0
})
const amountError = ref('')
watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < parseFloat(channels.value[selectedChannelIndex.value].min_deposit)) {
        return t('error_min', {n: $fn(channels.value[selectedChannelIndex.value].min_deposit, 2)})
    }
    else if (depositAmount.value > parseFloat(channels.value[selectedChannelIndex.value].max_deposit)) {
        return t('error_max', {n: $fn(channels.value[selectedChannelIndex.value].max_deposit, 2)})
    }
    return null
}

const redirect_locale = useCookie('redirect_locale', {path: '/'});
const emit = defineEmits(['submit'])
const requesting = ref(false)
const requestDepositFpay = async () => {
    if (requesting.value) return

    amountError.value = amountErrorCheck()
    if (amountError.value) return
    
    requesting.value = true
    const res = await $api('deposit/add-deposit', {
        amount: depositAmount.value,
        payment_type: selectedChannel.value.payment_type,
        bank_id: selectedChannel.value.id,
        pay_t: selectedChannel.value.payment_type,
        payment_code: selectedChannel.value.payment_type,
        payment_method: selectedChannel.value.payment_method || selectedChannel.value.payment_type,
        currency: $getCurrency(),
        rate: selectedChannel.value.rate,
        // fullname: fullname.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        method: selectedChannel.value.type
    })
    if (!res.status) {
        requesting.value = false
        emit('submit', res)
        return
    }
    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
}


/* Scroll form into view after selecting channel */
const detailsAnchor = ref()
const selectedChannelIndexWatcher = inject('selectedChannelIndexWatcher')
watch(selectedChannelIndexWatcher, () => {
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
</script>
