<template>
    <div v-if="config.public?.IS_LITE_MODE" class="grid gap-6">
        <div>
            <MobileQuickNav @back="onBackLite" :title="mobileTitle">
                <NuxtLink class="block quick-nav-deposit text-sm topbar_text_width" v-if="page == 'main'" :to="`${localePath('/statement/deposit')}?fromDeposit=1`">{{ $t('deposit_records') }}</NuxtLink>
                <button v-if="page == 'bank_transfer'" @click="showHelpModal = true" class="quick-nav-bank-transfer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                        <path d="M15.2,15.2H12.8V8h2.4m0,12H12.8V17.6h2.4M14,2A12,12,0,1,0,26,14,12,12,0,0,0,14,2Z"
                            transform="translate(-2 -2)" fill="currentColor" />
                    </svg>
                </button>
            </MobileQuickNav>
            <div class="bg-m-tab grid grid-cols-2 text-center">
                <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_18'">{{ $t('deposit') }}</NuxtLink>
                <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}
                </NuxtLink>
            </div>
            <MerchantDepositMain v-if="!methodsApiError" @back="page = 'main'" />
            <div v-if="methodsApiError && !gettingMethods" class="text-sm py-4">
                <div class="text-center text-text-light">{{ $t('retry_api_text') }}</div>
                <button @click="retry" style="min-width: 100px;" class="mx-auto btn outline-primary !block mt-4">{{
                    $t('retry') }}</button>
            </div>
        </div>
        <StatusModal :cta="$t('okay')" :show="showSuccessDeposit" @close="showSuccessDeposit = false">
            <div>{{ $t(successMessage) }}</div>
        </StatusModal>
        <StatusModal :success="false" :cta="$t('try_again')" :show="showFailedDeposit" @close="showFailedDeposit = false">
            <div>{{ $t('deposit_failed') }}</div>
            <div class="mt-4">
                <div>{{ failedMessage }}</div>
            </div>
        </StatusModal>
        <Modal :show="showHelpModal" clickClose>
            <div class="flex justify-end">
                <button @click="showHelpModal = false"><img src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4"></button>
            </div>
            <div class="px-6 pt-6 text-sm">
                <ol class="list-decimal">
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_1') }}</li>
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_2') }}</li>
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_3') }}</li>
                    <li class="pl-1">{{ $t('bank_transfer_info_4') }}</li>
                </ol>
                <button @click="showHelpModal = false" class="btn main !block !py-3 mt-6 mx-auto min-w-[170px]">{{
                    $t('okay')
                }}</button>
            </div>
        </Modal>
        <FullnameCheckModal />
    </div>
    <div v-else class="md:grid xl:grid-cols-5 gap-6">
        <div class="xl:col-span-3">
            <MobileQuickNav v-if="isMobile" @back="onBack" :title="mobileTitle">
                <button v-if="page == 'bank_transfer'" @click="showHelpModal = true" class="quick-nav-bank-transfer btn-size-32">
                    <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-info"></Icon>
                    <svg v-else-if="[1].includes(config.public?.TMPL_TYPE)" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path d="M15.2,15.2H12.8V8h2.4m0,12H12.8V17.6h2.4M14,2A12,12,0,1,0,26,14,12,12,0,0,0,14,2Z"
                            transform="translate(-2 -2)" fill="currentColor" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                        <path d="M15.2,15.2H12.8V8h2.4m0,12H12.8V17.6h2.4M14,2A12,12,0,1,0,26,14,12,12,0,0,0,14,2Z"
                            transform="translate(-2 -2)" fill="currentColor" />
                    </svg>
                </button>
            </MobileQuickNav>
            <div>
                <div v-if="isMobile && !['mr8','fastpokies','powerlah','pokiesroad'].includes(config.public.MERCHANT) && ![1].includes(config.public?.TMPL_TYPE)" class="bg-m-tab grid grid-cols-2 text-center">
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/deposit')" v-track="'deposit_btn_18'">{{ $t('deposit') }}</NuxtLink>
                    <NuxtLink class="tab-link line text-sm py-2" :to="localePath('/withdrawal')">{{ $t('withdrawal') }}
                    </NuxtLink>
                </div>
            </div>
            <MerchantDepositMain v-if="!methodsApiError" @back="page = 'main'" />
            <div v-if="methodsApiError && !gettingMethods" class="text-sm py-4">
                <div class="text-center text-text-light">{{ $t('retry_api_text') }}</div>
                <button @click="retry" style="min-width: 100px;" class="mx-auto btn outline-primary !block mt-4">{{
                    $t('retry') }}</button>
            </div>
        </div>
        <div v-if="!isMobile" class="xl:col-span-2">
            <PromotionList />
        </div>
        <StatusModal :cta="$t('okay')" :show="showSuccessDeposit" @close="showSuccessDeposit = false">
            <div>{{ $t(successMessage) }}</div>
        </StatusModal>
        <StatusModal :success="false" :cta="$t('try_again')" :show="showFailedDeposit" @close="showFailedDeposit = false">
            <div>{{ $t('deposit_failed') }}</div>
            <div class="mt-4">
                <div>{{ failedMessage }}</div>
                <!-- <div>{{ $t('online_payment_failed') }}</div>
                <div>{{ $t('please_try_again_later') }}</div> -->
            </div>
        </StatusModal>
        <Modal :show="showHelpModal" clickClose>
            <div class="flex justify-end">
                <button @click="showHelpModal = false" class="btn-size-32"><Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close"></Icon><img v-else src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4"></button>
            </div>
            <div class="px-6 pt-6 text-sm">
                <ol class="list-decimal">
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_1') }}</li>
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_2') }}</li>
                    <li class="mb-2 pl-1">{{ $t('bank_transfer_info_3') }}</li>
                    <li class="pl-1">{{ $t('bank_transfer_info_4') }}</li>
                </ol>
                <button @click="showHelpModal = false" class="btn main !block !py-3 mt-6 mx-auto min-w-[170px]">{{
                    $t('okay')
                }}</button>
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
const dashboardStore = useDashboardStore()
const mobileTitle = computed(() => {
    return page.value == 'main' ? t('deposit') : page.value == 'promptpay' ? 'promptpay' : page.value == 'bank_transfer' ? (['8mbets','mamubaji','majubaji'].includes(config.public.MERCHANT) ? t('mobile_banking') : t('bank_transfer')) : t(page.value)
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

const previousPage = ref("");
const onBackLite = () => {
    if (previousPage.value == 'withdrawal') {
        router.replace(localePath('/account'))
    } else {
        router.back()
    }
}

onMounted(() => {
    if (window.history.state.back) {
        if (window.history.state.back == localePath('/withdrawal')) {
            previousPage.value = 'withdrawal'
        }
    }
})

const showHelpModal = ref(false)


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
const methods = ref([]) // store methods by their category, for MerchantDepositMain type 1
provide('methods', methods)
const settings = ref({})
provide('settings', settings)

const channelNames = ref({})
provide('channelNames', channelNames)

const presetAmountsApi = ref([])
provide('presetAmountsApi', presetAmountsApi)

const getDepositMethods = async () => {
    const res = await $api('deposit/get-merchant-bank-list')
    gettingMethods.value = false
    if (!res.status && !res.success) {
        methodsApiError.value = true
        $toast(false, res.msg)
        return
    }
    methodsApiError.value = false
    depositCurrency.value = res.data.currency
    minDeposit.value = `${res.data.currency} ${$fn(res.data.settings.minimum_deposit, 2)}`
    maxDeposit.value = `${res.data.currency} ${$fn(res.data.settings.maximum_deposit, 2)}`
    settings.value = res.data?.settings;
    channelNames.value = res.data.channel_name || {}
    if(res.data.preset_amount && [1].includes(config.public?.TMPL_TYPE)){
        presetAmountsApi.value = res.data.preset_amount
    }

    methods.value = []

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

    // compile available deposit methods from back-end response.
    if (config.public.MERCHANT == 'mmyg77') {
        if (methodKeys.includes('ewallet-manual')) {
            let bankDisp = res.data.sequence.filter(i => i.code == 'ewallet-manual')?.[0].display_name
            let bankImg = res.data.sequence.filter(i => i.code == 'ewallet-manual')?.[0].icon_path

            methods.value.push({
                type: 'bank_transfer',
                list: res.data.method['bank_transfer'] ? [...res.data.method['bank_transfer'], ...res.data.method['ewallet-manual']] : res.data.method['ewallet-manual'],
                bank_display: bankDisp ? bankDisp : ['8mbets','mamubaji','majubaji'].includes(config.public.MERCHANT) ? t('mobile_banking') : t('bank_transfer'),
                bank_image: bankImg ? bankImg : 'bank_transfer.png'
            })
            methodKeys = methodKeys.filter((e) => e != 'bank_transfer' && e != 'ewallet-manual')
        }
    }

    methodKeys.forEach(key => {
        let bankDisp = res.data.sequence ? res.data.sequence.filter(i => i.code == key)[0]?.display_name : null
        let bankImg = res.data.sequence ? res.data.sequence.filter(i => i.code == key)[0]?.icon_path : null

        let method = {
            type: key,
            list: res.data.method[key],
            bank_display: '',
            bank_image: ''
        }

        if (key == 'bank_transfer') {
            method.bank_display = ['8mbets','mamubaji','majubaji'].includes(config.public.MERCHANT) ? t('mobile_banking') : t('bank_transfer')
            method.bank_image = 'bank_transfer.png'
            method.processing_fee_percent = 10.2
            method.processing_fee_amount = 10
        }
        else {
            if (key == 'online_payment') {
                method.bank_display = t('online_banking'),
                method.bank_image = 'online_payment.png'
            }
            else if (key == 'qr_pay') {
                method.bank_display = t('qr_pay'),
                method.bank_image = 'qr_pay.png'
            }
            else if (key == 'qr_code') {
                method.bank_image = 'qr_pay.png'
                method.bank_display = 'QR Code'
            }
            else if (key == 'crypto') {
                method.bank_display = t('crypto'),
                method.bank_image = 'crypto.png'
            }
            else if (key == 'e_wallet') {
                method.bank_display = t('e_wallet'),
                method.bank_image = `${key}.png`
            }
            else if (key == 'fpay-crypto') {
                method.bank_display = t('fpay_crypto'),
                method.bank_image = `${key}.png`
            }
            else if (key == 'bank_express') {
                method.bank_display = t('express_deposit'),
                method.bank_image = `${key}.png`
            }
            else if (key == 'telco') {
                method.bank_display = t('telco'),
                method.bank_image = `${key}.png`
            }
            else if (key == 'ewallet-manual') {
                if (['jw8','champ191'].includes(config.public.MERCHANT) && res.data.currency == 'IDR') {
                    method.bank_display = 'Ewallet (Manual)'
                }else {
                    method.bank_display = t('ewallet_manual')
                }
                method.bank_image = `${key}.png`
            }
            else if (key == 'crypto_manual') {
                method.bank_display = t('crypto_manual')
                method.bank_image = `${key}.png`
            }
            else if (key == 'promptpay') {
                method.bank_display = t('promptpay')
                method.bank_image = `${key}.png`
            }
            else if (key == 'phonecard') {
                method.bank_display = t('phonecard')
                method.bank_image = `${key}.png`
            }
            else if (key == 'Duitnow') {
                method.bank_display = key,
                method.bank_image = `duitnow.png`
            }
            else if (key == 'Duitnow / TNG') {
                method.bank_display = key;
                method.bank_image = `duitnow.png`;
            }
            else if (key == 'FPX') {
                method.bank_display = key;
                method.bank_image = 'fpx.png';
            }
            else {
                method.bank_display = key,
                method.bank_image = `${key}.png`
            }
        }

        if (bankDisp) {
            method.bank_display = bankDisp
        }

        if (bankImg) {
            method.bank_image = `${config.public.PUBLIC_FE_BUCKET}${bankImg}`
        }


        methods.value.push(method)
    })

    if (methods.value.length > 0){
        isFirstCall.value = true;
        selectDepositMethod(methods.value[0], 0)
    }
}

onMounted(() => {
    getDepositMethods()
})

const retry = () => {
    gettingMethods.value = true
    getDepositMethods()
}

const selectedMethodIndex = ref()
provide('selectedMethodIndex', selectedMethodIndex)

const isFirstCall = ref(false)
provide('isFirstCall', isFirstCall)

const channels = ref([])
provide('channels', channels)
const selectDepositMethod = (method, index) => {
    if (method.type == 'bank_express' && page.value != 'bank_express') {
        getDepositLog();
    }
    selectedMethodIndex.value = index
    channels.value = method.list
    page.value = method.type
    setTimeout(() => {
        isFirstCall.value = false;
    }, 200);
}
provide('selectDepositMethod', selectDepositMethod)

const getDepositLog = async () => {
    const res = await $api('deposit/get-express-deposit-log')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
}

const successMessage = ref('deposit_successful_msg')
const isBankTransfer = computed(() => {
    if (page.value == 'bank_transfer') {
        return true
    }
    return false
})
const submitHandler = (result) => {
    if (result.status) {
        showSuccessDeposit.value = true
        if(isBankTransfer.value) {
            successMessage.value = 'deposit_successful_msg'
        }else{
            successMessage.value = result.rapid_auto ? 'submit_successfully' : 'deposit_successful'
        }
        page.value = 'main'
        selectDepositMethod(methods.value[0], 0)
    }
    else {
        showFailedDeposit.value = true
        failedMessage.value = result.msg
    }
}
provide('submitHandler', submitHandler)

const showSuccessDeposit = ref(false)
const showFailedDeposit = ref(false)
const failedMessage = ref('')
</script>

<style scoped>
.topbar_text_width {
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