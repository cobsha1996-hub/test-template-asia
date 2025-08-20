<template>
    <div>
        <div class="flex justify-between items-center border-b border-line py-3 pl-4 pr-[55px] bg-auth-modal-header">
            <div @click="mainStore.regModal = false" class="register-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <button type="button" @click="pageHandler('login')" class="btn reg-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ t('login')}}</button>
        </div>

        <Spinner class="mt-5" v-if="loadingSettings" />
        <div v-else class="px-[20px] md:px-[59px] bg-auth-modal">
            <div class="relative text-center">
                <div class="font-bold uppercase text-auth-title pt-6 text-lg">{{ $t('sign_up') }}</div>
            </div>
            <div class="relative">
                <div class="absolute z-10 flex justify-around w-full my-6 max-w-[367px] left-0 right-0 mx-auto">
                    <div class="max-w-[120px] text-center">
                        <span
                            class="active-step-bg text-[var(--reg-step-active-text-color)] rounded-full mx-auto text-xl mb-2 font-bold flex items-center justify-center w-[45px] h-[45px]">1</span>
                        <span class="text-sm">{{ $t('signup_1') }}</span>
                    </div>
                    <div class="max-w-[120px] text-center">
                        <span
                            :class="{ 'active-step-bg text-[var(--reg-step-active-text-color)]': stepActive, 'text-[var(--reg-step-text-color)] mb-2 step-bg': step == 1 }"
                            class="mx-auto text-xl rounded-full font-bold flex items-center justify-center text-center w-[45px] h-[45px]">2</span>
                        <span class="text-sm">{{ $t('signup_2') }}</span>
                    </div>
                </div>
                <div :class="stepActive ? 'active-step-bg' : 'step-bg'"
                    class="h-[5px]  w-[160px] mx-auto absolute top-[45px] left-0 right-0"></div>
            </div>
            <div class="mt-[150px]">
                <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
                    <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
                    {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
                </div>
                <div v-show="step == 1">
                    <DForm @submit="step1Handler" novalidate>
                        <div class="grid gap-6">
                            <div class="md:mt-6 grid gap-4">
                                <div class="grid gap-2">
                                    <div class="label text-sm">{{ $t("username") }}</div>
                                    <div class="o-input-wrapper">
                                        <input type="text" class="o-input mobile-big"
                                            :placeholder="$t('enter_your_username')" v-model="form.username" autocapitalize="off" />
                                        <div class="o-icon" style="top: 50%; right: 10px">
                                            <Tooltip class="ml-2" direction="topleft" :width="200">
                                                <template #tooltip>
                                                    <div>*{{ $t("tooltip_username_1") }}</div>
                                                    <div class="mt-2">
                                                        {{ $t("tooltip_username_2", { username_eg: "sentosa88" }) }}
                                                    </div>
                                                </template>
                                            </Tooltip>
                                        </div>
                                    </div>
                                    <DError v-model="form.username" required />
                                </div>
                                <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="grid gap-2">
                                    <div class="label text-sm">{{ $t("password") }}</div>
                                    <PasswordInput :selectClass="'mobile-big'" v-model="form.pwd"
                                        :placeholder="$t('enter_your_password')" tooltip />
                                    <DError v-model="form.pwd" required minlength="6" maxlength="16" />
                                </div>
                                <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="grid gap-2">
                                    <div class="label text-sm">{{ $t("confirm_password") }}</div>
                                    <PasswordInput :selectClass="'mobile-big'" v-model="form.con_pwd"
                                        :placeholder="$t('enter_confirm_password')" tooltip />
                                    <DError v-model="form.con_pwd" required minlength="6" maxlength="16"
                                        :equalto="form.pwd" :messages="{ equalto: $t('passwords_do_not_match') }" />
                                </div>
                            </div>
                            <button v-if="!loading && !requestUserStatus.gettingUserData" type="submit"
                                class="btn outline-primary text-sm !py-[8px] uppercase">
                                {{ $t("next") }}
                            </button>
                            <Spinner v-else />
                            
                            <div v-if="!authFeildsSetting.type && socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                                <div><hr/></div>
                                <div>{{$t('or')}}</div>
                                <div><hr/></div>
                            </div>
                            <div v-if="!authFeildsSetting.type" class="flex justify-center items-center gap-2">
                                <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400" v-if="step == 1 " />
                            </div>
                        </div>
                    </DForm>
                </div>
                <div v-show="step == 2">
                    <DForm @submit="step2Handler" novalidate>
                        <div class="rounded-[5px] modal_reg_form_box py-4 px-4 md:px-6 border">
                            <!--CURRENCY-->
                            <Select v-model="form.currency" :options="currencies"
                                selectClass="login-select-currency-bg" />

                            <!-- MOBILE -->
                            <div class="relative mt-4 login-inp-wrap">
                                <PhoneInput
                                    :placeholder="config.public.MERCHANT == '8mbets' ? '1xxxxxxxxx' : $t('enter_your_mobileno')"
                                    v-model="form.mobileno"></PhoneInput>
                                <!-- <DError v-model="form.mobileno" required validphone /> -->
                                <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                            </div>

                            <!-- MOBILE TAC -->
                            <div v-if="inputs?.mobile_tac" class="relative mt-4 login-inp-wrap">
                                <div class="flex items-center mt-2">
                                    <OtpInput :placeholder="$t('enter_otp_to_verify')" v-model="form.mobile_tac"
                                        storageKey="register" ref="otpInput" @request="requestOTP({ isValid: true })"
                                        inputClass="login-inp">
                                        <div>
                                            <DError v-if="inputs.mobile_tac.required" v-model="form.mobile_tac"
                                                required />
                                        </div>
                                    </OtpInput>
                                </div>
                            </div>
                        </div>
                        <hr class="mt-8 mb-6" />
                        <div class="relative flex justify-center">
                            <button v-if="!loading" type="submit"
                                class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{ $t('submit') }}</button>
                            <Spinner v-else />
                            <p v-if="loadingVerify" class="text-sm font-bold text-center check_bank_acc">{{$t("processing_please_wait_a_moement")}}</p>
                        </div>
                    </DForm>
                </div>
                <div class="text-sm py-5 text-center reg-contact-us-text"
                    v-html="$t('contact_cs', { link: `${localePath('/contact-us')}` })"></div>
            </div>

            <div class="rounded-[10px] overflow-hidden">
                <div v-if="!isMobile">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                        <CardSlider :cards="banners" v-model="slide"
                            :config="{ maxDegree: 0, cardDistance: 0, maxScale: 0 }" :aspectStyle="3.2">
                            <template #default="{ card }">
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden"
                                    :class="card.link ? 'cursor-pointer' : ''">
                                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id"
                                        :src="card.desktop_img" :alt="`banner_${card.id}`" />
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
                        <CardSlider :cards="banners" v-model="slide"
                            :config="{ maxDegree: 0, cardDistance: 0, maxScale: 0 }" :aspectStyle="3.2">
                            <template #default="{ card }">
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden"
                                    :class="card.link ? 'cursor-pointer' : ''">
                                    <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id"
                                        :src="card.mobile_img" :alt="`banner_${card.id}`" />
                                </div>
                            </template>
                        </CardSlider>
                    </div>
                </div>
            </div> 
        </div>

        <Modal :show="showFinal" :max-width="650">
            <div class="max-w-[400px] mx-auto">
                <div class="text-sm">
                    <div class="font-bold text-center uppercase text-auth-title pb-6 text-xl">{{
                        $t('confirm_membership') }}
                    </div>
                    <div class="grid grid-cols-2 reg-confirm-data">
                        <span class="text-right label">{{ $t('username') }}:&ensp;</span>
                        <span class="font-bold value">{{ form.username }}</span>
                    </div>
                    <div class="grid grid-cols-2 reg-confirm-data pt-2">
                        <span class="text-right label">{{ $t('mobile_number') }}:&ensp;</span>
                        <span class="font-bold value">{{ form.mobileno }}</span>
                    </div>
                    <div v-if="inputs?.email" class="grid grid-cols-2 reg-confirm-data pt-2">
                        <span class="text-right label">{{ $t('email') }}:&ensp;</span>
                        <span class="font-bold value">{{ form.email }}</span>
                    </div>
                    <div v-if="inputs?.bank_account_no" class="grid grid-cols-2 reg-confirm-data pt-2">
                        <span class="text-right label">{{ $t('account_number') }}:&ensp;</span>
                        <span class="font-bold value">{{ form.accno }}</span>
                    </div>
                    <div v-if="inputs?.bank_account_no" class="grid grid-cols-2 reg-confirm-data pt-2">
                        <span class="text-right label">{{ $t('bank_name') }}:&ensp;</span>
                        <span class="font-bold value">{{ form.bank_name ?? form.bank_name }}</span>
                    </div>
                    <div class="grid grid-cols-2 reg-confirm-data pt-2">
                        <span class="text-right label">{{ $t('full_name') }}:&ensp;</span>
                        <span class="font-bold value">{{ form.fullname }}</span>
                    </div>
                </div>
                <div v-if="!loading" class="grid grid-cols-2 gap-6 mt-6">
                    <button @click="showFinal = false" type="button"
                        class="btn btn_cancel !block mx-auto uppercase !py-[10px] rounded-md w-full">{{
                            $t('cancel') }}</button>
                    <button @click="submitHandler" type="button"
                        class="btn primary !block mx-auto uppercase !py-[10px] rounded-md w-full">{{
                            $t('confirm') }}</button>
                </div>
                <div v-else class="text-center mt-5">
                    <Spinner />
                </div>
            </div>
        </Modal>
        <SocialLoadingModal :open="requestUserStatus.requestingAuth" />
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $getCurrency, $trackEvent } = useNuxtApp()
const { t, locale, locales } = useI18n()
const pageHandler = inject('pageHandler')
const step = ref(1)
const route = useRoute()
const router = useRouter()
const showFinal = ref(false)
const dashboardStore = useDashboardStore()
const checkBankname = computed(() => {
    return ['jw8', 'gcwin99', 'siam66', 'roiluck99'].indexOf(config.public.MERCHANT) > -1 && dashboardStore.ready && dashboardStore.data.currency == 'THB'
})
const FR8298 =  ['khalti88'].includes(config.public.MERCHANT)

const {
    socialSetting,
    authFeildsSetting,
    requestUserStatus,
    socialSettingSetup
} = useSocialAuth()
const form = ref({
    ref: '',
    tnc: true,
    username: '',
    mobileno: '',
    mobile_tac: '',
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
const min_account_number = ref(0)
const max_account_number = ref(0)
const submitBtnDisplay = computed(() => {
    if (isVerify.value) {
        return verify.value == 'verified' ? t('submit') : t('next')
    }
    return t('submit')
})

const loadingVerify = ref(false)

const verifyBankName = async () => {
    if (!form.value.accno) return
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
const clearBankName = async () => {
    verify.value = 'verify'
    form.value.accno = ''
    form.value.fullname = ''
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
    return [2, 3].indexOf(step.value) > -1
})
const loading = ref(false)
const mainStore = useMainStore()
const backHandler = () => {
    if (step.value == 1) {
        mainStore.regModal = false
    } else if (step.value == 2) {
        step.value = 1
    } else if (step.value == 3) {
        step.value = 2
    }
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
    catch (err) {
        return false
    }
}
const step1Handler = async (e) => {
    if (!e.isValid) return;
    loading.value = true;
    const resCheck = await $api("register/check-username", {
        username: form.value.username,
    });
    if (!resCheck.status) {
        loading.value = false;
        $toast(resCheck.status, resCheck.msg);
        return;
    }

    let param = {
        username: form.value.username,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
        // currency: form.currency,
        // ref: form.ref,
    };

    const res = await $api("register/verify", param);
    loading.value = false;
    if (!res.status) {
        $toast(res.status, res.msg);
        return;
    }
    step.value = 2;
    // showTopToggle(false);
};
const step2 = ref()
const step2Handler = async (e) => {
    if (!e.isValid) return;
    // var getStep2Value = step2.value.getValue();
    // if (!getStep2Value) return;
    // if (needVerifyBank.value && verify.value != "verified" && verify.value != "invalid") {
    //     verifyBankName(getStep2Value);
    //     return;
    // }

    let param = {
        username: form.value.username,
        firstname: form.value.firstname?.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "") || '',
        email: form.value.email,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
        country_code: countryStore.data.filter((i) => i.currency == form.value.currency)[0]?.code,
        country: countryStore.data.filter((i) => i.currency == form.value.currency)[0]?.abr,
        currency: form.value.currency,
        ref: form.value.ref,
        mobileno:form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),

    };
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
    loading.value = true;
    const res = await $api("register/confirm", param);
    $toast(res.status, res.msg);
    if (!res.status) {
        loading.value = false;
        return;
    }

    //proceed to login
    let loginParam = {
        username: form.value.username,
        password: form.value.pwd,
    };

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1;
    } else {
        loginParam.mobile_check = 0;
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
        loading.value = false;
        $toast(loginRes.status, loginRes.msg);
        return;
    }

    loading.value = false
    mainStore.regModal = false;
    mainStore.successRegisterModal = true;
    mainStore.successRegisterData = {
        username: form.value.username,
        password: form.value.pwd
    }
    localStorage.removeItem('_cd_register')
};

const affCollapse = ref();
// const verifyPhone = async (e) => {
//     if (!e.isValid) return
//     const isPhoneValid = checkPhone()
//     if (!isPhoneValid) {
//         phoneError.value = t('error_validphone')
//         return
//     }
//     else {
//         phoneError.value = null
//     }

//     //if otp not required, skip verify otp
//     if (!inputs.value.mobile_tac) {
//         step.value = 2
//         return
//     }

//     loading.value = true
//     const res = await $api('user/verify-otp', {
//         // mobileno: form.value.mobileno,
//         // mobile_tac: form.value.mobile_tac,
//         // sendType: 'mobile'
//         // receiver: form.value.mobileno.replace('-', ''),
//         receiver: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
//         otp: form.value.mobile_tac,
//         country_code: selectedCurrency.value.code
//     })
//     loading.value = false
//     if (!res.status) {
//         $toast(res.status, res.msg)
//         return
//     }
//     step.value = 2
//     nextTick(() => {
//         if (refInput.value) {
//             affCollapse.value.triggleExpand();
//             affCollapse.value.triggerUncollapsible();
//         }
//     })
// }

// const verifyHandler = async (e) => {
//     if (!e.isValid) return
//     if (checkBankname.value && isVerify.value && verify.value != 'verified' && verify.value != 'invalid') {
//         verifyBankName()
//         return
//     }
//     if (step.value == 3) {
//         showFinal.value = true
//         // submitHandler();
//         return
//     }
//     loading.value = true
//     let param = {
//         username: form.value.username,
//         new_password: form.value.pwd,
//         confirm_new_password: form.value.con_pwd,
//         currency: form.value.currency,
//         mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
//     }

//     if (isVerify.value) {
//         param.flag = verify.value == 'invalid' ? '1' : '0'
//     }

//     if (inputs.value.bank_account_no) {
//         param.bank_id = form.value.bank
//         param.account_number = form.value.accno.trim()
//         if (form.value.bank_bsb) {
//             param.bank_bsb = form.value.bank_bsb
//         }
//         if (['au77'].indexOf(config.public.MERCHANT) > -1) {
//             param.pay_id = form.value.pay_id.trim()
//         }
//     }

//     if (inputs.value.email) {
//         param.email = form.value.email
//     }

//     if (inputs.value.dob) {
//         param.dob = form.value.dob
//     }

//     const res = await $api('register/verify', param)
//     loading.value = false
//     if (!res.status) {
//         $toast(res.status, res.msg)
//         return
//     }
//     step.value = 3
// }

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
        ref: form.value.ref,
    }

    if (isVerify.value) {
        param.flag = verify.value == 'invalid' ? '1' : '0'
    }

    if (inputs.value.mobile_tac) {
        param.mobile_tac = form.value.mobile_tac
    }

    if (inputs.value.bank_account_no) {
        param.bank_id = form.value.bank
        param.account_number = form.value.accno.trim()
        param.account_name = form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "");
        if (form.value.bank_bsb) {
            param.bank_bsb = form.value.bank_bsb
        }
        if (['au77'].indexOf(config.public.MERCHANT) > -1) {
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

    const loginRes = await userStore.login(loginParam)
    if (!loginRes.status) {
        loading.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    loading.value = false
    mainStore.regModal = false
    showFinal.value = false
    localStorage.removeItem('_cd_register')
}

//request otp
const requesting = ref(false)
const otpInput = ref()
const requestOTP = async () => {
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

        // if (!form.value.mobileno) {
        //     let currency = $getCurrency()
        //     return countryStore.data.filter(i => i.currency == currency)?.[0] || null
        // }

        if (!form.value.mobileno) {
            return countryStore.data[0] || null
        }
        let c_code = form.value.mobileno?.split('-')?.[0]
        return countryStore.data.filter(i => i.code == c_code)?.[0] || null
    }
    return null
})

const currencies = computed(() => {
    if (countryStore.ready) {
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

    let tmp = [{ text: t('please_select'), value: '' }, ...res.data.data.map(i => ({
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
    let settings = window.regSettings && window.regSettings.data[form.value.currency] || null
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
watch(() => step.value, async (s) => {
    if (s == 2 && typeof inputs.value.bank_account_no !== 'undefined' && bankList.value.length < 1) {
        await getBanks()
    }
})

onMounted(() => {
    getSettings()
})


// Banner Section
const { isMobile } = useDevice();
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

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch(() => form.value.bank, (v) => {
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
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}

.bg-auth-modal {
    background-color: var(--auth-modal-bg);
}

:deep(.o-checkbox-wrapper) {
    justify-content: flex-start;
}

:deep(.o-checkbox-wrapper .o-checkbox-label) {
    color: #111111;
}

:deep(.__input .o-select-value-label) {
    justify-content: end;
}

:deep(.__input .password_icon) {
    right: 0;
}

.__input.valid {
    padding-right: 25px;
}

.__input.valid:after {
    position: absolute;
    right: 0;
    top: 50%;
    content: '';
    background-image: url('data:image/svg+xml,<svg data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><g data-name="Group 6319"><path data-name="Path 32894" d="M7.5 0A7.5 7.5 0 1 1 0 7.5 7.479 7.479 0 0 1 7.458 0Z" fill="%23009d36"/><path data-name="Path 32895" d="m11.564 5.377-5.211 5.47-2.918-3.041 1.188-1.225 1.73 1.794 4.023-4.223Z" fill="%23fff"/></g></svg>');
    background-repeat: no-repeat;
    width: 15px;
    height: 15px;
    transform: translateY(-50%);
}

.referral_arrow {
    width: 15px;
    margin-left: 10px;
    position: relative;
    transform: rotate(0deg);
    cursor: pointer;
    transition: all 0.3s;
}

.referral_arrow.close {
    transform: rotate(180deg);
}

.active-step-bg {
    background: var(--reg-step-active-bg-color);
}

.step-bg {
    background: var(--reg-step-bg-color);
}

.rotate {
    transition: all 0.3s;
    animation: rotating 2s linear infinite;
}
</style>