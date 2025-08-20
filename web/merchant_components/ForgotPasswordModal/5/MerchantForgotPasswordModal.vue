<template>
    <div class="forgot-password-bg">
        <div class="border-b border-line py-3">
            <div class="container">
                <div class="flex justify-between items-center">
                    <div @click="mainStore.forgotPasswordModal = false" class="forgot-auth auth-logo-set relative">
                        <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                        <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
                    </div>
                    <NuxtLink :to="localePath('/login')" class="btn reg-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ t('login') }}</NuxtLink>
                </div>
            </div>
        </div>
        <div class="relative flex items-center gap-2 p-2.5 bg-primary text-white">
            <div @click="navigateToHome" class="svg-arrow-bg cursor-pointer w-[38px] h-[38px] rounded grid place-content-center">
                <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="18px" width="18px" xmlns="http://www.w3.org/2000/svg"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 73.4-73.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-128 128z"></path></svg>
            </div>
            <div class="font-bold uppercase">{{ forgotPasswordStep == 1 || forgotPasswordStep == 2 ? $t('forgot_password') : $t("reset_password")}}</div>
        </div>
        <div class="p-2.5">
            <div v-if="getAccessSettingLogin.length > 1 && forgotPasswordStep == 1"
                class="w-full login-nepal-tab border-b pb-2 grid gap-1 mb-3.5"
                :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                <div v-for="(option, index) in getAccessSettingLogin" :key="index" class="text-center cursor-pointer login-nepal-list" :class="`${mainStore.selectedLoginTab == option.name ? 'active' : ''}`" @click="setActiveTab(option)">
                    <div class="list grid place-content-center">
                        <img :src="$pub(`/img/icons/${option.name}.svg`)" alt="" class="w-[20px]">
                    </div>
                    <div class="text-sm pt-1">{{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`) }}</div>
                </div>
            </div>
            <div class="relative">
                <div v-show="forgotPasswordStep != 3" class="mx-auto" style="max-width: 500px;">
                    <DForm @submit="stepOneHandler" novalidate>
                        <div class="forgot_password_box">
                            <div class="o-input-wrapper" :class="{valid:forgotPasswordStep == 2}">
                                <div v-if="mainStore.selectedLoginTab == 'username_login'" class="login_modal_input">
                                    <input v-model="forget_pass_username" class="o-input !bg-[var(--o-phone-bg)]"
                                    :placeholder="$t('enter_your_username')" autocapitalize="off">
                                    <DError v-model="forget_pass_username" required />
                                </div>
                                <div v-if="mainStore.selectedLoginTab == 'email_login'" class="login_modal_input">
                                    <input v-model="forget_pass_email" class="o-input !bg-[var(--o-phone-bg)]"
                                    :placeholder="$t('enter_your_email')">
                                    <DError v-model="forget_pass_email" required validemail />
                                </div>
                                <div v-if="mainStore.selectedLoginTab == 'mobileno_login'" class="login_modal_input">
                                    <PhoneInput inputClass="o-input" :placeholder="$t('enter_your_mobileno')" v-model="forget_pass_mobileno" isLogin></PhoneInput>
                                    <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                                </div>
                            </div>
                            <div class="mt-5" v-if="forgotPasswordStep == 2">
                                <OtpInput v-model="otp" storageKey="forgotPassword" ref="otpInput" @request="requestForgotPassword({isValid: true})" inputClass="login-inp">
                                    <div>
                                        <DError v-model="otp" required />
                                    </div>
                                </OtpInput>
                            </div>
                        </div>
                        <div class="pt-5">
                            <button v-if="!requesting" type="submit" class="btn !bg-primary text-white w-full uppercase !py-[8px] rounded-md">{{forgotPasswordStep == 1 ? $t("get_otp") : $t('submit')}}</button>
                            <Spinner v-else />
                        </div>
                        <hr class="my-5">
                        <div class="text-sm text-center reg-contact-us-text">
                            <p>{{ $t('any_issues_please_contact') }}</p>
                            <NuxtLink :to="localePath('/contact-us')" class="lowercase">{{ $t('customer_service') }}</NuxtLink>
                        </div>
                    </DForm>
                </div>
                <div v-show="forgotPasswordStep == 3" class="mx-auto" style="max-width: 500px;">
                    <DForm @submit="resetPassword" novalidate>
                        <div class="forgot_password_box">
                            <div>
                                <PasswordInput :placeholder="$t('enter_your_password_dot')" v-model="password" tooltip selectClass="login-inp"></PasswordInput>
                                <div class="mt-1">
                                    <DError v-model="password" required validpassword />
                                </div>
                            </div>
                            <div class="mt-6">
                                <PasswordInput :placeholder="$t('enter_your_confirmation_password_dot')" v-model="confirm_password" tooltip selectClass="login-inp"></PasswordInput>
                                <div class="mt-1">
                                    <DError v-model="confirm_password" required :equalto="password" />
                                </div>
                            </div>
                        </div>
                        <div class="pt-5">
                            <button v-if="!confirming" type="submit" class="btn !bg-primary text-white uppercase !py-[8px] rounded-md w-full">{{$t("submit")}}</button>
                            <Spinner v-else />
                        </div>
                    </DForm>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $api, $toast, $getCurrency, $pub } = useNuxtApp()
const { t, locale, locales } = useI18n()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const localePath = useLocalePath()

const forgotPasswordStep = ref(1);
const forget_pass_email = ref('')
const forget_pass_username = ref('')
const forget_pass_mobileno = ref('')

const pageHandler = () => {
    mainStore.loginModal = true
    mainStore.forgotPasswordModal = false
}

const navigateToHome = () => {
    navigateTo(localePath('/login'), {
        replace: true
    })
}

/* step 1 */
const email = ref('');
const phoneNumber = ref('')

const username = ref('')
const requesting = ref(false)

const countryStore = useCountryStore()

const phoneError = ref(null)
const checkPhone = () => {
    try {
        let lengthError = false
        const [code, number] = forget_pass_mobileno.value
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

const stepOneHandler = (e) => {
    if (!e.isValid || requesting.value) return
        const isPhoneValid = checkPhone()
        if (!isPhoneValid && mainStore.selectedLoginTab == 'mobileno_login') {
            phoneError.value = t('error_validphone')
            return
        }
        else {
            phoneError.value = null
        }
    
    if (forgotPasswordStep.value == 1) {
        requestForgotPassword()
    }
    else if (forgotPasswordStep.value == 2) {
        verifyForgotPassword()
    }
}

const requestForgotPassword = async () => {
    if (requesting.value) return
    requesting.value = true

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
    requesting.value = false
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            username.value = res.data.username
            forgotPasswordStep.value = 2
            nextTick(() => {
                otpInput.value.start()
            })
        }
        else {
            $toast(false, res.msg)
        }
        return
    }
    nextTick(() => {
        otpInput.value.start()
    })
    username.value = res.data.username
    forgotPasswordStep.value = 2
}

/* step 2 */
const otp = ref('')
const otpInput = ref()

const verifyForgotPassword = async (e) => {
    if (otp.value.length != config.public.OTP_LENGTH || requesting.value) return
    requesting.value = true

    let params = {}
    if(mainStore.selectedLoginTab == 'mobileno_login'){
        params = {
            type: 'forget',
            method: 'mobileno',
            value: forget_pass_mobileno.value ? forget_pass_mobileno.value.replaceAll('-','') :'',
            key:'mobileno',
            otp: otp.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            key:'username',
            otp: otp.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            key:'email',
            otp: otp.value,
        }
    }
    else{
        params = {}
    }
    const res = await $api('user/verify-forget-tac', params)
    requesting.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    nextTick(() => {
        forgotPasswordStep.value = 3
    })
}

/* step 3 */
const password = ref("");
const confirm_password = ref("");
const confirming = ref(false)
const resetPassword = async (e) => {
    if (!e.isValid) return
    confirming.value = true

    let params = {}
    if(mainStore.selectedLoginTab == 'mobileno_login'){
        params = {
            type: 'forget',
            method: 'mobileno',
            value: forget_pass_mobileno.value ? forget_pass_mobileno.value.replaceAll('-','') :'',
            key:'mobileno',
            otp: otp.value,
            new_password: password.value,
            confirm_new_password: confirm_password.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            key:'username',
            otp: otp.value,
            new_password: password.value,
            confirm_new_password: confirm_password.value,
        }
    }
    else if(mainStore.selectedLoginTab == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            key:'email',
            otp: otp.value,
            new_password: password.value,
            confirm_new_password: confirm_password.value,
        }
    }
    else{
        params = {}
    }
    const res = await $api('user/reset-login-password', params)
    confirming.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    $toast(true, res.msg)
    navigateTo(localePath('/login'))
}


const loadingSettings = ref(true)
const forget_password_sendtype = ref("");
const generateSettings = () => {
    let settings =  window.forgotPasswordSettings && window.forgotPasswordSettings.data[$getCurrency()] || null;
    if (settings && settings.forget_password_sendtype) {  
        forget_password_sendtype.value = settings.forget_password_sendtype;
    }
    let mobileNumber = phoneNumber.value.split('-')[1] || ''
    phoneNumber.value = `${countryStore.data.filter(i => i.currency == $getCurrency())?.[0]?.code}-${mobileNumber}` 
    loadingSettings.value = false
}

const getSettings = async () => {
    if (!window.forgotPasswordSettings) {
        const res = await $api('setting/get-setting', {})
        if (!res.status) {
            loadingSettings.value = false
            $toast(res.status, res.msg)
            return
        }
        window.forgotPasswordSettings = res;
        generateSettings();
    } else {
        generateSettings();
    }
    loadingSettings.value = false
}


onMounted(() => {
    getSettings();
})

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
watch(()=>accessSetttingData.value, (newval)=>{
    if(!newval) return;
    if(newval.settings && newval.settings.login && newval.settings.login.length){
        if(!mainStore.selectedLoginTab){
            mainStore.selectedLoginTab =  newval.settings.login.find((data)=> data.value == 1)?.name
        }
    }
},{immediate: true})

const goPage = computed(() => {
    return `/${locale.value}/contact-us`
})

</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    background-color: var(--auth-modal-bg);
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
    height: 4px;
    background: var(--primary);
    transform: translateX(-50%);
}

.forgot-pass-link {
	color: var(--primary)
}

.auth-modal-text {
    color: var(--text-base);
}
</style>