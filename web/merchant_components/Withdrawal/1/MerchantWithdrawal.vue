<template>
    <div v-if="config.public?.IS_LITE_MODE">
        <div class="gap-6">
            <div>
                <MobileQuickNav @back="onBackLite" :title="mobileTitle"></MobileQuickNav>
                <div class="bg-m-tab grid grid-cols-2 text-center">
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_19'">{{ $t('deposit') }}</NuxtLink>
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}</NuxtLink>
                </div>
                <div class="p-4" v-if="page == 1">
                    <div>
                        <button @click="checkIsPin" class="btn-primary btn shining w-full">{{ $t('withdraw') }}</button>
                        <div class="mt-6 flex gap-3 justify-between items-center">
                            <div class="!text-sm o-input !py-3 !flex w-full items-center justify-between flex-wrap gap-x-2 mobile_withdrawal_weekly_turnover_total_box">
                                <span>{{ config.public.MERCHANT == 'aw8' ? $t('weekly_turnover_total_2') : $t('weekly_turnover_total') }}:</span>
                                <span class="font-bold" v-if="weeklyTurnoverLoaded">{{$fn(weeklyTurnover, 2)}}</span>
                                <div v-else class="skeleton h-5 w-8"></div>
                            </div>
                            <div>
                                <CountdownBtn :seconds="600" storageKey="withdrawalRefresh" @click="refreshTurnoverList" />
                            </div>
                        </div>
                        <div class="mt-6">
                            <MobileWithdrawalTurnoverList :key="turnoverListRefreshKey" />
                        </div>
                    </div>
                </div>
                <div class="p-4" v-if="page == 2">
                    <MerchantWithdrawalMethodLite @next="beforeSummary" />
                </div>
                <div class="p-4" v-if="page == 3">
                    <MerchantWithdrawalSummaryLite @submit="confirmWithdraw" />
                </div>
            </div>
        </div>
        <WithdrawalPinModal :step="1" :key="pinModalRefreshKey" :show="pinModal" @close="pinModal = false" :submitting="submittingPin" @submit="submitPinHandler" />
        <StatusModal :show="showPinSuccess" @close="showPinSuccess=false">
            <div>{{ $t('pin_successfully_activated') }}</div>
            <div class="mx-auto mt-4" style="max-width: 420px;">{{ $t('pin_successfully_activated_2') }}</div>
        </StatusModal>

        <Modal :show="showWithdrawPrompt" @close="showWithdrawPrompt=false" clickClose containerClass="">
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showWithdrawPrompt=false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>
            <div class="mt-10 mx-auto max-w-[300px] text-sm text-center">{{ config.public.MERCHANT == 'dis88' ? $t('withdraw_prompt_desc_2') : $t('withdraw_prompt_desc') }}</div>
            <div v-if="!restoringBalance" class="grid grid-cols-2 gap-4 mt-6 mx-auto max-w-[300px]">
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
    </div>
    <div v-else>
        <div class="md:grid xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <MobileQuickNav v-if="isMobile" @back="onBack" :title="mobileTitle">
                    <NuxtLink v-if="page == 2" class="block quick-nav-statement topbar_text_width" :to="`${localePath('/statement/withdrawal')}?fromWithdrawal=1`">{{ $t('withdraw_records_short') }}</NuxtLink>
                </MobileQuickNav>
                <div v-if="isMobile && !['mr8','fastpokies','powerlah','pokiesroad'].includes(config.public.MERCHANT) && ![1].includes(config.public?.TMPL_TYPE)" class="bg-m-tab grid grid-cols-2 text-center">
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_19'">{{ $t('deposit') }}</NuxtLink>
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}</NuxtLink>
                </div>
                <div v-if="!isMobile">
                    <div class="text-lg font-bold uppercase">{{ $t('withdrawal') }}</div>
                    <div class="font-bold mt-5 withdrawal-condition-text">{{ $t('withdrawal_conditions') }}</div>
                    <div class="mt-3 flex gap-3 justify-between items-center">
                        <div class="!text-sm amount-box !py-3 !flex w-full items-center justify-between flex-wrap gap-x-2 sm:max-w-[300px]">
                            <span>{{ config.public.MERCHANT == 'aw8' ? $t('weekly_turnover_total_2') : $t('weekly_turnover_total') }}:</span>
                            <span class="font-bold" v-if="weeklyTurnoverLoaded">{{$fn(weeklyTurnover, 2)}}</span>
                            <div v-else class="skeleton h-5 w-8"></div>
                        </div>
                        <div class="sm:flex-shrink-0">
                            <CountdownBtn :seconds="600" storageKey="withdrawalRefresh" @click="refreshTurnoverList" />
                        </div>
                    </div>
                    <div class="mt-6">
                        <RecordTable api="user/get-member-turnover-list" :key="turnoverListRefreshKey" containerClass="withdrawal_table" @data="isV3">
                            <template #head>
                                <th class="text-left">{{ $t('period') }}</th>
                                <th class="text-left">{{ $t('audit_type') }}</th>
                                <th class="text-left">{{ $t('valid_bets') }}</th>
                                <th class="text-left">{{ $t('valid_bets_condition_dot') }}</th>
                                <th class="text-left">{{ $t('status') }}</th>
                                <th class="text-left">{{ $t('remarks') }}</th>
                            </template>
                            <template #body="{rows}">
                                <tr v-for="(r, i) in rows" :key="i">
                                    <td class="whitespace-nowrap">{{ is_v3 ? $fdl(r.created) : (r.created) }}</td>
                                    <td>{{ r.type }}</td>
                                    <td>{{ $fn(r.valid_bet, 2) }}</td>
                                    <td>{{ $fn(r.valid_bet_cond, 2) }}</td>
                                    <td>{{ $t(r.status) }}</td>
                                    <td>{{ r.remark || '-' }}</td>
                                </tr>
                            </template>
                        </RecordTable>
                    </div>
                </div> 
                <div class="p-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-if="page == 1">
                    <div v-if="isMobile">
                        <button @click="checkIsPin" class="btn-primary btn shining w-full" :class="`${[1].includes(config.public?.TMPL_TYPE) ? 'uppercase' : ''}`">{{ $t('withdraw') }}</button>
                        <div class="mt-6 flex gap-3 justify-between items-center">
                            <div class="!text-sm o-input !py-3 !flex w-full items-center justify-between flex-wrap gap-x-2 sm:max-w-[300px] mobile_withdrawal_weekly_turnover_total_box">
                                <span>{{ config.public.MERCHANT == 'aw8' ? $t('weekly_turnover_total_2') : $t('weekly_turnover_total') }}:</span>
                                <span class="font-bold" v-if="weeklyTurnoverLoaded">{{$fn(weeklyTurnover, 2)}}</span>
                                <div v-else class="skeleton h-5 w-8"></div>
                            </div>
                            <div class="sm:flex-shrink-0">
                                <CountdownBtn :seconds="600" storageKey="withdrawalRefresh" @click="refreshTurnoverList" />
                            </div>
                        </div>
                        <div class="mt-6">
                            <MobileWithdrawalTurnoverList :key="turnoverListRefreshKey" />
                        </div>
                    </div>
                    <div v-if="!isMobile" class="flex">
                        <button @click="checkIsPin" class="btn-primary btn shining" style="min-width:200px;">{{ $t('withdraw') }}</button>
                    </div>
                </div>
                <div class="p-4 md:mt-6" :class="{ 'md:p-0': !isMobile }" v-if="page == 2">
                    <MerchantWithdrawalMethod @next="beforeSummary" />
                </div>
                <div class="p-4 md:mt-8" :class="{ 'md:p-0': !isMobile }" v-if="page == 3">
                    <MerchantWithdrawalSummary @submit="confirmWithdraw" />
                </div>
            </div>
            <div v-if="!isMobile" class="xl:col-span-2">
                <PromotionList />
            </div>
        </div>
        <WithdrawalPinModal :step="1" :key="pinModalRefreshKey" :show="pinModal" @close="pinModal = false" :submitting="submittingPin" @submit="submitPinHandler" />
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
onMounted(() => {
    getOverallBalance()
})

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
const page = ref(route.query.fromStatement ? 2 : 1)
watch(page, async (pageValue) => {
    if (pageValue == 2) {
        const success = await restoreBalance()
        if (!success) return
        getMethods()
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
    if(['ime88','khalti88','jaya11'].includes(config.public.MERCHANT) && config.public.ENV != 'production' && !dashboardStore?.data.verified?.mobile_verified){
        mainStore.isMobileVerifyOpen = true
        userStore.verifyPhoneModal = true
        return false
    }
    if(config.public.MERCHANT == 'aw8' && (dashboardStore?.data?.currency == 'MYR' || dashboardStore?.data?.currency == 'SGD')){
        return true
    }
    return false
})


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