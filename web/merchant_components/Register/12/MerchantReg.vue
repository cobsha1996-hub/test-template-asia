<template>
    <div class="text-text-home p-0 lg:p-8 flex flex-col flex-grow">
        <h2 class="font-bold text-xl text-center hidden lg:block mb-7">{{ $t('signup_2') }}</h2>
        <div class="bg-auth-modal py-10 px-6 lg:max-w-[500px] mx-auto flex-grow w-full">
            <NuxtLink v-if="isMobile" :to="localePath('/')" class="mobile_auth_back_btn">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </NuxtLink>
            <div class="register-auth auth-logo-set relative mx-auto">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <div class="my-6 mx-auto grid grid-cols-2 relative max-w-[300px] auth-tab-bg rounded-full">
                <NuxtLink class="auth-tab-btn py-2 text-sm md:text-md" :to="localePath('/login')">{{ $t('login') }}</NuxtLink>
                <NuxtLink class="auth-tab-btn py-2 text-sm md:text-md" :to="localePath('/register')">{{ $t('sign_up') }}</NuxtLink>
            </div>
            <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
                <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
                 {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
            </div>
            <div  class="mx-auto max-w-[500px] relative" :key="refreshKey" >
                <template v-if="signupStep == 1">
                    <DForm @submit="step1" novalidate>
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('phone_number')}}</div>
                                <DError ref="phoneInputDErrorRef" v-model="form.mobileno" required validphoneRegister />
                            </div>
                            <template v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data?.currency === 'USD'" class="relative mt-4 login-inp-wrap">
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"  selectClass="o-input" 
                                :placeholder="$t('signup_1')" 
                                v-model="form.mobileno"  inputMode="numeric" :disabled="requestingOtp || gettingSettings" />
                            </template>

                            <template v-else>
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true" :countryHide="true" selectClass="auth-phone-input" :placeholder="!['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)
                                ? (
                                    ['goldbet888'].includes(config.public.MERCHANT)
                                        ? (dashboardStore?.data?.currency === 'SGD'
                                            ?  '+65-1234-5678'
                                            : dashboardStore?.data?.currency === 'USD'
                                            ? '855-123-4567'
                                            : '614-1234-5678'
                                        )
                                        : '614-1234-5678'
                                    )
                                : '016-123-4567'" v-model="form.mobileno" :removeCode="['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)" :removeFirstDigit="['mr8', 'powerlah'].includes(config.public.MERCHANT)" inputMode="numeric" :disabled="requestingOtp || gettingSettings" :isSpeedAuReg="['pokiesroad','fastpokies'].includes(config.public.MERCHANT)" />
                            </template>
                        </div>
                        <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="mt-5">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('password')}}</div>
                                <DError v-model="form.password" required :minlength="6" :maxlength="16" />
                            </div>
                            <PasswordInput  :disabled="gettingSettings" v-model="form.password" :placeholder="$t('enter_password')" selectClass="auth-input" />
                        </div>
                        <div v-if="inputs.mobile_tac" class="mt-5">
                            <OtpInputRegister v-model="form.sms_otp" storageKey="register_otp" ref="otpInput" :disabled="gettingSettings" :placeholder="$t('enter_otp_code')" @request="requestOtpHandler" inputClass="auth-input">
                                <div class="flex items-center justify-between mb-2">
                                    <div class="text-sm">{{$t('otp_code')}}</div>
                                    <DError v-model="form.sms_otp" :maxlength="config.public.OTP_LENGTH" required />
                                </div>
                            </OtpInputRegister>
                        </div>
                         <div class="mt-1 text-right">
                            &nbsp;
                        </div>

                        <div v-if="inputs.mobile_tac" class="mt-8">
                            <button type="submit" class="btn-primary w-full rounded-full disabled:opacity-50" :disabled="gettingSettings || requestingOtp || disablePhoneNoConfirm || disableVerifyOtpCode || verifyingOtpcode || verifyingPassword || disableVerifyPasscode">{{$t('next')}}</button>
                        </div>
                        <div v-else class="mt-8">
                            <button type="submit" class="btn-primary w-full rounded-full disabled:opacity-50" :disabled="gettingSettings || disablePhoneNoConfirm || verifyingPassword || disableVerifyPasscode">{{$t('next')}}</button>
                        </div>
                        <div v-if="!authFeildsSetting.type && socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div v-if="!authFeildsSetting.type" class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400"  />
                        </div>
                    </DForm>
                </template>
                <template v-else-if="signupStep == 2">
                    <DForm @submit="step2" novalidate>
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('bank_name')}}</div>
                                <DError v-model="form.bank" required />
                            </div>
                            <Select v-model="form.bank" :options="bankList" selectClass="auth-input" noMobileView />
                        </div>
                        <div class="mt-5">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('account_number')}}</div>
                                <DError v-model="acc_number_x" :minlength="bankObj.min_account_number" :maxlength="bankObj.max_account_number" required />
                            </div>
                            <input v-model="acc_number_x" :disabled="bankAccReqVerify && (verifyingBankAcc || (bankAccDoneVerify && bankAccNameRetrieved))" :minlength="bankObj.min_account_number" :maxlength="bankObj.max_account_number" type="text" @keydown="$filterAccNumberInput" class="o-input auth-input" :placeholder="$t('enter_account_number')">
                        </div>
                        <div class="mt-5">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('account_holder_name')}}</div>
                                <DError v-model="acc_number_x" :minlength="bankObj.min_account_number" :maxlength="bankObj.max_account_number" required />
                            </div>
                            <input v-model="form.acc_name" :disabled="bankAccReqVerify" type="text" class="o-input auth-input" :placeholder="$t('enter_account_holder_name')" autocapitalize="off">
                        </div>
                        <div v-if="selectedCurrency.text == 'AUD'" class="mt-5">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('pay_id')}}</div>
                            </div>
                            <input v-model="form.pay_id" :disabled="bankAccReqVerify" type="text" class="o-input auth-input" :placeholder="$t('please_enter_pay_id')">
                        </div>
                        <div v-if="showBankBranch" class="mt-5">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{bankBranchDisplay}}</div>
                                <DError v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :required="getBranchRequired == '1'" />
                            </div>
                            <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" class="o-input auth-input" :placeholder="bankBranchDisplay">
                            <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" class="o-input auth-input" :placeholder="bankBranchDisplay">
                            <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" class="o-input auth-input" :placeholder="bankBranchDisplay">
                        </div>
                        <div class="mt-8">
                            <button v-if="!signingUp" type="submit" class="btn-primary w-full rounded-full disabled:opacity-50">{{$t('submit')}}</button>
                            <Spinner v-else />
                        </div>
                    </DForm>
                </template>
            </div>
            <div class="rounded-[8px] overflow-hidden my-4">
                    <div v-if="!isMobile">
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                            <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                <template #default={card}>
                                    <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                        <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="isMobile ? card.mobile_img : card.desktop_img" :alt="`banner_${card.id}`"/>
                                    </div>
                                </template>
                            </CardSlider>
                        </div>
                    </div>
                    <div v-if="isMobile">
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                            <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                            <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                <template #default={card}>
                                    <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                        <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                                        <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                    </div>
                                </template>
                            </CardSlider>
                        </div>
                </div>
                </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    closeRegistration: Boolean,
})
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const { $getCurrency, $api, $toast } = useNuxtApp()
const currency = $getCurrency()
const mainStore = useMainStore()
const userStore = useUserStore()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const countryStore = useCountryStore()
const { t, locale, locales } = useI18n()
const refreshKey = ref(1)
const gettingSettings = ref(true);
const inputs = ref({
    email: false,
    mobileno: false,
    bank_account_no: false,
    mobile_tac: false,
    email_tac: false,
    dob: false
})

const FR8298 = ['mr8','fastpokies','pokiesroad','powerlah'].includes(config.public.MERCHANT)
const {
    socialSetting,
    authFeildsSetting,
    requestUserStatus,
    socialSettingSetup
} = useSocialAuth()
const getSettings = async () => {
    gettingSettings.value = true;
    const res = await $api('register/get-regsier-setting', {})
    gettingSettings.value = false;
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    if (res.data && res.data[dashboardStore.data.currency] && res.data[dashboardStore.data.currency].length) {
        for (let i = 0; i < res.data[dashboardStore.data.currency].length; i++) {
            inputs.value[res.data[dashboardStore.data.currency][i].name] = true
        }
    }
}

const getDashboard = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        return true
    }
    return false
})

watch(() => getDashboard.value, (isTrue) => {
    if (isTrue) {
        getSettings();
    }
}, {
    immediate: true
});

const phoneInputRef = ref()
const phoneInputDErrorRef = ref()
const requestingOtp = ref(false)
const defaultformData = {
    mobileno: '',
    sms_otp: '',
    password: '',
    bank: '',
    acc_name: '',
    acc_number: '',
    ref: '',
    bank_bsb: '',
    pay_id: '',
    email: ''
}

const form = ref({...defaultformData})
onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.value.ref = aff
        window.localStorage.setItem("aff", aff)
    }
})


const otpInput = ref()
const acc_number_x = ref('')

const verifyingPassword = ref(false)
const disableVerifyPasscode = computed(() => {
    return authFeildsSetting.hiddenFields.includes('password')  || form.value.password.length >= 6 ? false : true
})
const bankList = ref([])
const disablePhoneNoConfirm = computed(() => {
    return (form.value.mobileno.replaceAll('-','').length >= 11 && !phoneInputDErrorRef.value?.errorMsg) ? false : true
})

const content = ref({})

const signupStep = ref(1)
const processedCurrency = computed(() => {
    if (countryStore.ready) {
        let tmp = countryStore.data.map(i => ({
            value: i.code,
            text: i.currency,
            country: i.abr
        }))
        
        return tmp
    }
    return []
})

const selectedCurrency = ref(null)
watch(() => processedCurrency.value, (list) => {
    if (list.length) {
        selectedCurrency.value = list.filter(i => i.text == currency)[0]
    }
}, {
    immediate: true
});

const verifyingOtpcode = ref(false)
const disableVerifyOtpCode = computed(() => {
    return form.value.sms_otp.length >= config.public.OTP_LENGTH ? false : true
})

const requestOtpHandler = async () => {
    if (disablePhoneNoConfirm.value) return
    if (verifyingOtpcode.value) return
    verifyingOtpcode.value = true
    
    let cc = ''
    let mn = ''

    if (['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)) {
        cc = form.value.mobileno.slice(0, 2);
        mn = form.value.mobileno.slice(2, form.value.mobileno.length);
    } else {
        cc = form.value.mobileno.split('-')[0]
        mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    }

    mn = mn.replaceAll('-', '')
    
    let param = {
        uname: `${cc}${mn}`,
        sendType: 'mobile',
        country_code: cc,
        currency: selectedCurrency.value.text,
        mobileno: mn,
    } 

    const res = await $api('user/request-register-tac', param)
    if (!res.status && res.code != 140014) {
        verifyingOtpcode.value = false
        $toast(res.status, res.msg)
        return
    }
    verifyingOtpcode.value = false
    if (res.status || (!res.status && res.code == 140014)) {
        $toast(res.status, res.msg)

        nextTick(() => {
            otpInput.value.start()
        })
    }
}

const step1 = async (e) => {
    if (!e.isValid) return

    if (inputs.value.mobile_tac) {
        if (verifyingOtpcode.value) return
        verifyingOtpcode.value = true

        let cc = ''
        let mn = ''

        if (['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)) {
            cc = form.value.mobileno.slice(0, 2);
            mn = form.value.mobileno.slice(2, form.value.mobileno.length);
        } else {
            cc = form.value.mobileno.split('-')[0]
            mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
        }

        mn = mn.replaceAll('-', '')

        const res = await $api('user/verify-otp', {
            receiver: mn,
            otp: form.value.sms_otp,
            country_code: cc,
        })
        verifyingOtpcode.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        verifyPassword(e);
    } else {
        verifyPassword(e);
    }
}

// Banner Section
const slide = ref(0);
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.signup) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].signup.length; i++) {
            if (bannerStore.data[locale.value].signup[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].signup[i]);
            }
        }
    }
    return bannerList;
})

const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
}
const verifyPassword = async (e) => {
    if (!e.isValid) return
    if (verifyingPassword.value) return
    verifyingPassword.value = true

    let cc = ''
    let mn = ''

    if (['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)) {
        cc = form.value.mobileno.slice(0, 2);
        mn = form.value.mobileno.slice(2, form.value.mobileno.length);
    } else {
        cc = form.value.mobileno.split('-')[0]
        mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    }

    mn = mn.replaceAll('-', '')

    let param = {
        username: `${cc}${mn}`,
        currency: selectedCurrency.value.text,
        mobileno: mn,
        new_password: form.value.password,
        confirm_new_password: form.value.password,
    }

    if (getAccessSettings.value) {
        param.is_mobile_signup = "1"
    }

    const res = await $api('register/verify', param)
    if (!res.status) {
        verifyingPassword.value = false
        $toast(res.status, res.msg)
        return
    }

    const res2 = await $api('user/get-bank-list', {
        currency: selectedCurrency.value.text
    })
    if (!res2.status) {
        verifyingPassword.value = false
        $toast(res2.status, res2.msg)
        return
    }
    verifyingPassword.value = false

    let tmp = [
        {
            value: "",
            text: t("please_select"),
        }
    ]

    for (let i = 0; i < res2.data.data.length; i++) {
        var b = res2.data.data[i];
        tmp.push({
            icon: `${config.public.COMMON_BUCKET}register_bank_images/${b.img}`,
            value: b.id,
            text: b.bank_name,
            min_account_number: b.min_account_number,
            max_account_number: b.max_account_number,
            ...b
        })
    }

    bankList.value = tmp;
    signupStep.value = 2
}

const bankObj = computed(() => {
    return bankList.value.find(e => e.value == form.value.bank) || {}
})

const bankAccReqVerify = ref(false)
const bankAccDoneVerify = ref(false)
const bankAccNameRetrieved = ref(false)

const step2 = (e) => {
    bankAccReqVerify.value = false
    bankAccDoneVerify.value = false
    bankAccNameRetrieved.value = false

    content.value['bank'] = form.value.bank
    delete content.value['bank_verify']
    delete content.value['account_name_verify']

    if (bankObj.value?.VERIFY == 1) {
        bankAccReqVerify.value = true
        bankAccDoneVerify.value = false
        bankAccNameRetrieved.value = false
    }

    verifyBank(e);
}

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
    form.value.acc_number = fv
})

const verifyBank = (e) => {
    if (!e.isValid) return

    content.value['acc_name'] = form.value.acc_name
    content.value['acc_number'] = form.value.acc_number

    signupHandler()
}

const verifyingBankAcc = ref(false)
const signingUp = ref(false)

const signupHandler = async (e) => {
    if (signingUp.value) return
    signingUp.value = true

    content.value['ref'] = form.value.ref

    content.value['account_name_verify'] = 1

    let cc = ''
    let mn = ''

    if (['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)) {
        cc = form.value.mobileno.slice(0, 2);
        mn = form.value.mobileno.slice(2, form.value.mobileno.length);
    } else {
        cc = form.value.mobileno.split('-')[0]
        mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    }
    
    let bn = form.value.acc_number.replace(/-/g, '');
    mn = mn.replaceAll('-', '')
    
    let param = {
        username: `${cc}${mn}`,
        firstname: form.value.acc_name,
        new_password: form.value.password,
        confirm_new_password: form.value.password,
        country: selectedCurrency.value.country,
        country_code: cc,
        currency: selectedCurrency.value.text,
        mobileno: mn,
        mobile_tac: form.value.sms_otp || '888888', // use 888888 if skip otp
        account_number: bn,
        account_name: form.value.acc_name,
        bank_id: form.value.bank
    }

    if (form.value.bank_bsb) {
        param.bank_bsb = form.value.bank_bsb;
    }

    if (form.value.ref) {
        param.ref = form.value.ref;
    }

    if (form.value.pay_id) {
        param.pay_id = form.value.pay_id;
    }

    if (getAccessSettings.value) {
        param.is_mobile_signup = "1"
    }
    if(authFeildsSetting.type){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.auth_type = authFeildsSetting.type
        if (['google','line'].includes(authFeildsSetting.type) && !param.email) {
            param.email = form.value.email
            param.is_mobile_signup = "1"
        }
        if (['whatsapp','telegram','line'].includes(authFeildsSetting.type) && !param.mobileno) {
            param.mobileno = form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
        }
    }
    const res = await $api('register/confirm', param)
    if (!res.status) {
        signingUp.value = false
        $toast(res.status, res.msg)
        return
    }
    let loginParam = {
        username: `${cc}${mn}`,
        password: form.value.password,
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1
    }
    else {
        loginParam.mobile_check = 0
    }
    
    if (getAccessSettings.value) {
        loginParam = {
            mobileno: `${cc}${mn}`,
            password: form.value.password,
            type: 'mobileno',
        }
    }

    // const loginRes = await userStore.login(loginParam)
    let loginRes = {}
    
    if(authFeildsSetting.type){
        const loginParam = {
            "social_app": authFeildsSetting.type,
            "token": authFeildsSetting.token,
            "login": 1
        }
        loginRes = await userStore.login(loginParam,{authType:loginParam.social_app})
    }else{
       loginRes = await userStore.login(loginParam)
    }
    if (!loginRes.status) {
        signingUp.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    mainStore.successRegisterModal = true
    mainStore.successRegisterData = {
        username: loginRes.data.username,
        password: loginParam.password
    }

    localStorage.removeItem('_cd_register');
    form.value.mobileno = ''

    router.push(localePath('/'))
    signingUp.value = false
}

onActivated(() => {
    refreshKey.value++
    signupStep.value=1
    acc_number_x.value=''
    Object.assign(form.value,defaultformData)
})

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch (() => form.value.bank, (v) => {
    if (v) {
        var getBankData = bankList.value.find(i => i.value == v);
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

watch(() => form.value.bank_bsb, () => {
    if (getBranchType.value == 'alphanumeric') {
        let inputChecking = form.value.bank_bsb.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
        form.value.bank_bsb = inputChecking;
    }

    if (getBranchType.value == 'alphabetic') {
        let inputChecking = form.value.bank_bsb.replace(/[^a-zA-Z]/g, '');
        form.value.bank_bsb = inputChecking;
    }
});

const getAccessSettings = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.main_switches && dashboardStore.data.access_settings.main_switches == '1') {
        return true;
    }
    return false;
})

// ======================= social auth Implementation ===========================

onMounted(async() => {
    const res =await socialSettingSetup()
    if(res.status && res.authType) {
        if(['google', 'line'].includes(res.authType)) {
            form.value.email =  res.email || ''
        } else if (['telegram', 'whatsapp'].includes(res.authType)) {
            form.value.mobileno = res.mobileno
            nextTick(() => form.value.mobileno = res.mobileno)
        }
    }
})


// xxxxxxxxxxxxxxxxx social auth Implementation xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
</script>

<style scoped>
.auth-signup-bank {
    border: 2px solid transparent;
    transition: all 0.3s;
}

.auth-signup-bank.active {
    border: 2px solid var(--primary);
}
</style>