<template>
    <div class="text-text-home p-0 lg:p-8 flex flex-col flex-grow">
        <h2 class="font-bold text-xl text-center hidden lg:block mb-7">{{ $t('forgot_password') }}</h2>
        <div class="bg-auth-modal py-10 px-6 lg:max-w-[500px] mx-auto flex-grow w-full">
            <NuxtLink v-if="isMobile" :to="localePath('/')" class="mobile_auth_back_btn">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </NuxtLink>
            <div class="forgot-auth auth-logo-set relative mx-auto">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <div v-if="getAccessSettingLogin.length > 1 && loginStep == 1"
                    class="w-full grid my-6 mb-8  px-4 lg:!px-6"
                    :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                    <div v-for="(option, index) in getAccessSettingLogin" :key="index"
                        class="text-center cursor-pointer login-tab"
                        :class="`${mainStore.selectedLoginTab == option.name ? 'login-active-tab' : ''}`" @click="setActiveTab(option)">
                        {{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`)
                        }}
                    </div>
            </div>
            <div class="mx-auto max-w-[500px]">
                <template v-if="loginStep == 1">
                    <DForm @submit="step1" novalidate>
                        <div v-if="mainStore.selectedLoginTab == 'username_login'">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('username')}}</div>
                                <DError v-model="forget_pass_username" required />
                            </div>
                            <input v-model="forget_pass_username" class="o-input mt-2 auth-input"
                                :placeholder="$t('enter_your_username')" autocapitalize="off">
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'email_login'">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('email')}}</div>
                                <DError v-model="forget_pass_email" required validemail />
                            </div>
                            <input v-model="forget_pass_email" class="o-input mt-2 auth-input" :placeholder="$t('enter_your_email')">
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'mobileno_login'" class="mt-8">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('phone_number')}}</div>
                                <!-- <DError v-model="forget_pass_mobileno" required validphone /> -->
                                 <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                            </div>
                            <template v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore.data.currency === 'USD'" class="relative mt-4 login-inp-wrap">
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"  selectClass="o-input" 
                                :placeholder="$t('signup_1')"  
                                v-model="forget_pass_mobileno"  inputMode="numeric"  :disabled="false"/>
                            </template>
                            <template v-else>
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"
                                    :countryDisabled="true" :countryHide="true" selectClass="auth-phone-input"
                                    :placeholder="!['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT) ? '016-123-4567' : '614-1234-5678'"
                                    v-model="mobileno" :removeCode="['pokiesroad', 'fastpokies'].includes (config.public.MERCHANT)"
                                    :removeFirstDigit="['mr8', 'powerlah'].includes(config.public.MERCHANT)"
                                    :isSpeedAuReg="['pokiesroad','fastpokies'].includes(config.public.MERCHANT)"
                                    inputMode="numeric" :disabled="false" />
                            </template>
                        </div>
                        <div class="mt-5">
                            <OtpInputRegister v-model="otp" storageKey="forgot_password_otp" ref="otpInput" :placeholder="$t('enter_otp_code')" @request="requestOtpHandler" inputClass="auth-input">
                                <div class="flex items-center justify-between mb-2">
                                    <div class="text-sm">{{$t('otp_code')}}</div>
                                    <DError v-model="otp" :maxlength="config.public.OTP_LENGTH"  required />
                                </div>
                            </OtpInputRegister>
                            <div class="mt-1 text-right">
                            <NuxtLink class="text-sm" :to="localePath('/login')">{{$t('login_now')}}
                            </NuxtLink>
                        </div>
                        </div>
                        <div class="mt-8">
                            <button type="submit" class="btn-primary w-full rounded-full disabled:opacity-50" :disabled="verifyingOtp || disablePhoneNoOtpVerify">{{$t('reset_password')}}</button>
                        </div>
                    </DForm>
                </template>
                <template v-if="loginStep == 2">
                    <DForm @submit="step2" novalidate>
                        <div class="grid gap-4 pt-4">
                            <div class="auth-login-text text-center pb-3">
                                <div class="text-sm md:text-base font-medium mb-1">{{ $t('set_new_code_number') }}</div>
                            </div>
                            <div>
                                <div class="flex items-center justify-between mb-2">
                                    <div class="text-sm">{{$t('new_password')}}</div>
                                    <DError v-model="newPassword" required :minlength="6" :maxlength="16" />
                                </div>
                                <PasswordInput v-model="newPassword" :placeholder="$t('enter_password')" selectClass="auth-input" />
                            </div>
                            <div class="mt-5">
                                <div class="flex items-center justify-between mb-2">
                                    <div class="text-sm">{{$t('confirm_new_password')}}</div>
                                    <DError v-model="confirmNewPassword" required :equalto="newPassword" />
                                </div>
                                <PasswordInput v-model="confirmNewPassword" :placeholder="$t('enter_password')" selectClass="auth-input" />
                            </div>
                            <div class="mt-8">
                                <button v-if="!settingNewPassword" type="submit" class="btn-primary w-full rounded-full disabled:opacity-50" :disabled="settingNewPassword">{{$t('confirm')}}</button>
                                <Spinner v-else />
                            </div>
                        </div>
                    </DForm>
                </template>
                <template v-else-if="loginStep == 3">
                    <div class="grid gap-4 py-[5.75rem] md:py-4">
                        <Lottie class="" file="success_signup.json" :width="250" />
                        <div class="auth-login-text text-center">
                            <div class="text-xs md:text-sm font-normal">{{ $t('reset_password_text_1') }}</div>
                            <div class="text-xs md:text-sm font-normal">{{ $t('reset_password_text_2') }}</div>
                        </div>
                    </div>
                </template>
            </div>
    
            
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const { $api, $toast } = useNuxtApp()
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
const router = useRouter()
const localePath = useLocalePath()
const mainStore = useMainStore()
const countryStore = useCountryStore()
const { t } = useI18n()

const loginStep = ref(1)
const phoneInputRef = ref()
const mobileno = ref('')
const otpInput = ref()
const forget_pass_email = ref('')
const forget_pass_username = ref('')
const forget_pass_mobileno = ref('')
const phoneError = ref(null)

const selectedCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        var buildOject = {
            text: dashboardStore.data.currency
        }
        return buildOject;
    }
    return null;
})

const disablePhoneNoConfirm = computed(() => {
    return mobileno.value.replaceAll('-','').length >= 10 ? false : true
})

const requestingPasswordForgot = ref(false)
const sendType = ref("")

const otp = ref('')
const verifyingOtp = ref(false)
const disablePhoneNoOtpVerify = computed(() => {
    return otp.value.length >= config.public.OTP_LENGTH ? false : true
})

const step1 = async (e) => {
    if (!e.isValid) return
    if (verifyingOtp.value) return

    const isPhoneValid = checkPhone()
    if ((!isPhoneValid && mainStore.selectedLoginTab == 'mobileno_login')) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }
    
    verifyingOtp.value = true

    let params = {}
    if(mainStore.selectedLoginTab == 'mobileno_login'){
        params = {
            type: 'forget',
            method: 'mobileno',
            value: forget_pass_mobileno.value ? forget_pass_mobileno.value.replaceAll('-','') :'',
            otp: otp.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            otp: otp.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            otp: otp.value,
        }
    }
    else{
        params = {}
    }

    const res = await $api('user/verify-forget-tac', params)

    verifyingOtp.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    loginStep.value = 2
}

const requestOtpHandler = async (e) => {
    if (requestingPasswordForgot.value) return
    requestingPasswordForgot.value = true
    let params = {}
    if(mainStore.selectedLoginTab == 'mobileno_login'){
        params = {
            type: 'forget',
            method: 'mobileno',
            value: forget_pass_mobileno.value ? forget_pass_mobileno.value.replaceAll('-','') :'',
            key:'mobileno'
        }
    }
    else if(mainStore.selectedLoginTab == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            key:'username'
        }
    }
    else if(mainStore.selectedLoginTab == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            key:'email'
        }
    }
    else{
        params = {}
    }
    const res = await $api('user/request-forget-tac', params)
    requestingPasswordForgot.value = false

    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    nextTick(() => {
        otpInput.value.start()
    })
}

const settingNewPassword = ref(false)
const newPassword = ref('')
const confirmNewPassword = ref('')

const step2 = async (e) => {
    if (!e.isValid) return
    if (settingNewPassword.value) return
    settingNewPassword.value = true

    let params = {}
    if(mainStore.selectedLoginTab == 'mobileno_login'){
        params = {
            type: 'forget',
            method: 'mobileno',
            value: forget_pass_mobileno.value ? forget_pass_mobileno.value.replaceAll('-','') :'',
            otp: otp.value,
            new_password: newPassword.value,
            confirm_new_password: confirmNewPassword.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            otp: otp.value,
            new_password: newPassword.value,
            confirm_new_password: confirmNewPassword.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            otp: otp.value,
            new_password: newPassword.value,
            confirm_new_password: confirmNewPassword.value,
        }
    }
    else{
        params = {}
    }

    const res = await $api('user/reset-login-password', params)

    settingNewPassword.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }

    loginStep.value = 3

    setTimeout(async () => {
        mobileno.value = ''
        sendType.value = ''
        otp.value = ''
        newPassword.value = ''
        confirmNewPassword.value = ''

        router.push(localePath('/login'))
    }, 3000)
}

const setActiveTab = (option) => {
    mainStore.selectedLoginTab = option.name
    forget_pass_email.value = ''
    forget_pass_mobileno.value = ''
    forget_pass_username.value = ''
}

const getAccessSettingLogin = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.settings && dashboardStore.data.access_settings.settings.login && dashboardStore.data.access_settings.settings.login.length > 0) {
        var getArray = [];
        for (let i = 0; i < dashboardStore.data.access_settings.settings.login.length; i++) {
            if (dashboardStore.data.access_settings.settings.login[i].value == '1') {
                getArray.push(dashboardStore.data.access_settings.settings.login[i])
            }
        }
        return getArray
    }
    else {
        return []
    }
})
const accessSetttingData = computed(()=>{
    if(dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings){
        return dashboardStore.data.access_settings
    }
    else{
        return false
    }
})

const checkPhone = () => {
    try {
        let lengthError = false
        const code = accessSetttingData?.value?.main_switches != 1 ? username.value.split('-')[0] : forget_pass_mobileno.value.split('-')[0]
        const number = forget_pass_mobileno.value.split('-').splice(1).join('').replace(/^0/, '')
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
</script>

<style scoped>

.forgot-pass-link {
	color: var(--primary)
}

.login-active-tab {
    color: var(--primary);
    position: relative;
    padding-bottom: 10px;
}

.login-active-tab::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    width: 100%;
    height: 2px;
    background-color: var(--primary);
    transform: translateX(-50%);
}
</style>