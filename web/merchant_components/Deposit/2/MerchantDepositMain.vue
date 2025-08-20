<template>
    <div>
        <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('deposit') }}</div>
        <div class="px-4" :class="{ 'md:p-0': !isMobile }">
            <div class="mt-4 md:mt-5">
                <div class="text-sm md:text-base deposit-method-text">{{ $t('payment_method') }}</div>
                <div class="mt-3 grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-5">
                    <template v-if="gettingMethods">
                        <div v-for="i in 4" :key="i" class="skeleton rounded-[5px] h-[74px] md:h-[86px]"></div>
                    </template>
                    <template v-else>
                        <button v-for="(m, i) in methods" :key="m.type" class="deposit-method" :class="{selected: i == selectedMethodIndex}" @click="selectDepositMethod(m, i)">
                            <img :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}`"  class="h-full max-h-8 max-w-full md:h-9 mx-auto">
                            <div class="text-xs md:text-sm mt-2 capitalize">{{ m.bank_display }}</div>
                        </button>
                    </template>
                </div>
            </div>
            <div class="mt-6" v-if="page != 'main'">
                <MerchantDepositEWallet v-if="page == 'e_wallet'" @submit="onSubmit" />
                <MerchantDepositBankTransfer v-if="page == 'bank_transfer' || page == 'ewallet-manual' || page == 'gcash-manual' || page == 'paymaya-manual' || page == 'qr_code'" @submit="onSubmit" />
                <MerchantDepositBankExpress v-if="page == 'bank_express'" :userBankList="userBankList" @submit="onSubmit" />
                <MerchantDepositOnlineBanking v-if="page != 'ewallet-manual' && page != 'bank_transfer' && page != 'crypto' && page != 'fpay-crypto' && page != 'crypto_manual' && page != 'gcash-manual' && page != 'paymaya-manual' && page != 'e_wallet' && page != 'bank_express' && page != 'qr_code' && page != 'credit-card'" @submit="onSubmit" />
                <MerchantDepositCrypto v-if="config.public.ENV == 'production' && (page == 'crypto' || page == 'fpay-crypto')" @submit="onSubmit"/>
                <MerchantDepositCryptoNew v-if="config.public.ENV != 'production' && (page == 'crypto' || page == 'fpay-crypto')" @submit="onSubmit" />
                <DepositCryptoManual v-if="page == 'crypto_manual'" @submit="onSubmit" />
                <MerchantDepositCreditCard v-if="page == 'credit-card'" @submit="onSubmit" />
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()

/* provided by /pages/deposit.vue */
const page = inject('page')
const methods = inject('methods')
const selectDepositMethod = inject('selectDepositMethod')
const gettingMethods = inject('gettingMethods')
const selectedMethodIndex = inject('selectedMethodIndex')

const channels = inject('channels')
const submitHandler = inject('submitHandler')

const selectedChannelIndex = ref(-1)
provide('selectedChannelIndex', selectedChannelIndex)

const selectedChannelIndexWatcher = ref(-1)
provide('selectedChannelIndexWatcher', selectedChannelIndexWatcher)

const selectChannel = (index) => {
    selectedChannelIndex.value = index
    selectedChannelIndexWatcher.value = index
}

provide('selectChannel', selectChannel)

const isFirstCall = inject('isFirstCall')

watch(selectedMethodIndex, (newM) => {
    selectedChannelIndex.value = -1
    if (!isFirstCall.value) {
        selectedChannelIndexWatcher.value = -1
    }
    setTimeout(() => {
        selectedChannelIndex.value = 0
        if (!isFirstCall.value) {
            selectedChannelIndexWatcher.value = 0
        }
    }, 150) // this will trigger first auto scroll ( selectedChannelIndex is being watched in MerchantDepositOnlineBanking and MerchanDeposittBankTransfer )
})

const emit = defineEmits(['back'])
const onSubmit = (response) => {
    if (response.status) {
        selectedChannelIndex.value = 0
    }
    submitHandler(response)
}
const { $api, $toast, $pub } = useNuxtApp()
const userBankList = ref([])
const getUserBankDetails = async() => {
    const res = await $api('user/get-user-bank-detail-new')
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    var checkDataArray = Array.isArray(res.data.bank_list);
    if (checkDataArray) {
        userBankList.value = res.data.bank_list;
    }
}

onMounted(() => {
    getUserBankDetails();
})
</script>
