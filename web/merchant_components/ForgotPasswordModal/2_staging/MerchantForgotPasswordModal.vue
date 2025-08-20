<template>
    <Modal :show="show" @close="closeModal" :maxWidth="550" :containerClass="customClass">
        <div>
            <div class="relative">
                <button type="button" class="absolute top-[22px] right-[20px]" @click="closeModal">
                    <svg v-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                        <path
                            d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                            transform="translate(-4 -4)" />
                    </svg>
                    <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                    <!-- <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"> -->
                </button>
            </div>
            <div class="flex justify-between items-center border-b border-line py-3 pl-4 pr-[55px] bg-auth-modal-header">
                <div @click="mainStore.forgotPasswordModal = false" class="forgot-auth auth-logo-set relative">
                    <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                    <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
                </div>
                <button type="button" @click="pageHandler()" class="btn forgot-password-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ $t('login') }}</button>
            </div>
            <div class="p-4 mx-auto" style="max-width: 500px;">
                <div class="relative text-center mt-3">
                    <!-- <button @click="backHandler" type="button" class="absolute left-0 top-1/2 -translate-y-1/2">
                        <svg class="w-[25px] md:w-[30px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
                            <g fill="#fff" stroke="var(--primary)">
                                <circle cx="15" cy="15" r="15" stroke="none"/>
                                <circle cx="15" cy="15" r="14.5" fill="none"/>
                            </g>
                            <path d="m12.698 15.001 7.4-7.157a1.054 1.054 0 0 0 0-1.527 1.144 1.144 0 0 0-1.58 0l-8.191 7.925a1.054 1.054 0 0 0 0 1.527l8.193 7.92a1.144 1.144 0 0 0 1.58 0 1.054 1.054 0 0 0 0-1.527Z" fill="var(--primary)"/>
                        </svg>                
                    </button> -->
                    <div class="font-bold uppercase text-auth-title text-lg md:text-lg">{{ forgotPasswordStep == 1 || forgotPasswordStep == 2 ? $t('forgot_password') : $t("reset_password")}}</div>
                </div>
                <div v-if="getAccessSettingLogin.length > 1 && forgotPasswordStep == 1"
                    class="w-full grid mt-6  px-4 lg:!px-6 test multi_tab_bg"
                    :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                    <div v-for="(option, index) in getAccessSettingLogin" :key="index"
                        class="text-center cursor-pointer multi-login-tab"
                        :class="`${mainStore.selectedLoginTab == option.name ? 'login-active-tab' : ''}`" @click="setActiveTab(option)">
                        {{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`)
                        }}
                    </div>
                </div>
                <div class="pt-6 md:pb-6 relative">
                    <div v-show="forgotPasswordStep != 3" class="mx-auto" style="max-width: 500px;">
                        <DForm @submit="stepOneHandler" novalidate>
                            <div class="forgot_password_box p-4 md:p-5 rounded-[5px] outer-border">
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
                            <hr class="mt-6 mb-4">
                            <div>
                                <button v-if="!requesting" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{forgotPasswordStep == 1 ? $t("get_otp") : $t('submit')}}</button>
                                <Spinner v-else />
                            </div>
                            <div class="flex justify-center font-medium text-sm gap-2 mt-6 w-full text-center">
                                <div class="text-center auth-modal-text">{{ $t('already_have_an_account_question_mark') }}</div>
                                <button @click="triggerLogin" type="button" class="forgot-pass-link underline">{{ $t('login_now') }}</button>
                            </div>
                        </DForm>
                    </div>
                    <div v-show="forgotPasswordStep == 3" class="mx-auto" style="max-width: 500px;">
                        <DForm @submit="resetPassword" novalidate>
                            <div class="forgot_password_box p-4 md:p-5 rounded-[5px] outer-border">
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
                            <hr class="mt-6 mb-4">
                            <div>
                                <button v-if="!confirming" type="submit" class="btn primary !block mx-auto uppercase !py-[10px] rounded-md w-full">{{$t("submit")}}</button>
                                <Spinner v-else />
                            </div>
                        </DForm>
                    </div>
                    <div class="text-center mt-3 text-sm reg-contact-us-text" v-html="$t('contact_cs', {link: `${localePath('/contact-us')}`})"></div>
                </div>
            </div>
        </div>
    </Modal>
    
</template>

<script setup>
const { $api, $toast, $getCurrency, $pub } = useNuxtApp()
const { t, locale, locales } = useI18n()
const config = useRuntimeConfig()
const props = defineProps({
    show: Boolean
});
const emit = defineEmits(['close', 'submit'])
const closeModal = (e) => {
    emit('close');
}

const forgotPasswordStep = ref(1);
const dashboardStore = useDashboardStore()
const customClass = computed(() => {
    if (['jw8','wic11','champ191','uea8'].includes(config.public.MERCHANT)) {
        if (['MYR'].indexOf(dashboardStore.data?.currency) < 0) { 
            return '!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px] bg-auth-modal auth-skin'
        }            
    }
    return '!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px] bg-auth-modal'
})

const forget_pass_email = ref('')
const forget_pass_username = ref('')
const forget_pass_mobileno = ref('')

const pageHandler = () => {
    mainStore.loginModal = true
    mainStore.forgotPasswordModal = false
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
            key:'email',
            sendType: 'email'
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
    emit('close')
    emit('submit')
}

const mainStore = useMainStore()
/* const backHandler = () => {
    if (forgotPasswordStep.value == 3) {
        forgotPasswordStep.value = 2
    }
    else {
        mainStore.forgotPasswordModal = false
    }
} */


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

watch(() => props.show, (v) => {
    if (v) {
        getSettings();
    }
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

const triggerLogin = () => {
    mainStore.loginModal = true
    mainStore.forgotPasswordModal = false
}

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