<template>
    <div>
        <span class="quick_select_text uppercase">{{ $t('withdrawal') }}</span>
        <div class="mt-8 md:mt-4">
            <div class="flex gap-3">
                <span class="available_text">{{ $t('available') }}:</span>
                <span class="available_texts font-semibold">{{ $fn(availableAmount,2) }} {{
                    dashboardStore?.data?.currency }}</span>
            </div>
            <div class="text-xs text-white mb-2 mt-2">
                <span class="text-[#FF0B0B] text-md mr-1">*</span> <span class="withdraw_text">{{
                    $t('enter_withdrawal_amount')
                    }}</span>
                <span class="float-right add_new_text"> {{$t('max')}} {{ $fn(balanceLeft,2) }}</span>
            </div>
            <div class="relative">
                <div class="absolute left-3 top-[50%] -translate-y-[50%] currency_text text-white">{{
                    dashboardStore?.data?.currency }}</div>
                <!-- <input type="number"
                    class="o-input !py-3 !pl-[50px] md:!text-base o-number deposit_input2"
                     ref="depAmtNum" v-model="withdrawAmount"
                    @keydown="$filterAmountInput" step="1" inputmode="numeric" :placeholder="'0'"> -->
                <input type="number"
                    class="o-input !pl-[50px] md:!pl-[55px] !text-[12px] md:!text-[16px] !py-3 o-number deposit_input2"
                    :class="`${isIos || isSafari ? '' : 'not-ios'}`" ref="depAmtNum" v-model="withdrawAmount"
                    @keydown="$filterAmountInput" step="1" inputmode="numeric" :placeholder="'0'">
            </div>
            <div v-if="amountError" class="mt-1 _df_ErrMsg !text-xs text-right">{{ amountError }}</div>
        </div>
        <StatusModal :show="showWithdrawalSuccess" :cta="$t('okay')" @close="closeshowWithdrawalSuccess">
            <div>{{ $t('withdrawal_successful') }}</div>
            <div class="mx-auto mt-4" style="max-width: 370px;">{{ $t('withdrawal_request_processed') }}</div>
        </StatusModal>
        <StatusModal :success="false" :show="showWithdrawalFailed" :cta="$t('okay')"
            @close="showWithdrawalFailed = false">
            <div>{{ $t('withdrawal_failed') }}</div>
            <div class="mt-4">
                <div>{{ withdrawalErrorMsg }}</div>
            </div>
        </StatusModal>
        <div class="text-xs text-white mt-5">
            <span class="text-[#FF0B0B] mr-1">*</span><span class="withdraw_text"> {{ $t('choose_bank_account')
                }}</span>
            <button @click="navigateTo('profile/bank')" class="float-right text-[12px] text-[#C7B587] add_new_text">{{
                $t('add_new') }}</button>
        </div>
        <div class="relative w-full">
            <div class="w-full border mt-2 border-[#5F5F5F] text-white px-3 py-3 rounded-md text-sm flex justify-between items-center cursor-pointer bank-account-input"
                @click="dropdownOpen = !dropdownOpen">
                <div v-if="selectedBank.img" class="flex items-center gap-2">
                    <img class="w-8 h-8 md:w-10 md:h-10 object-contain" :src="`${config.public.COMMON_BUCKET}bank_image3/${selectedBank.img}?v=${config.public.VERSION}`">
                    <span class="select_bank_text">
                        {{ selectedBank ? selectedBank.bank_name : $t('select_bank')}}
                    </span>
                </div>
                <div v-else>
                    <span class="text-[#757575]">{{ $t('select_bank') }}</span>
                </div>
                <Icon class="w-4 h-4 transition-transform icon-down" :class="{ 'rotate-180': dropdownOpen }"> </Icon>
            </div>

            <div v-if="dropdownOpen"
                class="absolute left-0 right-0 mt-1 z-10 bg-[#222121] border border-[#5F5F5F] rounded-md p-2 md:p-4 select-bank-bg">
                <div class="grid grid-cols-2 gap-2 md:gap-3 justify-start">
                    <div v-for="bank in bankList" :key="bank.id" @click="selectedBanks(bank)"
                        class="flex items-center gap-3 w-full sm:w-auto border px-[14px] py-[10px] h-auto md:h-[75px] rounded-md bg-[#313030] cursor-pointer transition-all duration-200 bank-details-bg"
                        :class="{
                            'selected-deposit-method-border': selectedBank?.id === bank.id,
                            'border-[#313030]': selectedBank?.id !== bank.id
                        }">
                        <img class="w-10 h-10 object-contain"
                            :src="`${config.public.COMMON_BUCKET}bank_image3/${bank.img}?v=${config.public.VERSION}`">
                        <div class="flex flex-col gap-1 justify-center leading-tight">
                            <div class="bank_detail_text">
                                {{ bank.account_name }}
                            </div>
                            <div class="bank_detail_content">
                                {{ bank.account_number }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <div v-if="selectedBank.account_number"
            class="bg-[#313030] mt-3 px-3 md:px-4 py-2 md:py-4 rounded-md text-xs text-white bg-selected-bank">
            <div class="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 md:gap-y-1">
                <span class="account_number_text">{{ $t('account_number') }}:</span>
                <span class="account_detail_text">{{ selectedBank.account_number }}</span>

                <span class="account_number_text">{{ $t('account_holder') }}:</span>
                <span class="account_detail_text">{{ selectedBank.account_name }}</span>
            </div>
        </div>
         <div v-if="userStore.needPin && methods[0] == 'bank'" class="withdraw_text mt-4 ">
            <span class="text-[#FF0B0B] mr-1">*</span><span class="withdraw_text"> {{ $t('withdrawal')}} {{ $t('pin') }}</span>
            <PinInput5 ref="pinRef" :length="6" v-model="tradingPassword"></PinInput5>
            <!-- <DigitInput v-model="tradingPassword" selectClass="mt-1 md:mt-2 !py-3"></DigitInput> -->
            <div v-if="tradingPasswordError" class="mt-2 _df_ErrMsg">{{ tradingPasswordError }}</div>
        </div>
        <div v-if="userStore.needPin && methods[0] == 'crypto'" class="withdraw_text mt-4">
            <span class="text-[#FF0B0B] mr-1">*</span><span class="withdraw_text"> {{ $t('withdrawal')}} {{ $t('pin') }}</span>
            <PinInput5 ref="pinRef" :length="6" v-model="tradingPassword"></PinInput5>
            <div v-if="tradingPasswordError" class="mt-1 _df_ErrMsg">{{ tradingPasswordError }}</div>
        </div>
        <div v-if="userStore.needAffPin && methods[0] == 'affiliate'" class="withdraw_text mt-4">
            <span class="text-[#FF0B0B] mr-1">*</span><span class="withdraw_text"> {{ $t('withdrawal')}} {{ $t('pin') }}</span>
            <PinInput5 ref="pinRef" :length="6" v-model="tradingPassword"></PinInput5>
            <div v-if="tradingPasswordError" class="mt-1 _df_ErrMsg">{{ tradingPasswordError }}</div>
        </div>
        <div class="flex justify-center mt-7 md:mt-10 font-semibold">
            <button v-if="!requesting" @click="dowithdraw" class="btn_withdraw uppercase"
                :class="{ 'opacity-70 pointer-events-none': !withdrawAmount || selectedBank.id === '-1' || amountError }">
                <span class="withdraw_texts items-center justify-center flex"> {{ $t('withdraw_money') }}</span>
            </button>
            <Spinner v-else></Spinner>
        </div>
        <WithdrawalPinModal :step="1" :key="pinModalRefreshKey" :show="pinModal" @close="pinModal = false" :submitting="submittingPin" @submit="submitPinHandler" />
    </div>
</template>

<script setup>
const showCrypto = ref(false)
const dashboardStore = useDashboardStore();
const deduction = inject('deduction')
const methods = inject('methods')
const availableAmount = inject('availableAmount')
const pendingAmount = inject('pendingAmount')
const availableAmountReady = inject('availableAmountReady')
const withdrawSummary = inject('withdrawSummary')
const dropdownOpen = ref(false)
const userStore = useUserStore()
const requesting = ref(false)
const pinModal = ref(false)
const pinModalRefreshKey = ref(0)
const showPinSuccess = ref(false)
watch(pinModal, (v) => {
    pinModalRefreshKey.value++        
})
const submittingPin = ref(false)
const submitPinHandler = async(e) => {
    if (!e.isValid) return
    submittingPin.value = true
    delete e.isValid
    const res = await $api('withdraw/add-trading', e)
    submittingPin.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        return
    }
    userStore.setIsActivePin(true)
    pinModal.value = false
    showPinSuccess.value = true
}

const checkIsPin = () => {
    if ((userStore.needPin && !userStore.isActivePin && dashboardStore.data.trading_setting.setting == '1') || (userStore.needAffPin && !userStore.isActivePin && dashboardStore.data.trading_setting.setting == '1')) {
        pinModal.value = true
    }
}
const selectedOptions = ref('')
let userBankData = null
const settings = reactive({
    minimum_withdraw: '-',
    maximum_withdraw: '-',
    withdraw_daily_limit: '-',
    withdraw_daily_count: '-',
    daily_left_balance: '-',
    daily_left_count: '-',
})
provide('settings', settings)

const config = useRuntimeConfig()
const scale = computed(() => {
    if (config.public.ENV == 'production') {
        return ''
    }
    if (['jw8', 'champ191'].includes(config.public.MERCHANT) && userStore.data?.currency == 'IDR') {
        return '1:1000'
    }
    return ''
})

const { $api, $fn ,$toast } = useNuxtApp()
const bankListLoaded = ref(false)
const { isMobile ,isIos ,isSafari } = useDevice()
const aff_username = ref('')
const isAffiliate = ref('0')
const affSettings = ref({
    daily_count: '-',
    deposit_wallet: '-',
    daily_max: '-',
    max_transfer_limit: '-',
    min_transfer_limit: '-',
    daily_maximum: '-',
    daily_limit: '-'
})
const bankList = ref([])
const balanceLeft = ref('')
const getBankList = async () => {
    const res = await $api('user/get-user-bank-detail-new')
    if (!res.status) return
    bankList.value = res.data.bank_list
    balanceLeft.value = res.data.settings.maximum_withdraw
    bankListLoaded.value = true
    userBankData = res.data
    settings.minimum_withdraw = res.data.settings.minimum_withdraw
    settings.maximum_withdraw = res.data.settings.maximum_withdraw
    settings.withdraw_daily_limit = res.data.settings.withdraw_daily_limit
    settings.withdraw_daily_count = res.data.settings.withdraw_daily_count
    settings.daily_left_balance = $fn(res.data.settings.daily_left_balance, 2, true)
    settings.daily_left_count = $fn(res.data.settings.daily_left_count, 0)
    if (bankList.value.length == 1) {
        selectedBanks(bankList.value[0])
    }
    if (res.data.aff_withdraw == '1') {
        isAffiliate.value = res?.data?.aff_withdraw
        methods.value.push('affiliate')
        aff_username.value = res.data.aff_username
        affSettings.value.daily_count = res.data.aff_setting.aff_daily_left_count
        affSettings.value.deposit_wallet = res.data.aff_setting.aff_member_deposit_wallet
        affSettings.value.max_transfer_limit = res.data.aff_setting.aff_member_maximum_transfer_limit
        affSettings.value.min_transfer_limit = res.data.aff_setting.aff_member_minimum_transfer_limit
        affSettings.value.daily_max = res.data.aff_setting.aff_daily_left_balance
        affSettings.value.daily_maximum = res.data.aff_setting.aff_member_transfer_daily_maximum
        affSettings.value.daily_limit = res.data.aff_setting.aff_member_daily_transfer_count
    }
}
onMounted(() => {
    getBankList()
    checkIsPin()
})

const showBankOptions = ref(false)
const tradingPassword = ref('')
const tradingPasswordError = ref('')
watch(tradingPassword, () => {
    tradingPasswordError.value = tradingPasswordErrorCheck()
})

const tradingPasswordErrorCheck = () => {
    if (!userStore.needPin && withdrawSummary.method == 'bank') return null
    if (!userStore.needPin && withdrawSummary.method == 'crypto') return null
    if (!userStore.needAffPin && withdrawSummary.method == 'affiliate') return null
    if (!tradingPassword.value) {
        return t('error_required')
    }
    else if (tradingPassword.value.length < 6) {
        return t('error_minlength', { n: 6 })
    }
    return null
}

const bankOptions = ref([])
const onPromptOptions = (listSlug) => {
    bankOptions.value = userBankData[`${selectedOptions.value}_list`] || []
    showBankOptions.value = true
}
const formatBankAccountNumber = (str) => {
    return `****${str.substr(-4)}`
}
let temporarySelectedBank = reactive({
    id: '-1',
    account_name: '',
    account_number: '',
    bank_name: '',
    pay_id: '',
    bank_bsb: '',
    bank_column_display: '',
    branch_display: '',
})

const selectedBank = reactive({
    id: '-1',
    account_name: '',
    account_number: '',
    bank_name: '',
    pay_id: '',
    bank_bsb: '',
    bank_column_display: '',
    branch_display: '',
    img: '',
    bank_id: ''
})

const userCryptoOptions = ref([])
provide('userCryptoOptions', userCryptoOptions)
watch(selectedOptions, () => {
    if (selectedOptions.value == 'crypto') {
        userCryptoOptions.value = userBankData.crypto
        if (userBankData.crypto.length < 1) {
            showCrypto.value = true
        }
    }
    else {
        //default select first one
        let defaultBank = userBankData[`${selectedOptions.value}_list`]?.[0] || null
        if (defaultBank) {
            selectBank(defaultBank)
            selectedBank.id = defaultBank.id
            selectedBank.account_name = defaultBank.account_name
            selectedBank.account_number = defaultBank.account_number
            selectedBank.bank_name = defaultBank.bank_name
            selectedBank.pay_id = defaultBank.pay_id
            selectedBank.bank_bsb = defaultBank.bank_bsb
            selectedBank.bank_column_display = defaultBank.bank_column_display
            selectedBank.branch_display = defaultBank.branch_display
        }
        else {
            selectedBank.id = '-1'
            selectedBank.account_name = ''
            selectedBank.account_number = ''
            selectedBank.bank_name = ''
            selectedBank.pay_id = ''
            selectedBank.bank_bsb = ''
            selectedBank.bank_column_display = ''
            selectedBank.branch_display = ''
        }
    }
})

const selectBank = (bankDetails) => {
    temporarySelectedBank.id = bankDetails.id
    temporarySelectedBank.account_name = bankDetails.account_name
    temporarySelectedBank.account_number = bankDetails.account_number
    temporarySelectedBank.bank_name = bankDetails.bank_name
    temporarySelectedBank.pay_id = bankDetails.pay_id
    temporarySelectedBank.bank_bsb = bankDetails.bank_bsb
    temporarySelectedBank.bank_column_display = bankDetails.bank_column_display
    temporarySelectedBank.branch_display = bankDetails.branch_display
}

const selectedBanks = (bank) => {
    selectedBank.id = bank.id
    selectedBank.account_name = bank.account_name
    selectedBank.account_number = bank.account_number
    selectedBank.bank_name = bank.bank_name
    selectedBank.pay_id = bank.pay_id
    selectedBank.bank_bsb = bank.bank_bsb
    selectedBank.bank_column_display = bank.bank_column_display
    selectedBank.branch_display = bank.branch_display
    selectedBank.img = bank.img
    dropdownOpen.value = false
}


const confirmSelectBank = () => {
    selectedBank.id = temporarySelectedBank.id
    selectedBank.account_name = temporarySelectedBank.account_name
    selectedBank.account_number = temporarySelectedBank.account_number
    selectedBank.bank_name = temporarySelectedBank.bank_name
    selectedBank.pay_id = temporarySelectedBank.pay_id
    selectedBank.bank_bsb = temporarySelectedBank.bank_bsb
    selectedBank.bank_column_display = temporarySelectedBank.bank_column_display
    selectedBank.branch_display = temporarySelectedBank.branch_display
    showBankOptions.value = false
}

const withdrawAmount = ref()
const amountError = ref('')
provide('amountError', amountError)
watch(withdrawAmount, () => {
    amountError.value = amountErrorCheck()
})

const { t } = useI18n()
const amountErrorCheck = () => {
    if (!withdrawAmount.value) {
        return t('error_required')
    }
    else if (withdrawAmount.value < parseFloat(selectedOptions.value == 'affiliate' ? affSettings.value.min_transfer_limit : userBankData.settings.minimum_withdraw)) {
        return t('error_min', { n: $fn(selectedOptions.value == 'affiliate' ? affSettings.value.min_transfer_limit : userBankData.settings.minimum_withdraw, 2) })
    }
    else if (withdrawAmount.value > parseFloat(selectedOptions.value == 'affiliate' ? affSettings.value.max_transfer_limit : userBankData.settings.maximum_withdraw)) {
        return t('error_max', { n: $fn(selectedOptions.value == 'affiliate' ? affSettings.value.max_transfer_limit : userBankData.settings.maximum_withdraw, 2) })
    }
    else if (config.public.ENV != 'production' && isAffiliate.value == '1' && withdrawAmount.value > availableAmount.value) {
        return t('error_max', { n: $fn(availableAmount.value, 2) })
    }
    else if (isAffiliate.value == '0' && withdrawAmount.value > availableAmount.value) {
        return t('error_max', { n: $fn(availableAmount.value, 2) })
    }
    return null
}

watch(() => selectedOptions.value, () => {
    withdrawAmount.value = ''
    nextTick(() => {
        amountError.value = null
    })
})
const emit = defineEmits(['next', 'confirmWithdraw'])
const cryptoForm = ref()
const disableProceed = computed(() => {
    if (selectedOptions.value == 'crypto') {
        return typeof cryptoForm.value.selectedChannelName == 'undefined'
    }
    else if (selectedOptions.value == 'affiliate') {
        return amountError.value != null
    }
    else {
        return selectedBank.id == '-1'
    }
})
const toSummary = () => {
    amountError.value = amountErrorCheck()
    // scroll back to top if amount error exist
    if (amountError.value && isMobile) {
        window.scrollTo(0, 0)
        return
    }
    let emitObj = {}
    if (selectedOptions.value == 'crypto') {
        if (amountError.value) return
        let values = cryptoForm.value.getValue()
        emitObj = {
            withdrawMethod: selectedOptions.value,
            withdrawAmount: withdrawAmount.value,
            ...values
        }
    }
    else if (selectedOptions.value == 'affiliate') {
        if (amountError.value) return
        emitObj = {
            withdrawMethod: selectedOptions.value,
            withdrawAmount: withdrawAmount.value
        }
    }
    else {
        if (amountError.value || selectedBank.id == '-1') return
        emitObj = {
            withdrawMethod: selectedOptions.value,
            withdrawAmount: withdrawAmount.value,
            bankId: selectedBank.id
        }
    }
    emit('next', emitObj)
}
const withdrawalErrorMsg = ref('')
const showWithdrawalSuccess = ref(false)
const showWithdrawalFailed = ref(false)
const dowithdraw = async () => {
    if(amountError.value) {
        return
    }
    requesting.value = true
    let param = {
        amount: withdrawAmount.value,
        tangki_id: selectedBank.id
    }
    
    if (methods.value[0] == 'affiliate') {
        delete param.tangki_id
        param.currency = userStore?.data?.currency
    }
    if (userStore.needPin || userStore.needAffPin) {
        param.trading_password = tradingPassword.value
    }
    let res = {}
      if (methods.value[0] == 'affiliate') {
        res = await $api('withdraw/transfer-to-aff', param)
    } else {
        res = await $api('withdraw/do-multiple-withdraw', param)
    }
    
    if (res.status) {
        showWithdrawalSuccess.value = true
    } else {
        showWithdrawalFailed.value = true
        withdrawalErrorMsg.value = res.msg
    }
    requesting.value = false

}

const closeshowWithdrawalSuccess = () => {
    getBankList()
    checkIsPin()
    emit('confirmWithdraw')
}
    
provide('toSummary', toSummary)

</script>

<style scoped>
.ol-list {
    list-style: auto;
    padding-left: 0.5rem;
}

.ol-list li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
}
</style>