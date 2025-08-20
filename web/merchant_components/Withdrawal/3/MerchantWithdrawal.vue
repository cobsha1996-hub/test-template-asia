<template>
    <div>
        <div>
            <div class="xl:col-span-5">
                <MobileQuickNav v-if="isMobile" @back="onBack" :title="mobileTitle">
                    <!-- <NuxtLink v-if="page == 2" class="block text-text-base topbar_text_width" :to="`${localePath('/history')}?tab=withdrawal&fromWithdrawal=1`">{{ $t('withdraw_records_short') }}</NuxtLink> -->
                </MobileQuickNav>
                <div v-if="isMobile && ['joybaji9'].includes(config.public.MERCHANT)" class="bg-m-tab mx-1 mt-2 grid grid-cols-2 text-center">
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_18'">{{ $t('deposit') }}</NuxtLink>
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}
                    </NuxtLink>
                </div>
                <div v-if="!isMobile" class="content-group rounded-[10px] p-4 md:px-8 md:py-6">
                    <div>
                        <div class="text-lg font-bold uppercase border-y-line border-b pb-3">{{ $t('withdrawal') }}</div>
                        <div class="mt-6 flex flex-wrap justify-between items-center gap-4">
                            <div class="font-bold flex-shrink-0">{{ $t('withdrawal_conditions') }}</div>
                            <div class="flex gap-3 justify-end items-center flex-grow">
                                <div class="withdrawl-amount-box !text-sm amount-box !py-3 !flex w-full items-center justify-between flex-wrap gap-x-2 sm:max-w-[300px]">
                                    <span>{{ $t('weekly_turnover_total') }}:</span>
                                    <span class="font-bold" v-if="weeklyTurnoverLoaded">{{$fn(weeklyTurnover, 2)}}</span>
                                    <div v-else class="skeleton h-5 w-8"></div>
                                </div>
                                <div class="sm:flex-shrink-0">
                                    <CountdownBtn :seconds="600" storageKey="withdrawalRefresh" @click="refreshTurnoverList" />
                                </div>
                            </div>
                        </div>
                        <div class="mt-6">
                            <RecordTable api="user/get-member-turnover-list" :key="turnoverListRefreshKey" @data="availAmtFetch">
                                <template #head>
                                    <th class="text-left">{{ $t('period') }}</th>
                                    <th class="text-left">{{ $t('audit_type') }}</th>
                                    <th class="text-left">{{ $t('valid_bets') }}</th>
                                    <th class="text-left">{{ $t('valid_bets_cond_dot') }}</th>
                                    <th class="text-left">{{ $t('status') }}</th>
                                </template>
                                <template #body="{rows}">
                                    <tr v-for="(r, i) in rows" :key="i">
                                        <td class="whitespace-nowrap">{{ r.created }}</td>
                                        <td>{{ r.type }}</td>
                                        <td>{{ $fn(r.valid_bet, 2) }}</td>
                                        <td>{{ $fn(r.valid_bet_cond, 2) }}</td>
                                        <td>{{ $t(r.status) }}</td>
                                    </tr>
                                </template>
                            </RecordTable>
                        </div>
                    </div> 
                    <div class="md:mt-8 md:p-0" v-if="page == 1">
                        <div class="flex">
                            <button v-if="dashboardStore.ready" @click="checkIsPin" class="btn-primary btn shining uppercase merchant_text_color" style="min-width:200px;">{{ $t('withdraw') }}</button>
                            <div v-else class="withdrawal_btn_loading">
                                <div class="text">{{ $t('withdraw') }}</div>
                                <div class="spinner"><Spinner /></div>
                            </div>
                        </div>
                    </div>
                    <div class="md:mt-6" v-if="page == 2">
                        <MerchantWithdrawalMethod @next="beforeSummary" />
                    </div>
                    <div class="md:mt-8" v-if="page == 3">
                        <MerchantWithdrawalSummary @submit="confirmWithdraw" />
                    </div>
                </div>
                <div v-if="isMobile" class="content-group rounded-[10px] p-4 md:px-8 md:py-6">
                    <div class="md:mt-8">
                        <div>
                            <div class="flex gap-3 justify-between items-center">
                                <div class="withdrawl-amount-box text-xs amount-box !py-3 !flex w-full items-center justify-between flex-wrap gap-x-2 sm:max-w-[300px]">
                                    <span>{{ $t('weekly_turnover_total') }}:</span>
                                    <span class="font-bold" v-if="weeklyTurnoverLoaded">{{$fn(weeklyTurnover, 2)}}</span>
                                    <div v-else class="skeleton h-5 w-8"></div>
                                </div>
                                <div class="sm:flex-shrink-0">
                                    <CountdownBtn :seconds="600" storageKey="withdrawalRefresh" @click="refreshTurnoverList" />
                                </div>
                            </div>
                            <!-- <div class="mt-6">
                                <MobileWithdrawalTurnoverList :key="turnoverListRefreshKey" />
                            </div> -->
                            <div class="mt-6">
                                <RecordTable api="user/get-member-turnover-list" :key="turnoverListRefreshKey" @data="availAmtFetch">
                                    <template #head>
                                        <th class="text-left">{{ $t('period') }}</th>
                                        <th class="text-left">{{ $t('audit_type') }}</th>
                                        <th class="text-left">{{ $t('valid_bets') }}</th>
                                        <th class="text-left">{{ $t('valid_bets_cond_dot') }}</th>
                                        <th class="text-left">{{ $t('status') }}</th>
                                    </template>
                                    <template #body="{rows}">
                                        <tr v-for="(r, i) in rows" :key="i">
                                            <td class="whitespace-nowrap">{{ r.created }}</td>
                                            <td>{{ r.type }}</td>
                                            <td>{{ $fn(r.valid_bet, 2) }}</td>
                                            <td>{{ $fn(r.valid_bet_cond, 2) }}</td>
                                            <td>{{ $t(r.status) }}</td>
                                        </tr>
                                    </template>
                                </RecordTable>
                            </div>
                        </div>
                    </div>
                    <div class="mt-5 md:mt-6" v-if="page == 2">
                        <MerchantWithdrawalMethod @next="beforeSummary" />
                    </div>
                    <div class="md:mt-8" v-if="page == 3">
                        <MerchantWithdrawalSummary @submit="confirmWithdraw" />
                    </div>
                    
                    <div v-if="page == 1">
                        <MobileSubmitFooter v-if="dashboardStore.ready" cta="withdraw" @submit="checkIsPin" />
                        <div v-else class="pt-[60px] z-[2] relative">
                            <div class="bg-m-submit-footer fixed w-full left-0 p-2 bottom-0 flex-shrink-0 flex justify-center">
                                <div  class="withdrawal_btn_loading">
                                    <div class="text">{{ $t('withdraw') }}</div>
                                    <div class="spinner"><Spinner /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <!-- <div v-if="!isMobile" class="xl:col-span-2">
                <PromotionList />
            </div> -->
        </div>
        <Modal :show="showWithdrawPrompt" @close="showWithdrawPrompt=false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showWithdrawPrompt=false">
                    <svg v-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                        <path
                            d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                            transform="translate(-4 -4)" />
                    </svg>
                    <img v-else src="~/assets/img/icons/close.svg" class="w-4 h-4">
                    <!-- <img class="w-4 h-4" src="~/assets/img/icons/close.svg"> -->
                </button>
            </div>
            <div class="mt-10 mx-auto max-w-[300px] text-sm text-center">{{ $t('withdraw_action_note') }}</div>
            <div v-if="!restoringBalance" class="grid grid-cols-2 gap-4 mt-6 mx-auto max-w-[300px] md:pb-8">
                <button class="btn btn_cancel" @click="showWithdrawPrompt=false">{{ $t('cancel') }}</button>
                <button class="btn bg-main merchant_text_color shining slow" @click="continueWithdraw">{{ $t('yes') }}</button>
            </div>
            <div v-else class="mt-6">
                <Spinner />
            </div>
        </Modal>
        <WithdrawalPinModal :step="1" :key="pinModalRefreshKey" :show="pinModal" @close="pinModal = false" :submitting="submittingPin" @submit="submitPinHandler" />
        <StatusModal :show="showRequestSuccess" :cta="$t('play_now')">
            <div>{{ $t('submitted_successfully') }}</div>
            <div class="mx-auto mt-4" style="max-width: 420px;">{{ $t('withdrawal_request_processing') }}</div>
        </StatusModal>
        <StatusModal :success="false" :show="showWithdrawalFailed" :cta="$t('okay')" @close="showWithdrawalFailed=false">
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
</template>

<script setup>
const config = useRuntimeConfig();
const { $api, $toast } = useNuxtApp()
const { t } = useI18n()

const { isMobile } = useDevice()
const mobileTitle = computed(() => {
    return page.value == 3 ? t('summary') : t('withdrawal')
})

const router = useRouter()
const localePath = useLocalePath()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        if(config.public.MERCHANT == 'joybaji9') {
                router.replace(localePath('/'))
        }else{
            router.back()
        }
    }
}

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const deduction = ref(0)
provide('deduction', deduction)

/* page 1 - turnover listing and weekly turnover */
const turnoverListRefreshKey = ref(1)
const refreshTurnoverList = () => {
    turnoverListRefreshKey.value++
    availAmtReady.value = false
}

const availAmt = ref(0)
const availAmtReady = ref(false)

const availAmtFetch = (res) => {
    if (!res.status) return
    availAmt.value = parseFloat(res.data.available_amount)
    availAmtReady.value = true
}

provide('availAmt', availAmt)
provide('availAmtReady', availAmtReady)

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

//submit pin
const userStore = useUserStore()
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
const dashboardStore = useDashboardStore()
const getAvailableAmount = async () =>{
    const res = await dashboardStore.init()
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
const withdrawAmount = ref(0)
provide('withdrawAmount', withdrawAmount)
const withdrawBankId = ref('')
provide('withdrawBankId', withdrawBankId)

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
    }
    else {
        showWithdrawalFailed.value = true
        withdrawalErrorMsg.value = result.msg
    }
}

const showRequestSuccess = ref(false)
const showWithdrawalFailed =  ref(false)
const showWithdrawalSuccess = ref(false)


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
</style>