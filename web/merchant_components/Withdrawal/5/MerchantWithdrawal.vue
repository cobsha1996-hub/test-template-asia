<template>
    <div>
        <div class="grid grid-cols-1 xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <div v-if="isMobile" class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-3 py-2 quick-nav">
                    <div class="mt-1 z-10" @click="onBackLite">
                        <Icon class="icon-back"></Icon>
                    </div>
                    <div class="absolute left-1/2 transform -translate-x-1/2">
                        <span class="quick_nav_title uppercase">{{ $t('withdrawal') }}</span>
                    </div>
                </div>
                <div class="px-4" :class="{ 'md:p-0': !isMobile }" v-if="page == 1">
                    <Spinner class="mt-10" />
                </div>
                <div class="px-4" :class="{ 'md:p-0': !isMobile }" v-if="page == 2 && dashboardStore.data.bank_required != '1'" :key="refreshKey">
                    <MerchantWithdrawalMethod @next="beforeSummary" @confirmWithdraw="completeWithdrawal" />
                </div>
                <div class="px-4" :class="{ 'md:p-0': !isMobile }" v-if="page == 10">
                    <span class="quick_select_text uppercase">{{ $t('withdrawal') }}</span>
                    <AddUserBank />
                </div>
            </div>
            <div v-if="!isMobile" class="xl:col-span-2">
                <PromotionList />
            </div>
        </div>
        <StatusModal :show="showPinSuccess" @close="showPinSuccess=false">
            <div>{{ $t('pin_successfully_activated') }}</div>
            <div class="mx-auto mt-4" style="max-width: 420px;">{{ $t('pin_successfully_activated_2') }}</div>
        </StatusModal>

        <Modal :show="showWithdrawPrompt" @close="showWithdrawPrompt=false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showWithdrawPrompt=false">
                    <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4"></Icon>
			        <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>
            <div class="mt-10 mx-auto max-w-[300px] text-sm text-center">{{ config.public.MERCHANT == 'dis88' ? $t('withdraw_prompt_desc_2') : $t('withdraw_prompt_desc') }}</div>
            <div v-if="!restoringBalance" class="grid grid-cols-2 gap-4 mt-6 mx-auto max-w-[300px] md:pb-8">
                <button class="btn btn_cancel" @click="showWithdrawPrompt=false">{{ $t('cancel') }}</button>
                <button class="btn bg-main merchant_text_color shining slow" @click="continueWithdraw">{{ $t('yes') }}</button>
            </div>
            <div v-else class="mt-6">
                <Spinner />
            </div>
        </Modal>
        <StatusModal :show="showRequestSuccess" :cta="$t('play_now')">
            <div>{{ $t('submitted_successfully') }}</div>
            <div class="mx-auto mt-4" style="max-width: 420px;">{{ $t('withdrawal_request_processing') }}</div>
        </StatusModal>
        <StatusModal :success="false" :show="showWithdrawalFailed" :cta="$t('okay')"  @close="showWithdrawalFailed=false">
            <div>{{ $t('withdrawal_failed') }}</div>
            <div class="mt-4">
                <div>{{ withdrawalErrorMsg }}</div>
            </div>
        </StatusModal>
        <StatusModal :show="showWithdrawalSuccess" :cta="$t('okay')"  @close="showWithdrawalSuccess=false">
            <div>{{ $t('withdrawal_successful') }}</div>
            <div class="mx-auto mt-4" style="max-width: 370px;">{{ $t('withdrawal_request_processed') }}</div>
        </StatusModal>
        <FullnameCheckModal />

        <div v-if="requiredVerifyMobileNumber">
            <VerifyMobileNumberModal />
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $trackEvent, $fdl } = useNuxtApp()
const { t } = useI18n()

const { isMobile } = useDevice()
const mobileTitle = computed(() => {
    return page.value == 3 ? t('summary') : t('withdrawal')
})
const mainStore = useMainStore()
const router = useRouter()
const localePath = useLocalePath()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const previousPage = ref("");
const onBackLite = () => {
    if (previousPage.value == 'deposit') {
        router.replace(localePath('/'))
    } else {
        router.back()
    }
}

onMounted(() => {
    if (window.history.state.back) {
        if (window.history.state.back == localePath('/deposit')) {
            previousPage.value = 'deposit'
        }
    }
})


//submit pin
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const pinModal = ref(false)
const pinModalRefreshKey = ref(0)
const showPinSuccess = ref(false)
const is_v3 = ref(false)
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
    continueWithdraw()
    userStore.setIsActivePin(true)
    pinModal.value = false
    showPinSuccess.value = true
}

const checkIsPin = () => {
    if ((userStore.needPin && !userStore.isActivePin) || (userStore.needAffPin && !userStore.isActivePin)) {
        showWithdrawPrompt.value = false
        pinModal.value = true
    } else {
        showWithdrawPrompt.value = true
    }
}

const deduction = ref(0)
provide('deduction', deduction)

/* page 1 - turnover listing and weekly turnover */
const turnoverListRefreshKey = ref(1)
const refreshTurnoverList = () => {
    turnoverListRefreshKey.value++
}

const weeklyTurnoverLoaded = ref(false)
const weeklyTurnover = ref(0)
const getOverallBalance = async() => {
    const res = await $api('user/get-overall-balance')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    weeklyTurnover.value = res.data.totalTurnover
    weeklyTurnoverLoaded.value = true
}

// onMounted(() => {
//     getOverallBalance()
// })

const showWithdrawPrompt = ref(false)

const restoringBalance = ref(false)
const restoreBalance = async () => {
    if (restoringBalance.value) return
    restoringBalance.value = true
    const res = await $api('wallet/restore-balance')
    restoringBalance.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return false
    }
    return true
}
const continueWithdraw = async () => {
    showWithdrawPrompt.value = false
    page.value = 2
}

/* page 2 - withdrawal methods */
const gettingMethods = ref(false)
const methods = ref([])
provide('methods', methods)
const cryptoOptions = ref([])
provide('cryptoOptions',cryptoOptions)
const getMethods = async () => {
    if (gettingMethods.value) return
    gettingMethods.value = true
    const res = await $api('withdraw/get-withdraw-bank-list')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    gettingMethods.value = false
    if (res.data.bank == 1) {
        methods.value.push('bank')
    }
    if (res.data.pix == 1 && dashboardStore.data.currency == 'BRL') {
        methods.value.push('pix')
    }
    if (res.data.crypto.length > 0) {
        cryptoOptions.value = res.data.crypto
        methods.value.push('crypto')
    }
}


const availableAmount = ref(0)
const pendingAmount = ref(0)
const availableAmountReady = ref(false)
const getAvailableAmount = async () =>{
    const res = await dashboardStore.init(true)
    if (!res.status) return
    availableAmount.value = parseFloat(res.data.available_amount)
    pendingAmount.value = parseFloat(res.data.pending_amount)
    availableAmountReady.value = true
}
provide('availableAmount', availableAmount)
provide('pendingAmount', pendingAmount)
provide('availableAmountReady', availableAmountReady)


const route = useRoute()
const page = ref(1)
watch(page, async (pageValue) => {
    if (pageValue == 2) {
        const success = await restoreBalance()
        if (!success) return
        await getMethods()
        getAvailableAmount()
    }
}, {
    immediate: true
})

/* page 3 - confirmation summary */
const withdrawSummary = reactive({
    amount: 0,
    bankId: '',
    method: null,
    actual: null,
    address: ''
})
provide('withdrawSummary', withdrawSummary)
const beforeSummary = (e) => {
    withdrawSummary.amount = e.withdrawAmount
    withdrawSummary.bankId = e.bankId
    withdrawSummary.method = e.withdrawMethod
    if (e.withdrawMethod == 'crypto') {
        withdrawSummary.actual = e.actual
        withdrawSummary.address = e.address
    }
    page.value = 3
}

const withdrawalErrorMsg = ref(t('please_try_again_later') )
const confirmWithdraw = (result) => {
    if (result.status) {
        showWithdrawalSuccess.value = true
        page.value = 1
        $trackEvent('withdraw')

    }
    else {
        showWithdrawalFailed.value = true
        withdrawalErrorMsg.value = result.msg
    }
}

const showRequestSuccess = ref(false)
const showWithdrawalFailed =  ref(false)
const showWithdrawalSuccess = ref(false)
const isV3 = (e) => {
    is_v3.value = e?.is_v3
}

const requiredVerifyMobileNumber = computed(() => {
    if(config.public.MERCHANT == 'jw8' && dashboardStore?.data?.currency == 'MYR'){
        return true
    }
    if(config.public.MERCHANT == 'dis88'){
        return true
    }
    if(['jaya11'].includes(config.public.MERCHANT) && config.public.ENV == 'production' && dashboardStore?.data?.currency == 'BDT' && !dashboardStore?.data.verified?.mobile_verified){
        mainStore.isMobileVerifyOpen = true
        userStore.verifyPhoneModal = true
        return false
    }

    
    if (['ime88','khalti88','jaya11'].includes(config.public.MERCHANT) && config.public.ENV != 'production' && dashboardStore.ready && dashboardStore.data && dashboardStore.data.verified && !dashboardStore.data.verified.mobile_verified) {
        mainStore.isMobileVerifyOpen = true
        userStore.verifyPhoneModal = true
        return false
    }

    if(config.public.MERCHANT == 'aw8' && (dashboardStore?.data?.currency == 'MYR' || dashboardStore?.data?.currency == 'SGD')){
        return true
    }
    return false
})

const getDashboard = computed(() => {
    if (!dashboardStore.getting && dashboardStore.ready && dashboardStore.data) {
        return true;
    }
    return false
})

watch(() => getDashboard.value, (isTrue) => {
    if (isTrue) {
        if (dashboardStore.data.bank_required && dashboardStore.data.bank_required == '1') {
            page.value = 10;
        } else {
            page.value = 2;
        }
    }
}, {
    immediate: true
})

const refreshKey = ref(0);
const completeWithdrawal = (e) => {
    refreshKey.value++;
    page.value = 2;
}
</script>

<style scoped>
.topbar_text_width{
    font-size: 14px;
    width: 52px;
}

body.tl .topbar_text_width {
    font-size: 10px;
    width: unset;
}

body.zh .topbar_text_width {
    width: unset;
}

body.bu .topbar_text_width {
    font-size: 10px;
    width: unset;
}
</style>