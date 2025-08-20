<template>
    <div>
        <div v-show="step == 1 || step == 2" class="w-full md:w-[400px] mx-auto text-center font-normal text-sm md:text-base mt-[20px] md:mt-3 full-sign-up-content">{{$t("full_sign_up_memo")}}</div>
        <div class="mt-3 mb-3 flex items-center justify-center relative">
            <div class="full_signup_step" :class="step > 0 ? 'active' : ''">1</div>
            <div class="full_signup_line" :class="step > 1 ? 'active' : ''"></div>
            <div class="full_signup_step" :class="step > 1 ? 'active' : ''">2</div>
            <div class="full_signup_line" :class="step > 2 ? 'active' : ''"></div>
            <div class="full_signup_step" :class="step > 2 ? 'active' : ''">3</div>
        </div>

        <!-- STEP 1 -->
        <DForm v-show="step == 1" @submit="verifyHandler" novalidate>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("username")}}</div>
                <div class="relative">
                    <input v-model="form.username" class="o-input mt-2 !pr-[30px] !rounded-none" :placeholder="$t('enter_your_username_dot')" autocapitalize="off">
                    <DError v-model="form.username" required />
                    <Tooltip class="tooltip_position" direction="topleft" :width="200">
                        <div>*{{$t("tooltip_username_1", {symbol: "(!@#%^&*()_+)"})}}</div>
                        <div class="mt-2">{{$t("tooltip_username_2", {username_eg: "sentosa88"})}}</div>
                    </Tooltip>
                </div>
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("password")}}</div>
                <PasswordInput v-model="form.pwd" :placeholder="$t('enter_your_password_dot')" tooltip selectClass="!rounded-none mt-0 md:mt-2"></PasswordInput>
                <DError v-model="form.pwd" required validpassword  />
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("confirm_password")}}</div>
                <PasswordInput v-model="form.confirm_pwd" :placeholder="$t('enter_your_confirmation_password_dot')" tooltip selectClass="!rounded-none mt-0 md:mt-2"></PasswordInput>
                <DError v-model="form.confirm_pwd" required :equalto="form.pwd" />
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("currency")}}</div>
                <Select v-model="form.currency" :options="processedCurrency" selectClass="!rounded-none mt-0 md:mt-2"/>
                <DError v-model="form.currency" required />
            </div>
            <div class="relative mt-[30px] md:mt-6">
                <div class="text-xs md:text-sm mb-[5px] md:mb-0 flex items-center">
                    {{$t("referral_slash_affiliate")}}
                    <svg @click="referralToggle = !referralToggle" class="register-full-arrow-svg referral_arrow" :class="referralToggle ? '' : 'close'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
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
            <div class="relative mt-[30px] md:mt-4 text-center text-text-base text-sm md:text-xs">
                {{$t("already_have_an_account_question_mark")}} <button @click="triggerLogin" type="button" class="text-primary">{{$t("login_now")}}</button>
            </div>
            <div v-if="isMobile" class="flex justify-center">
                <button @click="backToHome" type="button" class="mt-5 text-sm">{{$t("back_to_home")}}</button>
            </div>
        </DForm>

        <!-- STEP 2 -->
        <div v-show="step == 2" class="light-scrollbar" :class="isMobile ? '' : 'modalOverflow'"
            :style="{
                'max-height': isMobile ? '' : `calc(var(--window-height) - 300px)`,
            }"
        >
            <DForm @submit="submitHandler" novalidate>
                <div class="relative mt-[30px] md:mt-6">
                    <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("full_name")}}</div>
                    <input v-model="form.fullname" @input="$filterNameInput" class="o-input mt-2 !rounded-none" :placeholder="$t('enter_your_full_name_dot')" autocapitalize="off">
                    <DError v-model="form.fullname" required maxlength="128" minlength="3" />
                    <div class="text-[12px] text-text-base full-name-memo-text px-2 py-1 mt-2 rounded-[5px]">{{$t("full_name_memo")}}</div>
                </div>

                <!-- EMAIL -->
                <div v-if="inputs.email" class="relative mt-[30px] md:mt-6">
                    <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("email")}}</div>
                    <div class="relative">
                        <input v-model="form.email" class="o-input mt-2 !rounded-none" :placeholder="$t('enter_email_address')">
                        <DError v-model="form.email" required />
                        <Tooltip class="tooltip_position" direction="topleft" :width="200">
                            {{$t("tooltip_email")}}
                        </Tooltip>
                    </div>
                    <div class="text-[12px] px-2 py-1 mt-2 rounded-[5px] email-memo-text">{{$t("email_memo")}}</div>
                </div>

                <!-- MOBILE -->
                <div v-if="inputs.mobileno" class="relative mt-[30px] md:mt-6">
                    <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("mobile_number")}}</div>
                    <PhoneInput v-model="form.mobileno" class="mt-2" selectClass="!rounded-none"></PhoneInput>
                    <DError v-model="form.mobileno" required validphone/>
                </div>

                <!-- DOB -->
                <div v-if="inputs.dob" class="relative mt-[30px] md:mt-6">
                    <div class="text-xs md:text-sm mb-2">{{$t("date_of_birth")}}</div>
                    <DateInput v-model="form.dob" />
                    <DError v-model="form.dob" required />
                </div>

                <!-- EMAIL TAC -->
                <div v-if="inputs.email_tac" class="relative mt-[30px] md:mt-6">
                    <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("email_otp")}}</div>
                    <div class="flex items-center mt-2">
                        <input @keydown="$filterAmountInput" v-model="form.email_tac" class="o-input !rounded-none" style="width: calc(100% - 130px)" :placeholder="$t('email_otp')">
                        <button @click="requestOTP('email')" type="button" class="btn w-[130px] uppercase email-otp-code-btn !rounded-none text-xs md:text-base flex items-center justify-center h-[45px]" :class="{'opacity-80': !allowResendEmail, isMobile: 'h-[37px]'}" :disabled="!allowResendEmail">{{!allowResendEmail ? `${resendSecondsEmail}s` : $t("send_code")}}</button>
                    </div>
                    <DError v-model="form.email_tac" required />
                </div>

                <!-- MOBILE TAC -->
                <div v-if="inputs.mobile_tac" class="relative mt-[30px] md:mt-6">
                    <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("mobile_otp")}}</div>
                    <div class="flex items-center mt-2">
                        <input @keydown="$filterAmountInput" v-model="form.mobile_tac" class="o-input !rounded-none" style="width: calc(100% - 130px)" :placeholder="$t('mobile_otp')">
                        <button @click="requestOTP('mobile')" type="button" class="btn w-[130px] uppercase mobile-otp-code-btn !rounded-none text-xs md:text-base flex items-center justify-center h-[45px]" :class="{'opacity-80': !allowResend, isMobile: 'h-[37px]'}" :disabled="!allowResend">{{!allowResend ? `${resendSeconds}s` : $t("send_code")}}</button>
                    </div>
                    <DError v-model="form.mobile_tac" required />
                </div>

                <!-- BANK -->
                <div v-if="inputs.bank_account_no">
                    <div class="mt-[25px] md:mt-6 font-normal md:font-bold text-[18px] bank-info-text">{{$t("bank_info")}}</div>
                    <div class="mt-[20px] md:mt-3 mb-0 md:mb-3 w-fill h-[1px] bank-info-text-value"></div>
                    <div class="relative mt-[30px] md:mt-6">
                        <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("bank_name")}}</div>
                        <Select v-model="form.bank" :options="bankList" selectClass="!rounded-none mt-2" />
                        <DError v-model="form.bank" required />
                    </div>
                    <div class="relative mt-[30px] md:mt-6">
                        <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("bank_account_name")}}</div>
                        <div class="relative">
                            <input v-model="form.bank_acc_name" class="o-input mt-2 !pr-[30px] !rounded-none" :placeholder="$t('enter_your_bank_account_name_dot')">
                            <Tooltip class="tooltip_position" direction="topleft" :width="200">
                                {{$t("tooltip_bank")}}
                            </Tooltip>
                        </div>
                        <DError v-if="config.public.ENV == 'production'" v-model="form.bank_acc_name" required />
                        <DError v-else v-model="form.bank_acc_name" required maxlength="30" />
                    </div>
                    <div class="relative mt-[30px] md:mt-6">
                        <div class="text-xs md:text-sm mb-[5px] md:mb-0">{{$t("bank_account_number")}}</div>
                        <input v-model="form.bank_acc_no" @keydown="$filterAmountInput" class="o-input mt-2 !rounded-none" :placeholder="$t('enter_your_bank_account_number_dot')">
                        <DError v-model="form.bank_acc_no" required />
                    </div>
                </div>
                <div class="relative mt-[40px] flex justify-center">
                    <button v-if="!loading" type="submit" class="uppercase text-base md:text-lg complete-sign-up-btn font-normal md:font-bold py-[13px] md:py-[10px] rounded-[10px] md:rounded-[50px] w-[300px]">{{$t("complete_sign_up")}}</button>
                    <Spinner v-else />
                </div>
            </DForm>
        </div>
        <div v-show="step == 3" class="text-center mt-5">
            <div class="relative w-[200px] h-[100px] mx-auto">
                <Lottie v-if="step == 3" class="center-absolute-item z-10" file="success_cheers.json" :width="150" />
                <Lottie v-if="step == 3" class="center-absolute-item z-10" file="success_shining.json" :width="200" />
            </div>
            <div class="font-normal md:font-bold text-lg mt-3 congrats-done-text">{{$t("congratulations_you_done")}}</div>
            <div class="text-sm mt-2 thank-you-register-text">{{$t("thank_you_for_your_registration")}}</div>
            <div class="relative mt-5 flex-wrap flex justify-center">
                <NuxtLink @click="mainStore.regModal = false" :to="localePath('/')" class="order-2 md:order-1 uppercase text-sm md:text-lg register-home-btn font-normal md:font-bold py-[14px] md:py-[10px] rounded-[5px] md:rounded-[50px] border-[1px] w-full md:w-[150px] mt-[20px] md:mt-0 md:mr-3">
                    {{$t("home")}}
                </NuxtLink>
                <NuxtLink @click="mainStore.regModal = false" :to="localePath('/deposit')" class="order-1 md:order-2 uppercase text-sm md:text-lg register-deposit-btn font-normal md:font-bold py-[14px] md:py-[10px] rounded-[5px] md:rounded-[50px] w-full md:w-[150px]" v-track="'deposit_btn_20'">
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
    const { $api, $toast, $trackEvent } = useNuxtApp()
    const { isMobile } = useDevice()
    const mainStore = useMainStore()
    const step = ref(1)
    const referralToggle = ref(true)
    const triggerLogin = inject('triggerLogin')
    const processedCurrency = inject('processedCurrency')
    const selectedCurrency = computed(() => {
        return processedCurrency.value.filter(i => i.value == form.value.currency)?.[0] || null
    })
    
    const route = useRoute()

    const form = ref({
        //step1
        username: '',
        pwd: '',
        confirm_pwd: '',
        currency: '',
        ref: route.query.ref || '',

        //step2
        fullname: '',
        email: '',
        mobileno: '',
        dob: '',
        email_tac: '',
        mobile_tac: '',
        bank: '',
        bank_acc_no: '',
        bank_acc_name: ''
    }) 

    const loading = ref(false)
    const verifyHandler = async (e) => {
        if (!e.isValid) return
        loading.value = true
        const res = await $api('register/verify', {
            username: form.value.username,
            new_password: form.value.pwd,
            confirm_new_password: form.value.confirm_pwd,
            currency: form.value.currency,
            ref: form.value.ref
        })

        if (!res.status) {
            loading.value = false
            $toast(res.status, res.msg)
            return
        }

        //proceed to step 2
        await getSettings()
    }

    //get register settings (follow api naming)
    const inputs = ref({
        email: false,
        mobileno: false,
        bank_account_no: false,
        mobile_tac: false,
        email_tac: false,
        dob: false
    })

    const getSettings = async () => {
        const res = await $api('register/get-regsier-setting', {})
        if (!res.status) {
            loading.value = false
            $toast(res.status, res.msg)
            return
        }

        //show hide inputs
        if (res.data.length) {
            for (let i = 0; i < res.data.length; i++) {
                inputs.value[res.data[i].name] = true
            }
        }

        //if got banks inputs, get bank list
        if (inputs.value.bank_account_no) {
            await getBanks()
        }

        loading.value = false
        step.value = 2
    }

    //get bank
    const bankList = ref([])
    const getBanks = async () => {
        const res = await $api('user/get-bank-list', {
            currency: selectedCurrency.value.text
        })
        if (!res.status) {
            loading.value = false
            $toast(res.status, res.msg)
            return
        }

        let tmp = [{text: t('please_select'), value: ''}, ...res.data.data.map(i => ({
            text: i.bank_name,
            value: i.id,
            type: i.type
        }))]

        bankList.value = tmp
    }

    //request otp
    const requesting = ref(false)
    const requestOTP = async(type) => {
        if (type == 'mobile' && form.value.mobileno.split('-')?.[1].trim() == '') {
            $toast(false, t('invalid_mobileno'))
            return
        }

        if (type == 'email' && form.value.email.trim() == '') {
            $toast(false, t('invalid_email'))
            return
        }

        requesting.value = true
        let param = {
            uname: form.value.username,
            sendType: type,
            country_code: selectedCurrency.value.value,
        }

        if (type == 'mobile') {
            param.mobileno = form.value.mobileno
        }

        if (type == 'email') {
            param.email = form.value.email
        }

        const res = await $api('user/request-register-tac', param)
        requesting.value = false
        $toast(res.status, res.msg)
        if (!res.status) {
            if (res.code == 140014) { // otp still active
                if (type == 'mobile') {
                    startResendTimer()
                } else { 
                    startResendTimerEmail()
                }
            }
            return
        }
        if (type == 'mobile') {
            startResendTimer()
        } else { 
            startResendTimerEmail()
        }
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

    let resendTimerEmail = null
    const resendSecondsEmail = ref(120)
    const allowResendEmail = ref(true)
    const startResendTimerEmail = () => {
        allowResendEmail.value = false
        resendSecondsEmail.value = 120
        clearInterval(resendTimerEmail)
        resendTimerEmail = setInterval(() => {
            resendSecondsEmail.value = resendSecondsEmail.value - 1
            if (resendSecondsEmail.value <= 0) {
                allowResendEmail.value = true
                clearInterval(resendTimerEmail)
                resendTimerEmail = null
            }
        }, 1000)
    }

    //register confirm
    const userStore = useUserStore()
    const submitHandler = async (e) => {
        if (!e.isValid) return
        loading.value = true
        let param = {
            username: form.value.username,
            firstname: form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
            new_password: form.value.pwd,
            confirm_new_password: form.value.confirm_pwd,
            country: selectedCurrency.value.country,
            country_code: selectedCurrency.value.value,
            currency: selectedCurrency.value.text
        }

        if (form.value.ref) {
            param.ref = form.value.ref
        }

        if (inputs.value.dob) {
            param.dob = form.value.dob
        }

        if (inputs.value.mobileno) {
            param.mobileno = form.value.mobileno
        }

        if (inputs.value.mobile_tac) {
            param.mobile_tac = form.value.mobile_tac
        }

        if (inputs.value.email) {
            param.email = form.value.email
        }

        if (inputs.value.email_tac) {
            param.email_tac = form.value.email_tac
        }

        if (inputs.value.bank_account_no) {
            param.bank_id = form.value.bank
            param.account_number = form.value.bank_acc_no
            param.account_name = form.value.bank_acc_name
        } 

        const res = await $api('register/confirm', param)
        if (!res.status) {
            loading.value = false
            $toast(res.status, res.msg)
            return
        }
        
        $trackEvent('register', {
            user_data: param.username
        })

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

    const router = useRouter()
    const backToHome = () => {
        router.replace(localePath('/'))
        mainStore.regModal = false
    }
</script>

<style scoped>

.full_signup_step {
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 400;
    font-size: 14px;
    color: var(--reg-step-text-color);
    background-color: var(--reg-step-bg-color);
    border-radius: 100%;
    opacity: 0.5;
    transition: all 0.3s;
}
.full_signup_step.active {
    opacity: 1;
    transform: scale(1.2);
    color: var(--reg-step-active-text-color);
    background-color: var(--reg-step-active-bg-color);
}


.full_signup_line {
    width: 100px;
    height: 5px;
    background-color: #D9D9D9;
    transition: all 0.3s;
}

.login_modal_container .full_signup_line {
    width: 50px;
}

.full_signup_line.active {
    background-color: var(--primary);
}
.modalOverflow {
    overflow: auto;
    height: 100%;
}
@media (max-height: 400px) {
    .modalOverflow {
        height: unset;
    }
}
</style>