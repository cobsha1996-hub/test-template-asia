<template>
    <Modal :show="show" @close="closeModal" :maxWidth="550" containerClass="!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px] bg-auth-modal">
        <div>
            <div class="relative">
                <button type="button" class="absolute top-[22px] right-[20px]" @click="closeModal">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>
            <div class="flex justify-center items-center border-b border-line py-3 pl-4 bg-auth-modal-header">
                <NuxtLink :to="localePath('/')" class="max-w-[90px] lg:max-w-[80px] mr-2">
                    <img class="max-w-full" alt="logo" :src="$pub('/img/logo-dynamic.png')" />
                </NuxtLink>
                <!-- <button type="button" @click="pageHandler()" class="btn forgot-password-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ $t('login') }}</button> -->
            </div>
            <div class="p-4 mx-auto" style="max-width: 500px;">
                <div class="relative text-center mt-3">
                    <div class="font-bold uppercase text-auth-title text-lg md:text-lg">{{ forgotPasswordStep == 1 || forgotPasswordStep == 2 ? $t('forgot_password') : $t("reset_password")}}</div>
                </div>
                <div class="pt-6 relative">
                    <Spinner class="mt-5" v-if="loadingSettings" />
                    <div v-show="forgotPasswordStep != 3" class="mx-auto" style="max-width: 500px;">
                        <DForm @submit="stepOneHandler" novalidate>
                            <div class="o-input-wrapper" :class="{valid:forgotPasswordStep == 2}">
                                <div v-if="forget_password_sendtype == 'email'">
                                    <div class="auth-inp-label mb-1">{{ $t('email') }}</div>
                                    <input v-model="email" class="o-input !bg-[var(--o-phone-bg)]" :placeholder="$t('enter_email')" :disabled="forgotPasswordStep == 2">
                                    <div class="mt-1">
                                        <DError v-model="email" required validemail />
                                    </div>
                                </div>
                                <div v-else>
                                    <div class="auth-inp-label mb-1">{{ $t('otp_code') }}</div>
                                    <PhoneInput v-model="phoneNumber" :disabled="forgotPasswordStep == 2" />
                                    <div class="mt-1">
                                        <!-- <DError v-model="phoneNumber" required validphone /> -->
                                        <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-5" v-if="forgotPasswordStep == 2">
                                <OtpInput v-model="otp" storageKey="forgotPassword" ref="otpInput" @request="requestForgotPassword({isValid: true})" inputClass="login-inp">
                                    <div>
                                        <DError v-model="otp" required />
                                    </div>
                                </OtpInput>
                            </div>
                            <hr class="mt-6 mb-4">
                            <div>
                                <button v-if="!requesting" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-full">{{forgotPasswordStep == 1 ? $t("get_otp") : $t('submit')}}</button>
                                <Spinner v-else />
                            </div>
                        </DForm>
                    </div>
                    <div v-show="forgotPasswordStep == 3" class="mx-auto" style="max-width: 500px;">
                        <DForm @submit="resetPassword" novalidate>
                            <div>
                                <div class="auth-inp-label mb-1">{{ $t('new_password') }}</div>
                                <PasswordInput :placeholder="$t('enter_your_password_dot')" v-model="password" tooltip selectClass="login-inp"></PasswordInput>
                                <div class="mt-1">
                                    <DError v-model="password" required validpassword />
                                </div>
                            </div>
                            <div class="mt-6">
                                <div class="auth-inp-label mb-1">{{ $t('confirm_new_password') }}</div>
                                <PasswordInput :placeholder="$t('enter_your_confirmation_password_dot')" v-model="confirm_password" tooltip selectClass="login-inp"></PasswordInput>
                                <div class="mt-1">
                                    <DError v-model="confirm_password" required :equalto="password" />
                                </div>
                            </div>
                            <hr class="mt-6 mb-4">
                            <div>
                                <button v-if="!confirming" type="submit" class="btn primary !block mx-auto uppercase !py-[10px] rounded-md w-full">{{$t("submit")}}</button>
                                <Spinner v-else />
                            </div>
                        </DForm>
                    </div>
                    <div class="mt-6 flex justify-center">
                        <a class="flex items-center text-sm reg-contact-us-text font-bold cursor-pointer" :href="localePath('/contact-us')" target="_blank">
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" class="mr-2">
                                <g transform="translate(-0.5 -9)">
                                    <path  d="M3.442,26.184h-.1a2.791,2.791,0,0,1-2.009-.862A3,3,0,0,1,.5,23.24V20.952a3,3,0,0,1,.832-2.082,2.791,2.791,0,0,1,2.009-.862h.992v-.025A8.829,8.829,0,0,1,13,9a8.829,8.829,0,0,1,8.667,8.983v.025h.992a2.791,2.791,0,0,1,2.009.862,3,3,0,0,1,.832,2.082V23.24a3,3,0,0,1-.832,2.082,2.791,2.791,0,0,1-2.009.862H21.283a.487.487,0,0,1-.35-.15.523.523,0,0,1-.145-.363V17.983A7.934,7.934,0,0,0,13,9.911a7.934,7.934,0,0,0-7.788,8.072v7.688a.523.523,0,0,1-.145.363.487.487,0,0,1-.35.15h-.4a5.161,5.161,0,0,0,5.068,5.21h.85a2.175,2.175,0,0,1,.561-1.065,2.039,2.039,0,0,1,1.467-.63h1.465a2.152,2.152,0,0,1,0,4.3H12.268a2.1,2.1,0,0,1-2.029-1.7h-.85a6.057,6.057,0,0,1-5.947-6.121Zm11.487,5.665a1.219,1.219,0,0,0-1.2-1.24H12.268a1.175,1.175,0,0,0-.846.363,1.263,1.263,0,0,0-.35.877,1.219,1.219,0,0,0,1.2,1.24h1.465A1.219,1.219,0,0,0,14.929,31.849Zm-10.6-12.93H3.341a1.927,1.927,0,0,0-1.387.6,2.071,2.071,0,0,0-.575,1.438V23.24a2.071,2.071,0,0,0,.575,1.438,1.927,1.927,0,0,0,1.387.6h.992Zm17.334,0v6.354h.992a1.927,1.927,0,0,0,1.387-.6,2.071,2.071,0,0,0,.575-1.438V20.952a2.071,2.071,0,0,0-.575-1.438,1.927,1.927,0,0,0-1.387-.6Z" fill="currentColor"/>
                                </g>
                            </svg>
                            {{ $t('contact_us') }}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </Modal>
    
</template>

<script setup>
const { $api, $toast, $getCurrency } = useNuxtApp()
const { t } = useI18n()
const config = useRuntimeConfig()
const props = defineProps({
    show: Boolean
});
const emit = defineEmits(['close', 'submit'])
const closeModal = (e) => {
    emit('close');
}
const forgotPasswordStep = ref(1);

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
        const [code, number] = phoneNumber.value.split('-')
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
    if (!isPhoneValid) {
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

    var tacValue = phoneNumber.value.replace('-', '');
    var keyValue = "mobileno";
    if (forget_password_sendtype.value == "email") {
        tacValue = email.value;
        keyValue = "email";
    }

    const res = await $api('user/request-forget-tac', {
        sendType: forget_password_sendtype.value,
        type: 'forget',
        key: keyValue,
        value: tacValue

    })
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
    const res = await $api('user/verify-forget-tac', {
        username: username.value,
        otp: otp.value,
        sendType: 'mobile',
        type: 'forget'
    })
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
    const res = await $api('user/reset-login-password', {
        username: username.value,
        new_password: password.value,
        confirm_new_password: confirm_password.value,
        otp: otp.value
    })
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

</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    background-color: var(--auth-modal-bg);
}
</style>