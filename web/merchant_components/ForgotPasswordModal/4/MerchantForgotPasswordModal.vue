<template>
    <div class="text-text-home p-0 lg:p-8 flex flex-col flex-grow">
        <h2 class="font-bold text-xl text-center hidden lg:block mb-7">{{ $t('forgot_password') }}</h2>
        <div class="bg-auth-modal py-10 px-6 lg:max-w-[500px] mx-auto flex-grow w-full">
            <NuxtLink v-if="isMobile" :to="localePath('/')" class="mobile_auth_back_btn">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </NuxtLink>
            <NuxtLink :to="localePath('/')">
                <img :src="$pub('/img/logo.png')" :class="['powerlah','pokiesroad'].includes(config.public.MERCHANT) ? 'w-[120px] md:w-[180px]' : 'w-[80px] md:w-[120px]'" :alt="config.public.TITLE" class="mx-auto">
            </NuxtLink>
            <div class="mx-auto max-w-[500px]">
                <template v-if="loginStep == 1">
                    <DForm @submit="step1" novalidate>
                        <div class="mt-8">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('phone_number')}}</div>
                                <DError v-model="mobileno" required validphone />
                            </div>
                            <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true" :countryHide="true" selectClass="auth-phone-input" :placeholder="(config.public.MERCHANT != 'pokiesroad') ? '016-123-4567' : '614-1234-5678'" v-model="mobileno" :removeCode="['pokiesroad'].includes(config.public.MERCHANT)" :removeFirstDigit="['mr8', 'fastpokies', 'powerlah'].includes(config.public.MERCHANT)" inputMode="numeric" :disabled="false" />
                        </div>
                        <div class="mt-5">
                            <OtpInputRegister v-model="otp" storageKey="forgot_password_otp" ref="otpInput" :placeholder="$t('enter_otp_code')" @request="requestOtpHandler" inputClass="auth-input">
                                <div class="flex items-center justify-between mb-2">
                                    <div class="text-sm">{{$t('otp_code')}}</div>
                                    <DError v-model="otp" :maxlength="config.public.OTP_LENGTH"  required />
                                </div>
                            </OtpInputRegister>
                        </div>
                        <div class="mt-8">
                            <button type="submit" class="btn-primary w-full rounded-full disabled:opacity-50" :disabled="disablePhoneNoConfirm || verifyingOtp || disablePhoneNoOtpVerify">{{$t('reset_password')}}</button>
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

const loginStep = ref(1)
const phoneInputRef = ref()
const mobileno = ref('')
const otpInput = ref()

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
    verifyingOtp.value = true

    const res = await $api('user/verify-forget-tac', {
        username: mobileno.value.replaceAll('-',''),
        otp: otp.value,
        sendType: 'mobile',
        type: 'forget'
    })

    verifyingOtp.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    loginStep.value = 2
}

const requestOtpHandler = async (e) => {
    if (disablePhoneNoConfirm.value) return

    if (requestingPasswordForgot.value) return
    requestingPasswordForgot.value = true
    const res = await $api('user/request-forget-tac', {
        sendType: 'mobile',
        type: 'forget',
        key: 'mobileno',
        value: mobileno.value.replaceAll('-','')
    })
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

    const res = await $api('user/reset-login-password', {
        username: mobileno.value.replaceAll('-',''),
        new_password: newPassword.value,
        confirm_new_password: confirmNewPassword.value,
        otp: otp.value
    })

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
</script>