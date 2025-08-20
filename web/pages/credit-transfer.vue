<template>
    <div>
        <div class="md:grid xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <MobileQuickNav v-if="isMobile" class="bg-m-tab" @back="onBack" :title="mobileTitle"></MobileQuickNav>
                <div :class="{ 'px-4': isMobile }">
                    <div class="text-lg font-bold uppercase" v-if="!isMobile">{{ $t('credit_transfer') }}</div>
                    <div class="grid mt-6 md:grid-cols-2 gap-3 md:gap-4">
                        <div class="credit-transfer-method-draw-bal relative rounded-md p-5">
                            <div v-if="['m3'].includes(config.public.MERCHANT)" class="text-xs md:text-sm">{{ $t('available_balance') }}:</div>
                            <div v-else class="text-xs md:text-sm">{{ $t('withdrawal_balance') }}:</div>
                            <div v-if="['m3'].includes(config.public.MERCHANT)">{{ userStore.data?.currency }} {{ $fn(m3AvailableAmount, 2) }}</div>
                            <div v-else-if="amountLoaded">{{ userStore.data?.currency }} {{ $fn(availableAmount, 2) }}</div>
                            <div v-else class="skeleton h-6 w-16"></div>
                            <img class="absolute bottom-0 right-3" :src="$pub('/img/icons/withdrawal.png')" width="65"
                                height="65" />
                        </div>
                        <div class="credit-transfer-method-promo-bal relative rounded-md p-5">
                            <div v-if="['m3'].includes(config.public.MERCHANT)" class="text-xs md:text-sm">{{ $t('locked_balance') }}:</div>
                            <div v-else class="text-xs md:text-sm">{{ $t('remaining_wallet_balance') }}:</div>
                            <div v-if="['m3'].includes(config.public.MERCHANT)">{{ userStore.data?.currency }} {{ $fn(m3LockedBalance, 2) }}</div>
                            <div v-else-if="amountLoaded">{{ userStore.data?.currency }} {{ $fn(pendingAmount, 2) }}</div>
                            <div v-else class="skeleton h-6 w-16"></div>
                            <img class="absolute bottom-0 right-3" :src="$pub('/img/icons/reward-center.png')"
                                width="65" height="65" />
                        </div>
                    </div>
                    <DForm @submit="handleSubmit" ref="formref" novalidate>
                        <div class="mt-6 space-y-4">
                            <div class="space-y-2">
                                <div class="text-sm label">{{ $t('transfer_to') }}</div>
                                <input type="text" class="o-input mobile-big" :placeholder="$t('enter_username')"
                                    v-model="form.to_user" />
                                <DError class="text-xs" v-model="form.to_user" required />
                            </div>
                            <div class="space-y-2">
                                <div class="text-sm label">{{ $t('transfer_amount') }} ({{ userStore.data?.currency }})
                                </div>
                                <input type="number" class="o-input mobile-big o-number"
                                    :placeholder="$t('transfer_amount')" v-model="form.amount" />
                                <div v-if="['m3'].includes(config.public.MERCHANT)" class="text-xs transfer-amount-info">
                                    {{ $t('maximum_value_is_cur_val', {
                                        cur: userStore.data?.currency, val:
                                            $fn(m3AvailableAmount, 2)
                                    }) }}
                                </div>
                                <div v-else-if="amountLoaded" class="text-xs transfer-amount-info">
                                    {{ $t('maximum_value_is_cur_val', {
                                        cur: userStore.data?.currency, val:
                                            $fn(availableAmount, 2)
                                    }) }}
                                </div>
                                <div v-else class="skeleton h-6 w-16"></div>
                                <DError class="text-xs" v-model="form.amount" required />
                            </div>
                            <div v-if="!isMobile" class="flex justify-center items-center">
                                <div class="relative">
                                    <button :disabled="transfering" class="btn primary cred-transfer-submit-btn">{{
                                        $t('submit') }}</button>
                                    <Spinner v-if="transfering"
                                        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                </div>
                            </div>
                        </div>
                    </DForm>
                    
                    <div v-if="config.public.MERCHANT === 'm3'" class="mb-2">
                        <div class="flex justify-between items-center pb-1 mt-12">
                            <h2 class="text-sm font-semibold">{{ $t('transaction_history') }}</h2>
                            <button @click="goCreditTransfer" class="text-yellow-500 text-sm underline">{{ $t('see_more') }}</button>
                        </div>
                        <div v-if="gettingList">
                            <div v-for="i in 4" class="skeleton h-5 rounded w-full mb-3"></div>
                        </div>
                        <div v-if="!gettingList && !isTransactionHistory">
                                <div v-for="(items, month) in transactionHistory" :key="month">
                                    <p class="text-gray-400 text-sm font-medium border-b pt-3 pb-2">{{ displayMonth(month) }} </p>
                                    <div v-for="r in items"  class="flex justify-between items-center pt-3 pb-2 border-b">
                                        <div>
                                            <p class="text-sm font-medium">{{ r.username }}</p>
                                            <p class="text-gray-400 text-xs pt-2">{{ r.transaction_date }}</p>
                                        </div>
                                        <p class="font-medium">{{ userStore.data?.currency }} {{ $fn(r.amount, 2) || "-" }}</p>
                                    </div>
                                </div>
                        </div>
                        <div v-if="!gettingList && isTransactionHistory">
                            <div class="text-center text-sm py-6">{{ $t('no_record') }}</div>
                        </div>
                    </div>

                </div>
            </div>
            <MobileSubmitFooter v-if="isMobile" :loading="transfering" @submit="transferCredit"
                ctaClass="credit-transfer" :disabled="transfering || !form.to_user || !form.amount" />
            <div v-if="!isMobile" class="xl:col-span-2">
                <PromotionList />
            </div>
        </div>
        <Modal :show="modal.show">
            <div class="credit-success-fail-modal">
                <div class="flex justify-end">
                    <button class="btn" type="button" @click="close">
                        <img src="~/assets/img/icons/close.svg" alt="close" width="18">
                    </button>
                </div>
                <div class="flex flex-col justify-center items-center my-4" :style="{ opacity: modal.show ? 1 : 0 }">
                    <img v-if="modal.success" :src="$pub(`/img/stickers/success.svg`)" alt="" width="90" />
                    <img v-else :src="$pub(`/img/stickers/fail.svg`)" alt="" width="90" />
                    <div class="mt-6 text-center">
                        <div v-if="modal.success">{{ $t('transfer_successful') }}</div>
                        <div v-else>
                            <div>{{ modal.msg }}</div>
                            <div>{{ $t('please_try_again') }}</div>
                        </div>
                    </div>
                    <div>
                        <button class="btn primary uppercase mt-4" @click="close">
                            {{ modal.success ? $t('okay') : $t('try_again') }}
                        </button>
                    </div>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
definePageMeta({
    layout: "account",
    middleware: ['auth', () => {
        const config = useRuntimeConfig()
        const dashboardStore = useDashboardStore()
        return dashboardStore.ready && dashboardStore.data && dashboardStore.data.member_transfer_setting
    }]
})
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const transfering = ref(false)
const formref = ref()
const form = reactive({
    to_user: '',
    amount: ''
})

const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { t } = useI18n()

const { isMobile } = useDevice()
const mobileTitle = computed(() => {
    return t('credit_transfer')
})

const modal = ref({
    show: false,
    success: false,
    msg: ''
})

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

const amountLoaded = ref(true)

const close = async () => {
    modal.value.show = false

    if (modal.value.success) {
        amountLoaded.value = false
        await dashboardStore.init(true)
        amountLoaded.value = true
    }

    nextTick(() => {
        modal.value.success = false
        modal.value.msg = ''
    })
}

const handleSubmit = (e) => {
    if (!e.isValid) return

    transferCredit()
}

const transferCredit = async () => {
    transfering.value = true
    const res = await $api('user/do-member-transfer', form)
    transfering.value = false
    modal.value = {
        show: true,
        success: res.status,
        msg: res.msg
    }

    if (res.status) {
        form.to_user = ''
        form.amount = ''
    } else {
        form.amount = ''
    }
    getTransactionHistory()

    nextTick(() => {
        formref.value.clearErrors()
    })
}

const availableAmount = computed(() => {
    let amt = 0;
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.available_amount) {
        amt = dashboardStore.data.available_amount;
    }
    return amt
})

const pendingAmount = computed(() => {
    let amt = 0;
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.pending_amount) {
        amt = dashboardStore.data.pending_amount;
    }
    return amt
})

const gettingList = ref(false)
const transactionHistory = ref({})

const getTransactionHistory = async () => {
    if (gettingList.value) return
    gettingList.value = true
    const res = await $api('user/single-member-transfer-record', {
        uid: userStore.data.uid
    })
    gettingList.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    transactionHistory.value = res.data
}

const m3AvailableAmount = ref('')
const m3LockedBalance = ref('')
const getMemberTransferDetails = async () => {
    const res = await $api('user/get-member-transfer-details', {
        uid: userStore.data.uid
    })
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    m3AvailableAmount.value = res.data.available_amount
    m3LockedBalance.value = res.data.lock_amount
}

const isTransactionHistory = computed(() => Object.keys(transactionHistory.value).length === 0);

onMounted(() => {
    if(config.public.MERCHANT === 'm3'){
        getTransactionHistory()
        getMemberTransferDetails()
    }
})

const goCreditTransfer = () => {
    router.push(localePath('/statement/credit-transfer'))
} 
const displayMonth = (month) => {
    return month.replace(/^([a-z])/, (match) => match.toUpperCase()).replace("_", " ");
}
</script>