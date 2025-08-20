<template>
    <div class="deposit-content">
        <div class="flex items-center text-xs md:text-lg font-medium mb-4 md:mb-6" v-if="cryptoChannels">
            {{ $t('crypto') }}
        </div>

        <MerchantDepositBonusSelect class="mb-4 md:mb-0" />

        <div class="text-text-light text-xs md:text-base mb-2 md:mb-4 mt-4 ">{{ $t('deposit_currency') }}</div>
        <div class="md:mt-3 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-4 2xl:grid-cols-5">
            <button v-for="(m, i) in cryptoChannels" :key="m.type" class="deposit-method" :class="{selected: i == selectedChannelIndex}" @click="selectChannel(i)">
                <div>
                    <img v-if="m.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}?v=${config.public.VERSION}`" class="w-5 md:w-6">
                    <div v-else :src="`${config.public.COMMON_BUCKET}bank_image/bank.png?v=${config.public.VERSION}`" class="h-full max-h-8 max-w-full md:h-9"></div>
                </div>
                <div class="text-xs md:text-sm">{{ m.coin }}</div>
                <div class="deposit-method-check">
                    <img src="~/assets/img/icons/checkmark.png">
                </div>
            </button>
        </div>
        <!-- <div class="deposit_list_bg rounded-xl flex items-center px-4 py-3 gap-4 mt-4">
            <img :src="`${config.public.COMMON_BUCKET}bank_image/${cryptoChannels[selectedChannelIndex].bank_image}?v=${config.public.VERSION}`" class="w-5 md:w-6">
            <div class="text-xs md:text-sm">{{ cryptoChannels[selectedChannelIndex].coin }}</div>
        </div> -->
        <div class="my-6">
            <div class="text-text-light text-sm md:text-base pb-2">{{ $t('choose_network') }}</div>
            <Select v-model="network" :options="networks" :selectClass="'mobile-big'" />
        </div>

        <div v-if="bonusObj.reward_type" class="flex items-center gap-2 my-6">
            <svg class="deposit-tooltip" @click="showHelpModal = true" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="20" height="20" viewBox="0 0 20 20">
                <path d="M12.776,2.889a9.887,9.887,0,1,0,9.887,9.887A9.883,9.883,0,0,0,12.776,2.889Zm0,15.575A1.274,1.274,0,1,1,14.05,17.19,1.279,1.279,0,0,1,12.776,18.464Zm.179-4.253a.187.187,0,0,1-.359,0,37.679,37.679,0,0,1-1.543-5.419,1.723,1.723,0,1,1,3.445,0A37.044,37.044,0,0,1,12.956,14.212Z" transform="translate(-2.889 -2.889)" fill="currentColor"/>
            </svg>
            <div v-html="$t('get_extra_x_on_minimum_of_y_deposit', { 
                x:
                    bonusObj.reward_type == 'Fixed Amount' ? `${$t('x_bonus_deposit', { x: $fn(bonusObj.bonus_amount) })}`
                    : bonusObj.reward_type == 'Bonus Rate' ?  `${$t('x_bonus_deposit', { x: `${Number(bonusObj.bonus_rate)}%` })}`
                    : bonusObj.reward_type == 'Random Amount' ? `${$t('x_bonus_deposit', { x: `${$fn(bonusObj.min_bonus)} - ${$fn(bonusObj.max_bonus)}` })}` : ``
                , 
                y: `${$fn(minDepositCalc(cryptoChannels[selectedChannelIndex].min_deposit), 2, true)} ${cryptoChannels[selectedChannelIndex].coin}` 
            })"></div>
        </div>

        <div class="md:flex items-center gap-6 deposit_crypto_qr_bg py-4 px-6 rounded-xl">
            <div class="bg-white p-2 rounded-md mx-auto w-fit mb-4 md:mb-0">
                <QRCode id="addressQR" :content="cryptoChannels[selectedChannelIndex].address" ref="qrCode" />
            </div>
            <div class="grow">
                <div class="text-sm md:text-base pb-2">{{ $t('deposit_address') }}</div>
                <div class="deposit_crypto_qr_address_bg rounded-xl flex items-center justify-between px-4 py-3">
                    <div class="text-sm md:text-base truncate">{{ cryptoChannels[selectedChannelIndex].address }}</div>
                    <CopyButton :copyText="cryptoChannels[selectedChannelIndex].address" />
                </div>
            </div>
        </div>
        <div class="my-6 py-2 px-4 md:p-4 deposit-crypto-notes rounded-xl text-xs md:text-sm">
            <span class="text-1 font-medium uppercase">{{ $t('notice') }}:&ensp;</span>
            <span class="text-2" v-html="$t('deposit_crypto_memo', {coin: cryptoChannels[selectedChannelIndex].coin})"></span>
        </div>

        <div class="flex flex-col p-2 rounded bg-[var(--content)]">
            <span class="w-full font-semibold text-sm md:text-base">{{ $t('reminder') }}:</span>
            <NuxtLink class="text-xs md:text-base" :to="localePath('/promo-center')">{{ $t('express_deposit_reminder_text') }}</NuxtLink>
        </div>

        <!-- <div v-if="selectedChannelIndex != -1">
            <div class="mt-6 md:mt-8 text-sm md:text-base md:font-bold" :class="{ 'deposit-text': !isMobile }">{{ $t('deposit_info') }}</div>
            <hr class="my-3 md:hidden">
            <div class="pb-3" :class="{ 'bg-[var(--auth-input-wrapper-bg)] border deposit-method-border-color rounded-b-md px-5 py-5 mt-4': !isMobile }">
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
                    <div class="grid gap-3">
                        <div class="bg-white p-2 rounded-md">
                            <QRCode id="addressQR" :content="cryptoMethods[selectedChannelIndex].address" ref="qrCode" />
                        </div>
                        <div class="flex flex-col gap-3">
                            <button @click="downloadQR" class="text-xs md:text-sm border rounded-[5px] px-4 py-1 invite-download-btn uppercase">{{ $t('click_to_save_qr') }}</button>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <img class="w-[45px] md:w-[65px]" src="~/assets/img/stickers/danger.png" />
                        <div class="text-xs md:text-sm">
                            <div class="font-bold">{{ $t('mininum_deposit', {n: `${currency} ${$fn(cryptoMethods[selectedChannelIndex].min_deposit, 2, true)}`}) }}</div>
                            <div>{{ $t('crypto_current_exchange_rate', {from: `1 ${cryptoMethods[selectedChannelIndex].coin}`, to: `${currency} ${$fn(rate, 2, 0)}`}) }}</div>
                        </div>
                    </div>
                </div>

                <div class="mt-4 md:mt-6 text-xs md:text-sm pb-3">{{ $t('wallet_address') }}</div>
                <div class="bg-inp-disabled rounded-md flex items-center justify-between px-4 py-3">
                    <div class="uppercase text-xs md:text-base truncate">{{ cryptoMethods[selectedChannelIndex].address }}</div>
                    <CopyButton :copyText="cryptoMethods[selectedChannelIndex].address" />
                </div>
            </div>
        </div> -->
    </div>
</template>

<script setup>
    const bonusObj = inject('bonusObj');
    const minDepositCalc = inject('minDepositCalc');

    const {$fn,$getCurrency} = useNuxtApp()
    const {t} = useI18n()
    const {isMobile} = useDevice()
    const config = useRuntimeConfig()
    const selectedChannelIndex = ref(0)
    const cryptoMethods = inject('cryptoMethods')
    const selectedMethodIndex = inject('selectedMethodIndex')
    const cryptoChannels = computed(() => {
        return cryptoMethods.value[selectedMethodIndex.value].list || []
    })

    const stopWatching = watchEffect(() => {
        if (cryptoChannels.value.length && networks.value.length) {
            network.value = networks.value[0].value
        }
        stopWatching()
    }, {
        flush: 'post'
    })

    const selectChannel = inject('selectChannel')
    const network = ref('')
    const networks = computed(() => {
        //grouping with same coin
        let groups = cryptoChannels.value.reduce((acc, obj) => {
            const key = obj.coin

            if (!acc[key]) {
                acc[key] = []
            }
            acc[key].push(obj)
            return acc
        }, {})
        return groups[cryptoChannels.value[selectedChannelIndex.value].coin].map(i => ({text: i.network, value: i.id}))
    })

    const qrCode = ref()
    const downloadQR = () => {
        qrCode.value.downloadQR()
    }
    
    const currency = $getCurrency()
    const depositAmount = ref()
    const rate = computed(() => {
        return cryptoMethods.value[selectedChannelIndex.value].rate || 0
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
        else if (depositAmount.value < cryptoMethods.value[selectedChannelIndex.value].min_deposit) {
            return t('error_min', {n: $fn(cryptoMethods.value[selectedChannelIndex.value].min_deposit, 2, true)})
        }
        else if (depositAmount.value > cryptoMethods.value[selectedChannelIndex.value].max_deposit) {
            return t('error_max', {n: $fn(cryptoMethods.value[selectedChannelIndex.value].max_deposit, 2, true)})
        }
        return null
    }

</script>