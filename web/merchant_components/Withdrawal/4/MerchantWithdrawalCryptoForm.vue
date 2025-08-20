<template>
    <div>
        <div class="text-xs md:text-base md:text-primary md:font-bold withdrawal_channel">{{ $t('withdrawal_channel') }}</div>
        <div class="mt-3 grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <button v-for="n in userCryptoOptions" :key="n" class="py-3 px-4 rounded flex items-center gap-x-3 w-full withdraw-option-button border-2 border-primary" :class="{'active' : selectedChannelName == n.coin}"
                @click="selectedChannelName = n.coin"
            >
                <img :src="`${config.public.COMMON_BUCKET}bank_image/${n.img}`" width="24">
                <span class="text-xs md:text-sm md:font-bold">{{ n.coin }}</span>
            </button>
        </div>
        <template v-if="selectedChannelName">
            <div class="mt-4 md:mt-6 text-xs md:text-base hidden md:block withdrawal_amount_input">
               <slot />
            </div>

            <div v-if="descriptionDisplay">
                <div class="mt-4 md:mt-6 text-xs md:text-base">
                    <div>{{ $t('currency_rate') }}</div>
                    <div class="mt-2 rounded-md bg-inp-2 pr-3 pl-3 md:pl-8 py-3 withdrawal-disabled-input">1&ensp;{{selectedChannel.bank_name}}&ensp;=&ensp;{{ currency }}&ensp;{{ $fn(selectedChannel.currency_rate,2,true) }}</div>
                </div>
                <div class="mt-4 md:mt-6 text-xs md:text-base">
                    <div>{{ $t('actual_amount') }}</div>
                    <div class="mt-2 rounded-md bg-inp-2 pr-3 pl-3 md:pl-8 py-3 withdrawal-disabled-input">{{$fn(actualAmount,2,true)}}</div>
                </div>
                <div class="mt-6 relative pt-8 md:pt-0">
                    <img src="~/assets/img/stickers/danger.png" width="64" class="absolute top-0 left-1/2 -translate-x-1/2 md:hidden">
                    <div class="withdraw-crypto p-4 md:py-10 md:px-8 rounded-md md:max-w-[90%] mx-auto">
                        <div class="pt-8 md:hidden"></div>
                        <div class="flex items-center">
                            <img class="hidden md:block" src="~/assets/img/stickers/danger.png" style="height: 64px;">
                            <div class="md:ml-4">
                                <div class="text-sm sm:text-base font-semibold withdraw-crypto-text">{{ $t('min_withdrawal') }}&ensp;=&ensp;{{ currency }} {{ settings.minimum_withdraw }}</div>
                                <div class="text-xs sm:text-sm mt-1 flex flex-wrap gap-x-2 withdraw-crypto-text">
                                    <span>{{ $t('current_exchange_rate') }}:</span>
                                    <span>1 {{ selectedChannel.bank_name }} = {{ currency }} {{ $fn(selectedChannel.currency_rate,2,true) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="mt-6 w-full">
                <div class="mt-2 rounded-md bg-inp-2 pr-3 pl-3 md:pl-8 py-3 flex items-center justify-between withdrawal-disabled-input">
                    <div class="truncate" style="width:calc(100% - 30px)">
                        <div class="truncate">{{ selectedChannel.address }}</div>
                    </div>
                    <CopyButton :copyText="selectedChannel.address" />
                </div>
            </div>
            <!-- <div class="mt-4 text-primary text-xs font-bold">{{ $t('credit_limit_balance_text', {amount: 'THB 200'}) }}</div> -->
        </template>
        <!-- <button class="!hidden md:!block btn merchant_text_color text-sm !py-3 bg-main mx-auto uppercase shining slow mt-8" style="min-width:200px;" @click="preSummary" :disabled="typeof amountError == 'string'">{{ $t('next') }}</button> -->
        <!-- <div class="block md:hidden">
            <MobileSubmitFooter cta="next" @submit="preSummary" :disabled="typeof amountError == 'string'"/>
        </div> -->
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$fn,$getCurrency} = useNuxtApp()
const props = defineProps(['amount'])
const currency = $getCurrency()
const cryptoOptions = inject('cryptoOptions')
const userCryptoOptions = inject('userCryptoOptions')
const selectedChannelName = ref()
const selectedChannel = computed(() => {
    if (selectedChannelName.value) {
        let a = userCryptoOptions.value.filter(i => i.coin == selectedChannelName.value)?.[0]
        let b = cryptoOptions.value.filter(i => i.bank_name == selectedChannelName.value)?.[0]
        return {...a,...b}
    }
    return null
})
const settings = inject('settings')
const actualAmount = computed(() => {
    if (selectedChannelName.value) {
        return props.amount / parseFloat(selectedChannel.value.currency_rate) || 0
    }
    return 0
})

const amountError = inject('amountError')
const toSummary = inject('toSummary')
const getValue = () => {
    return {
        bankId: selectedChannel.value.bank_id,
        address: selectedChannel.value.address,
        actual: {
            amount: actualAmount.value,
            name: selectedChannelName.value,
        }
    }
}
defineExpose({getValue, selectedChannelName})


const descriptionDisplay = computed(() => {
    if (selectedChannel.value && selectedChannel.value.crypto_type && selectedChannel.value.crypto_type == 'amopay') {
        return false
    }
    return true
})
</script>