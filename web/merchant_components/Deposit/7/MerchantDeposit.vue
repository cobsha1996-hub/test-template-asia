<template>
    <div v-if="config.public?.IS_LITE_MODE" class="grid gap-6">
        <div>
            <MobileQuickNav v-if="isMobile" @back="onBack" :title="`${'deposit'}`">
                <button @click="showHelpModal = true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                        <path d="M15.2,15.2H12.8V8h2.4m0,12H12.8V17.6h2.4M14,2A12,12,0,1,0,26,14,12,12,0,0,0,14,2Z" transform="translate(-2 -2)" fill="#B7B4B4"/>
                    </svg>
                </button>
            </MobileQuickNav>
            <div v-if="isMobile && ['joybaji9'].includes(config.public.MERCHANT)" :class="`${dashboardStore?.data?.verified?.mobile_verified ? 'mb-2' : ''}`" class="bg-m-tab mx-1 mt-2 grid grid-cols-2 text-center">
                <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_18'">{{ $t('deposit') }}</NuxtLink>
                <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}
                </NuxtLink>
            </div>
            
            <MerchantDepositMain v-if="!methodsApiError" @back="page = 'main'" />
            <div v-if="methodsApiError && !gettingMethods" class="text-sm py-4">
                <div class="text-center text-text-light">{{ $t('retry_api_text') }}</div>
                <button @click="retry" style="min-width: 100px;" class="mx-auto btn outline-primary !block mt-4">{{ $t('retry') }}</button>
            </div>

            <Modal :show="showHelpModal" clickClose>
                <div class="flex justify-end">
                    <button @click="showHelpModal=false"><img src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4"></button>
                </div>
                <div class="text-center font-semibold">{{ $t('deposit_info') }}</div>
                <div class="px-6 pt-6 text-sm">
                    <ol class="list-decimal pb-4">
                        <li class="mb-2 pl-1">{{ $t('bank_transfer_info_1') }}</li>
                        <li class="mb-2 pl-1">{{ $t('bank_transfer_info_2') }}</li>
                        <li class="mb-2 pl-1">{{ $t('bank_transfer_info_3') }}</li>
                        <li class="pl-1">{{ $t('bank_transfer_info_4') }}</li>
                    </ol>
                    <button @click="showHelpModal=false" class="btn main !block !py-3 mt-6 mx-auto min-w-[170px]">{{ $t('okay') }}</button>
                </div>
            </Modal>
            <FullnameCheckModal />
        </div>
    </div>
    <div v-else class="md:grid xl:grid-cols-5 gap-6">
        <div class="xl:col-span-3">
            <MobileQuickNav v-if="isMobile" @back="onBack" :title="`${'deposit'}`">
                <button @click="showHelpModal = true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                        <path d="M15.2,15.2H12.8V8h2.4m0,12H12.8V17.6h2.4M14,2A12,12,0,1,0,26,14,12,12,0,0,0,14,2Z" transform="translate(-2 -2)" fill="#B7B4B4"/>
                    </svg>
                </button>
            </MobileQuickNav>
            <div v-if="isMobile && ['joybaji9'].includes(config.public.MERCHANT)" :class="`${dashboardStore?.data?.verified?.mobile_verified ? 'mb-2' : ''}`" class="bg-m-tab mx-1 mt-2 grid grid-cols-2 text-center">
                <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_18'">{{ $t('deposit') }}</NuxtLink>
                <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}
                </NuxtLink>
            </div>
            
            <MerchantDepositMain v-if="!methodsApiError" @back="page = 'main'" />
            <div v-if="methodsApiError && !gettingMethods" class="text-sm py-4">
                <div class="text-center text-text-light">{{ $t('retry_api_text') }}</div>
                <button @click="retry" style="min-width: 100px;" class="mx-auto btn outline-primary !block mt-4">{{ $t('retry') }}</button>
            </div>
        </div>
        <div v-if="!isMobile" class="xl:col-span-2">
            <PromotionList />
        </div>
        <Modal :show="showHelpModal" clickClose>
            <div class="flex justify-end">
                <button @click="showHelpModal=false"><img src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4"></button>
            </div>
            <div class="text-center font-semibold">{{ $t('deposit_info') }}</div>
            <div class="px-6 pt-6 text-sm">
                <ol class="list-decimal pb-4">
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_1') }}</li>
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_2') }}</li>
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_3') }}</li>
                    <li class="pl-1">{{ $t('bank_transfer_info_4') }}</li>
                </ol>
                <button @click="showHelpModal=false" class="btn main !block !py-3 mt-6 mx-auto min-w-[170px]">{{ $t('okay') }}</button>
            </div>
        </Modal>
        <FullnameCheckModal />
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $fn } = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const mainStore = useMainStore()
const dashboardStore = useDashboardStore()

const mobileTitle = computed(() => {
    return page.value == 'main' ? t('deposit') : page.value == 'promptpay' ? 'promptpay' : t(page.value)
})

const pageDirSelected = ref(1)
provide('pageDirSelected', pageDirSelected)

const router = useRouter()
const localePath = useLocalePath()
const onBack = () => {
    if (pageDirSelected.value == 1) {
        if (page.value == 'main') {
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
        else {
            page.value = 'main'
        }
    } else {
        // pageDirSelected.value = pageDirSelected.value - 1
        router.replace(localePath('/'))
    }
}

watch(pageDirSelected, () => {
    scrollTop()
})

const scrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
}


const showHelpModal = ref(false)
provide('showHelpModal', showHelpModal)


const page = ref('main')
provide('page', page)

const gettingMethods = ref(true)
provide('gettingMethods', gettingMethods)
const methodsApiError = ref(false)
provide('methodsApiError', methodsApiError)
const depositCurrency = ref('')
provide('currency', depositCurrency)
const minDeposit = ref('')
provide('minDeposit', minDeposit)
const maxDeposit = ref('')
provide('maxDeposit', maxDeposit)
const minDepositGeneral = ref('')
provide('minDepositGeneral', minDepositGeneral)
const maxDepositGeneral = ref('')
provide('maxDepositGeneral', maxDepositGeneral)
const methods = ref([]) // store methods by their category, for MerchantDepositMain type 1
provide('methods', methods)
const settings = ref({})
provide('settings', settings)


const userStore = useUserStore()

const gettingDepositBonus = ref(true)
const bonusApiError = ref(false)
const bonusOption = ref([{ promotion_id: '', title: t('no_bonus') }])
provide('bonusOption', bonusOption)
const bonusSelected = ref('')
provide('bonusSelected', bonusSelected)
const bonusObj = computed(() => {
    return bonusSelected.value ? bonusOption.value.find((e) => e.promotion_id == bonusSelected.value) : {}
})
provide('bonusObj', bonusObj)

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
    bonusApiError.value = false
    let newBonusOption = res?.data?.promotion?.filter((e) => e.eligible_status === 'eligible') || [];
    if (mainStore?.promoId) {
        const promoIds = newBonusOption.map((g) => g.promotion_id);
        bonusSelected.value = promoIds.includes(mainStore?.promoId) ? mainStore?.promoId : '';
        if (promoIds.includes(mainStore?.promoId)) {
            pageDirSelected.value = 2
        }
    }

    // let newBonusOption = res.data.promotion
    // if (newBonusOption.length) {
    //     newBonusOption.sort((a, b) => {
    //         const titleA = a.title.toUpperCase();
    //         const titleB = b.title.toUpperCase();
    //         if (titleA < titleB) {
    //             return -1;
    //         }
    //         if (titleA > titleB) {
    //             return 1;
    //         }
    //         return 0;
    //     });
    // }
    bonusOption.value.push(...newBonusOption)
}



const getDepositMethods = async () => {
    const res = await $api('deposit/get-merchant-bank-list')
    gettingMethods.value = false
    if (!res.status) {
        methodsApiError.value = true
        $toast(false, res.msg)
        return
    }
    methodsApiError.value = false
    depositCurrency.value = res.data.currency
    minDeposit.value = `${res.data.currency} ${$fn(res.data.settings.minimum_deposit, 2)}`
    maxDeposit.value = `${res.data.currency} ${$fn(res.data.settings.maximum_deposit, 2)}`
    minDepositGeneral.value = res.data.settings.minimum_deposit
    maxDepositGeneral.value = res.data.settings.maximum_deposit
    methods.value = []
    settings.value = res.data?.settings;
    
    // sort priority
    let methodKeys = []
    if (res.data.sequence) {
        for (let i = 0; i < res.data.sequence.length; i++) {
            if (res.data.method[res.data.sequence[i].code]) {
                methodKeys.push(res.data.sequence[i].code)
            }
        }
    }
    else {
        methodKeys = Object.keys(res.data.method)
    }

    // for (let k in res.data.method) {
    //     if (methodKeys.indexOf(k) < 0) {
    //         methodKeys.push(k)
    //     }
    // }

    // compile available deposit methods from back-end response.
    methodKeys.forEach(key => {
        if (key == 'bank_transfer') {
            methods.value.push({
                type: key,
                list: res.data.method[key],
                bank_display: t('bank_transfer'),
                bank_image: 'bank_transfer.png'
            })
        }
        else {
            if (key == 'crypto_manual') {
                methods.value.push({
                    type: key,
                    list: res.data.method[key],
                    bank_display: t('crypto'),
                    bank_image: 'crypto.png'
                })
            } 
            else if (key == 'online_payment') {
                methods.value.push({
                    type: key,
                    list: res.data.method[key],
                    bank_display: t('online_banking'),
                    bank_image: 'online_payment.png'
                })
            }
            else if (key == 'qr_pay') {
                methods.value.push({
                    type: key,
                    list: res.data.method[key],
                    bank_display: t('qr_pay'),
                    bank_image: 'qr_pay.png'
                })
            }
            else if (key == 'phonecard') {
                methods.value.push({
                    type: key,
                    list: res.data.method[key],
                    bank_display: t('phonecard'),
                    bank_image: 'phonecard.png'
                })
            }
            else if (key == 'bank_express') {
                methods.value.push({
                    type: key,
                    list: res.data.method[key],
                    bank_display: t('bank_express'),
                    bank_image: `${key}.png`
                })
            }
            else {
                methods.value.push({
                    type: key,
                    list: res.data.method[key],
                    bank_display: key,
                    bank_image: `${key}.png`
                })
            }
        } 
    })
}

onMounted(() => {
    getDepositBonus()
    getDepositMethods()
})

const retry = () => {
    gettingMethods.value = true
    getDepositMethods()
}

const selectedMethodIndex = ref()
provide('selectedMethodIndex', selectedMethodIndex)
const channels = ref([])
provide('channels', channels)
const selectDepositMethod = (method, index) => {
    selectedMethodIndex.value = index
    channels.value = method.list
    page.value = method.type
}
provide('selectDepositMethod', selectDepositMethod)
const submitHandler = (result) => {
    if (result.status) {
        mainStore.showSuccessDeposit = true
        // page.value = 'main'
        router.replace(localePath('/'))
    } else {
        mainStore.showFailedDeposit = true
        mainStore.showFailedDepositMsg = result.msg
    }

}
const selectedChannelIndex = ref(-1);
provide('selectedChannelIndex', selectedChannelIndex);
const selectDepositMethodChannel = (method, index, channelIndex) => {
    selectedMethodIndex.value = index
    channels.value = [ method.list[channelIndex] ]
    page.value = method.type
}
provide('selectDepositMethodChannel', selectDepositMethodChannel)
provide('submitHandler', submitHandler)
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