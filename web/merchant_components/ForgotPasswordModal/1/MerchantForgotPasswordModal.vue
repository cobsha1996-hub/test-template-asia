<template>
    <Modal :show="show" @close="closeModal" :maxWidth="500">
        <div class="relative">
            <button type="button" class="absolute top-0 right-0 btn-size-32" @click="closeModal">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-close w-4 h-4"></Icon>
                <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button>
            <div class="text-center font-bold text-[22px] pt-5">
                <div v-if="forgotPasswordStep == 1 || forgotPasswordStep == 2">{{$t("forgot_password")}}</div>
                <div v-if="forgotPasswordStep == 3">{{$t("reset_password")}}</div>
            </div>
            <div class="pt-5 md:pb-8">
                <div v-if="forgotPasswordStep == 1" class="mx-auto" style="max-width: 440px;">
                    <DForm @submit="requestForgotPassword" novalidate>
                        <div class="relative">
                            <input class="o-input" :placeholder="$t('username')" v-model="username" autocapitalize="off">
                            <div class="mt-1">
                                <DError v-model="username" required />
                            </div>
                        </div>
                        <div class="relative mt-8">
                            <button v-if="!requesting" type="submit" class="btn main !block mx-auto uppercase !py-[10px] w-[150px] rounded-md">{{$t("next")}}</button>
                            <Spinner v-else />
                        </div>
                    </DForm>
                </div>
                <div v-if="forgotPasswordStep == 2">
                    <DForm @submit="verifyForgotPassword" novalidate>
                        <div class="mt-5 text-center text-xs">{{$t("forgot_password_memo_mobile")}}</div>
                        <div class="mt-2 text-center text-base font-bold">{{ recipient }}</div>
                        <div class="relative mt-6">
                            <PinInput :length="6" v-model="pin" @complete="onPinComplete"></PinInput>
                        </div>
                        <div class="mt-2 text-center">
                            <DError v-model="pin" required />
                        </div>
                        <div class="relative mt-8 flex justify-center">
                            <button v-if="!verifying" type="submit" class="btn main !block mx-auto uppercase !py-[10px] w-full max-w-[350px] rounded-md">{{$t("verify")}}</button>
                            <Spinner v-else />
                        </div>
                    </DForm>
                    <div class="relative mt-6 text-center text-xs cs-contact-text">
                        {{$t("having_any_issue")}} <a target="_blank" :href="localePath('/contact-us')" type="button">{{$t("contact_customer_support")}}</a>
                    </div>
                    <div class="relative mt-6 text-center text-xs forgot-password-pin-text">
                        {{$t("didnt_receive_the_pin_number")}} <button type="button" class="forgot-password-pin-resend-text inline" :class="{'opacity-80': !allowResend}" :disabled="!allowResend" @click="resendOtp">{{$t("resend_code_n", {n: `${resendSeconds}s`})}}</button>
                    </div>
                </div>
                <div v-if="forgotPasswordStep == 3" class="mx-auto" style="max-width: 440px;">
                    <DForm @submit="resetPassword" novalidate>
                        <div class="relative">
                            <div class="text-sm mb-2">{{$t("password")}}</div>
                            <PasswordInput :placeholder="$t('enter_your_password_dot')" v-model="password" tooltip></PasswordInput>
                            <div class="mt-1">
                                <DError v-model="password" required validpassword />
                            </div>
                        </div>
                        <div class="relative mt-6">
                            <div class="text-sm mb-2">{{$t("confirm_password")}}</div>
                            <PasswordInput :placeholder="$t('enter_your_confirmation_password_dot')" v-model="confirm_password" tooltip></PasswordInput>
                            <div class="mt-1">
                                <DError v-model="confirm_password" required :equalto="password" />
                            </div>
                        </div>
                        <div class="relative mt-8 flex justify-center">
                            <button v-if="!confirming" type="submit" class="btn main !block mx-auto uppercase !py-[10px] w-[150px] rounded-md">{{$t("confirm")}}</button>
                            <Spinner v-else />
                        </div>
                    </DForm>
                </div>
            </div>
        </div>
    </Modal>
    
</template>

<script setup>
const {$api, $toast} = useNuxtApp()
const config = useRuntimeConfig()
const props = defineProps({
    show: Boolean
});
const emit = defineEmits(['close', 'submit'])
const closeModal = (e) => {
    emit('close');
}
const forgotPasswordStep = ref(1);

/* step 1 */
const username = ref('')
const requesting = ref(false)
const requestForgotPassword = async (e) => {
    if (!e.isValid || requesting.value) return
    requesting.value = true
    const res = await $api('user/request-forget-tac', {
        sendType: 'mobile',
        type: 'forget',
        username: username.value
    })
    requesting.value = false
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            recipient.value = res.data.data
            forgotPasswordStep.value = 2
            startResendTimer()
        }
        else {
            $toast(false, res.msg)
        }
        return
    }
    recipient.value = res.data.data
    forgotPasswordStep.value = 2
    startResendTimer()
}

/* step 2 */
const recipient = ref('abc*********com')
const pin = ref("");
const onPinComplete = () => {
    nextTick(() => {
        verifyForgotPassword({isValid: true})
    })
}
const verifying = ref(false)
const verifyForgotPassword = async (e) => {
    if (!e.isValid || pin.value.length != 6 || verifying.value) return
    verifying.value = true
    const res = await $api('user/verify-forget-tac', {
        username: username.value,
        otp: pin.value,
        sendType: 'mobile',
        type: 'forget'
    })
    verifying.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    forgotPasswordStep.value = 3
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
    requestForgotPassword({isValid: true})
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
        otp: pin.value
    })
    confirming.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    emit('close')
    emit('submit')
    nextTick(() => {
        forgotPasswordStep.value = 1
        username.value = ''
        password.value = ''
        confirm_password.value = ''
        pin.value = ''
    })
}
</script>
