<template>
    <div>
        <template v-if="loginStep == 1">
            <DForm @submit="phoneNoConfirm" novalidate>
                <div class="grid gap-4 pt-1">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_your_phone_number_slash_username') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('phone_number_slash_username_used_to_login') }}</div>
                    </div>
                    <div class="relative mb-2 pb-2">
                        <div class="relative px-3 flex gap-2">
                            <div class="relative flex-grow">
                                <input v-if="showUsernameInput" ref="usernameInputRef" type="text"
                                    class="o-input auth-input-wrapper my-2 text-[10px] md:text-sm"
                                    :class="{ 'text-center': config.public.MERCHANT == 'roiluck99' }"
                                    :placeholder="$t('username_or_phone_number')"
                                    v-model="username" autocapitalize="off">
                                <PhoneInputAsia24 v-else ref="phoneInputRef" :selectedCurrency="selectedCurrency"
                                    :countryDisabled="true" :countryHide="true" icon="left"
                                    selectClass="auth-phone-input" :placeholder="$t('login_placeholder_phone_number')"
                                    v-model="mobileno" inputMode="numeric" :disabled="false" />
                            </div>
                        </div>
                        <DError v-if="showUsernameInput" ref="usernameErrRef"
                            class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="username" required />
                        <DError v-else ref="mobilenoErrRef"
                            class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="mobileno" required validphone />
                    </div>
                    <div class="auth-signup-tnc text-xs md:text-sm font-normal text-center">
                        &nbsp;
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn md:rounded-full text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            :disabled="disablePhoneNoConfirm">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 2">
            <DForm @submit="phoneNoPassword" novalidate>
                <div class="grid gap-4 pt-1">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('password') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('please_enter_password_login') }}</div>
                    </div>
                    <div class="relative mb-2 pb-3">
                        <div class="relative px-3 flex gap-2">
                            <div class="relative flex-grow">
                                <PinInput v-show="showPinPwdInput" class="auth-pin-input ms-[0px] md:ms-[50px]"
                                    v-model="password" ref="pinInputRef" type="password" :length="6"
                                    :disabled="loggingIn" inputMode="numeric" />
                                <PasswordInput v-show="!showPinPwdInput"
                                    class="auth-input-wrapper absolute top-0 left-0 my-[5px]" v-model="passwordTxt"
                                    ref="passwordInputRef" :placeholder="$t('enter_your_password')"
                                    selectClass="auth-input"></PasswordInput>
                            </div>
                            <div class="relative flex items-center">
                                <button type="button"
                                    class="auth-pwd-toggle-btn rounded-2xl px-2 py-1 min-w-[40px] text-[10px] md:text-sm"
                                    @click="togglePwdInput">{{ showPinPwdInput ? 'ABC' : '123' }}</button>
                            </div>
                        </div>
                        <DError v-if="showPinPwdInput" ref="pwdErrRef"
                            class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="password" required />
                        <DError v-else ref="pwdTxtErrRef"
                            class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="passwordTxt" required :minlength="6" :maxlength="16" />
                    </div>
                    <!-- <div class="md:hidden pb-0">
                        <NumberKeypad v-show="showPinPwdInput" @enter="(e) => pinInputRef.insertPin(e)" @del="pinInputRef.removePin()" />
                    </div> -->
                    <div class="block md:hidden mx-auto">
                        <button @click="phoneNoPasswordForgot" type="button"
                            class="text-primary font-medium text-sm md:text-base underline">{{
                                $t('forgot_yout_password_question_mark') }}</button>
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]"
                            :disabled="loggingIn || disablePhoneNoPassword">{{ $t('confirm') }}</button>
                    </div>
                    <div class="hidden md:block mx-auto">
                        <button @click="phoneNoPasswordForgot" type="button"
                            class="text-primary font-medium text-sm md:text-base underline">{{
                                $t('forgot_yout_password_question_mark') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 10">
            <DForm @submit="phoneNoOtpVerify" novalidate>
                <div class="grid gap-4 pt-1">
                    <div class="auth-login-text text-center pb-3 relative">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_otp_code') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('number_digit_code_sent_to_user', {
                            digit:
                                config.public.OTP_LENGTH, n: config.public.MERCHANT == 'roiluck99' && config.public.ENV !=
                                    'production' ? forgotPasswordPhone : mobileno.replace(`${mobileno.split('-')[0]}-`,'') }) }}
                        </div>
                        <div class="absolute -bottom-2 w-full text-center text-[10px]">
                            <span class="text-text-light mr-1">{{ $t("didnt_receive_the_pin_number") }}</span>
                            <button type="button" class="inline" :class="{ 'opacity-80': !allowResend }"
                                :disabled="!allowResend" @click="resendOtp">{{ $t("resend_code_n", {
                                    n:
                                `${resendSeconds}s`})}}</button>
                        </div>
                    </div>
                    <div class="relative mb-2 pb-3">
                        <PinInput ref="pinInputRef2" :length="config.public.OTP_LENGTH" v-model="otp"
                            class="auth-pin-input" :disabled="verifyingOtp" inputMode="numeric" />
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="otp" required />
                    </div>
                    <!-- <div class="md:hidden pb-10">
                        <NumberKeypad @enter="(e) => pinInputRef2.insertPin(e)" @del="pinInputRef2.removePin()" />
                    </div> -->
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
                <div class="grid gap-4 pt-1">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('set_new_code_number') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('enter_the_6_digit_code_to_log_in') }}</div>
                    </div>
                    <div class="relative mb-2 pb-3">
                        <div class="relative px-3 flex gap-2">
                            <div class="relative flex-grow">
                                <PinInput v-show="showNewPinPwdInput" class="auth-pin-input ms-[0px] md:ms-[50px]"
                                    v-model="newPassword" ref="pinInputRef3" type="password" :length="6"
                                    :disabled="settingNewPassword" inputMode="numeric" />
                                <PasswordInput v-show="!showNewPinPwdInput"
                                    class="auth-input-wrapper absolute top-0 left-0 my-[5px]" v-model="newPasswordTxt"
                                    ref="passwordInputRef3" :placeholder="$t('enter_your_password')"
                                    selectClass="auth-input"></PasswordInput>
                            </div>
                            <div class="relative flex items-center">
                                <button type="button"
                                    class="auth-pwd-toggle-btn rounded-2xl px-2 py-1 min-w-[40px] text-[10px] md:text-sm"
                                    @click="toggleNewPwdInput">{{ showNewPinPwdInput ? 'ABC' : '123' }}</button>
                            </div>
                        </div>
                        <DError v-if="showNewPinPwdInput" ref="newPwdErrRef"
                            class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="newPassword" required />
                        <DError v-else ref="newPwdTxtErrRef"
                            class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="newPasswordTxt" required :minlength="6" :maxlength="16" />
                    </div>
                    <!-- <div class="md:hidden pb-10">
                        <NumberKeypad v-show="showNewPinPwdInput" @enter="(e) => pinInputRef3.insertPin(e)" @del="pinInputRef3.removePin()" />
                    </div> -->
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
const { $api, $toast } = useNuxtApp()
const { isMobile } = useDevice();
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
const selectedCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        var buildOject = {
            text: dashboardStore.data.currency
        }
        return buildOject;
    }
    return null;
})

const pwdErrRef = ref()
const pwdTxtErrRef = ref()
const passwordInputRef = ref()
const showUsernameInput = ref(['roiluck99'].includes(config.public.MERCHANT)  ? true : false)
const showPinPwdInput = ref(true)
const passwordTxt = ref('')
const togglePwdInput = () => {
    password.value = ''
    passwordTxt.value = ''
    nextTick(() => {
        pwdErrRef.value?.clear()
        pwdTxtErrRef.value?.clear()
    })
    showPinPwdInput.value = !showPinPwdInput.value
    nextTick(() => {
        if (!showPinPwdInput.value) {
            pinInputRef.value.clear()
            passwordInputRef.value.focus()
        } else {
            pinInputRef.value.focusStart()
        }
    })
}

const newPwdErrRef = ref()
const newPwdTxtErrRef = ref()
const passwordInputRef3 = ref()
const showNewPinPwdInput = ref(true)
const newPasswordTxt = ref('')
const toggleNewPwdInput = () => {
    newPassword.value = ''
    newPasswordTxt.value = ''
    nextTick(() => {
        newPwdErrRef.value?.clear()
        newPwdTxtErrRef.value?.clear()
    })
    showNewPinPwdInput.value = !showNewPinPwdInput.value
    nextTick(() => {
        if (!showNewPinPwdInput.value) {
            pinInputRef3.value.clear()
            passwordInputRef3.value.focus()
        } else {
            pinInputRef3.value.focusStart()
        }
    })
}

const usernameErrRef = ref()
const mobilenoErrRef = ref()

const toggleUserInput = () => {
    username.value = ''
    mobileno.value = ''
    nextTick(() => {
        newPwdErrRef.value?.clear()
        newPwdTxtErrRef.value?.clear()
    })
    showUsernameInput.value = !showUsernameInput.value
    nextTick(() => {
        if (showUsernameInput.value) {
            usernameInputRef.value.focus()
        } else {
            phoneInputRef.value.focus()
        }
    })
}


const loginStep = ref(1)
const phoneInputRef = ref()
const usernameInputRef = ref()
const pinInputRef = ref()
const pinInputRef2 = ref()
const pinInputRef3 = ref()
const mobileno = ref('')
const username = ref('')

onMounted(() => {
    setTimeout(() => {
        phoneInputRef.value.focus()
    }, 400)
})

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
    if (showUsernameInput.value) {
        return username.value.length > 0 ? false : true
    } else {
        return mobileno.value.replaceAll('-', '').length >= 10 ? false : true
    }
})
const disablePhoneNoPassword = computed(() => {
    if (showPinPwdInput.value) {
        return password.value.length >= 6 ? false : true
    } else {
        return passwordTxt.value.length >= 6 && passwordTxt.value.length <= 16 ? false : true
    }
})

const loggingIn = ref(false)
const userStore = useUserStore()
const mainStore = useMainStore()

const phoneNoConfirm = (e) => {
    if (!e.isValid) return
    loginStep.value = 2

    setTimeout(() => {
        if (showPinPwdInput.value) {
            pinInputRef.value.focusStart()
        } else {
            passwordInputRef.value.focus()
        }
    }, 400)
}

const phoneNoPassword = async (e) => {
    if (!e.isValid) return

    loggingIn.value = true
    let param = {
        username: showUsernameInput.value ? username.value : mobileno.value.replaceAll('-', ''),
        password: showPinPwdInput.value ? password.value : passwordTxt.value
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
    mainStore.authModal = false;
    mainStore.regModal = false;
    mainStore.loginModal = false;
}

const requestingPasswordForgot = ref(false)
const sendType = ref("")
const forgotPasswordPhone = ref("")

const phoneNoPasswordForgot = async () => {
    if (requestingPasswordForgot.value) return
    requestingPasswordForgot.value = true

    let cc = mobileno.value.split('-')[0]
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '')
    mn = mn.replaceAll('-', '')
    let setMobileNo = mn.substring(1);

    let reqValue = showUsernameInput.value ? username.value : `${cc}${setMobileNo}`

    const res = await $api('user/request-forget-tac', {
        sendType: 'mobile',
        type: 'forget',
        key: showUsernameInput.value ? 'username' : 'mobileno',
        value: reqValue,
    })
    requestingPasswordForgot.value = false

    if (res.status || (!res.status && res.code == 140014)) {
        forgotPasswordPhone.value = res.data.data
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
            setTimeout(() => {
                pinInputRef2.value.focusStart()
            }, 400)
        } else {
            $toast(false, res.msg)
        }
        return
    }
    sendType.value = res.data.sendType
    loginStep.value = 10
    setTimeout(() => {
        pinInputRef2.value.focusStart()
    }, 400)
}


const otp = ref('')
const verifyingOtp = ref(false)
const disablePhoneNoOtpVerify = computed(() => {
    return otp.value.length >= config.public.OTP_LENGTH ? false : true
})

const phoneNoOtpVerify = async (e) => {
    if (!e.isValid) return
    if (verifyingOtp.value) return
    verifyingOtp.value = true

    let cc = mobileno.value.split('-')[0]
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '')
    mn = mn.replaceAll('-', '')

    const res = await $api('user/verify-forget-tac', {
        username: showUsernameInput.value ? username.value : `${cc}${mn}`,
        otp: otp.value,
        sendType: 'mobile',
        type: 'forget'
    })

    verifyingOtp.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    loginStep.value = 11

    setTimeout(() => {
        if (showPinPwdInput.value) {
            pinInputRef3.value.focusStart()
        } else {
            passwordInputRef3.value.focus()
        }
    }, 400)
}

const settingNewPassword = ref(false)
const newPassword = ref('')
const disablePhoneNoNewPassword = computed(() => {
    if (showNewPinPwdInput.value) {
        return newPassword.value.length >= 6 ? false : true
    } else {
        return newPasswordTxt.value.length >= 8 && newPasswordTxt.value.length <= 16 ? false : true
    }
})

const phoneNoNewPassword = async (e) => {
    if (!e.isValid) return
    if (settingNewPassword.value) return
    settingNewPassword.value = true

    let cc = mobileno.value.split('-')[0]
    let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`, '')
    mn = mn.replaceAll('-', '')

    const res = await $api('user/reset-login-password', {
        type: 'verify-mobile',
        username: showUsernameInput.value ? username.value : `${cc}${mn}`,
        new_password: newPassword.value,
        confirm_new_password: newPassword.value,
        otp: otp.value
    })

    settingNewPassword.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }

    loginStep.value = 12

    setTimeout(async () => {
        mobileno.value = ''
        password.value = ''
        passwordTxt.value = ''
        sendType.value = ''
        otp.value = ''
        newPassword.value = ''
        newPasswordTxt.value = ''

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
</script>