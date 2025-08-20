<template>
    <div>
        <Modal :key="refreshKey" :show="mainStore.regModal" :max-width="550" @close="closeModal" container-class="h-full md:h-auto !p-0 lg:rounded-[20px]">
            <div class="relative auth-modal overflow-hidden h-full">
                <img class="absolute" :src="`/${config.public.MERCHANT}/img/bg-login.png`" />
                <div class="pt-6 pb-10 px-6 relative z-10">
                    <div class="flex justify-end">
                        <button type="button" class="btn_modal_close" @click="closeModal">
                            <svg class="btn_modal_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18">
                                <path d="M22,7.274,18.726,4,13,9.726,7.274,4,4,7.274,9.726,13,4,18.726,7.274,22,13,16.274,18.726,22,22,18.726,16.274,13Z" transform="translate(-4 -4)"/>
                            </svg>
                        </button>
                    </div>
                    <div class="md:px-6">
                        <div v-if="step == 1 || step == 2 || step == 3">
                            <div class="modal_title pb-2">{{ $t('create_your_account') }}</div>
                            <div class="text-xs text-center">{{ $t('register_memo_2') }}</div>
                            <div class="mt-6">
                                <!-- step 1 -->
                                <div v-show="step == 1" class="text-sm">
                                    <DForm @submit="verifyHandlerStep1" novalidate>
                                        <!-- username -->
                                        <div  class="auth-input mb-4">
                                            <div class="o-input-wrapper left">
                                                <div class="o-icon left">
                                                    <img class="w-[18px]" :src="$pub(`/img/icons/icon-account.svg`)"/>
                                                </div>
                                                <input v-model="form.username" class="o-input skin-gray mt-2 mobile-big" :placeholder="$t('username')" autocapitalize="off">
                                            </div>
                                            <DError  v-model="form.username" required minlength="8" maxlength="16" />
                                        </div>

                                        <!-- password -->
                                        <div  class="auth-input mb-4 relative">
                                            <img class="absolute w-[16px] top-2.5 left-3 z-[2]" :src="$pub(`/img/icons/icon-password.svg`)"/>
                                            <PasswordInput v-model="form.pwd" :placeholder="$t('password')" selectClass="skin-gray mt-2 mobile-big"></PasswordInput>
                                            <DError  v-model="form.pwd" required minlength="6" maxlength="16" />
                                        </div>

                                        <div  class="auth-input mb-4">
                                            <img class="absolute w-[16px] top-2.5 left-3 z-[2]" :src="$pub(`/img/icons/icon-password.svg`)"/>
                                            <PasswordInput  v-model="form.con_pwd" :placeholder="$t('confirm_password')" selectClass="skin-gray mt-2 mobile-big"></PasswordInput>
                                            <DError v-model="form.con_pwd" required minlength="6" maxlength="16" :equalto="form.pwd" />
                                        </div>

                                        <!-- currency -->
                                        <div class="auth-input mb-4">
                                            <div class="o-input-wrapper left">
                                                <div class="o-icon left">
                                                    <img class="w-[18px]" :src="$pub(`/img/icons/icon-currency.svg`)"/>
                                                </div>
                                                <Select @change="changeCurrency" v-model="form.currency" :options="currencies" selectClass="skin-gray mt-2 mobile-big" :disabled="requesting" :placeholder="$t('currency')"/>
                                            </div>
                                            <DError v-model="form.currency" required />
                                        </div>

                                        <!-- referral -->
                                        <div class="auth-input mb-4">
                                            <label for="ref" class="text-text-light flex items-center gap-2 aff_text">
                                                {{ $t('referral_slash_affiliate') }}
                                                <svg @click="toggleAff" class="referral_arrow" :class="showAff ? '' : 'close'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13.544 8"><path d="m13.328.669-.444-.447a.743.743 0 0 0-1.048 0L6.775 5.283 1.708.216a.743.743 0 0 0-1.048 0L.216.66a.742.742 0 0 0 0 1.048l6.033 6.054A.757.757 0 0 0 6.774 8a.757.757 0 0 0 .524-.238l6.027-6.038a.748.748 0 0 0 .216-.529.741.741 0 0 0-.213-.526Z" fill="#fff"/></svg>
                                            </label>
                                            <input v-model="form.ref" :class="showAff ? '' : 'opacity-0'" class="o-input skin-gray mt-2 mobile-big" :placeholder="$t('referral_slash_affiliate')" :disabled="refInput" autocapitalize="off">
                                        </div>
                                         <div class="flex justify-center">
                                            <button v-if="!loading" type="submit" class="btn primary !block mx-auto !py-[10px] rounded-md w-full mt-4 font-bold">{{$t('next')}}&ensp;(1/3)</button>
                                            <Spinner v-else />
                                        </div>
                                    </DForm>
                                </div>
                                <!-- step 2 -->
                                <div v-show="step == 2 || step == 3" class="text-sm">
                                <DForm @submit="verifyHandler" novalidate>

                                    <!--email-->
                                    <div v-if="inputs.email" class="auth-input mb-4">
                                        <div class="o-input-wrapper left">
                                            <div class="o-icon left">
                                                    <img class="w-[18px]" :src="$pub(`/img/icons/icon-email.svg`)"/>
                                            </div>
                                            <input v-model="form.email" class="o-input skin-gray mt-2 mobile-big" :placeholder="$t('email')" autocapitalize="off" :disabled="step == 3">
                                        </div>
                                        <DError v-if="inputs.email.required" v-model="form.email" validemail required minlength="8" />
                                        <div v-if="step !== 3" class="text-xs bg-[#492D53] py-1 px-4 rounded-md mt-2">{{ $t('register_email_memo') }}</div>
                                    </div>

                                    <!-- email otp -->
                                    <!-- <div v-if="inputs.email_tac && step !== 3" class="auth-input mb-4">
                                        <div class="flex items-center mt-2">
                                            <OtpInput selectClass="skin-gray mobile-big" :placeholder="$t('enter_otp_to_verify')" v-model="form.email_tac" storageKey="reg_email" ref="otpInputEmail" @request="requestOTP({isValid: true})">
                                                <div>
                                                    <DError v-if="inputs.email_tac.required" v-model="form.email_tac" required />
                                                </div>
                                            </OtpInput>
                                        </div>
                                    </div> -->

                                    <!--mobileno-->
                                    <div v-if="inputs.mobileno" class="auth-input mb-4">
                                        <img class="absolute w-[18px] top-3 left-2 z-[2]" :src="$pub(`/img/icons/icon-mobile.svg`)"/>
                                        <PhoneInput :selectedCurrency="selectedCurrency" :countryDisabled="true" icon="left" selectClass="skin-gray mt-2 mobile-big" :placeholder="$t('enter_your_mobileno')" v-model="form.mobileno" :disabled="requesting || step == 3"></PhoneInput>
                                        <DError v-if="inputs.mobileno.required" v-model="form.mobileno" required validphone />
                                    </div>

                                    <!-- mobile otp -->
                                    <div v-if="inputs.mobile_tac && step !== 3" class="auth-input mb-4">
                                        <div class="flex items-center mt-2">
                                            <OtpInput selectClass="skin-gray mobile-big" :placeholder="$t('enter_otp_to_verify')" v-model="form.mobile_tac" storageKey="reg_mobile" ref="otpInput" @request="requestOTP({isValid: true})">
                                                <div>
                                                    <!-- <div v-if="otpData" class="text-xs">{{otpData}}</div> -->
                                                    <DError v-if="inputs.mobile_tac.required" v-model="form.mobile_tac" required />
                                                </div>
                                            </OtpInput>
                                        </div>
                                    </div>
                                    <!--banks-->
                                    <template v-if="inputs.bank_account_no">
                                        <div class="auth-input mb-4 relative">
                                            <img :src="`${config.public.COMMON_BUCKET}bank_image/bank.png`" class="absolute w-6 top-2 left-2 z-[2]">
                                            <Select v-model="form.bank" :options="bankList" selectClass="skin-gray mobile-big" :disabled="step == 3"/>
                                            <DError v-if="inputs.bank_account_no.required" v-model="form.bank" required />
                                        </div>

                                        <div class="auth-input mb-4 relative">
                                            <img class="absolute w-6 top-2 left-2 z-[2]" :src="$pub(`/img/icons/icon-bank.svg`)"/>
                                            <input v-model="form.accno" class="o-input skin-gray mt-2 mobile-big !pl-[40px]" :placeholder="$t('please_enter_account_number')" :disabled="bankAccVerified || step == 3">
                                            <div v-if="isVerify" class="right-4 top-[6px] md:top-[10px] absolute">
                                                <button v-if="verify == 'verifying'" type="button" class="btn linear-alternative-2 w-[30px] !p-1 -mt-1">
                                                    <svg class="w-[14px] mx-auto rotate" xmlns="http://www.w3.org/2000/svg" width="22.909" height="24" viewBox="0 0 22.909 24"><path d="M6.545 12a1.09 1.09 0 0 0-1.09-1.091H1.091a1.091 1.091 0 0 0 0 2.182h4.364A1.09 1.09 0 0 0 6.545 12m15.273-1.091h-2.182a1.091 1.091 0 1 0 0 2.182h2.182a1.091 1.091 0 0 0 0-2.182M12 6.545a1.09 1.09 0 0 0 1.091-1.091V1.091a1.091 1.091 0 0 0-2.182 0v4.364A1.09 1.09 0 0 0 12 6.545m0 10.91a1.09 1.09 0 0 0-1.091 1.091v4.364a1.091 1.091 0 1 0 2.182 0v-4.364A1.09 1.09 0 0 0 12 17.455M5.062 3.514a1.094 1.094 0 0 0-1.547 1.547l3.086 3.086a1.091 1.091 0 1 0 1.543-1.543Zm12.336 12.343a1.091 1.091 0 1 0-1.543 1.543l3.086 3.086a1.091 1.091 0 0 0 1.543-1.543Zm-10.797 0-3.086 3.086a1.091 1.091 0 0 0 1.543 1.543L8.144 17.4a1.091 1.091 0 0 0-1.543-1.543" fill="#fff"/></svg>
                                                </button>
                                                <button v-else-if="verify == 'verified'" @click="clear" type="button" class="mt-[6px]"><img src="~/assets/img/icons/close.svg" width="14"></button>
                                            </div>
                                            <DError v-if="inputs.bank_account_no.required" v-model="form.accno" required />
                                        </div>

                                        <div v-if="inputs.firstname && checkBankname && showAccName" class="auth-input mb-4">
                                            <input @input="$filterNameInput" v-model="form.fullname" class="o-input skin-gray mt-2 mobile-big" :placeholder="$t('full_name')" :disabled="fullnameDisable" autocapitalize="off">
                                            <DError v-if="inputs.firstname.required" v-model="form.fullname" required maxlength="128" minlength="3" />
                                        </div>
                                    </template>
                                    <div class="mb-5">
                                        <Checkbox containerClass="!justify-start" v-model="form.tnc" :disabled="step == 3">
                                            <div class="text-sm tnc-text" v-html="$t('i_am_18_years_old_and_have_read_tnc', {link1: `${localePath('/terms-and-conditions')}`, link2: `${localePath('/privacy-policy')}`})"></div>
                                        </Checkbox>
                                        <DError v-model="hascheckTnc" required />
                                    </div>

                                    <button type="button" @click="step = 1" class="text-white flex items-center gap-2 mt-8">
                                        <svg class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"></path></svg>
                                        <div class="text-xs">{{ $t('back') }}</div>
                                    </button>
                                    <div class="flex justify-center">
                                        <button v-if="!loading && !loadingVerify" type="submit" class="btn primary !block mx-auto !py-[10px] rounded-md w-full mt-4 font-bold">{{ `${t('next')} (2/3)` }}</button>
                                        <Spinner v-else />
                                    </div>
                                    <p v-if="loadingVerify" class="text-sm font-bold text-center check_bank_acc">{{$t("processing_please_wait_a_moement")}}</p>
                                </DForm>
                                </div>
                            </div>
                        </div>
                        <div v-if="step == 4">
                            <div class="modal_title pb-2">{{ $t('register_success') }}</div>
                            <div class="text-xs text-center">{{ $t('register_success_memo') }}</div>
                            <Lottie file="successfully.json" :width="250" />
                            <div class="my-6 flex items-center justify-center gap-3">
                                <button @click="redirect('/deposit')" class="btn primary !text-sm w-full text-center max-w-[160px]">{{ $t('deposit_now') }}</button>
                                <button @click="redirect('/')" class="btn primary !text-sm w-full text-center max-w-[160px]">{{ $t('back_to_home') }}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { $api, $toast, $getCurrency, $trackEvent } = useNuxtApp()
const { t, locales } = useI18n()
const localePath = useLocalePath()
const mainStore = useMainStore();
const refreshKey = ref(1);
const step = ref(1);
const router = useRouter()
const showFinal = ref(false)
const dashboardStore = useDashboardStore()
const switchLocalePath = useSwitchLocalePath()
const checkBankname = computed(() => {
    return ['win22new'].indexOf(config.public.MERCHANT) > -1 && dashboardStore.ready && dashboardStore.data.currency == 'THB'
})

const redirect = (path) => {
    mainStore.regModal = false
    router.push(localePath(path))
}
const closeModal = () => {
    mainStore.regModal = false
}

const captchaInput = ref('')
const isFocused = ref(false)
let getSocialSettingMount = ref(false)
const form = ref({
    ref: '',
    tnc: true,
    username: '',
    mobileno: '',
    mobile_tac: '',
    email_tac: '',
    pwd: '',
    con_pwd: '',
    bank: '',
    bank_name: computed(() => toRaw(bankList.value).filter(i => i.value == form.value.bank)?.[0]?.text),
    accno: '',
    bank_bsb: '',
    pay_id: '',
    fullname: '',
    email: '',
    dob: '',
    currency: ''
})

const {
    socialSetting,
    socialSettingSetup,
    authFeildsSetting,
    requestUserStatus
} = useSocialAuth()
const loadingSocialSettings = ref(true)
const verify = ref('verify')
const isVerify = computed(() => {
    return bankList.value.filter(i => i.value == form.value.bank)[0]?.verify
})

const fullnameDisable = computed(() => {
    return isVerify.value && verify.value != 'invalid'
})

const bankAccVerified = computed(() => {
    return isVerify.value && verify.value == 'verified'
})
const showAccName = computed(() => {
    if (dashboardStore.data.currency == 'THB') {
        return form.value.bank && (!isVerify.value || (isVerify.value && (verify.value == 'verified' || verify.value == 'invalid')))
    }
    return true
})

const isShowAllCode = computed(() => {
    if(config.public.MERCHANT == 'goldbet888' && form.value.currency == 'USD') {
        return true
    } return false
})
const min_account_number = ref(0)
const max_account_number = ref(0)

const loadingVerify = ref(false)

const verifyBankName = async() => {
    if (verify.value == 'verifying') return
        verify.value = 'verifying'
        loading.value = true;
        loadingVerify.value = true
        const res = await $api('register/check-user-bank', {
            bank_id: form.value.bank,
            account_number: form.value.accno
        })
        loading.value = false;
        loadingVerify.value = false
        /* third party error, open fullname manually */
        if (res.status == 'FAILED') {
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
        verify.value = 'verified'
        form.value.fullname = res.data
}
const clearBankName = async() => {
    verify.value = 'verify'
    form.value.accno = ''
    form.value.fullname = ''
    form.value.bank_bsb = '';
    form.value.pay_id = '';
    step.value = 2
}

watch(() => form.value.username, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.value.username = form.value.username.replace(/\s/g, '')
    }
})

watch(() => form.value.email, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.value.email = form.value.email.replace(/\s/g, '')
    }
})

watch(() => form.value.ref, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.value.ref = form.value.ref.replace(/\s/g, '')
    }
})

//handle affiliate
const refInput = ref(false)
onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.value.ref = aff
        window.localStorage.setItem("aff", aff)
        refInput.value = true
    }
})

const hascheckTnc = computed(() => {
    return form.value.tnc ? 'yes' : ''
})
const stepActive = computed(() => {
    return [2,3].indexOf(step.value) > -1
})
const loading = ref(false)
const backHandler = () => {
    if (step.value == 1) {
        mainStore.regModal = false
    } else if (step.value == 2) {
        step.value = 1
    } else if (step.value == 3) {
        step.value = 2
    }
}

const showAff = ref(false)
const toggleAff = () => {
    if (refInput.value) return
    showAff.value = !showAff.value
}

const phoneError = ref(null)
const checkPhone = () => {
    try {
        let lengthError = false
        const [code, number] = form.value.mobileno.split('-')
        const country = countryStore.data.find(c => c.code == code)
        if (country && number) {
            const minLength = parseInt(country.mobileno_length_min) || 5
            const maxLength = parseInt(country.mobileno_length_max) || 13
            if (number.length < minLength || number.length > maxLength) {
                lengthError = true
            }
        }
        if (code && number && !lengthError) {
            return true
        }
        return false
        
    }
    catch(err) {
        return false
    }
}

const affCollapse = ref();

const verifyHandlerStep1 = (e) => {
    if (!e.isValid) return
    step.value = 2
}

const verifyHandler = async (e) => {
    if (!e.isValid) return
    if (checkBankname.value && isVerify.value && verify.value != 'verified' && verify.value != 'invalid') { 
        verifyBankName()
        return
    }
    
    if (step.value == 3) {
        submitHandler();
        return
    }
    
    
    loading.value = true
    let param = {
        username: form.value.username,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
        // mobile_tac: form.value.mobile_tac,
    }

    if (isVerify.value) {
        param.flag = verify.value == 'invalid' ? '1' : '0'
    }

    if (inputs.value.bank_account_no) {
        param.bank_id = form.value.bank
        param.account_number = form.value.accno.trim()
        if (form.value.bank_bsb) {
            param.bank_bsb = form.value.bank_bsb
        }
        if (['dis88'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data?.currency == 'AUD') {
            param.pay_id = form.value.pay_id.trim()
        }
    }

    if (inputs.value.email) {
        param.email = form.value.email
    }

    if (inputs.value.dob) {
        param.dob = form.value.dob
    }

    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if(['won66npr'].includes(config.public.MERCHANT)) {
        submitHandler()
        return
    } else {
        step.value = 3
    }
}

const userStore = useUserStore()
const submitHandler = async () => {
    let param = {
        username: form.value.username,
        firstname: form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
        country: selectedCurrency.value.abr,
        country_code: selectedCurrency.value.code,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
        ref: form.value.ref
    }

    if (isVerify.value) {
        param.flag = verify.value == 'invalid' ? '1' : '0'
    }

    if (inputs.value.mobile_tac) {
        param.mobile_tac = form.value.mobile_tac
    }

    if (inputs.value.email_tac) {
        param.email_tac = form.value.email_tac
    }

    if (inputs.value.bank_account_no) {
        param.bank_id = form.value.bank
        param.account_number = form.value.accno.trim()
        param.account_name = form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "");
        if (form.value.bank_bsb) {
            param.bank_bsb = form.value.bank_bsb
        }
        if (['dis88'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data?.currency == 'AUD') {
            param.pay_id = form.value.pay_id.trim()
        }
    }

    if (inputs.value.email) {
        param.email = form.value.email
    }

    if (inputs.value.dob) {
        param.dob = form.value.dob
    }

    loading.value = true


    if(authFeildsSetting.type){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.auth_type = authFeildsSetting.type
        if (['google','line'].includes(authFeildsSetting.type) && !param.email) {
            param.email = form.value.email
        }
        if (['whatsapp','telegram','line'].includes(authFeildsSetting.type) && !param.mobileno) {
            param.mobileno = form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
        }
    }
    const res = await $api('register/confirm', param)
    $toast(res.status, res.msg)
    if (!res.status) {
        loading.value = false
        return
    }

    // track register
    $trackEvent('register', {
        user_data: param.username
    })

    //proceed to login
    let loginParam = {
        username: form.value.username,
        password: form.value.pwd,
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1
    }
    else {
        loginParam.mobile_check = 0
    }

    let loginRes = {}
    
    if(authFeildsSetting.type){
        const loginParam = {
            "social_app": authFeildsSetting.type,
            "token": authFeildsSetting.token,
            "login": 1
        }
        if (config.public.AUTH_MOBILE_CHECK) {
            loginParam.mobile_check = 1
        }
        else {
            loginParam.mobile_check = 0
        }
        loginRes = await userStore.login(loginParam,{authType:loginParam.social_app})
    }else{
       loginRes = await userStore.login(loginParam)
    }
    if (!loginRes.status) {
        loading.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    loading.value = false
    // mainStore.regModal = false
    step.value = 4
    // mainStore.successRegisterModal = true
    // mainStore.successRegisterData = {
    //     username: form.value.username,
    //     password: form.value.pwd
    // }
    localStorage.removeItem('_cd_register')
}

//request otp
const requesting = ref(false)
const otpInput = ref()
const requestOTP = async() => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }

    if (requesting.value) {
        return;
    }
    
    requesting.value = true
    let param = {
        uname: form.value.username,
        sendType: 'mobile',
        country_code: selectedCurrency.value.code,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
    }

    const res = await $api('user/request-register-tac', param)
    requesting.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            nextTick(() => {
                otpInput.value.start()
            })
        }
        return
    }
    nextTick(() => {
        otpInput.value.start()
    })
}

//get bank
const bankList = ref([])
const countryStore = useCountryStore()

//this is for mobile country code
const selectedCurrency = computed(() => {
    if (countryStore.ready) {
        if (config.public.REGISTER_CURRENCY_LOCK) {
            let c_code = form.value.mobileno?.split('-')?.[0]
            return countryStore.data.filter(i => i.code == c_code)?.[0] || null
        }

        if (!form.value.mobileno) {
            return countryStore.data[0] || null
        }
        let c_code = form.value.mobileno?.split('-')?.[0]
        return countryStore.data.filter(i => i.code == c_code)?.[0] || null
    }
    return null
})

const currencies = computed(() => {
    if(countryStore.ready) {
            return countryStore.data.map(c => ({
                icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
                value: c.currency,
                text: c.currency,
            }))
    }
    return []
})

/* const readyWatcher = watchEffect(() => {
    if (countryStore.ready && currencies.value) {
        form.value.currency = currencies.value[0].value
        readyWatcher()
    }
}, {
    flush: 'post'
}) */

watch(() => selectedCurrency.value, (v) => {
    if (config.public.REGISTER_CURRENCY_LOCK && v && form.value.currency != v.currency) { 
        form.value.currency = v.currency
    }
    generateSettings()
})

watch(() => form.value.currency, (v) => {
    if (config.public.REGISTER_CURRENCY_LOCK && (!selectedCurrency.value || selectedCurrency.value.currency != v)) { 
        let mobileNumber = form.value.mobileno.split('-')[1] || ''
        form.value.mobileno = `${countryStore.data.filter(i => i.currency == v)?.[0]?.code}-${mobileNumber}` 
    }
    generateSettings()
})

const getBanks = async () => {
    const res = await $api('user/get-bank-list', {
        currency: form.value.currency
    })
    if (!res.status) {
        loading.value = false
        $toast(res.status, res.msg)
        return
    }

    let tmp = [{text: t('please_select'), value: ''}, ...res.data.data.map(i => ({
        text: i.bank_name,
        value: i.id,
        type: i.type,
        min: i.min_account_number,
        max: i.max_account_number,
        verify: i.verify,
        branch_display: i.branch_display,
        bank_column_display: i.bank_column_display,
        min_bank_branch_number: i.min_bank_branch_number,
        max_bank_branch_number: i.max_bank_branch_number,
        bank_branch_required: i.bank_branch_required || '1',
        bank_branch_type: i.bank_branch_type || '',
    }))]

    bankList.value = tmp
}

//get register settings (follow api naming)
const inputs = ref({})
const loadingSettings = ref(true)

const generateSettings = () => {
   //show hide inputs
    let settings =  window.regSettings && window.regSettings.data[form.value.currency] || null
    if (settings && settings.length) {
        let tmp = {}
        for (let i = 0; i < settings.length; i++) {
            tmp[settings[i].name] = {
                display: true,
                required: settings[i].type == 'force'
            }            
        }
        inputs.value = tmp
    }
    loadingSettings.value = false
}



const getSettings = async () => {
    if (!window.regSettings) {
        const res = await $api('register/get-regsier-setting', {})
        if (!res.status) {
            loadingSettings.value = false
            $toast(res.status, res.msg)
            return
        }
        window.regSettings = res
        generateSettings()        
        
    } else {
        generateSettings()
    }
    loadingSettings.value = false
    nextTick(() => {
        form.value.currency = $getCurrency()
        if (config.public.REGISTER_CURRENCY_LOCK) { 
            let mobileNumber = form.value.mobileno.split('-')[1] || ''
            form.value.mobileno = `${countryStore.data.filter(i => i.currency == form.value.currency)?.[0]?.code}-${mobileNumber}` 
        }
    })
}

//get banks when go to step 2
watch(() =>  step.value, async (s) => {
    if (s==2 && typeof inputs.value.bank_account_no !== 'undefined' && bankList.value.length < 1) {
        await getBanks()
    }
})

onMounted(() => {
    getSettings()
})


// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const {locale} = useI18n()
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

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch (() => form.value.bank, (v) => {
    clearBankName()
    if (v) {
        var getBankData = bankList.value.find(i => i.value == v);
        if (getBankData) {
            min_account_number.value = getBankData.min
            max_account_number.value = getBankData.max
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

const mobileNumberPlaceHolder = computed(() => {
    if (config.public.MERCHANT == '8mbets')  {
        return '1xxxxxxxxx'
    }
    if (config.public.MERCHANT == 'dis88') {
        if (form.value && form.value.currency && form.value.currency.toUpperCase() == 'MYR') {
            return 'eg 123456789'
        } else {
            return t('enter_your_mobileno')
        }
    }
    return t('enter_your_mobileno')
})

const restrictFirstDigitMobileNumber = computed(() => {
    if (config.public.MERCHANT == 'dis88') {
        if (form.value && form.value.currency && form.value.currency.toUpperCase() == 'MYR') {
            return ['6', '0']
        } else {
            return []
        }
    }
    return []
})

const changeCurrency = () =>{
    if(config.public.MERCHANT == 'goldbet888' && !['production'].includes(config.public.ENV)) return
    mainStore.triggerCurrencyLocale(form.value.currency, {
        locales: locales.value,
        router,
        switchLocalePath,
    })
}

// ======================= social auth Implementation ===========================
const getSocialSetting = async () => {
    const res =await socialSettingSetup()
    if(res.status && res.authType) {
        if(['google', 'line'].includes(res.authType)) {
            form.value.email =  res.email || ''
        } else if (['telegram', 'whatsapp'].includes(res.authType)) {
            form.value.mobileno = res.mobileno
            nextTick(() => form.value.mobileno = res.mobileno)
        }
    }
}
onMounted(async() => {
    await getSocialSetting()
    getSocialSettingMount.value = true
})

watch(()=> form.value.currency,async()=>{
    if(!getSocialSettingMount.value) {
        return
    }
    await getSocialSetting()
})

watch(() => mainStore.regModal, (val) => {
    if (val) {
        form.value  = {
            ref: '',
            tnc: true,
            username: '',
            mobileno: '',
            mobile_tac: '',
            email_tac: '',
            pwd: '',
            con_pwd: '',
            bank: '',
            bank_name: computed(() => toRaw(bankList.value).filter(i => i.value == form.value.bank)?.[0]?.text),
            accno: '',
            bank_bsb: '',
            pay_id: '',
            fullname: '',
            email: '',
            dob: '',
            currency: ''
        }
        nextTick(() => {
            step.value = 1;
            form.value.currency = $getCurrency()
            if (config.public.REGISTER_CURRENCY_LOCK) { 
                let mobileNumber = form.value.mobileno.split('-')[1] || ''
                form.value.mobileno = `${countryStore.data.filter(i => i.currency == form.value.currency)?.[0]?.code}-${mobileNumber}` 
            }
            })
        refreshKey.value++
    }
},{immediate: true})

// xxxxxxxxxxxxxxxxx social auth Implementation xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

// generate captcha
let generateRandomCode = ref('')
onMounted(() => {
    generateRandomCode.value = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10)].join('')
})
</script>