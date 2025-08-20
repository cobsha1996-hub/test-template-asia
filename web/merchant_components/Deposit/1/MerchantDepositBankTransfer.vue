<template>
    <div class="p-4" :class="{ 'md:p-0': !isMobile }">
        <div class="font-semibold">{{$t('bank_account')}}</div>
        <div class="mt-2">
            <div v-for="(channel, index) in channels" :key="channel.id" :class="{'mt-4': index != 0}">
                <DepositBankChannel :isSelected="selectedChannel?.id == channel.id" :data="channel" @select="selectChannel" />
            </div>
        </div>
        <div class="mt-6" v-if="selectedChannel">
            <div class="text-primary font-semibold hidden md:block">{{ $t('deposit_info') }}</div>
            <div class="mt-4 text-sm">
                <div>
                    <div>{{ $t('deposit_amount') }}</div>
                    <input class="mt-2 o-input mobile-big" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" :placeholder="$t('minimum_deposit_amount', {amount: `${currency} ${minDeposit}`})" :disabled="requesting" />
                    <div v-if="amountError" class="mt-1 _df_ErrMsg">{{ amountError }}</div>
                </div>
                <div class="mt-5" v-if="allowedPresetAmounts.length > 0">
                    <div>{{ $t('deposit_preset_amount') }}</div>
                    <div class="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
                        <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p"
                            class="border border-line rounded-[4rem] py-2 px-3 transition"
                            :class="depositAmount == p ? 'border-primary border-2': 'my-[1px]'"
                            @click="selectPresetAmount(p)"
                        >{{ $fn(p) }}</button>
                    </div>
                </div>
                <div class="mt-5">
                    <ReceiptInput :disabled="requesting" @change="handleReceipts" />
                    <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                </div>
                <div class="hidden md:block mt-8">
                    <button v-if="!requesting" @click="requestDeposit" class="btn text-white text-sm !py-3 bg-main mx-auto !block uppercase shining slow" style="width:200px;">{{ $t('submit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
        </div>
        <div class="block md:hidden">
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string'" ctaClass="deposit" />
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()

const props = defineProps({
    channels: Array
})

const channels = inject('channels')
const currency = inject('currency')

const {t} = useI18n()
const {$api, $fn, $upload, $toast, $trackEvent} = useNuxtApp()

const selectedChannel = ref()
const minDeposit = ref(50)
const maxDeposit = ref(2500)
const selectChannel = (e) => {
    selectedChannel.value = e
    minDeposit.value = e.min_deposit
    maxDeposit.value = e.max_deposit
}

const presetAmounts = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

const allowedPresetAmounts = computed(() => {
    if (!selectedChannel.value) {
        return presetAmounts
    }
    else {
        return presetAmounts.filter(p => p >= minDeposit.value && p <= maxDeposit.value)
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
    else if (depositAmount.value < minDeposit.value) {
        return t('error_min', {n: $fn(minDeposit.value, 2)})
    }
    else if (depositAmount.value > maxDeposit.value) {
        return t('error_max', {n: $fn(maxDeposit.value, 2)})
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
    if (amountError.value) return
    receiptError.value = receiptErrorCheck()
    if (receiptError.value) return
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
        bank_id: selectedChannel.value.id,
        // pay_t: selectedChannel.value.payment_type,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
    })
    requesting.value = false
    emit('submit', res)

    if (res.status) {
        $trackEvent('deposit', {
            currency: currency.value,
            value: depositAmount.value
        })
    }
}
</script>