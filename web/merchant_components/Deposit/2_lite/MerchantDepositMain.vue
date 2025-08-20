<template>
    <div>
        <div class="px-4">
            <div class="mt-4">
                <div class="text-sm deposit-bonus-text">{{ $t('select_bonus') }}</div>
                <div class="mt-3">
                    <Select v-model="bonusSelected" :options="bonusOption" selectClass="bg-inp-2-imp !py-3 capitalize" dropdownClass="capitalize" />
                </div>
            </div>
            <div class="mt-4">
                <div class="text-sm deposit-method-text border-b pb-2 border-line">{{ $t('payment_method') }}</div>
                <div class="mt-3 grid gap-3 grid-cols-3">
                    <template v-if="gettingMethods">
                        <div v-for="i in 4" class="skeleton rounded-[5px] h-[74px]"></div>
                    </template>
                    <template v-else>
                        <button v-for="(m, i) in methods" :key="m.type" class="deposit-method" :class="{selected: i == selectedMethodIndex}" @click="selectDepositMethod(m, i)">
                            <img :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}`"  class="h-full max-h-8 max-w-full mx-auto">
                            <div class="text-xs mt-2 capitalize">{{ m.bank_display }}</div>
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
const {t} = useI18n()
const config = useRuntimeConfig()
const userStore = useUserStore()
const mainStore = useMainStore()
const { $api, $toast, $pub } = useNuxtApp()
const userBankList = ref([])

/* provided by /pages/deposit.vue */
const page = inject('page')
const methods = inject('methods')
const selectDepositMethod = inject('selectDepositMethod')
const gettingMethods = inject('gettingMethods')
const selectedMethodIndex = inject('selectedMethodIndex')
const bonusSelected = ref('')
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

const gettingDepositBonus = ref(false)
const bonusApiError = ref(false)
const bonusOption = ref([{ value: '', text: t('no_bonus') }])
provide('bonusOption', bonusOption)
const getDepositBonus = async () => {
    const res = await $api('promotion/get-promotion-center-list', {
        currency: userStore.data.currency,
        member_group: userStore.data.member_group,
        username: userStore.data.username,
        is_from_deposit_page: 1
    })
    gettingDepositBonus.value = false
    if (!res.status) {
        bonusApiError.value = true
        $toast(false, res.msg)
        return
    }
    if (res.status && !res.data) {
        return
    }
    bonusApiError.value = false
    let newBonusOption = res?.data?.promotion.filter((item) => item.eligible_status == 'eligible' && item.bonus_type_category == 'deposit');
    bonusOption.value.push(...newBonusOption.map((item) => ({text: item.bonus_code, value: `${item.promotion_id}`})))
    if (mainStore.promoId && bonusOption.value.some(i => i.value == `${mainStore.promoId}`)) {
        bonusSelected.value = `${mainStore.promoId}`;
        mainStore.promoId = null
    }
}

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
const onSubmit = async (response) => {
    if (response.status && bonusSelected.value) {
        const res = await $api('promotion/apply-promotion', {
            promotion_id: bonusSelected.value,
            is_from_deposit_page: 1
        })
        bonusSelected.value = "";
        if (res.status) {
            bonusOption.value = [{ value: '', text: t('no_bonus') }]
            await getDepositBonus()
        }
    }
    
    if (response.status) {
        selectedChannelIndex.value = 0
    }
    submitHandler(response)
}

const handleApplyPromotion = async () => {
    if (bonusSelected.value) {
        const res = await $api('promotion/apply-promotion', {
            promotion_id: bonusSelected.value,
            is_from_deposit_page: 1
        })
        if(!res.status)
        {
            $toast(res.status, res.msg)
            return false 
        }
        bonusSelected.value = ""
    }
}

provide('handleApplyPromotion',handleApplyPromotion)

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
    getDepositBonus()
    getUserBankDetails();
})
</script>
