<template>
    <div>
        <template v-if="loginStep == 1">
            <DForm @submit="phoneNoConfirm" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_your_phone_number') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('enter_your_phone_number_login') }}</div>
                    </div>
                    <div class="mx-auto max-w-[340px] md:max-w-[80%] px-3 w-full">
                        <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true"
                            :countryHide="true" icon="left" selectClass="auth-phone-input"
                            :placeholder="$t('enter_your_mobileno')" v-model="mobileno" inputMode="numeric"
                            :disabled="false" />
                        <DError class="pt-1 w-full text-center" v-model="mobileno" required />
                    </div>
                    <div class="relative pb-5">
                        <div class="relative px-3 max-w-[340px] md:max-w-[80%] mx-auto">
                            <PasswordInput v-model="password" :max-lengths="16" ref="passwordInputRef"
                                :placeholder="$t('enter_your_password')" selectClass="auth-input"></PasswordInput>
                        </div>
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="password" required />
                    </div>
                    <div class="mx-auto">
                        <button @click="loginStep = 2" type="button"
                            class="text-primary font-medium text-sm md:text-base underline">{{
                                $t('forgot_yout_password_question_mark') }}</button>
                    </div>
                    <div class="auth-signup-tnc text-xs md:text-sm font-normal text-center">
                        &nbsp;
                    </div>
                    <div class="w-full flex justify-center">
                        <div v-if="loggingIn" class="mb-6">
                            <Spinner />
                        </div>
                        <button v-else type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            :disabled="disablePhoneNoConfirm">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 2">
            <DForm @submit="phoneNoPasswordForgot" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('forgot_password') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('register_contactnumber_enter') }}</div>
                    </div>
                    <div class="relative pb-5 mx-auto max-w-[340px] md:max-w-[80%] px-3 w-full">
                        <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true"
                            :countryHide="true" icon="left" selectClass="auth-phone-input"
                            :placeholder="$t('enter_your_mobileno')" v-model="mobileno" inputMode="numeric"
                            :disabled="false" />
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="mobileno" required />
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            :disabled="disablePhoneNoConfirm">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 10">
            <DForm @submit="phoneNoOtpVerify" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3 relative">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_otp_code') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('number_digit_code_sent_to_user', {
                            n:
                                mobileno.replace(`${mobileno.split('-')[0]}-`, ''), digit: config.public.OTP_LENGTH
                        }) }}
                        </div>
                        <div class="absolute -bottom-2 w-full text-center text-[10px]">
                            <span class="text-text-light mr-1">{{ $t("didnt_receive_the_pin_number") }}</span>
                            <button type="button" class="inline" :class="{ 'opacity-80': !allowResend }"
                                :disabled="!allowResend" @click="resendOtp">{{ $t("resend_code_n", {
                                    n:
                                        `${resendSeconds}s`
                                }) }}</button>
                        </div>
                    </div>
                    <div class="relative mt-2 pb-5 px-3 mx-auto w-full max-w-[340px] md:max-w-[80%]">
                        <PasswordInput :max-lengths="config.public.OTP_LENGTH" v-model="otp" ref="pinInputRef2"
                            :placeholder="$t('otp_code')" :disabled="verifyingOtp" selectClass="auth-input"
                            inputmode="numeric"></PasswordInput>
                        <DError class="mt-1 absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="otp" required />
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            :disabled="verifyingOtp || disablePhoneNoOtpVerify">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 11">
            <DForm @submit="phoneNoNewPassword" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('please_enter_password_signup') }}
                        </div>
                    </div>
                    <div class="relative pb-5">
                        <div class="relative px-3 max-w-[340px] md:max-w-[80%] mx-auto">
                            <PasswordInput :max-lengths="16" v-model="newPassword" ref="passwordInputRef3"
                                :placeholder="$t('enter_your_password')" selectClass="auth-input"></PasswordInput>
                        </div>
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="newPassword" required />
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            :disabled="settingNewPassword || disablePhoneNoNewPassword">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 12">
            <div class="grid gap-4 py-[5.75rem] md:py-4">
                <Lottie class="" file="success_signup.json" :width="250" />
                <div class="auth-login-text text-center">
                    <div class="text-xs md:text-sm font-normal">{{ $t('reset_password_text_1') }}</div>
                    <div class="text-xs md:text-sm font-normal">{{ $t('go_to_the_automatic_login_page_in') }}</div>
                </div>
            </div>
        </template>
    </div>
</template>

<script setup>
const { $api, $toast, $trackEvent } = useNuxtApp()
const { isMobile } = useDevice();
const dashboardStore = useDashboardStore()
const selectedCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        var buildOject = {
            text: dashboardStore.data.currency
        }
        return buildOject;
    }
    return null;
})


const passwordInputRef = ref()
const passwordInputRef3 = ref()

const loginStep = ref(1)
const phoneInputRef = ref()
const pinInputRef2 = ref()
const mobileno = ref('')

// load mobile number
onBeforeMount(() => {
    if (window.authMobileNo) {
        mobileno.value = window.authMobileNo
    }
})

// save mobile number
onBeforeUnmount(() => {
    window.authMobileNo = mobileno.value
})

const password = ref('')
const disablePhoneNoConfirm = computed(() => {
    return mobileno.value.replaceAll('-', '').length >= 10 ? false : true
})
const disablePhoneNoPassword = computed(() => {
    return password.value.length >= 6 ? false : true
})

const loggingIn = ref(false)
const userStore = useUserStore()
const mainStore = useMainStore()

const config = useRuntimeConfig()

const phoneNoConfirm = async (e) => {
    if (!e.isValid) return
    loggingIn.value = true

    let cc = mobileno.value.split('-')[0];
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '');
    mn = mn.replaceAll('-', '');

    let param = {
        mobileno: `${cc}${mn}`,
        type: "mobileno",
        password: password.value
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        param.mobile_check = 1
    }
    else {
        param.mobile_check = 0
    }

    const res = await userStore.login(param)
    loggingIn.value = false;
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    mobileno.value = ''
    mainStore.loginModal = false;
}

const requestingPasswordForgot = ref(false)
const sendType = ref("")

const phoneNoPasswordForgot = async () => {
    if (requestingPasswordForgot.value) return
    requestingPasswordForgot.value = true

    let cc = mobileno.value.split('-')[0]
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '')
    mn = mn.replaceAll('-', '')
    // let setMobileNo = mn.substring(1);

    const res = await $api('user/request-forget-tac', {
        type: 'forget',
        method: 'mobileno',
        key: 'mobileno',
        value: `${cc}${mn}`,
    })
    requestingPasswordForgot.value = false

    if (res.status || (!res.status && res.code == 140014)) {
        let timer = 0 // Countdown Timer
        if (res?.data?.data && res.data.data.indexOf('*') >= 0) {
            timer = 60 * 5
        } else {
            let validTill = new Date(res.data.data.slice(0, res.data.data.indexOf('GMT') - 1))
            let currTime = new Date()
            let remainder = Math.ceil((validTill - currTime) / 1000)
            timer = remainder
        }

        nextTick(() => {
            startResendTimer(timer)
        })
    }


    if (!res.status) {
        if (res.code == 140014) { // otp still active
            loginStep.value = 10
            // if (pinInputRef2.value) {
            //     pinInputRef2.value.focus()
            // }
        } else {
            $toast(false, res.msg)
        }
        return
    }
    sendType.value = res.data.sendType
    loginStep.value = 10
    // setTimeout(() => {
    //     if (pinInputRef2.value) {
    //         pinInputRef2.value.focus()
    //     }
    // }, 400)
}


const otp = ref('')
const verifyingOtp = ref(false)
const disablePhoneNoOtpVerify = computed(() => {
    return otp.value.length >= 4 ? false : true
})

const phoneNoOtpVerify = async (e) => {
    if (!e.isValid) return
    if (verifyingOtp.value) return
    verifyingOtp.value = true

    let cc = mobileno.value.split('-')[0]
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '')
    mn = mn.replaceAll('-', '')

    let param = {
        username: `${cc}${mn}`,
        otp: otp.value,
        method: 'mobileno',
        key: 'mobileno',
        value: `${cc}${mn}`,
        type: 'forget'
    }

    const res = await $api('user/verify-forget-tac', param)

    verifyingOtp.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    loginStep.value = 11

    // setTimeout(() => {
    //     passwordInputRef3.value.focus()
    // }, 400)
}

const settingNewPassword = ref(false)
const newPassword = ref('')
const disablePhoneNoNewPassword = computed(() => {
    return newPassword.value.length >= 6 ? false : true
})

const phoneNoNewPassword = async (e) => {
    if (!e.isValid) return
    if (settingNewPassword.value) return
    settingNewPassword.value = true

    let cc = mobileno.value.split('-')[0]
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '')
    mn = mn.replaceAll('-', '')

    let param = {};

    param = {
        type: 'forget',
        value: `${cc}${mn}`,
        new_password: newPassword.value,
        method: 'mobileno',
        key: "mobileno",
        confirm_new_password: newPassword.value,
        otp: otp.value
    }

    const res = await $api('user/reset-login-password', param)

    settingNewPassword.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }

    loginStep.value = 12

    setTimeout(async () => {
        mobileno.value = ''
        password.value = ''
        sendType.value = ''
        otp.value = ''
        newPassword.value = ''
        loginStep.value = 1
    }, 3000)
}

let resendTimer = null
const resendSeconds = ref(120)
const allowResend = ref(false)
const startResendTimer = (sec) => {
    allowResend.value = false
    resendSeconds.value = sec
    clearInterval(resendTimer)
    resendTimer = setInterval(() => {
        resendSeconds.value = resendSeconds.value - 1
        if (resendSeconds.value <= 0) {
            allowResend.value = true
            clearInterval(resendTimer)
            resendTimer = null
        }
    }, 1000)
}

const resendOtp = () => {
    phoneNoPasswordForgot()
}

const getPhoneInputRef = computed(() => {
    if (phoneInputRef.value) {
        return true;
    }
    return false;
})

watch(() => getPhoneInputRef.value, (isTrue) => {
    if (isTrue) {
        phoneInputRef.value.focus()
    }
})

</script>