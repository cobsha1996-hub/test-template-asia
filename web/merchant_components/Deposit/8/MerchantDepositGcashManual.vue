<template>
    <div class="deposit-content p-4">
        <div class="flex items-center text-sm md:text-base mb-4" v-if="methods && selectedMethodIndex != null">
            <img :src="`${config.public.COMMON_BUCKET}bank_image/${methods[selectedMethodIndex].bank_image}`" class="h-full max-h-8 w-8 mr-2 max-w-full pe-1">
            {{ $t('bank_transfer') }}
        </div>

        <MerchantDepositBonusSelect class="mb-4 md:mb-0" />

        <div class="md:mt-4">
            <div class="mb-4 overflow-hidden rounded-xl" v-for="(m, i) in channels" :key="m.type">
                <button class="w-full flex items-center justify-between bank_title_bg px-4 py-3 transition-all duration-300" @click="pageDirSelected = 2">
                    <div class="flex items-center gap-3">
                        <div>
                            <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full md:h-9">
                        </div>
                        <div class="text-xs md:text-sm">{{ m.bank_name }}</div>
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
                <div class="overflow-hidden max-h-0" :class="{'max-h-[500px]': selectedChannelIndex == i}" style="transition: max-height 0.3s;">
                    <div class="deposit-provider-entry p-4 rounded-b-xl flex flex-col items-center md:flex-row gap-4">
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
            </div>
        </div>
       
        <div class="mt-6 md:mt-10" v-if="selectedChannelIndex != -1">
            <!-- <div v-if="!isMobile" class=" font-medium deposit-text">{{ $t('deposit_info') }}</div> -->
            <div class="md:mt-6">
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
                    <div class="text-text-light text-xs md:text-base hidden md:block">{{ $t('deposit_preset_amount') }}</div>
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
                <div class="flex flex-col gap-2 overflow-hidden max-h-0" :class="{'max-h-[500px]': selectedDepositChannel == 'qr_code'}" style="transition: max-height 0.3s;" v-if="channels[selectedChannelIndex].qr_img">
                    <div class=""></div>
                    <div class="flex-grow">
                        <div class="deposit-provider-entry rounded-[10px] flex flex-col items-center md:flex-row gap-4 mt-6 md:mt-8">
                            <div class="flex-shrink-0 rounded-xl p-1 bg-white">
                                <img v-if="channels[selectedChannelIndex].qr_img" :src="`${config.public.PUBLIC_FE_BUCKET}${channels[selectedChannelIndex].qr_img}`" class="mx-auto h-[120px] md:h-[160px]" />
                            </div>
                            <div class="flex-grow w-full">
                                <div class="flex items-center justify-between px-4 py-2 text-sm md:text-base">
                                    {{ $t('deposit_qr_code_scan') }}
                                </div>
                                <div class="flex items-center gap-2 px-4 py-2  text-sm md:text-base text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
                                        <g transform="translate(-716 -1007.955)">
                                            <rect width="18" height="18" transform="translate(716 1007.955)" fill="none"/>
                                            <g transform="translate(716 1008.528)">
                                                <path d="M394.714,172.026a.192.192,0,0,0,.3,0l2.688-3.4a.192.192,0,0,0-.151-.31h-1.779v-8.123a.193.193,0,0,0-.192-.192h-1.44a.193.193,0,0,0-.192.192v8.121h-1.774a.192.192,0,0,0-.151.31Z" transform="translate(-385.887 -160)" fill="currentColor"/>
                                                <path d="M155.763,626h-1.44a.193.193,0,0,0-.192.192v3.7H139.824v-3.7a.193.193,0,0,0-.192-.192h-1.44a.193.193,0,0,0-.192.192v4.753a.767.767,0,0,0,.768.768h16.419a.767.767,0,0,0,.768-.768v-4.753A.193.193,0,0,0,155.763,626Z" transform="translate(-138 -614.814)" fill="currentColor"/>
                                            </g>
                                        </g>
                                    </svg>
                                    <button @click="downloadQr(`${config.public.PUBLIC_FE_BUCKET_S3}${channels[selectedChannelIndex].qr_img}`)">{{ $t('deposit_qr_code_save') }}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mt-6 md:mt-8 flex flex-col gap-2">
                    <div class="text-text-light text-xs md:text-base">{{ $t('receipt') }}</div>
                    <div class="flex-grow">
                        <ReceiptInput :disabled="requesting" @change="handleReceipts" />
                        <div v-if="receiptError" class="mt-1 _df_ErrMsg">{{ receiptError }}</div>
                    </div>
                </div>
                <div v-if="!isMobile" class="mx-auto mt-6 mb-4" style="max-width: 160px;">
                    <button v-if="!requesting" @click="requestDeposit" class="btn w-full merchant_text_color text-sm !py-[13px] bg-main mx-auto !block uppercase shining slow">{{ $t('submit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
            <div v-if="isMobile">
                <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" :disabled="typeof amountError == 'string' || typeof receiptError == 'string'" />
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
const {$pub} = useNuxtApp()

const methods = inject('methods')
const selectedMethodIndex = inject('selectedMethodIndex')
const selectChannel = inject('selectChannel')

const bonusSelected = inject('bonusSelected');
const bonusObj = inject('bonusObj');
const pageDirSelected = inject('pageDirSelected');
const minDepositCalc = inject('minDepositCalc');

const downloadQr = async (link) => {
    let linkName = link.split('/');
    linkName = linkName[linkName.length-1];

    const blob = await (await fetch(link)).blob();
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement('a'), { href: url, download: linkName })
        .click();
    URL.revokeObjectURL(url);
}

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
let depositChannels = [{
    text: t('online_banking'),
    value: 'online_banking'
}];

const selectedDepositChannel = ref('online_banking')

watchEffect(async () => {
    if (channels.value[selectedChannelIndex.value]?.qr_img) {
        depositChannels = [{
            text: t('online_banking'),
            value: 'online_banking'
        }, {
            text: t('qr_code'),
            value: 'qr_code'
        }];
        selectedDepositChannel.value = 'qr_code';
    }
}, {
	flush: 'post'
})

const {$api, $fn, $upload, $toast} = useNuxtApp()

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
        bank_id: channels.value[selectedChannelIndex.value].id,
        pay_t: '',
        payment_code: 'bank',
        payment_type: 'bank',
        currency: currency.value,
        receipt: receiptToSend,
        method: methods.value[selectedMethodIndex.value].type
    })
    requesting.value = false
    emit('submit', res)
}
</script>