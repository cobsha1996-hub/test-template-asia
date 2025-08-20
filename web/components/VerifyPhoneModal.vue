<template>
    <Modal :show="userStore.verifyPhoneModal" @close="handleClose" :maxWidth="500">
        <div v-if="dashboardStore.ready && dashboardStore.data" class="relative">
            <button type="button" class="absolute top-0 right-0 btn-size-32" @click="handleClose">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-close w-4 h-4"></Icon>
                <svg v-else-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                    <path
                        d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                        transform="translate(-4 -4)" />
                </svg>
                <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button>
            <div v-if="addMobile">
                <div class="text-center font-bold text-[22px] pt-5">{{ $t("verify_mobile_number") }}</div>
                <div class="pt-5 md:pb-7 flex justify-center">
                    <DForm @submit="submitPhone">
                        <div class="flex flex-col justify-center items-center gap-2" :class="isMobile ? 'w-[300px]' : 'w-[400px]'">
                            <div class="text-center text-xs sm:text-sm">{{ $t("please_request_the_otp_to_be_sent_to_your_phone") }}</div>
                            <div class="w-full" :class="isMobile ? 'my-2' : 'my-4'">
                                <div class="w-full flex gap-2 mb-2" :class="isMobile ? 'max-w-[300px]' : ''">
                                    <div v-if="userCountry"
                                        class="o-input !flex items-center !bg-content-light !border-[#393939] !rounded-md"
                                        style="width: auto;">
                                        <img :src="userCountry.image" style="width:1.25rem">
                                        <div class="pl-1 px-5 flex-shrink-0">{{ userCountry.dialCode }}
                                        </div>
                                    </div>
                                    <input v-if="userCountry"
                                        class="o-input flex-grow o-number !bg-content-light !border-[#393939] !rounded-md"
                                        :placeholder="$t('enter_mobile_number_dot')"
                                        :minlength="userCountry.dialMinLength"
                                        :maxlength="userCountry.dialMaxLength" type="text" pattern="[0-9]*"
                                        inputmode="numeric" autocomplete="off" v-model="profilePhone"
                                        @keydown="$filterNumberInput">
                                </div>
                                <DError v-model="profilePhone" required
                                    :minlength="userCountry.dialMinLength"
                                    :maxlength="userCountry.dialMaxLength" />
                            </div>
                            <button class="btn primary whitespace-nowrap flex-shrink-0 !w-full" :class="isMobile ? 'mb-8' : 'mb-2'" type="submit">{{$t('request_otp')}}</button>
                            </div>
                        </DForm>
                    </div>
                    <div class="relative text-center text-xs sm:text-sm">
                        {{ $t("having_any_issue_question_mark") }} 
                        <a target="_blank" :href="localePath('/contact-us')" type="button" class="text-primary conntact-support-btn">
                            {{ $t("contact_customer_support") }}
                        </a>
                    </div>
            </div>
            <div v-else-if="confirmMobile">
                <div>
                    <div class="pt-5 pb-4 md:pb-8 text-center">
                        <div>{{$t("please_confirm_your_phone_number")}}</div>
                        <div v-if="userCountry" class="mt-4 text-lg md:text-[22px]">
                            {{checkDirectAddMobileStep == 2 ? dashboardStore.data?.profile?.mobileno : `+${userCountry.dialCode}${profilePhone}`}}
                        </div>
                        <div class="mt-4 mb-8 text-sm">{{ $t('cannot_edit_phone_after_submit') }}</div>
                        <div v-if="!updatingPhone" class="mx-auto grid grid-cols-2 gap-4" style="max-width: 360px;">
                            <button class="btn cancel" @click="closeConfirmMobile">{{ $t('cancel') }}</button>
                            <button class="btn primary" @click="confirmPhone">{{$t('submit')}}</button>
                        </div>
                        <Spinner v-else></Spinner>
                    </div>
                </div>
            </div>
            <div v-else>
                <div class="text-center font-bold text-[22px] pt-5">{{ $t("verify_mobile_number") }}</div>
                <div class="pt-5 md:pb-8">
                    <DForm ref="pinInputForm"  @submit="submitOtp" novalidate>
                        <div v-if="step == 1">
                            <div class="mt-5 text-center text-xs">{{ $t("please_request_the_otp_to_be_sent_to_your_phone") }}
                            </div>
                        </div>
                        <div v-else>
                            <div class="mt-5 text-center text-xs">{{ $t("forgot_password_memo_mobile_2", { digit: config.public.OTP_LENGTH })}}</div>
                            <div class="mt-2 text-center text-base font-bold verify-field-text">{{ recipient }}</div>
                        </div>
                        <div v-if="step == 1" class="relative mt-6 text-center verify-field-text">
                            {{ profile?.mobileno }}
                        </div>
                        <div v-else class="pin-input-box relative mt-6">
                            <PinInput ref="pinInputRef" :length="config.public.OTP_LENGTH" v-model="pin"
                                @complete="onPinComplete"></PinInput>
                        </div>
                        <div class="mt-2 text-center">
                            <DError v-model="pin" required />
                        </div>
                        <div v-if="step == 1" class="relative mt-8 flex justify-center">
                            <button v-if="!requesting" :disabled="!canStart" @click="requestOtp" type="button"
                                class="btn btn-primary !block mx-auto uppercase !py-[10px] w-full max-w-[350px] rounded-md">{{ $t("request_otp") }}
                                <span v-if="!canStart" class="text-xs">{{ `(${otpTimeDisplay})` }}</span>
                            </button>
                            <Spinner v-else />
                        </div>
                        <div v-else class="relative mt-8 flex justify-center">
                            <button v-if="!verifying" type="submit"
                                class="btn btn-primary !block mx-auto uppercase !py-[10px] w-full max-w-[350px] rounded-md">{{ $t("verify") }}</button>
                            <Spinner v-else />
                        </div>
                    </DForm>
                    <div class="relative mt-6 text-center text-xs">
                        {{ $t("having_any_issue_question_mark") }} <a target="_blank" :href="localePath('/contact-us')"
                            type="button" class="text-primary conntact-support-btn">{{ $t("contact_customer_support") }}</a>
                    </div>
                    <div v-if="step == 2" class="relative mt-6 text-center text-xs">
                        {{ $t("didnt_receive_the_pin_number") }} <button type="button" class="text-[#50A69A] inline pin-receive-text"
                            :class="{ 'opacity-80': !allowResend }" :disabled="!allowResend"
                            @click="resendOtp">{{ $t("resend_code_n", { n: `${resendSeconds}s` }) }}</button>
                    </div>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const props = defineProps({
    show: Boolean
})
const config = useRuntimeConfig()
const {isMobile} = useDevice()
const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const emit = defineEmits(['close'])
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'phoneOtpTimeDisplay' })
const userStore = useUserStore()

watch(() => userStore.verifyPhoneModal, (isShown) => {
    if (!isShown) {
        closeModal()
    }
})

const countryStore = useCountryStore()
const userCountry = computed(() => {
    if (!countryStore.ready || !dashboardStore.ready || !dashboardStore.data.profile) {
        return null 
    }
    const registeredCountry = dashboardStore.data.profile.country
    const matchedCountry = countryStore.data.find(c => c.abr == registeredCountry)
    if (matchedCountry) {
        return {
            image: `${config.public.COMMON_BUCKET}flags/${matchedCountry.abr.toLowerCase()}.png`,
            dialCode: matchedCountry.code,
            dialMinLength: parseInt(matchedCountry.mobileno_length_min) || 5,
            dialMaxLength: parseInt(matchedCountry.mobileno_length_max) || 13,
        }
    }
    return null
})

const profilePhone = ref('')
watch(() => profilePhone.value, (newVal) => {
    //remove leading zero
    if (['880','63','66'].indexOf(userCountry.value.dialCode) > -1 && newVal.toString().startsWith('0')) {
        profilePhone.value = newVal.toString().substring(1)
    }
})

const { $api, $toast } = useNuxtApp()
const requestedBefore = ref(false)
const requesting = ref(false)
const step = ref(1)
const pinInputRef = ref(null)
const pinInputForm = ref(null)
const router = useRouter()
const addMobile = ref(false)
const confirmMobile = ref(false)

const checkDirectAddMobileStep = computed(() => {
    if (['jaya11'].includes(config.public.MERCHANT) && userStore.verifyPhoneModal && dashboardStore.ready && dashboardStore.data && dashboardStore.data.profile) {
        if (dashboardStore.data.profile.mobileno) {
            if (dashboardStore.data.verified && !dashboardStore.data.verified.mobile_verified) {
                return 2
            }
            return 0
        } else {
            return 1
        }
    }

    if (['jw8','ime88','khalti88'].includes(config.public.MERCHANT) && config.public.ENV != 'production' && userStore.verifyPhoneModal && dashboardStore.ready && dashboardStore.data && dashboardStore.data.profile) {
        if (dashboardStore.data.profile.mobileno) {
            if (dashboardStore.data.verified &&  !dashboardStore.data.verified.mobile_verified) {
                return 2
            }
            return 0
        } else {
            return 1
        }
    }

	return 0
})

watch(() => checkDirectAddMobileStep.value, (isTrue) => {
    if (isTrue) {
        step.value = ''
        if (isTrue == 1) {
            addMobile.value = true
        } else if (isTrue == 2) {
            confirmMobile.value = true
        }
    }
}, {
    immediate: true
})

const requestOtp = async () => {
    if (resendTimer || requesting.value) return
    if(!dashboardStore?.data?.profile?.mobileno) {
        addMobile.value = true
        step.value = ''
        return
    }
    requesting.value = true
    const res = await $api('user/new-mobile-request', {
        type: 'verify-mobile',
        username: userStore.data.username
    })
    requesting.value = false
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            requestedBefore.value = true
            step.value = 2
            recipient.value = res.data.data
            confirmMobile.value = false
            startResendTimer()
            startTimer()
        }
        else {
            $toast(false, res.msg)
        }
        if ([180004].includes(res.code)) {
            // 180004 is already verified
            setTimeout(() => {
                userStore.verifyPhoneModal = false
            }, 1000)
        }
        return
    }
    recipient.value = res.data.data
    startResendTimer()
    startTimer()
    requestedBefore.value = true
    step.value = 2
    confirmMobile.value = false
}

const recipient = ref('***')
const pin = ref("");
const onPinComplete = () => {
    nextTick(() => {
        submitOtp({ isValid: true })
    })
}

const verifying = ref(false)
const submitOtp = async (e) => {
    if (!e.isValid || pin.value.length != config.public.OTP_LENGTH || verifying.value || step.value == 1) return
    verifying.value = true
    const res = await $api('user/verify-user-contact', {
        type: 'verify-mobile',
        otp: pin.value,
        username: userStore.data.username
    })
    verifying.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        return
    }
    userStore.verifyPhoneModal = false
    dashboardStore.data.verified.mobile_verified = true;
    dashboardStore.init(true)
}
let resendTimer = null
const resendSeconds = ref(120)
const allowResend = ref(false)
const startResendTimer = () => {
    allowResend.value = false
    resendSeconds.value = 120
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
    startResendTimer()
    startTimer()
    requestOtp()
}

const updatingPhone = ref(false)
const submitPhone = async (e) => {
    if (!e.isValid) return
    confirmMobile.value = true
    addMobile.value = false
}

const confirmPhone = async () => {
    if (updatingPhone.value) return
    updatingPhone.value = true

    if (checkDirectAddMobileStep.value == 1) {
        const res = await $api('user/update-user-detail', {
            key: 'mobileno',
            value: `${userCountry.value.dialCode}${profilePhone.value}`
        })
        if (!res.status) {
            updatingPhone.value = false
            $toast(res.status, res.msg)
            return
        }
    }
    
    const res1 = await $api('user/new-mobile-request', {
        type: 'verify-mobile',
        username: userStore.data.username
    })
    requesting.value = false
    updatingPhone.value = false
    if (!res1.status) {
        if (res1.code == 140014) { // otp still active
            requestedBefore.value = true
            step.value = 2
            recipient.value = res1.data.data
            confirmMobile.value = false
            startResendTimer()
            startTimer()
        }
        else {
            $toast(false, res1.msg)
        }
        if ([180004].includes(res1.code)) {
            setTimeout(() => {
                userStore.verifyPhoneModal = false
            }, 1000)
        }
        return
    }
    recipient.value = res1.data.data
    startResendTimer()
    startTimer()
    requestedBefore.value = true
    step.value = 2
    confirmMobile.value = false
}

const closeConfirmMobile = () => {
    confirmMobile.value = false
    addMobile.value = true
}

const handleClose = () => {
    if(mainStore.isMobileVerifyOpen) {
        userStore.verifyPhoneModal = false
        mainStore.isMobileVerifyOpen = false
         if (!window.history.state.back) {
            router.replace(localePath('/'))
        } else {
            router.back()
        }
    }
    else {
        userStore.verifyPhoneModal = false
    }
}

const closeModal = () => {
    userStore.verifyPhoneModal = false
    requestedBefore.value = false
    requesting.value = false
    recipient.value = '***'
    pin.value = ''
    verifying.value = false
    resendSeconds.value = 120
    allowResend.value = false
    resendTimer = null
    step.value = 1
    pinInputRef?.value?.clear()
    nextTick(() => {
        pinInputForm?.value?.clearErrors()
    })
}

const profile = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data?.profile) {
        return dashboardStore.data.profile
    }
	return null
})
</script>