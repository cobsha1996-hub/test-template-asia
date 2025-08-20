<template>
    <template v-if="!showQuickFinal">
        <div v-if="config.public?.IS_LITE_MODE" class="grid gap-6">
            <div>
                <MobileQuickNav @back="onBackLite" :title="mobileTitle">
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
            <FullnameCheckModal @status="handleAuthData" />
        </div>
        <div v-else class="md:grid xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <MobileQuickNav v-if="isMobile" @back="onBack" :title="mobileTitle">
                    <NuxtLink class="block quick-nav-deposit text-sm topbar_text_width" v-if="page == 'main'"
                        :to="`${localePath('/statement/deposit')}?fromDeposit=1`">{{ $t('deposit_records') }}</NuxtLink>
                    <button v-if="page == 'bank_transfer'" @click="showHelpModal = true" class="quick-nav-bank-transfer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                            <path d="M15.2,15.2H12.8V8h2.4m0,12H12.8V17.6h2.4M14,2A12,12,0,1,0,26,14,12,12,0,0,0,14,2Z"
                                transform="translate(-2 -2)" fill="currentColor" />
                        </svg>
                    </button>
                </MobileQuickNav>
                <div v-if="isMobile && !['mr8','fastpokies','powerlah','pokiesroad'].includes(config.public.MERCHANT)" class="bg-m-tab grid grid-cols-2 text-center">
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
            <FullnameCheckModal @status="handleAuthData" />
        </div>
        <Modal :show="showAuthModal">
            <button class="absolute top-3 right-3" @click="showAuthModal = false">
                <svg xmlns="http://www.w3.org/2000/svg" width="14.269" height="14.269" viewBox="0 0 14.269 14.269">
                    <g transform="translate(7.135 -4.306) rotate(45)">
                        <path d="M0,0H16.179" transform="translate(0 8.09)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                        <path d="M0,0H16.179" transform="translate(8.09 0) rotate(90)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                    </g>
                </svg>
            </button>
            <div>
                <div class="pt-5 text-center">
                    <img class="w-[50px] mb-[5px] mx-auto" alt="logo" :src="$pub('/img/icons/success-register.png')" />
                    <div class="font-semibold pt-3">{{ $t('dont_forget_to_save_username_n_password') }}</div>
                </div>
                <div class="mt-[30px]">
                    <div ref="successQuickShot" class="rounded-[5px] w-full py-4 px-4 border">
                        <div class="grid grid-cols-[130px_1fr] w-full relative border-b border-line pb-4">
                            <div>{{ $t('username') }}</div>
                            <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-1"></div>
                            <div class="flex justify-between items-center">
                                <div class="text-text-base font-semibold text-sm">{{ form?.username || '-' }}</div>
                                <div>
                                    <LiteCopyButton :copyText="form?.username" slotClass="text-text-base font-semibold"></LiteCopyButton>
                                </div>
                            </div>
                        </div>
                        <div class="grid grid-cols-[130px_1fr] w-full relative border-b border-line py-4">
                            <div>{{ $t('password') }}</div>
                            <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-[50%] translate-y-[-50%]"></div>
                            <div class="flex justify-between items-center">
                                <div class="text-text-base font-semibold text-sm">{{ form?.password || '-' }}</div>
                                <div>
                                    <LiteCopyButton :copyText="form?.password" slotClass="text-text-base font-semibold"></LiteCopyButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="py-5">
                    <button @click="showQuickFinal = true" class="btn uppercase !bg-content-light font-semibold !flex !justify-between items-center save-usr-pass-btn">
                        <div></div>
                        <div>{{ $t('save_username_n_password') }}</div>
                        <svg class="o-arrow -rotate-90" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                            viewBox="0 0 12.121 7.121">
                            <g transform="translate(-153.9 -3.939)">
                                <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                    stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                    stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                            </g>
                        </svg>
                    </button>
                </div>
            </div>
        </Modal>
    </template>
    <template v-else>
        <div class="p-3 flex justify-between items-center">
                <button @click="showQuickFinal = false" class="mr-2 uppercase flex justify-center items-center gap-3">
                <svg class="o-arrow rotate-90" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                    viewBox="0 0 12.121 7.121">
                    <g transform="translate(-153.9 -3.939)">
                        <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                            stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                        <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                            stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                    </g>
                </svg>
                {{ $t('save_username_n_password') }}
            </button>
        </div>
        <div class="px-3 mb-[30px] relative">
            <!-- for screen shot to work it has to be rendered in the DOM -->
            <div ref="successQuickShot" class="rounded-[5px] w-full absolute z-[-1] mt-5 py-4 px-4 border space-y-4">
                <div class="flex w-full relative justify-start gap-20">
                <div>{{ $t('username') }}</div>
                    <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-1"></div>
                    <div class="flex justify-start gap-3 items-center">
                        <LiteCopyButton :copyText="form.username" show-slot-only slotClass="text-text-base">
                            {{ form.username || '-' }}
                        </LiteCopyButton>
                    </div>
                </div>
                <hr />
                <div class="flex w-full relative justify-start gap-20">
                    <div>{{ $t('password') }}</div>
                    <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-[50%] translate-y-[-50%]"></div>
                    <div class="flex justify-start gap-3 items-center">
                        <LiteCopyButton :copyText="form.password" show-slot-only slotClass="text-text-base">
                            {{ form.password || '-' }}
                        </LiteCopyButton>
                    </div>
                </div>
            </div>
            <div class="capitalize">
                <button @click="saveAsPicture" class="w-full border-b capitalize py-3.5  flex justify-start items-center gap-4">
                    <img class="w-[18px]" :src="$pub('/img/icons/save.svg')" alt="">
                    <div>{{ $t('save_as_picture') }}</div>
                </button>
                <button @click="saveAsFile" class="w-full border-b capitalize py-3.5 flex justify-start items-center gap-4">
                    <img class="w-[18px]" :src="$pub('/img/icons/save.svg')" alt="">
                    <div>{{ $t('save_to_file') }}</div>
                </button>
                <button @click="emailModal = true" class="w-full border-b capitalize py-3.5 flex justify-start items-center gap-4">
                    <img class="w-[18px]" :src="$pub('/img/icons/sent_to_mail.svg')" alt="">
                    <div>{{ $t('send_to_email') }}</div>
                </button>
                <button class="w-full border-b capitalize py-3.5  flex justify-start items-center gap-4">
                    <LiteCopyButton :copy-text="`${form.username} ${form.password}`" slotClass="text-text-base font-medium pl-2" reverse>
                        {{$t('copy')}}
                    </LiteCopyButton>
                </button>
            </div>
        </div>
        <Modal :show="emailModal">
            <button class="absolute top-3 right-3" @click="emailModal = false">
                <svg xmlns="http://www.w3.org/2000/svg" width="14.269" height="14.269" viewBox="0 0 14.269 14.269">
                    <g transform="translate(7.135 -4.306) rotate(45)">
                        <path d="M0,0H16.179" transform="translate(0 8.09)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                        <path d="M0,0H16.179" transform="translate(8.09 0) rotate(90)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                    </g>
                </svg>
            </button>
            <DForm @submit="sendToEmail" v-if="emailModal">
                <div class="py-5" v-if="mailStep == 1">
                    <div class="flex flex-col w-full gap-3">
                        <div class="mb-2 font-semibold text-lg text-center">{{ $t('enter_your_email') }}</div>
                        <div>
                            <input type="text" :placeholder="$t('enter_your_email')" class="o-input auth-input !py-[12px]" v-model="form.email" />
                            <DError v-model="form.email" required validemail />
                        </div>
                    </div>
                    <div class="mt-3 relative">
                        <button :disabled="sendingEmail" class="btn btn-primary w-full uppercase">{{ $t('send') }}</button>
                        <Spinner v-if="sendingEmail" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                    </div>
                </div>
                <div v-if="mailStep == 2">
                    <div class="flex flex-col w-full gap-3">
                        <img class="w-[50px] mb-[5px] mx-auto" alt="logo" :src="$pub('/img/icons/success-register.png')" />
                        <div class="mb-2 font-semibold text-xl text-primary text-center">{{ $t('send_email_success') }}!</div>
                    </div>
                    <div class="mt-3">
                        <button type="button" @click="emailModal = false" class="btn btn-primary w-full uppercase">{{ $t('okay') }}</button>
                    </div>
                </div>
            </DForm>
        </Modal>
    </template>
</template>

<script setup>
const config = useRuntimeConfig()
const {takeScreenShot} = useScreenShot()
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
        router.replace(localePath('/'))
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

const showSuccessDeposit = ref(false)
const showFailedDeposit = ref(false)
const failedMessage = ref('')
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
    }
    else {
        showFailedDeposit.value = true
        failedMessage.value = result.msg
    }
}
provide('submitHandler', submitHandler)

const successQuickShot = ref()
const form = ref({})
const showAuthModal = ref(false)
const showQuickFinal = ref(false)
const emailModal = ref(false)

const handleAuthData = async () => {
    const res = await $api('user/get-username-pwd')
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    form.value = res.data
    showAuthModal.value = true
}


const saveAsFile = () => {
    const textContent = `USERNAME: ${form.value.username}\nPASSWORD: ${form.value.password}`;
    const blob = new Blob([textContent], { type: 'text/plain' });
    const link = document.createElement('a');
    link.download = `${form.value.username}-${new Date().getTime()}.txt`;
    link.href = URL.createObjectURL(blob);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

const saveAsPicture = async () => {
    const img = await takeScreenShot(successQuickShot.value)
    
    const link = document.createElement('a');
    link.href = img;
    link.download = `screenshot-${form.value.username}-${new Date().getTime()}.png`;
    nextTick(() => {
        link.click();
    })
}

const sendingEmail = ref(false)
const mailStep = ref(1)
const sendToEmail = async (e) => {
    if (!e.isValid) return
    // pending API
    sendingEmail.value = true
    const res = await $api('user/send-email', {
        email: form.value.email,
        title: t('share_username_n_password'),
        content: `${t('username')}: ${form.value.username} ${t('password')}: ${form.value.password}`
    })
    sendingEmail.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    mailStep.value = 2
}

watch(()=> emailModal.value, (v) => {
    if (!v) {
        mailStep.value = 1
    }
})

// onMounted(() => {
//     document.body.style.overflow = 'hidden';
// });

// onBeforeUnmount(() => {
//     document.body.style.overflow = '';
// });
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