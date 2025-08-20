<template>
    <Modal :show="userStore.verifyEmailModal" @close="userStore.verifyEmailModal = false" :maxWidth="500">
        <div v-if="dashboardStore.ready && dashboardStore.data" class="relative">
            <button type="button" class="absolute top-0 right-0 btn-size-32" @click="userStore.verifyEmailModal = false">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-close w-4 h-4"></Icon>
                <svg v-else-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                    <path
                        d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                        transform="translate(-4 -4)" />
                </svg>
                <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                <!-- <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"> -->
            </button>
            <div class="text-center font-bold text-[22px] pt-5">{{ $t("verify_email") }}</div>
            <div class="pt-5 md:pb-8">
                <DForm ref="pinInputForm" @submit="submitOtp" novalidate>
                    <div v-if="step == 1">
                        <div class="mt-5 text-center text-xs">{{ $t("please_request_the_otp_to_be_sent_to_your_email") }}
                        </div>
                    </div>
                    <div v-else>
                        <div class="mt-5 text-center text-xs">{{ $t("forgot_password_memo_2", {
                            digit:
                            config.public.OTP_LENGTH })}}</div>
                        <div class="mt-2 text-center text-base font-bold verify-email-receipt">{{ recipient }}</div>
                    </div>
                    <div v-if="step == 1" class="relative mt-6 text-center verify-field-text">
                        {{ profile?.email }}
                    </div>
                    <div v-else class="relative mt-6">
                        <PinInput ref="pinInputRef" :length="config.public.OTP_LENGTH" v-model="pin"
                            @complete="onPinComplete"></PinInput>
                    </div>
                    <div class="mt-2 text-center">
                        <DError v-model="pin" required />
                    </div>
                    <div v-if="step == 1" class="relative mt-8 flex justify-center">
                        <button v-if="!requesting" :disabled="!canStart" @click="requestOtp" type="submit"
                            class="btn btn-primary !block mx-auto uppercase !py-[10px] w-full max-w-[350px] rounded-md">{{
                            $t("request_otp") }}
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
    </Modal>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    show: Boolean
})

const emit = defineEmits(['close'])
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'emailOtpTimeDisplay' })
const userStore = useUserStore()
watch(() => userStore.verifyEmailModal, (isShown) => {
    if (!isShown) {
        step.value = 1
        pinInputRef?.value?.clear()
        nextTick(() => {
            pinInputForm?.value?.clearErrors()
        })
    }
})

const { $api, $toast } = useNuxtApp()
const requestedBefore = ref(false)
const requesting = ref(false)
const step = ref(1)
const pinInputRef = ref(null)
const pinInputForm = ref(null)
const requestOtp = async () => {
    if (resendTimer || requesting.value) return
    requesting.value = true

    const res = await $api('user/email-request', {
        type: 'verify-email',
        username: userStore.data.username
    })

    requesting.value = false
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            recipient.value = res.data.data
            startResendTimer()
            step.value = 2
            startTimer()
            requestedBefore.value = true
        }
        else {
            $toast(false, res.msg)
        }
        return
    }
    recipient.value = res.data.data
    startResendTimer()
    startTimer()
    requestedBefore.value = true
    step.value = 2
}

const recipient = ref('***')
const pin = ref("");
const onPinComplete = () => {
    nextTick(() => {
        submitOtp({ isValid: true })
    })
}

const dashboardStore = useDashboardStore()
const verifying = ref(false)
const submitOtp = async (e) => {
    if (!e.isValid || pin.value.length != config.public.OTP_LENGTH || verifying.value || step.value == 1) return
    verifying.value = true
    const res = await $api('user/verify-user-contact', {
        type: 'verify-email',
        otp: pin.value,
        username: userStore.data.username
    })
    verifying.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        return
    }
    userStore.verifyEmailModal = false
    dashboardStore.data.verified.email_verified = true;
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

const profile = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data?.profile) {
        return dashboardStore.data.profile
    }
	return null
})

const resendOtp = () => {
    startResendTimer()
    startTimer()
    requestOtp()
}
</script>