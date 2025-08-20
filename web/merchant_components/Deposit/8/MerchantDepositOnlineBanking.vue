<template>
    <div class="deposit-content">
        <div ref="detailsAnchor" class="flex items-center text-sm md:text-lg font-medium mb-4">
            <span class="text-xs md:text-sm capitalize font-bold">{{ methods[selectedMethodIndex].bank_display }}</span>
        </div>

        <MerchantDepositBonusSelect class="mb-4 md:mb-0" />

        <div class="md:mt-4">
            <div class="text-text-light text-xs md:text-base mb-2 md:mb-4">{{ $t('payment_method') }}</div>
            <div class="mb-4 overflow-hidden rounded-lg md:rounded-xl" v-for="(m, i) in channels" :key="m.type">
                <button class="w-full flex items-center justify-between bank_title_bg px-4 py-3 transition-all duration-300" @click="pageDirSelected = 2">
                    <div class="flex items-center gap-3">
                        <div>
                            <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="h-5 max-h-8 max-w-full md:h-9">
                        </div>
                        <div class="text-xs md:text-sm">{{ m.bank_display }}</div>
                    </div>
                    <div>
                        <!-- <img v-if="selectedChannelIndex == i" src="~/assets/img/stickers/success.svg" class="w-6 h-6 md:w-7 md:h-7"> -->
                        <svg class="w-[7px] h-[12px] md:w-[12px] md:h-[20px]" v-if="selectedChannelIndex == i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.586 19.999">
                            <path d="M286.051,130.758l-8.225-7.951a1.171,1.171,0,0,1,0-1.7,1.271,1.271,0,0,1,1.755,0l9.1,8.8a1.171,1.171,0,0,1,0,1.7l-9.1,8.8a1.271,1.271,0,0,1-1.755,0,1.171,1.171,0,0,1,0-1.7Z" transform="translate(-277.462 -120.759)" fill="#b7b4b4"/>
                        </svg>
                    </div>
                </button>
                <div class="overflow-hidden max-h-0" :class="{'max-h-[500px]': selectedChannelIndex == i}" style="transition: max-height 0.3s;">
                    <div class="deposit-provider-entry px-4 py-6 rounded-b-xl">
                        <div class="relative">
                            <input
                                type="number"
                                v-model="depositAmount"
                                @keydown="$filterAmountInput"
                                step="any"
                                inputmode="numeric"
                                class="o-input !py-3 !text-xs md:!text-base o-number"
                                :placeholder="`${currency} ${$fn(minDepositCalc(m.list[0].min_deposit), 2, 0) } - ${currency} ${$fn(m.list[0].max_deposit, 2, 0) }`"
                            >
                            <div class="deposit-bonus-text absolute bottom-1/2 right-0 translate-y-1/2 pe-3 text-xs md:text-base">
                                {{ 
                                    bonusObj.reward_type == 'Fixed Amount' && Number(depositAmount) ? $t('extra_n', { n: $fn(bonusObj.bonus_amount) }) 
                                    : bonusObj.reward_type == 'Bonus Rate' && Number(depositAmount) ? $t('extra_n', { n: Number(bonusObj.bonus_rate)*Number(depositAmount || 100) })
                                    : bonusObj.reward_type == 'Random Amount' && Number(depositAmount) ? `${$fn(bonusObj.min_bonus)} - ${$fn(bonusObj.max_bonus)}`  : '' 
                                }}
                            </div>
                        </div>
                        <div v-if="amountError" class="mt-1 _df_ErrMsg !text-xs md:!text-sm">{{ amountError }}</div>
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
                        <div v-if="!isMobile" class="mt-5 md:mt-8">
                            <button v-if="!requesting" @click="requestDeposit" class="mx-auto !block btn btn-primary shining shrink-0 h-full uppercase" style="min-width: 280px;">{{ $t('deposit') }}</button>
                            <Spinner v-else />
                        </div>
                    </div>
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
const { locale } = useI18n()
const config = useRuntimeConfig()
const methods = inject('methods') // from deposit.vue
const selectedMethodIndex = inject('selectedMethodIndex') // from deposit.vue
const channels = inject('channels') // from deposit.vue
const selectedChannelIndex = inject('selectedChannelIndex') // from MerchantDepositMain.vue

const currency = inject('currency') // from deposit.vue
const selectChannel = inject('selectChannel')

const bonusSelected = inject('bonusSelected');
const bonusObj = inject('bonusObj');
const pageDirSelected = inject('pageDirSelected');
const minDepositCalc = inject('minDepositCalc');
const handleApplyPromotion = inject('handleApplyPromotion')

/* Scroll form into view after selecting channel */
const detailsAnchor = ref()
watch(selectedChannelIndex, () => {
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
        return channels.value[selectedChannelIndex.value].list[0]
    }
    return {}
})

const depositAmount = ref()
const selectPresetAmount = (amount) => {
    depositAmount.value = amount
}

const amountError = ref('')
watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})
watch(selectedChannel, () => {
    amountError.value = amountErrorCheck()
})
const {t} = useI18n()
const {$api, $fn, $pub} = useNuxtApp()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < minDepositCalc(selectedChannel.value.min_deposit)) {
        return t('error_min', {n: $fn(minDepositCalc(selectedChannel.value.min_deposit), 2, true)})
    }
    else if (depositAmount.value > selectedChannel.value.max_deposit) {
        return t('error_max', {n: $fn(selectedChannel.value.max_deposit, 2, true)})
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
        return t('error_minlength', {n: 3})
    }
    else if (fullname.length > 128) {
        return t('error_maxlength', {n: 128})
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
    const promotion = await handleApplyPromotion()
    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
}

const presetAmounts = computed(() => {
    let presets = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

    if (selectedChannel.value && parseInt(selectedChannel.value?.suggestion_amount_status) == 1) {
        let presetDataArray = selectedChannel.value?.suggestion_amount?.split(',')?.map(a => parseFloat(a))
        presetDataArray = presetDataArray.filter(a => !isNaN(a))
        if (presetDataArray.length > 0) {
            presets = presetDataArray
        }
    }
    
    return presets
})

const allowedPresetAmounts = computed(() => {
    if (!selectedChannelIndex.value == -1) {
        return presetAmounts.value.slice(0, 5)
    }
    else {
        return presetAmounts.value.filter(p => p >= minDepositCalc(selectedChannel.value?.min_deposit) && p <= selectedChannel.value?.max_deposit)
    }
})
</script>