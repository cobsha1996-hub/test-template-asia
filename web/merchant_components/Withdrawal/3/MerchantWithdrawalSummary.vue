<template>
    <div>
        <div class="hidden md:block text-bold">{{ $t('summary') }}</div>
        <div class="md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
            <div class="xl:col-span-1">{{ $t('amount_available_to_withdraw') }}</div>
            <div class="xl:col-span-4 o-input mobile-big !p-4 md:!py-3 md:!px-5">{{currency}}&nbsp;{{$fn(availableAmount, 2)}}</div>
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
            <div class="xl:col-span-1">{{ $t('withdrawal_amount') }}</div>
            <div class="xl:col-span-4 xl:self-start xl:mt-3">
                <div class="o-input mobile-big !p-4 md:!py-3 md:!px-5">{{currency}}&nbsp;{{$fn(withdrawSummary.amount, 2, true)}}</div>
                <div class="mt-1 text-xs text-secondary"><span>{{ $t('deduct_total_conditions') }}</span><span class="ml-1">{{currency}}&nbsp;{{ $fn(deduction, 2) }}</span></div>
            </div>
        </div>
        <div class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
            <div class="xl:col-span-1">{{ $t('actual_amount') }}</div>
            <div class="xl:col-span-4 o-input mobile-big !p-4 md:!py-3 md:!px-5 !font-bold">
                <span v-if="withdrawSummary.method == 'crypto'">{{withdrawSummary.actual.name}}&nbsp;{{$fn(actualAmount, 2)}}</span>
                <span v-else>{{currency}}&nbsp;{{$fn(actualAmount, 2)}}</span>
            </div>
        </div>
        <div v-if="userStore.needPin && withdrawSummary.method == 'bank'" class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
            <div class="xl:col-span-1 xl:self-start xl:mt-3">{{ $t('withdrawal_password') }}</div>
            <div class="xl:col-span-4">
                <input type="password" class="o-input !p-4 md:!py-3 md:!px-5" maxlength="6" v-model="tradingPassword">
                <div v-if="tradingPasswordError" class="mt-1 _df_ErrMsg">{{ tradingPasswordError }}</div>
            </div>
        </div>
        <div v-if="userStore.needPin && withdrawSummary.method == 'crypto'" class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
            <div class="xl:col-span-1 xl:self-start xl:mt-3">{{ $t('withdrawal_password') }}</div>
            <div class="xl:col-span-4">
                <input type="password" class="o-input !p-4 md:!py-3 md:!px-5" maxlength="6" v-model="tradingPassword">
                <div v-if="tradingPasswordError" class="mt-1 _df_ErrMsg">{{ tradingPasswordError }}</div>
            </div>
        </div>
        <div v-if="userStore.needAffPin && withdrawSummary.method == 'affiliate'" class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
            <div class="xl:col-span-1 xl:self-start xl:mt-3">{{ $t('withdrawal_password') }}</div>
            <div class="xl:col-span-4">
                <input type="password" class="o-input !p-4 md:!py-3 md:!px-5" maxlength="6" v-model="tradingPassword">
                <div v-if="tradingPasswordError" class="mt-1 _df_ErrMsg">{{ tradingPasswordError }}</div>
            </div>
        </div>
        <div class="!hidden md:!block">
            <button v-if="!withdrawing" class="mt-8 !block btn merchant_text_color text-sm !py-3 bg-main mx-auto uppercase shining slow" style="min-width:200px;" @click="confirmWithdraw">{{ $t('submit') }}</button>
            <Spinner v-else />
        </div>
        <div class="block md:hidden">
            <MobileSubmitFooter :loading="withdrawing" @submit="confirmWithdraw"/>
        </div>
   </div>
</template>

<script setup>
const config = useRuntimeConfig()
const deduction = inject('deduction')
const availableAmount = inject('availableAmount')
const withdrawSummary = inject('withdrawSummary')

const actualAmount = computed(() => {
    if (withdrawSummary.method == 'crypto') {
        return withdrawSummary.actual.amount
    } 
    return withdrawSummary.amount - deduction.value
})

const userStore = useUserStore()
const currency = computed(() => {
    return userStore.data?.currency || ''
})

const dashboardStore = useDashboardStore()
const needWithdrawalPin = computed(() => {
    return dashboardStore.ready && dashboardStore.data.trading_setting.setting == 1
})

const tradingPassword = ref('')

const tradingPasswordError = ref('')
watch(tradingPassword, () => {
    tradingPasswordError.value = tradingPasswordErrorCheck()
})

const {t} = useI18n()
const tradingPasswordErrorCheck = () => {
    if (!userStore.needPin && ['bank', 'crypto'].includes(withdrawSummary.method)) return null
    if (!userStore.needAffPin && withdrawSummary.method == 'affiliate') return null
    if (!tradingPassword.value) {
        return t('error_required')
    }
    else if (tradingPassword.value.length < 6) {
        return t('error_minlength', {n: 6})
    }
    return null
}
const withdrawing = ref(false)
const {$api} = useNuxtApp()
const emit = defineEmits(['submit'])
const confirmWithdraw = async (e) => {
    if (withdrawing.value || (!withdrawSummary.bankId && withdrawSummary.method != 'affiliate') || !withdrawSummary.amount) return
    tradingPasswordError.value = tradingPasswordErrorCheck()
    if (tradingPasswordError.value) return
    withdrawing.value = true
    let param = {
        amount: withdrawSummary.amount,
        tangki_id: withdrawSummary.bankId
    }
    if (withdrawSummary.method == 'crypto') {
        param.actual_amount = withdrawSummary.actual.amount
        param.address = withdrawSummary.address
    }
    if (withdrawSummary.method == 'affiliate') {
        delete param.tangki_id
        param.currency = currency.value
    }
    if (userStore.needPin || userStore.needAffPin) {
        param.trading_password = tradingPassword.value
    }
    let res = {}
    if (withdrawSummary.method == 'affiliate') {
        res = await $api('withdraw/transfer-to-aff', param)
    } else {
        res = await $api('withdraw/do-multiple-withdraw', param)
    }
    withdrawing.value = false
    if (!res.status) {
        emit('submit', res)
        return
    }
    emit('submit', res)
}


</script>