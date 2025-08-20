<template>
    <Modal :show="mainStore.verifyPlayMobileModal" @close="mainStore.verifyPlayMobileModal = false" :maxWidth="500"
        wrapperClass="verify-play-phone-modal">
        <div class="relative">
            <button type="button" class="absolute top-0 right-0 btn-size-32" @click="mainStore.verifyPlayMobileModal = false">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-close w-4 h-4"></Icon>
                <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button>
            <div class="text-center font-bold text-[22px] pt-5">{{ $t("verify_mobile_number") }}</div>
            <div class="pt-5 md:pb-8">
                <!-- mobile number -->
                <DForm @submit="handleVerifyOtp">
                    <div class="relative mt-4 login-inp-wrap">
                        <input :disabled="true" v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.profile && dashboardStore.data.profile.mobileno" type="text" class="o-input" v-model="dashboardStore.data.profile.mobileno" />
                        <PhoneInput v-else class="!p-1" :placeholder="$t('enter_your_mobileno')" v-model="form.mobileno"></PhoneInput>
                        <!-- <DError v-model="form.mobileno" required validphone /> -->
                        <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                    </div>
                    <div class="flex items-center mt-2">
                        <OtpInput  :placeholder="$t('enter_otp_to_verify')" storageKey="register" v-model="form.mobile_tac" ref="otpInput"
                            @request="requestOTP({ isValid: true })" inputClass="login-inp !p-2">
                            <div>
                                <DError v-model="form.mobile_tac" required />
                            </div>
                        </OtpInput>
                    </div>
                    <div class="mt-[20px] flex justify-center items-center">
                        <div class="w-full relative">
                            <button :disabled="verifying" class="btn primary w-full auth-submit-btn uppercase">{{ $t("submit") }}</button>
                            <Spinner class="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]" v-if="verifying"/>
                        </div>
                    </div>
                </DForm>
                <div class="relative mt-6 text-center text-xs">
                    {{ $t("having_any_issue_question_mark") }} <a target="_blank" :href="localePath('/contact-us')"
                        type="button" class="text-primary conntact-support-btn">{{ $t("contact_customer_support") }}</a>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const route = useRoute()
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const gamesStore = useGamesStore()
const mainStore = useMainStore()
const localePath = useLocalePath()
const countryStore = useCountryStore()
const {$api, $toast} = useNuxtApp()
const {t} = useI18n()
const verifying = ref(false)
const otpRequested = ref(false)
const props = defineProps({
    show: Boolean
})
const phoneError = ref(null)
const form = reactive({
    mobileno: dashboardStore.ready && dashboardStore.data && dashboardStore.data.profile && dashboardStore.data.profile.mobileno ? dashboardStore.data.profile.mobileno : '',
    mobile_tac: '',
})

const handleVerifyOtp = async (e) => {
    if (!e.isValid) return
    verifying.value = true
    const res = await $api('user/verify-user-contact', {
        type: 'verify-mobile',
        otp: form.mobile_tac,
        username: userStore.data.username
    })
    verifying.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        return
    }
    mainStore.verifyPlayMobileModal = false
    dashboardStore.data.verified.mobile_verified = true;
    otpRequested.value = false;

    // success verify play game
    gamesStore.playGame(mainStore.playGame);
}

const checkPhone = () => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.profile && dashboardStore.data.profile.mobileno) {
        return true;
    }
    try {
        let lengthError = false
        const [code, number] = form.mobileno.split('-')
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

//request otp
const requesting = ref(false)
const otpInput = ref()
const requestOTP = async() => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }       
    else {
        phoneError.value = null
    }

    if (requesting.value) {
        return;
    }
    
    requesting.value = true
    const res = await $api('user/new-mobile-request', {
        type: 'verify-mobile',
        username: userStore.data.username,
        mobileno: form.mobileno
    })
    requesting.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            nextTick(() => {
                otpInput.value.start()
            })
        }
        return
    }
    otpRequested.value = true
    nextTick(() => {
        otpInput.value.start()
    })
}

watch(() => mainStore.verifyPlayMobileModal, (val) => {
    if (val && otpRequested.value) {
        dashboardStore.init(true)
    }
})
</script>