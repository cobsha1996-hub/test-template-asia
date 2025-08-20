<template>
    <div>
        <div v-show="step == 1" class="text-center font-normal text-base mt-3 quick-sign-up-text">{{$t("quick_sign_up_memo")}}</div>
        <div v-show="step == 1" class="text-center font-normal md:font-bold text-xs md:text-sm quick-sign-up-2-text">{{$t("quick_sign_up_memo_2")}}</div>
        <DForm v-show="step == 1" @submit="verifyHandler" novalidate>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("mobile_number")}}</div>
                <PhoneInput v-model="form.mobileno" class="mt-2" selectClass="!rounded-none"></PhoneInput>
                <DError v-model="form.mobileno" required />
            </div>

            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("mobile_otp")}}</div>
                <div class="flex items-center mt-2">
                    <input @keydown="$filterAmountInput" v-model="form.mobile_tac" class="o-input !rounded-none" style="width: calc(100% - 130px)" :placeholder="$t('mobile_otp')">
                    <button @click="requestOTP('mobile')" type="button" class="btn mobile-otp-code-btn w-[130px] uppercase !rounded-none text-xs md:text-base flex items-center justify-center h-[45px]" :class="{'opacity-80': !allowResend, isMobile: 'h-[37px]'}" :disabled="!allowResend">{{!allowResend ? `${resendSeconds}s` : $t("send_code")}}</button>
                </div>
                <DError v-model="form.mobile_tac" required />
            </div>

            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0 flex items-center">
                    {{$t("referral_slash_affiliate")}}
                    <svg @click="referralToggle = !referralToggle" class="register-quick-arrow-svg referral_arrow" :class="referralToggle ? '' : 'close'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                        <path d="M288.662 352H31.338c-17.818 0-26.741-21.543-14.142-34.142l128.662-128.662c7.81-7.81 20.474-7.81 28.284 0l128.662 128.662c12.6 12.599 3.676 34.142-14.142 34.142z"/>
                    </svg>
                </div>
                <input v-model="form.ref" class="o-input mt-2 !rounded-none" :class="referralToggle ? '' : 'opacity-0'" :placeholder="$t('enter_referral_code')" autocapitalize="off" >
                <DError v-model="form.ref" />
            </div>
            <div class="relative mt-[40px] flex justify-center">
                <button v-if="!loading" type="submit" class="uppercase text-base md:text-lg submit-next-btn font-normal md:font-bold py-[13px] md:py-[10px] rounded-[10px] md:rounded-[50px] w-[300px]">{{$t('next')}}</button>
                <Spinner v-else />
            </div>
            <div class="relative mt-[30px] md:mt-4 text-center text-sm md:text-xs account-question-content">
                {{$t("already_have_an_account_question_mark")}} <button @click="triggerLogin" type="button" class="login-now-btn">{{$t("login_now")}}</button>
            </div>
            <div v-if="isMobile" class="flex justify-center">
                <NuxtLink :to="localePath('/')" class="mt-[20px] text-sm back-home-link">{{$t("back_to_home")}}</NuxtLink>
            </div>
        </DForm>
        <DForm v-show="step == 2" @submit="submitHandler" novalidate>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("username")}}</div>
                <div class="relative">
                    <input v-model="form.username" class="o-input mt-2 !pr-[30px] !rounded-none" :placeholder="$t('enter_your_username_dot')" autocapitalize="off">
                    <Tooltip class="tooltip_position" direction="topleft" :width="200">
                        <div>*{{$t("tooltip_username_1", {symbol: "(!@#%^&*()_+)"})}}</div>
                        <div class="mt-2">{{$t("tooltip_username_2", {username_eg: "sentosa88"})}}</div>
                    </Tooltip>
                    <DError v-model="form.username" required/>
                </div>
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("password")}}</div>
                <PasswordInput v-model="form.pwd" :placeholder="$t('enter_your_password_dot')" tooltip selectClass="!rounded-none mt-0 md:mt-2"></PasswordInput>
                <DError v-model="form.pwd" required validpassword />
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("confirm_password")}}</div>
                <PasswordInput v-model="form.confirm_pwd" :placeholder="$t('enter_your_confirmation_password_dot')" tooltip selectClass="!rounded-none mt-0 md:mt-2"></PasswordInput>
                <DError v-model="form.confirm_pwd" required :equalto="form.pwd" />
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("full_name")}}</div>
                <input v-model="form.fullname" @input="$filterNameInput" class="o-input mt-2 !rounded-none" :placeholder="$t('enter_your_full_name_dot')" autocapitalize="off">
                <div class="text-[12px] px-2 py-1 mt-2 rounded-[5px] quick-full-name-memo-text">{{$t("full_name_memo")}}</div>
                <DError v-model="form.fullname" required maxlength="128" minlength="3" />
            </div>
            <!-- <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("bank_name")}}</div>
                <Select :options="bankList" v-model="selectedBank" selectClass="!rounded-none mt-2" />
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("bank_account_name")}}</div>
                <div class="relative">
                    <input class="o-input mt-2 !pr-[30px] !rounded-none" :placeholder="$t('enter_your_bank_account_name_dot')">
                    <Tooltip class="tooltip_position" direction="topleft" :width="200">
                        {{$t("tooltip_bank")}}
                    </Tooltip>
                </div>
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("bank_account_number")}}</div>
                <input class="o-input mt-2 !pr-[30px] !rounded-none" :placeholder="$t('enter_your_bank_account_number_dot')">
            </div> -->
            <div class="relative mt-[40px] flex justify-center">
                <button v-if="!loading" type="submit" class="uppercase text-base md:text-lg complete-sign-up-btn font-normal md:font-bold py-[13px] md:py-[10px] rounded-[10px] md:rounded-[50px] w-[300px]">{{$t("complete_sign_up")}}</button>
                <Spinner v-else />
            </div>
        </DForm>
        <div v-show="step == 3" class="text-center mt-5">
            <div class="relative w-[200px] h-[100px] mx-auto">
                <Lottie v-if="step == 3" class="center-absolute-item z-10" file="success_cheers.json" :width="150" />
                <Lottie v-if="step == 3" class="center-absolute-item z-10" file="success_shining.json" :width="200" />
            </div>
            <div class="font-normal md:font-bold text-lg congrats-done-text mt-3">{{$t("congratulations_you_done")}}</div>
            <div class="text-sm thank-you-register-text mt-2">{{$t("thank_you_for_your_registration")}}</div>
            <div class="relative mt-5 flex-wrap flex justify-center">
                <NuxtLink @click="mainStore.regModal = false" :to="localePath('/')" class="order-2 md:order-1 uppercase text-sm md:text-lg register-home-btn font-normal md:font-bold py-[14px] md:py-[10px] rounded-[5px] md:rounded-[50px] border-[1px] w-full md:w-[150px] mt-[20px] md:mt-0 md:mr-3">
                    {{$t("home")}}
                </NuxtLink>
                <NuxtLink @click="mainStore.regModal = false" :to="localePath('/deposit')" class="order-1 md:order-2 uppercase text-sm md:text-lg register-deposit-btn font-normal md:font-bold py-[14px] md:py-[10px] rounded-[5px] md:rounded-[50px] w-full md:w-[150px]" v-track="'deposit_btn_21'">
                    {{$t("deposit")}}
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
    const config = useRuntimeConfig()
    const { t } = useI18n()
    const localePath = useLocalePath()
    const { isMobile } = useDevice()
    const mainStore = useMainStore()
    const { $api, $toast, $fds } = useNuxtApp()
    const step = ref(1)
    const referralToggle = ref(true)
    const triggerLogin = inject('triggerLogin')
    const loading = ref(false)
    const form = ref({
        username: '',
        pwd: '',
        confirm_pwd: '',
        currency: '',
        mobileno: '',
        mobile_tac: '',
        ref: ''
    })

    const processedCurrency = inject('processedCurrency')
    const selectedCurrency = computed(() => {
        return processedCurrency.value.filter(i => i.value == form.value.currency)?.[0] || null
    })

    //get currency ???
    watch(() => form.value.mobileno, (v) => {
        if (v) {
            form.value.currency = v.split('-')?.[0]
        }
    }, {immediate: true})

    //request otp
    const requesting = ref(false)
    const requestOTP = async(type) => {
        if (type == 'mobile' && form.value.mobileno.split('-')?.[1].trim() == '') {
            $toast(false, t('invalid_mobileno'))
            return
        }

        requesting.value = true
        let param = {
            uname: form.value.username,
            sendType: type,
            country_code: selectedCurrency.value.value,
            mobileno: form.value.mobileno
        }

        const res = await $api('/user/request-register-tac', param)
        requesting.value = false
        $toast(res.status, res.msg)
        if (!res.status) {
            if (res.code == 140014) { // otp still active
                startResendTimer()
            }
            return
        }
        startResendTimer()
    }
    
    let resendTimer = null
    const resendSeconds = ref(120)
    const allowResend = ref(true)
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

    const verifyHandler = (e) => {
        if(!e.isValid) return
        step.value = 2
    }

    //register confirm
    const userStore = useUserStore()
    const submitHandler = async (e) => {
        if (!e.isValid) return
        loading.value = true
        const res = await $api('/register/new-confirm', {
            username: form.value.username,
            new_password: form.value.pwd,
            confirm_new_password: form.value.confirm_pwd,
            country: selectedCurrency.value.country,
            country_code: selectedCurrency.value.value,
            mobileno: form.value.mobileno,
            mobile_tac:form.value.mobile_tac,
            currency: selectedCurrency.value.text,
            ref: form.value.ref
        })
        
        if (!res.status) {
            loading.value = false
            $toast(res.status, res.msg)
            return
        }

        //proceed to login
        let loginParam = {
            username: form.value.username,
            password: form.value.pwd
        }

        //used to check mobileno when login
        if (config.public.AUTH_MOBILE_CHECK) {
            loginParam.mobile_check = 1
        }
        else {
            loginParam.mobile_check = 0
        }

        const loginRes = await userStore.login(loginParam)
        if (!loginRes.status) {
            loading.value = false
            $toast(loginRes.status, loginRes.msg)
            return
        }

        loading.value = false
        step.value = 3
    }
</script>