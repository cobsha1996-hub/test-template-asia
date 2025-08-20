<template>
    <div>
        <div class="account-page deposit-options md:bg-content md:py-6 md:px-8 md:rounded-[10px]">
            <div v-if="!isMobile" class="flex justify-between text-lg font-medium uppercase">
                <button class="flex items-center gap-4" @click="back">
                    <span class="uppercase">{{ $t('deposit')}}</span>
                    <svg class="deposit-tooltip" @click="showHelpModal = true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                        <path d="M13,13H11V7h2m0,10H11V15h2M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Z" transform="translate(-2 -2)" fill="currentColor"/>
                    </svg>
                </button>
            </div>

            <hr v-if="!isMobile" class="my-4">

            <ClientOnly>
                <Teleport :to="`#deposit_content_nav`" :disabled="!isMobile">
                    <div class="flex justify-center md:justify-start items-center gap-1 md:gap-3 text-xs md:text-base font-medium" :class="{ 'mb-3' : isMobile }">
                        <template v-for="(pd, i) in pageDir" :key="i">
                            <div class="dir-name" @click="() => { if (i < pageDirSelected) { pageDirSelected = pd.id }}" :class="{ 'active': pageDirSelected == pd.id, 'cursor-not-allowed': i >= pageDirSelected, 'cursor-pointer': i < pageDirSelected }">{{ pd.name }}</div>
                            <svg class="dir-caret w-[18px] h-[12px] md:w-[12px] md:h-[18px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" v-if="i < (pageDir.length-1)">
                                <g transform="translate(-312.934 40) rotate(-90)">
                                    <g transform="translate(40 316.683) rotate(90)">
                                        <path d="M0,18,10.5,9,0,0Z" transform="translate(0 0)" fill="currentColor"/>
                                    </g>
                                </g>
                            </svg>
                        </template>
                    </div>
                </Teleport>
            </ClientOnly>
            <div class="verify-mobile-warning mx-2 md:mx-0 text-sm !my-2 !px-4 py-2" v-if="['joybaji9'].includes(config.public.MERCHANT) && !dashboardStore?.data?.verified?.mobile_verified">
                <div class="flex items-center">
                    <p><span class="uppercase font-medium">{{ $t('notice') }}: </span>
                        {{$t('phone_number_is_not_verified_deposit')}} </p>
                    <button type="button" @click="userStore.verifyPhoneModal = true">
                        <span class="ml-2 underline">{{ $t('verify') }}</span>
                    </button>
                </div>
            </div>
            <div class="px-0" :class="{ 'md:p-0': !isMobile }">
                <div class="deposit-content my-0 md:my-4 px-4 py-4">
                    <div id="deposit_content_nav"></div>
                    <template v-if="pageDirSelected == 1">
                        <div class="choose-payment-method text-sm md:text-lg font-medium mb-4 md:mb-6 text-[var(--secondary)]">{{ $t('choose_a_payment_method') }}</div>
                        <template v-if="gettingMethods">
                            <div v-for="i in 4" :key="i" class="skeleton rounded-[5px] h-[74px] md:h-[86px] mb-4"></div>
                        </template>
                        <template v-else>
                            <div v-for="(m, i) in displayMethods" :key="i" class="deposit-meth pb-4 md:pb-5">
                                <div class="flex items-center w-full gap-2 mb-2 md:mb-4">
                                    <span class="deposit_payment_method text-xs md:text-sm capitalize font-bold">{{ m.bank_display }}</span>
                                </div>
                                <div class="flex flex-col items-center gap-3 w-full">
                                    <div v-for="(ml, mli) in m.list" :key="mli" @click="selectDepositMethodChannelProxy(m, i, mli)" class="deposit_select_bank_list">
                                        <template v-if="m.type == 'bank_transfer' || m.type == 'gcash-manual' || m.type == 'crypto' || m.type == 'crypto_manual' || m.type == 'bank_express'">
                                            <div class="deposit_select_bank_list_left">
                                                <div class="deposit_select_bank_list_image">
                                                    <div>
                                                        <img v-if="ml.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${ml.bank_image}?v=${config.public.VERSION}`">
                                                    </div>
                                                </div>
                                                <div class="deposit_select_bank_list_line"></div>
                                                <div class="deposit_select_bank_list_name">{{ ml.bank_name }}</div>
                                            </div>
                                            <div class="deposit_select_bank_list_right">
                                                <div class="deposit_select_bank_list_amount">{{ `${$fn(minDepositCalc(ml.min_deposit), 2, true)} - ${$fn(ml.max_deposit, 2, true)}` }}</div>
                                            </div>
                                        </template>
                                        <template v-if="m.type != 'bank_transfer' && m.type != 'gcash-manual' && m.type != 'crypto' && m.type != 'crypto_manual' && m.type != 'bank_express'">
                                            <div class="deposit_select_bank_list_left">
                                                <div class="deposit_select_bank_list_image">
                                                    <div>
                                                        <img v-if="ml.bank_image" :src="`${config.public.COMMON_BUCKET}bank_image/${ml.bank_image}?v=${config.public.VERSION}`">
                                                    </div>
                                                </div>
                                                <div class="deposit_select_bank_list_line"></div>
                                                <div class="deposit_select_bank_list_name">{{ ml.bank_display }}</div>
                                            </div>
                                            <div class="deposit_select_bank_list_right">
                                                <div class="deposit_select_bank_list_amount">{{ `${$fn(minDepositCalc(ml.list[0].min_deposit), 2, true)} - ${$fn(ml.list[0].max_deposit, 2, true)}` }}</div>
                                            </div>
                                        </template>
                                        <svg class="deposit_select_bank_list_arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9.483 17.075">
                                            <path d="M311.527,134.516a.943.943,0,0,1-.253.455l-7.588,7.588a.947.947,0,0,1-1.339-1.339l6.921-6.921-6.92-6.92a.947.947,0,1,1,1.339-1.339l7.588,7.588A.946.946,0,0,1,311.527,134.516Z" transform="translate(-302.07 -125.762)" />
                                        </svg>
                                        <div v-if="ml.tag" class="deposit_select_bank_list_tag absolute top-0 right-0 text-[10px] px-3 rounded-tr-[10px] rounded-bl-[10px]">{{ ml.tag }}</div>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </template>

                    <template v-if="pageDirSelected == 2">
                        <MerchantDepositBankTransfer v-if="page == 'bank_transfer' || page == 'paymaya-manual'" @submit="onSubmit" />
                        <MerchantDepositGcashManual v-if="page == 'gcash-manual'" @submit="onSubmit" />
                        <MerchantDepositOnlineBanking v-if="page != 'bank_transfer' && page != 'crypto' && page != 'gcash-manual' && page != 'paymaya-manual' && page != 'crypto_manual' && page != 'bank_express' && page != 'credit-card'" @submit="onSubmit" />
                        <MerchantDepositCrypto v-if="page == 'crypto'" />
                        <MerchantDepositCryptoNew v-if="page == 'crypto_manual'" @submit="onSubmit"/>
                        <MerchantDepositBankExpress v-if="page == 'bank_express'" @submit="onSubmit" :userBankList="userBankList" />
                        <MerchantDepositCreditCard v-if="page == 'credit-card'" @submit="onSubmit"/>
                    </template>
                </div>
            </div>
        </div>
    </div>

    <MerchantDepositBonusModal :show="bonusDetailShow" @close="bonusDetailClose" :data="bonusDetail"></MerchantDepositBonusModal>
</template>

<script setup>
const config = useRuntimeConfig()
const { $getCurrency, $pub } = useNuxtApp()
const { isMobile } = useDevice()
const { screenHeight, screenWidth } = useScreenHeight();
const { t } = useI18n()
const mainStore = useMainStore();
const showHelpModal = inject('showHelpModal');

const pageDir = ref([
    { id: 1, name: t('payment_method') },
    { id: 2, name: t('payment_details') },
])
const pageDirSelected = inject('pageDirSelected');
const bonusOption = inject('bonusOption');
const bonusSelected = inject('bonusSelected');
const bonusObj = inject('bonusObj');

const bonusDetailShow = ref(false)
const bonusDetailOpen = () => {
    bonusDetail.value = bonusObj.value
    bonusDetailShow.value = true
}
const bonusDetailClose = () => {
    bonusDetailShow.value = false
}
const bonusDetail = ref()

const bonusContinueHandler = () => {
    pageDirSelected.value = 2
}
provide('bonusContinueHandler', bonusContinueHandler)

const selectDepositMethodChannelProxy = (m, i, mli) => {
    if (m && m.type && m.type == "bank_express") {
        getDepositLog();
    }
    
    pageDirSelected.value = 2
    selectDepositMethodChannel(m, i, mli)
}

const getDepositLog = async () => {
    const res = await $api('deposit/get-express-deposit-log')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
}

const types = computed(() => {
    let list = ['fiat']
    if (cryptoMethods.value.length > 0) {
        list.push('crypto')
    }
    return list
})
const selectedType = ref(0)
const typeIndicatorPosition = computed(() => {
    return {
        width: `${100 / types.value.length}%`, 
        left: `${selectedType.value / types.value.length * 100}%`
    }
})
watch(selectedType, () => {
    page.value = 'main'
})

const methodShow = ref([]);
const showMethod = (ind) => {
    if (!methodShow.value.includes(ind)) {
        methodShow.value.push(ind);
    } else {
        methodShow.value = methodShow.value.filter(el => el != ind)
    }
}
const selectDepositMethodChannel = inject('selectDepositMethodChannel');

/* provided by /pages/deposit.vue */
const page = inject('page')
const pageTitle = computed(() => {
    return page.value == 'main' || page.value == 'crypto' ? t('deposit') : page.value == 'promptpay' ? 'promptpay' : t(page.value)
})
const back = () => {
    if (page.value != 'main') page.value = 'main'
}

const methods = inject('methods')
const fiatMethods = computed(() => {
    return methods.value.filter(i => i.type != 'crypto' && i.type != 'crypto_manual') || []
})
const cryptoMethods = computed(() => {
    return methods.value
    // return methods.value.filter(i => i.type == 'crypto' || i.type == 'crypto_manual') || []
})
const displayMethods = computed(() => {
    return methods.value
    // if (selectedType.value == 0) {
    //     return fiatMethods.value
    // }
    // else if (selectedType.value == 1) {
    //     return cryptoMethods.value
    // }
})
provide('cryptoMethods',cryptoMethods)
const selectDepositMethod = inject('selectDepositMethod')
const gettingMethods = inject('gettingMethods')
const selectedMethodIndex = inject('selectedMethodIndex')

// const channels = inject('channels')
const submitHandler = inject('submitHandler')

const selectedChannelIndex = inject('selectedChannelIndex');
const selectChannel = (index) => {
    selectedChannelIndex.value = index
}
provide('selectChannel', selectChannel)

watch(selectedMethodIndex, (newM) => {
    selectedChannelIndex.value = -1
    setTimeout(() => {
        selectedChannelIndex.value = 0
    }, 150) // this will trigger first auto scroll ( selectedChannelIndex is being watched in MerchantDepositOnlineBanking and MerchanDeposittBankTransfer )
})

const emit = defineEmits(['back'])
const onSubmit = async (response) => {
    pageDirSelected.value = 1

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

//get balance
const currency = $getCurrency()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const processedBal = computed(() => {
    if (userStore.wallet) {
        return userStore.wallet.balance
    }
})

const processedLockedBal = computed(() => {
    if (dashboardStore.ready) {
        if (dashboardStore.data.verifyReward) {
            return parseFloat(dashboardStore.data.verifyReward.unlock_reward) || 0
        }
    }
    return 0
})

const { $api, $toast } = useNuxtApp()
const userBankList = ref([])
const getUserBankDetails = async() => {
    const res = await $api('user/get-user-bank-detail-new')
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    userBankList.value = res.data.bank_list;
}

onMounted(() => {
    getUserBankDetails();
})

onBeforeRouteLeave(()=>{
    mainStore.promoId = null;
})

const minDepositCum = computed(() => {
    let arrMinDeposit = []
    displayMethods.value.forEach(m => {
        m.list.forEach(ml => {
            if (m.type == 'bank_transfer' || m.type == 'gcash-manual' || m.type == 'crypto' || m.type == 'crypto_manual' || m.type == 'bank_express') {
                arrMinDeposit.push(minDepositCalc(ml.min_deposit))
            } else if (m.type != 'bank_transfer' && m.type != 'gcash-manual' && m.type != 'crypto' && m.type != 'crypto_manual' && m.type != 'bank_express') {
                arrMinDeposit.push(minDepositCalc(ml.list[0].min_deposit))
            }
        })
    });
    arrMinDeposit.sort((a,b) => {return a - b})
    return arrMinDeposit.length > 0 ? arrMinDeposit[0] : null
})
provide('minDepositCum', minDepositCum)


const minDepositGeneral = inject('minDepositGeneral');
const minDepositCalc = (payment_min) => {
    let minDep = 0;
    if (payment_min && Number(payment_min) > minDep) minDep = Number(payment_min)
    if (bonusObj.value.min_deposit && Number(bonusObj.value.min_deposit) > minDep) minDep = Number(bonusObj.value.min_deposit)
    if (minDepositGeneral.value && Number(minDepositGeneral.value) > minDep) minDep = Number(minDepositGeneral.value)
    return minDep
}
provide('minDepositCalc', minDepositCalc)
</script>

<style>
.dir-name {
    color: #000;
}

.dir-name.active {
    color: var(--secondary);
}

.dir-caret {
    color: var(--secondary);
}

.bonus-option {
    background: #fff;
}

.bonus-option .o-radio {
    width: 1.25em;
    height: 1.25em;
    background-color: var(--checbox-bg);
    border-radius: 5px;
    box-shadow: var(--o-shadow);
}

.bonus-option .o-radio.checked {
    background-color: var(--secondary);
}

.bonus-option .o-radio::after {
    content: "";
    background: none;
}

.bonus-option .o-radio.checked::after {
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="10" height="7.286" viewBox="0 0 10 7.286"><path d="M14.786,7.114a.69.69,0,0,0-1,0L8.429,12.471,6.214,10.257a.707.707,0,0,0-1,1l2.714,2.714a.69.69,0,0,0,1,0l5.857-5.857A.69.69,0,0,0,14.786,7.114Z" transform="translate(-5 -6.9)" fill="%23fff"/></svg>');
    background-repeat: no-repeat;
    background-position: center;
    transform: translate(0%, 0%) scale(1);
    background-size: 60%;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0px;
    left: 0px;
    border-radius: 0%;
}

.bonus-option.o-radio-wrapper.checked {
    box-shadow:inset 0px 0px 0px 1px var(--secondary);
}

.bonus-option.o-radio-wrapper .o-radio-label {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.bonus-detail {
    background: #FAFAFA;
}

.bonus-detail-line label {
    color: #5B5A5E;
}

.bonus-detail-line span {
    text-align: right;
}

.bonus-detail-more {
    color: #ffffff;
}

.bonus-detail-more .tooltip {
    color: #B7B4B4;
}

.isDesktop .bonus-detail-more:hover,
.isDesktop .bonus-detail-more:hover .tooltip {
    color: var(--primary);
}

.btn-bonus-continue {
    color: #fff;
    background: var(--bg-main);
}

.deposit_payment_method {
    color: #5B5A5E;
}

.deposit_select_bank_list_line {
    background: #404040;
}

.deposit_select_bank_list_tag {
    background: var(--bg-main);
}
</style>