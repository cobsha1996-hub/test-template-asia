<template>
    <div>
        <div v-if="authPage">
            <div class="reg-log-modal page md:w-[530px] md:m-auto px-3.5 pt-[35px] pb-8">
                <div v-if="!mainStore.isLangModal" class="absolute right-4 top-5">
                    <button v-if="step != 1" @click="closeRegModal"><i class="icon-close md:text-xl icon-c-grey grid"></i></button>
                </div>
                <template v-if="!mainStore.isLangModal">
                    <div class="signup-page-auth auth-logo-set mx-auto relative mt-6 mb-11">
                        <div v-if="!dashboardStore.ready"
                            class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size">
                        </div>
                        <div v-else class="auth-logo"></div>
                    </div>
                </template>
                <template v-if="mainStore.isLangModal">
                    <button class="absolute top-5 z-[10] right-5" @click="mainStore.isLangModal = false"><i class="icon-close md:text-xl icon-c-grey"></i></button>
                </template>
                <div class="auth_modal_bg">
                    <div v-if="step == 1 && !mainStore.isLangModal"
                        class="auth_modal-btn-bg relative rounded-[5px] p-1.5 grid grid-cols-2 mb-9">
                        <NuxtLink :to="localePath('/login')"
                            class="auth-modal-btn inline-block w-full text-center p-2 rounded-[5px]">
                            <div class="auth-modal-text text-sm">{{ $t('login') }}</div>
                        </NuxtLink>
                        <NuxtLink :to="localePath('/register')"
                            class="auth-modal-btn inline-block w-full text-center p-2 rounded-[5px]">
                            <div class="relative inline-block">
                                <div class="auth-modal-text text-sm">{{ $t('sign_up') }}</div>
                                <div
                                    class="auth-option-btn-text !font-medium overflow-hidden slash-anima wavy-anima absolute -top-2 -right-[100%] text-[10px]">
                                    <span v-for="(l, i) in waveText" :style="`--i: ${i}; --b: ${waveText.length};`"
                                        :data-letter="l" :key="i">
                                        {{ l == ' ' ? '&nbsp' : l }}
                                    </span>
                                </div>
                            </div>
                        </NuxtLink>
                    </div>
                    <div id="registerPage"></div>
                </div>
            </div>
            <p v-if="!mainStore.isLangModal" class="text-sm fixed bottom-5 left-1/2 -translate-x-1/2">{{
                $t('standard_genuine_website') }}</p>
        </div>
        <div v-else id="registerModal"></div>
        <ClientOnly>
            <Teleport :to="authPage ? '#registerPage' : '#registerModal'">
                <div class="">
                    <template v-if="!authPage && !mainStore.isForgot && !mainStore.isLangModal">
                        <div class="signup-page-auth auth-logo-set mx-auto relative mt-5 mb-11">
                            <div v-if="!dashboardStore.ready" @click="redirectHome" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size cursor-pointer"></div>
                            <div v-else @click="redirectHome" class="auth-logo cursor-pointer"></div>
                        </div>
                    </template>
                    <template v-if="step == 1">
                        <template v-if="!mainStore.isLangModal">
                            <div v-if="!authPage"
                                class="auth_modal-btn-bg relative rounded-[5px] p-1.5 grid grid-cols-2 mb-5">
                                <button @click="mainStore.loginModal = true" type="button" class="auth-modal-btn p-2"
                                    :class="`${mainStore.loginModal ? 'rounded-[5px] font-bold active' : ''}`">
                                    <div class="auth-modal-text text-sm">{{ $t('login') }}</div>
                                </button>
                                <button @click="mainStore.regModal = true" type="button" class="auth-modal-btn p-2"
                                    :class="`${mainStore.regModal ? 'rounded-[5px] font-bold active' : ''}`">
                                    <div class="relative inline-block">
                                        <div class="auth-modal-text text-sm">{{ $t('sign_up') }}</div>
                                        <div class="auth-option-btn-text !font-medium overflow-hidden slash-anima wavy-anima absolute -top-2 text-[10px]"
                                            :class="[mainStore.regModal ? 'active' : '',mainStore.lang!='bu'? '-right-[100%]' :  isMobile? '-right-[30%]' :'-right-[75%]']">
                                            <span v-for="(l, i) in waveText"
                                                :style="`--i: ${i}; --b: ${waveText.length};`" :data-letter="l"
                                                :key="i">
                                                {{ l == ' ' ? '&nbsp' : l }}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            </div>
                            <DForm @submit="verifyOTP" novalidate>
                                <!-- Username -->
                                <div class="input-wrapper new-reg-input-wrapper mt-4">
                                    <Icon iconClass="icon-user text-xl z-[1]"></Icon>
                                    <span class="star-danger">*</span>
                                    <input type="text" class="o-input mobile-big k-input" v-model="form.username"
                                        :placeholder="$t('username')" autocapitalize="off" />
                                    <DError class="absolute !text-xs" v-model="form.username" required minlength="8"
                                        maxlength="16" />
                                </div>
                                <div class="input-wrapper new-reg-input-wrapper mt-4">
                                    <Icon iconClass="icon-security-password text-xl z-[1]"></Icon>
                                    <span class="star-danger">*</span>
                                    <PasswordInput v-model="form.pwd" :placeholder="$t('password')" tooltip
                                        selectClass="o-input mobile-big k-input" />
                                    <DError class="absolute !text-xs" v-model="form.pwd" required validpassword minlength="6" maxlength="16" />
                                </div>
                                <!-- phone number -->
                                <div class="new-reg-input-wrapper phone-input-wrapper mt-4">
                                    <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                        <Icon iconClass="icon-security-mobile text-xl z-[1]"></Icon>
                                        <span class="star-danger">*</span>
                                    </div>
                                    <i v-else class="icon-security-mobile text-xl z-[1]"><span class="star-danger">*</span></i>
                                    <input type="tel" inputmode="numeric" pattern="[0-9]*" name="phone"
                                        v-model="form.mobile" :placeholder="$t('phone_number')" :minlength="dialMinLength"
                                        :maxlength="dialMaxLength" @keydown="$filterNumberInput"
                                        @paste="e => e.preventDefault()" class="o-input k-input mobile-big" />
                                    <DError v-if="!phoneError" class="absolute !text-xs" v-model="form.mobile" required />
                                    <div v-else class="absolute !text-xs _df_ErrMsg">{{ phoneError }}</div>
                                </div>
                                <!-- otp input -->
                                <div class="input-wrapper new-reg-input-wrapper mt-4 relative">
                                <div class="flex items-center relative">
                                    <Icon   iconClass="icon-security-email text-xl text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 z-[1]" />
                                    <span class="star-danger">*</span>
                                    <input type="number" class="o-input o-number mobile-big k-input pl-10" v-model="form.mobile_tac" @keydown="$filterAmountInput" @input="form.mobile_tac = form.mobile_tac.toString().slice(0, 4)" inputmode="numeric"
                                     @paste="e => e.preventDefault()" :placeholder="$t('enter_code')" />
                                    <button type="button" :disabled="form.mobile.length < dialMinLength || !canStart" :class="{ 'opacity-50' : form.mobile.length < dialMinLength || !canStart}" 
                                        @click="requestOTP" class="btn-signup-otp !py-1.5 absolute right-2 top-1/2 -translate-y-1/2">
                                            {{ $t('get_code') }}
                                            <Spinner v-if="loaderOTP" class="absolute top-[50%] translate-x-[-50%] left-[50%] translate-y-[-50%]" />
                                        </button>
                                    </div>
                                    <DError class="absolute !text-xs" v-model="form.mobile_tac" required />
                                    <div class="text-right text-xs pt-1" v-if="!canStart">{{ $t('expire_in', { timeLeft: otpTimeDisplay }) }}</div>
                                </div>
                                <div class="relative mt-5">
                                    <button type="submit"
                                        class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                        <Icon iconClass="icon-circle-next text-xl"></Icon> <span
                                            class="next-text-black">{{ $t('next') }}</span>
                                    </button>
                                    <Spinner v-if="requesting" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                                </div>
                            </DForm>
                            <div @click="mainStore.isLangModal = true"
                                class="inline-flex cursor-pointer items-center gap-2.5 pt-5">
                                <img class="w-[25px] rounded-full"
                                    :src="`${config.public.COMMON_BUCKET}langs/${selectedCountryCode?.code.split('-')[0]}.png`"
                                    alt="selectedCountryCode" />
                                <p class="text-sm">{{ selectedCountryCode?.name }}</p>
                                <i :class="[1].includes(config.public?.TMPL_TYPE) ? 'icon-down grid new-reg-icons' : 'icon-dropdown grid new-reg-icons'"></i>
                            </div>
                        </template>
                        <template v-else>
                            <div class="languages-auth-modal mx-4 md:mx-16 mb-0 md:mb-5">
                                <p class="text-center text-xl font-semibold pb-10">{{ $t('languages') }}</p>
                                <div v-if="dashboardStore.ready" v-for="(languages, countryCode) in countryLanguages"
                                    :key="countryCode" class="border border-line rounded-md">
                                    <div @click="changeLang(lang)" v-for="lang in languages" :key="lang.code"
                                        class="flex items-center gap-1 p-3 justify-between border-b border-b-line last:border-b-0 cursor-pointer">
                                        <div class="flex items-center gap-4">
                                            <img class="w-[30px]"
                                                :src="`${config.public.COMMON_BUCKET}langs/${lang.countryCode}.png`"
                                                :alt="$t(`country_${countryCode}`)">
                                            <p>{{ lang.name }}</p>
                                        </div>
                                        <div class="languages-check grid place-content-center w-[20px] h-[20px] rounded-full border border-line"
                                            :class="{ 'active': lang.code == locale }"><i v-if="lang.code == locale"
                                                class="icon-tick text-[10px]"></i></div>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </template>
                    <template v-if="step == 2">
                        <DForm @submit="step2Handler" novalidate>
                            <div class="space-y-6">
                                <div>
                                    <p class="pb-2">{{ $t('bank') }}</p>
                                    <div class="new-reg-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-bank-detail text-xl z-[10]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-bank-detail text-xl z-[10]"><span
                                                class="star-danger">*</span></i>
                                        <Select v-model="form.bank" :options="bankList"
                                            selectClass="select-input o-input mobile-big k-input" />
                                    </div>
                                </div>
                                <div v-if="form.bank" class="bank-acc-number">
                                    <p class="pb-2">{{ $t('bank_account_number') }}</p>
                                    <div class="new-reg-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-bank-acc-number text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-bank-acc-number text-xl z-[1]"><span
                                                class="star-danger">*</span></i>
                                        <input v-if="[1].includes(config.public?.TMPL_TYPE)" type="text"
                                            pattern="[0-9]*" inputmode="numeric" autocomplete="off"
                                            @keydown="$filterNumberInput" class="o-input mobile-big k-input"
                                            v-model="form.acc_number" :placeholder="$t('bank_account_number')"
                                            :disabled="bank_verify" />
                                        <input v-else type="text" class="o-input mobile-big k-input"
                                            v-model="form.acc_number" @keydown="$filterAccNumberInput"
                                            :placeholder="$t('bank_account_number')" :disabled="bank_verify" />
                                    </div>
                                    <DError v-model="form.acc_number" required
                                        :minlength="bankObj.min_account_number"
                                        :maxlength="bankObj.max_account_number" />
                                </div>
                                <div v-if="bankNameDisplay">
                                    <p class="pb-2">{{ $t('account_holder_name') }}</p>
                                    <div class="new-reg-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-user text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-user text-xl z-[1]"><span
                                                class="star-danger">*</span></i>
                                        <input v-if="[1].includes(config.public?.TMPL_TYPE)" type="text"
                                            class="o-input mobile-big k-input" v-model="form.acc_name"
                                            :placeholder="$t('account_holder_name')" @input="filterBankName"
                                            :disabled="bankAccVerified" autocapitalize="off" />
                                        <input v-else type="text" class="o-input mobile-big k-input"
                                            v-model="form.acc_name" :placeholder="$t('account_holder_name')"
                                            @input="$filterNameInput" :disabled="bankAccVerified"
                                            autocapitalize="off" />
                                    </div>
                                    <DError v-model="form.acc_name" required minlength="3" maxlength="128" />
                                </div>
                                <div v-if="bankNameDisplay && showBankBranch">
                                    <p class="pb-2">{{ bankBranchDisplay }}</p>
                                    <div class="new-reg-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-bank-acc-number text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-bank-acc-number text-xl z-[1]">
                                            <span v-if="getBranchRequired == '1'" class="star-danger">*</span>
                                        </i>
                                        <input v-if="getBranchType == 'alphanumeric'" type="text"
                                            class="o-input mobile-big k-input" v-model="form.bank_bsb"
                                            :minlength="bankBranchMin" :maxlength="bankBranchMax"
                                            :placeholder="bankBranchDisplay" />
                                        <input v-if="getBranchType == 'alphabetic'" type="text"
                                            class="o-input mobile-big k-input" v-model="form.bank_bsb"
                                            :minlength="bankBranchMin" :maxlength="bankBranchMax"
                                            :placeholder="bankBranchDisplay" />
                                        <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*"
                                            inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput"
                                            class="o-input mobile-big k-input" v-model="form.bank_bsb"
                                            :minlength="bankBranchMin" :maxlength="bankBranchMax"
                                            :placeholder="bankBranchDisplay" />
                                    </div>
                                    <DError class="text-right" v-model="form.bank_bsb"
                                        :required="getBranchRequired == '1'" :minlength="bankBranchMin"
                                        :maxlength="bankBranchMax" />
                                </div>
                                <div class="relative">
                                    <button v-if="!bank_verify && !loadingVerify" :disabled="step2buttonDisable"
                                        class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase"><i
                                            class="icon-circle-next text-xl"></i> {{ $t('next') }}</button>
                                    <Spinner v-if="loadingVerify" class="mb-1.5" />
                                    <button v-if="bank_verify" :disabled="step2buttonDisable"
                                        class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                        <Icon iconClass="icon-verify text-xl"></Icon> {{ $t('submit') }}
                                    </button>
                                    <Spinner v-if="loading"
                                        class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                                    <p v-if="loadingVerify" class="text-sm font-bold text-center check_bank_acc">
                                        {{ $t("processing_please_wait_a_moement") }}</p>
                                </div>
                            </div>
                        </DForm>
                    </template>
                    <Modal :show="step == 3" :maxWidth="500" wrapperClass="new-signup !items-center !p-3"
                        containerClass="register-final-modal !p-8">
                        <p class="title font-semibold text-center text-lg">{{ $t('confirm_membership') }}</p>
                        <div class="text-sm py-6 grid place-content-center gap-1.5">
                            <div class="flex gap-1 items-center">
                                <p class="min-w-[160px]">{{ $t('phone_number') }}:</p>
                                <p class="font-semibold">{{ form.mobile ? form.mobile : showMobileNumber }}</p>
                            </div>
                            <div class="flex gap-1 items-center">
                                <p class="min-w-[160px]">{{ $t('account_number') }}:</p>
                                <p class="font-semibold">{{ form.acc_number }}</p>
                            </div>
                            <div class="flex gap-1 items-center">
                                <p class="min-w-[160px]">{{ $t('bank_name') }}:</p>
                                <p class="font-semibold">{{ bankName }}</p>
                            </div>
                            <div class="flex gap-1 items-center">
                                <p class="min-w-[160px]">{{ $t('account_name') }}:</p>
                                <p class="font-semibold">{{ form.acc_name }}</p>
                            </div>
                        </div>
                        <div v-if="!loading"
                            class="grid grid-flow-row grid-cols-2 gap-4 sm:max-w-[350px] sm:mx-auto pt-4">
                            <button type="button" @click="closeModal"
                                class="cancel-buttons py-3.5 rounded-md text-sm font-bold uppercase">{{ $t('cancel')
                                }}</button>
                            <button type="button" @click="step3Handler"
                                class="new-reg-buttons py-3.5 rounded-md text-sm font-bold uppercase">{{ $t('confirm')
                                }}</button>
                        </div>
                        <div v-else class="pt-4 w-full flex justify-center">
                            <Spinner />
                        </div>
                    </Modal>
                </div>
            </Teleport>
        </ClientOnly>
    </div>
</template>

<script setup>
const route = useRoute()

const authPage = computed(() => {
    return route.path == localePath('/register')
})

const {isMobile} = useDevice()

const mainStore = useMainStore()
const userStore = useUserStore()
const countryStore = useCountryStore()
const { $getCurrency, $api, $toast } = useNuxtApp()
const config = useRuntimeConfig()
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'otp-request' })
const { t, locale, locales } = useI18n()
const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const step = ref(1)
const selectedCurrency = ref($getCurrency())
const loading = ref(false)
const bank_verify = ref(false)
const bankList = ref([])
const acc_number_x = ref('')
const acc_number_x_value = ref('')

const countryLanguages = computed(() => {
    if (dashboardStore.ready) {
        let items = {}
        Object.keys(dashboardStore.data.user_language).forEach((i) => {
            Object.keys(dashboardStore.data.user_language[i]).forEach((j) => {
                let list = Object.keys(dashboardStore.data.user_language[i][j]).map(k => k)
                items[j.toLowerCase()] = list.map(l => ({
                    code: `${l}-${j.toLowerCase()}`,
                    countryCode: l.toLowerCase(),
                    name: dashboardStore.data.user_language[i][j][l]
                }))
            })
        })
        return items
    }
})

const selectedCountryCode = computed(() => {
    return locales.value.find(l => l.code == locale.value)
})

const changeLang = async (lang) => {
    await router.replace(switchLocalePath(lang.code))
    mainStore.isLangModal = false
}

const form = reactive({
    username: '',
    pwd: '',
    mobile: '',
    mobile_tac: '',
    currency: selectedCurrency.value,
    ref: '',
    bank: '',
    acc_name: '',
    acc_number: '',
    bank_bsb: ''
})
const showMobileNumber = ref('')

onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.ref = aff
    }
})

watch(() => form.mobile, (newVal) => {
    if (selectedCurrency.value == 'MYR') {
        if (newVal && !newVal.startsWith('0')) {
            form.mobile = '0' + newVal
        }
    }
})

const phoneError = ref(null)
const checkPhone = () => {
    try {
        let lengthError = false
        const number = form.mobile

        const country = countryStore.data.find(c => c.currency == selectedCurrency.value)

        if (country && number) {
            const minLength = parseInt(country.mobileno_length_min) || 5
            const maxLength = parseInt(country.mobileno_length_max) || 10
            if (number.length < minLength || number.length > maxLength) {
                lengthError = true
            }
        }
        if (number && !lengthError) {
            return true
        }
        else {
            return false
        }
    }
    catch (err) {
        return false
    }
}

const dialMinLength = ref(5)
const dialMaxLength = ref(10)
const dialCountryCode = ref('')
const setDialLength = () => {
    const country = countryStore.data.find(c => c.currency == selectedCurrency.value)
    if (country) {
        dialMinLength.value = parseInt(country.mobileno_length_min) || 5
        dialMaxLength.value = parseInt(country.mobileno_length_max) || 10
        dialCountryCode.value = country.code
    }
}

const requesting = ref(false)
const loaderOTP = ref(false)
const requestOTP = async () => {
    const isPhoneValid = checkPhone();
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }
    loaderOTP.value = true
    const country = countryStore.data[0].code

    let setMobileNo = form.mobile
    if (selectedCurrency.value == 'MYR') {
        setMobileNo = form.mobile.substring(1);
    }

    let param = {
        uname: form.username,
        sendType: 'mobile',
        country_code: country,
        currency: form.currency,
        mobileno: setMobileNo
    }

    const res = await $api('user/request-register-tac', param)
    loaderOTP.value = false
    $toast(res.status, res.msg);
    if (!res.status) {
        if (res?.code == 140014) {
            startTimer()
        }
        return
    }
    else {
        startTimer()
    }
}

const verifyOTP = async (e) => {
    if (!e.isValid) return
    requesting.value = true
    const country = countryStore.data[0].code

    let setMobileNo = form.mobile
    if (selectedCurrency.value == 'MYR') {
        setMobileNo = form.mobile.substring(1);
    }

    const res = await $api('user/verify-otp', {
        receiver: setMobileNo,
        otp: form.mobile_tac,
        country_code: country
    })
    requesting.value = false
    $toast(res.status, res.msg)
    if (res.status) {
        step.value = 2;
        await getbankList(selectedCurrency.value)
    }
}

const step2buttonDisable = computed(() => {
    if (loading.value) return true;
    if (!form.bank) return true
    if (!form.acc_number || bankObj.value.min_account_number > form.acc_number.length || bankObj.value.max_account_number < form.acc_number.length) return true
    if (bank_verify.value && (!form.acc_name || form.acc_name.length < 3 || form.acc_name.length > 128)) return true
    return false
})

const getbankList = async (c) => {
    const res = await $api('user/get-bank-list', {
        currency: c
    })

    if (!res.status) {
        $toast(res.status, res.msg);
        return
    }
    
    let tmp = [
        {
            value: "",
            text: t("select_a_bank"),
        }
    ]

    for (let i = 0; i < res.data.data.length; i++) {
        var b = res.data.data[i];
        tmp.push({
            value: b.id,
            text: b.bank_name,
            min_account_number: b.min_account_number,
            max_account_number: b.max_account_number,
            icon: `${config.public.COMMON_BUCKET}bank_image/${b.img}` || '',
            ...b
        })
    }

    bankList.value = tmp;
}

const bankObj = computed(() => {
    return bankList.value.find(e => e.value == form.bank) || {}
})

const bankAccVerified = computed(() => {
    return isVerifyBank.value && verify.value == 'verified';
})

const verify = ref("");
const loadingVerify = ref(false)

const verifyBankName = async () => {
    if (!form.acc_number) return
    if (verify.value == 'verifying') return
    if (loadingVerify.value) return
    verify.value = 'verifying'
    loadingVerify.value = true
    const res = await $api('register/check-user-bank', {
        bank_id: form.bank,
        account_number: form.acc_number
    })

    loadingVerify.value = false
    /* third party error, open fullname manually */
    if (res.status == 'FAILED') {
        bank_verify.value = true;
        verify.value = 'invalid'
        return
    }
    /* invalid bank */
    if (res.status == 'ERROR') {
        verify.value = 'verify'
        $toast(false, res.msg)
        return
    }
    if (!res.status) {
        verify.value = 'verify'
        $toast(false, res.msg)
        return
    }

    bank_verify.value = true;
    verify.value = 'verified';
    form.acc_name = res.data;
}

const clearBankName = async () => {
    bank_verify.value = false;
    form.acc_number = '';
    form.acc_name = '';
    form.bank_bsb = '';
}

const isVerifyBank = ref(false);
const bankName = ref('')

const step2Handler = async (e) => {
    if (!e.isValid) return

    if (isVerifyBank.value && !bank_verify.value) {
        loading.value = false
        await verifyBankName()
        return
    }

    step.value = 3
}

const step3Handler = async (e) => {
    if (loading.value) {
        return
    }

    loading.value = true

    let setMobileNo = form.mobile
    if (selectedCurrency.value == 'MYR') {
        setMobileNo = form.mobile.substring(1);
    }

    let param = {
        username: form.username,
        mobileno: setMobileNo ? setMobileNo : mainStore.wrongAccountValue.mobile,
        // is_mobile_signup: "1",
        mobile_tac: form.mobile_tac ? form.mobile_tac : mainStore.wrongAccountValue.otp,
        new_password: form.pwd,
        confirm_new_password: form.pwd,
        country_code: countryStore.data.filter(i => i.currency == form.currency)[0].code,
        country: countryStore.data.filter(i => i.currency == form.currency)[0].abr,
        currency: form.currency,
        ref: form.ref
    }

    if (form.bank) {
        param.bank_id = form.bank,
            param.account_name = form.acc_name.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
            param.firstname = form.acc_name.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
            param.account_number = form.acc_number
    }

    if (form.bank_bsb) {
        param.bank_bsb = form.bank_bsb;
    }

    const res = await $api('register/confirm', param)

    if (!res.status) {
        loading.value = false
        $toast(res.status, res.msg)
        return
    }

    window.localStorage.setItem("mobileno", setMobileNo);
    $toast(res.status, res.msg);

    let login = {
        mobileno: setMobileNo ? `${dialCountryCode.value}${setMobileNo}` : `${dialCountryCode.value}${mainStore.wrongAccountValue.mobile}`,
        password: form.pwd,
        type: "mobileno",
        mobile_check: config.public.AUTH_MOBILE_CHECK ? 1 : 0
    }

    const resLogin = await userStore.login(login)
    $toast(resLogin.status, resLogin.msg);
    mainStore.wrongAccount = []
    mainStore.wrongAccountStatus = 0
    mainStore.wrongAccountValue = { mobile: '', otp: '' }
    if (authPage) {
        navigateTo(localePath('/'))
    } else {
        mainStore.regModal = false;
    }

    step.value = 1
    loading.value = false
}

const closeModal = async () => {
    mainStore.regModal = false;
    step.value = 1;
}

const closeRegModal = () => {
    navigateTo(localePath('/'))
    step.value = 1
    form.mobile = '';
    mainStore.wrongAccount = []
    mainStore.wrongAccountStatus = 0
    mainStore.wrongAccountValue = { mobile: '', otp: '' }
}

const redirectHome = async () => {
    await navigateTo(localePath('/'))
    if (authPage.value) {
    } else {
        mainStore.loginModal = false;
        mainStore.regModal = false;
    }
}

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");

watch(() => form.bank, (v) => {
    clearBankName()
    if (v) {
        var getBankData = bankList.value.find(i => i.value == v);
        bankName.value = getBankData.bank_name

        if (getBankData && getBankData.verify && getBankData.verify == 1) {
            isVerifyBank.value = true;
        } else {
            isVerifyBank.value = false;
        }

        if (getBankData && getBankData.branch_display) {
            if (getBankData.branch_display == '1') {
                showBankBranch.value = true;
                if (getBankData.bank_branch_required) {
                    getBranchRequired.value = getBankData.bank_branch_required;
                }
                if (getBankData.bank_branch_type) {
                    getBranchType.value = getBankData.bank_branch_type;
                }
                bankBranchMin.value = getBankData.min_bank_branch_number;
                bankBranchMax.value = getBankData.max_bank_branch_number;
                var getLang = locale.value.split("-")[0]
                if (getBankData.bank_column_display && getBankData.bank_column_display[getLang]) {
                    bankBranchDisplay.value = getBankData.bank_column_display[getLang]
                }
            } else {
                showBankBranch.value = false;
                bankBranchDisplay.value = "";
                bankBranchMin.value = "1";
                bankBranchMax.value = "11";
            }
        }
    }
})

const bankNameDisplay = computed(() => {
    if (form.bank) {
        if (bank_verify.value) {
            return true;
        } else {
            if (!isVerifyBank.value) {
                return true;
            } else {
                return false;
            }
        }
    }
    return false;
})

watch(() => form.bank_bsb, () => {
    if (getBranchType.value == 'alphanumeric') {
        let inputChecking = form.bank_bsb.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
        form.bank_bsb = inputChecking;
    }

    if (getBranchType.value == 'alphabetic') {
        let inputChecking = form.bank_bsb.replace(/[^a-zA-Z]/g, '');
        form.bank_bsb = inputChecking;
    }
});

watch(acc_number_x, (newValue, oldValue) => {
    let nv = newValue
    let ov = oldValue
    let fv = nv

    if (/\s/g.test(nv)) {
        fv = nv.replace(/\s/g, '')
        return
    }

    if (ov.endsWith('-') && nv.length < ov.length) {
        fv = nv.substring(0, nv.length - 1)
        return
    }

    if (nv.length == 3 || nv.length == 6 || nv.length == 11) {
        fv = `${nv}-`
    }

    acc_number_x.value = fv
    form.acc_number = fv
    acc_number_x_value.value = fv.replaceAll('-', '')
})

onMounted(async () => {
    await countryStore.getCountries()
    setDialLength()
})

const dashboardStore = useDashboardStore()
const localePath = useLocalePath()

const waveText = ref([]);

const splitWaveText = (text) => {
    const textArr = [];
    let character = '';
    for (let char of [...text]) {
        if (char.match(/[\u0E31-\u0E3A\u0E47-\u0E4E]/)) {
            character += char
        } else {
            if (character) {
                textArr.push(character)
            }
            character = char;
        }
    }
    if (character) {
        textArr.push(character)
    }
    return textArr
}

watchEffect(() => {
    waveText.value = splitWaveText(t('new_user'));
})

const filterBankName = (event) => {
    // Allow everything except numbers
    var inputChecking = event.target.value.replace(/[0-9]/g, "");
    event.target.value = inputChecking;
};

onMounted(() => {
    if (mainStore.wrongAccountStatus == 2) {
        step.value = 3
        showMobileNumber.value = mainStore.wrongAccountValue.mobile
    }
    clearTimer()
})

</script>
