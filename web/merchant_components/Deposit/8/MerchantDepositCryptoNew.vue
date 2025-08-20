<template>
    <div class="mt-3 md:mt-5">
        <div class="grid 2xl:grid-cols-2 items-center gap-4 2xl:gap-6">
            <div class="flex flex-col gap-2">
                <div class="text-text-light text-xs md:text-base">{{ $t('deposit_amount') }}</div>
                <div class="grow">
                    <div class="w-full o-input-wrapper left">
                        <div class="o-icon left !text-text-base text-sm md:text-base !left-7 font-bold md:font-normal">{{ currency }}</div>
                        <input ref="depositAmtRef" class="o-input !py-3 !pl-12 !text-sm md:!text-base !text-right o-number deposit_input" type="number" @input="convertCrypto" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0"/>
                    </div>
                    <div v-if="amountError" class="text-right">
                        <div class="_df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
                    </div>
                </div>
            </div>
            <div class="flex flex-col gap-2">
                <div class="text-text-light text-xs md:text-base">{{ $t('crypto_amount') }}</div>
                <input ref="cryptoAmtRef" class="o-input !py-3 !pl-12 !text-sm md:!text-base !text-right o-number deposit_input" type="number" @input="convertDeposit" @keydown="$filterAmountInput" step="any" inputmode="decimal" placeholder="0"/>
            </div>
        </div>
        <div class="flex flex-col mt-4 gap-2">
            <div class="text-text-light text-xs md:text-base">{{ $t('currency_rate') }}</div>
            <div class="bg-inp-disabled w-full rounded-xl flex items-center justify-between px-4 py-3">{{ $fn(rate, 2, 0) }}</div>
        </div>
        <div class="flex flex-col mt-4 gap-2">
            <div class="text-text-light text-xs md:text-base">{{ $t('wallet_qr') }}</div>
            <div class="md:flex items-center gap-6 deposit_crypto_qr_bg py-4 px-6 rounded-xl">
                <div class="grid gap-3">
                    <div class="bg-white p-2 rounded-md">
                        <QRCode id="addressQR" :content="cryptoChannels[selectedChannelIndex].address" ref="qrCode" />
                    </div>
                    <div class="flex flex-col gap-3">
                        <button @click="downloadQR" class="text-xs md:text-sm border rounded-[5px] px-4 py-1 invite-download-btn uppercase">{{ $t('click_to_save_qr') }}</button>
                    </div>
                </div>
                <div class="flex justify-center pt-4 md:pt-0 items-center gap-4">
                    <img class="w-[45px] md:w-[65px]" src="~/assets/img/stickers/danger.png" />
                    <div>
                        <div class="text-xs md:text-sm">
                            <div class="font-bold">{{ $t('mininum_deposit', {n: `${currency} ${$fn(cryptoChannels[selectedChannelIndex].min_deposit, 2, true)}`}) }}</div>
                            <div class="font-bold">{{ $t('deposit_full_received', {coin: cryptoChannels[selectedChannelIndex].coin, fee: cryptoChannels[selectedChannelIndex].min_deposit}) }}</div>
                        </div>
                        <div class="text-xs">
                            <div>{{ $t('each_deposit_must_include_fee', {network: cryptoChannels[selectedChannelIndex].network}) }}</div>
                            <div>{{ $t('crypto_current_exchange_rate', {from: `1 ${cryptoChannels[selectedChannelIndex].coin}`, to: `${currency} ${$fn(rate, 2, 0)}`}) }}</div>
                            <!-- <div>{{ $t('make_sure_network', {network: cryptoChannels[selectedChannelIndex].network}) }}</div> -->
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex flex-col mt-4 gap-2">
            <div class="text-text-light text-xs md:text-base">{{ $t('wallet_address') }}</div>
            <div class="bg-inp-disabled rounded-xl flex items-center justify-between px-4 py-3 w-full truncate">{{ cryptoChannels[selectedChannelIndex].address }}</div>
        </div>
        <div class="mt-4 flex flex-col gap-2">
            <div class="text-text-light text-xs md:text-base">{{ $t('receipt') }}</div>
            <div class="flex-grow">
                <ReceiptInput :disabled="requesting" @change="handleReceipts" />
                <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
            </div>
        </div>
        <div v-if="!isMobile" class="mx-auto mt-6 mb-4" style="max-width: 160px;">
            <button v-if="!requesting" @click="requestDeposit" class="btn w-full merchant_text_color text-sm 21-13 21-20 !py-[13px] bg-main mx-auto !block uppercase shining slow">{{ $t('submit') }}</button>
            <Spinner v-else />
        </div>
        <div v-else>
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string'" />
        </div>
    </div>
</template>

<script setup>
    const {$fn,$getCurrency,$api, $toast, $upload} = useNuxtApp()
    const {t} = useI18n()
    const {isMobile} = useDevice()
    const selectedChannelIndex = ref(0)
    const cryptoMethods = inject('cryptoMethods')
    const selectedMethodIndex = inject('selectedMethodIndex')
    const cryptoChannels = computed(() => {
        return cryptoMethods.value[selectedMethodIndex.value].list || []
    })
    
    const qrCode = ref()
    const downloadQR = () => {
        qrCode.value.downloadQR()
    }
    
    const currency = $getCurrency()
    const rate = computed(() => {
        return parseFloat(cryptoChannels.value[selectedChannelIndex.value].rate) || 0
    })
    const amountError = ref('')
    const depositAmtRef = ref()
    const convertDeposit = (e) => {
        depositAmtRef.value.value = $fn(parseFloat(e.target.value) * rate.value, 2).replaceAll(',','') || 0
    }
    const cryptoAmtRef = ref()
    const convertCrypto = (e) => {
        cryptoAmtRef.value.value = $fn(parseFloat(e.target.value) / rate.value, 2).replaceAll(',','') || 0
    }
    const amountErrorCheck = () => {
        if (!depositAmtRef.value.value) {
            return t('error_required')
        }
        else if (parseFloat(depositAmtRef.value.value) < cryptoChannels.value[selectedChannelIndex.value].min_deposit) {
            return t('error_min', {n: $fn(cryptoChannels.value[selectedChannelIndex.value].min_deposit, 2, true)})
        }
        else if (parseFloat(depositAmtRef.value.value) > cryptoChannels.value[selectedChannelIndex.value].max_deposit) {
            return t('error_max', {n: $fn(cryptoChannels.value[selectedChannelIndex.value].max_deposit, 2, true)})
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
        receiptToSend = uploads.map(u => u.data.key).join(',') // seems weird, but following lucky dragon, is sending string instead of array...

    const res = await $api('deposit/add-deposit', {
        amount: depositAmtRef.value.value,
        method: 'crypto_manual',
        currency: $getCurrency(),
        pay_t: '',
        payment_code: 'crypto_manual',
        payment_method: 'crypto_manual',
        payment_type: 'crypto_manual',
        bank_id: cryptoChannels.value[selectedChannelIndex.value].id,
        receipt: receiptToSend
    })
    requesting.value = false
    emit('submit', res)
}
</script>