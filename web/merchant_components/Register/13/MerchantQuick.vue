<template>
    <div>
        <div v-show="step == 1">
            <DForm @submit="verifyPhone" novalidate>
                <div class="grid gap-6">
                    <div class="md:mt-6 grid gap-4">
                        <RegInputs ref="step1" :inputs="processedDispInputs?.page1" />
                        <div class="grid gap-2">
                            <div class="label text-sm flex items-center gap-2">
                                <span>{{$t("referral_slash_affiliate")}}</span>
                                <svg @click="toggleRef" class="referral_arrow" :class="isReferral ? '' : 'close'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path class="referral-arrow-path" d="M288.662 352H31.338c-17.818 0-26.741-21.543-14.142-34.142l128.662-128.662c7.81-7.81 20.474-7.81 28.284 0l128.662 128.662c12.6 12.599 3.676 34.142-14.142 34.142z"/></svg>
                            </div>
                            <div class="relative">
                                <input v-model="form.ref" class="o-input mt-2 mobile-big" :class="isReferral ? '' : 'opacity-0'" :placeholder="$t('enter_referral_code')" :disabled="refInput ? true : false" autocapitalize="off">
                            </div>
                        </div>
                        <button v-if="!loading" type="submit" class="btn outline-primary text-sm !py-[8px] uppercase">{{ $t('next') }}</button>
                        <Spinner v-else />
                    </div>
                </div>
            </DForm>
        </div>
        <div v-show="step == 2">
            <DForm @submit="step2Handler" novalidate>
                <div class="grid gap-6">
                    <div class="grid gap-2">
                        <div class="label text-sm">{{ $t('username') }}</div>
                        <input type="text" class="o-input mobile-big" :placeholder="$t('enter_your_username_dot')" v-model="form.username" autocapitalize="off">
                        <DError v-model="form.username" required/>
                    </div>
                    <div class="grid gap-2">
                        <div class="label text-sm">{{ $t('password') }}</div>
                        <PasswordInput :selectClass="'mobile-big'" v-model="form.pwd" :placeholder="$t('enter_your_password_dot')"/>
                        <DError v-model="form.pwd" required minlength="6" maxlength="16"/>
                    </div>
                    <div class="grid gap-2">
                        <div class="label text-sm">{{ $t('confirm_password') }}</div>
                        <PasswordInput :selectClass="'mobile-big'" v-model="form.con_pwd" :placeholder="$t('enter_confirm_password')"/>
                        <DError v-model="form.con_pwd" required minlength="6" maxlength="16" :equalto=form.pwd />
                    </div>
                    <div class="grid gap-2">
                        <div class="label text-sm">{{ $t('full_name') }}</div>
                        <input class="o-input mobile-big" v-model="form.firstname" :placeholder="$t('enter_your_fullname')" @input="$filterNameInput" autocapitalize="off" />
                        <DError v-model="form.firstname" required maxlength="128" minlength="3" />
                    </div>
                    <RegInputs ref="step2" :inputs="processedDispInputs?.page2" @clearBankName="clearBankName" @needVerifyBank="(e) => needVerifyBank = e"/>
                    <button v-if="!loading" type="submit" class="btn outline-primary text-sm !py-[8px] uppercase">{{ submitBtnDisplay }}</button>
                    <Spinner v-else />
                    <p v-if="loadingVerify" class="text-sm font-bold text-center check_bank_acc">{{$t("processing_please_wait_a_moement")}}</p>
                </div>
            </DForm>
        </div>
        <div v-if="step == 3">
            <div class="text-center mt-12">
                <div class="relative w-[200px] h-[100px] mx-auto">
                    <Lottie class="center-absolute-item z-10" file="success_cheers.json" :width="150" />
                    <Lottie class="center-absolute-item z-10" file="success_shining.json" :width="200" />
                </div>
                <div class="font-bold text-lg mt-3">{{$t("congratulations_you_done")}}</div>
                <div class="text-sm mt-2">{{$t("thank_you_for_your_registration")}}</div>
                <div class="relative mt-14 flex-wrap flex justify-center gap-4">
                    <NuxtLink :to="localePath('/')" class="btn cancel register-home w-full max-w-[180px]">{{$t("home")}}</NuxtLink>
                    <NuxtLink :to="localePath('/deposit')" class="btn bg-main register-deposit uppercase text-white w-full max-w-[180px]" v-track="'deposit_btn_6'">{{$t("deposit")}}</NuxtLink>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    const config = useRuntimeConfig()
    const router = useRouter()
    const localePath = useLocalePath()
    const {t} = useI18n()
    const {$api,$toast,$getCurrency} = useNuxtApp()
    const currency = $getCurrency()
    provide('currency', currency)
    const step = ref(1)
    const step1 = ref()
    const step2 = ref()
    const loading = ref(false)
    const displayInputs = inject('displayInputs')
    const page1 = ['mobileno', 'mobile_tac']

    const form = reactive({
        username: '',
        firstname: '',
        pwd: '',
        con_pwd: '',
        currency: currency,
        ref: ''
    })

    const refInput = inject('refInput')
    const isReferral = inject('isReferral')
    const toggleRef = inject('toggleRef')

    watch(() => refInput.value, () => {
        if (refInput.value) {
            form.ref = refInput.value
        }
    })

    const processedDispInputs = computed(() => {
        let o = {
            page1: {
                mobileno: {
                    display: true,
                    required: true
                }
            },
            page2: {}
        }
        if (displayInputs.value) {
            let ipts = displayInputs.value[form.currency] ?? null
            if (ipts) {
                Object.keys(ipts).forEach((e) => {
                    if (page1.indexOf(e) > -1) {
                        o.page1[e] = ipts[e]
                    } else {
                        o.page2[e] = ipts[e]
                    }
                })
            }
        }
        
        return o
    })

    const countryStore = useCountryStore()
    const verifyPhone = async (e) => {
        if (!e.isValid) return
        let param = {...step1.value.getValue()}
        //if otp not required, skip verify otp
        if (!param.mobile_tac) {
            step.value = 2
            return
        }

        loading.value = true
        const res = await $api('user/verify-otp', {
            // mobileno: form.value.mobileno,
            // mobile_tac: form.value.mobile_tac,
            // sendType: 'mobile'
            // receiver: form.value.mobileno.replace('-', ''),
            receiver: param.mobileno,
            otp: param.mobile_tac,
            country_code: countryStore.data.filter(i => i.currency == form.currency)[0].code,
        })
        loading.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        step.value = 2
    }
    
    const userStore = useUserStore()
    const showTopToggle = inject('showTopToggle')
    const step2Handler = async(e) => {
        if (!e.isValid) return
        let step1Param = step1.value.getValue()
        let step2Param = step2.value.getValue()
        if (!step1Param || !step2Param) return
        if (needVerifyBank.value && verify.value != 'verified' && verify.value != 'invalid') {
            verifyBankName(step2Param)
            return
        }
        
        let param = {
            username: form.username,
            firstname: form.firstname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
            new_password: form.pwd,
            confirm_new_password: form.con_pwd,
            country_code: countryStore.data.filter(i => i.currency == form.currency)[0].code,
            country: countryStore.data.filter(i => i.currency == form.currency)[0].abr,
            currency: form.currency,
            ref: form.ref
        }
        param = {...param, ...step1Param}
        param = {...param, ...step2Param}
        loading.value = true
        const res = await $api('register/confirm', param)
        $toast(res.status, res.msg)
        if (!res.status) {
            loading.value = false
            return
        }

        //proceed to login
        let loginParam = {
            username: form.username,
            password: form.pwd,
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
        localStorage.removeItem('_cd_register')
        step.value = 3
        showTopToggle(false)
    }

    /* verify bank */
    const needVerifyBank = ref(false)
    const verify = ref('verify')
    provide('verify', verify)
    const submitBtnDisplay = computed(() => {
        if (needVerifyBank.value) {
            return verify.value == 'verified' ? t('complete_signup') : t('next')
        }
        return t('complete_signup')
    })

const loadingVerify = ref(false)

    const verifyBankName = async(s2Val) => {
        if (!s2Val.bank_id) return 
        if (!s2Val.account_number) return 
        if (verify.value == 'verifying') return
        verify.value = 'verifying'
        loadingVerify.value = true
        const res = await $api('register/check-user-bank', {
            bank_id: s2Val.bank_id,
            account_number: s2Val.account_number
        })
        loadingVerify.value = false
        /* third party error, open fullname manually */
        if (res.status == 'FAILED') {
            verify.value = 'invalid'
            return
        }
        /* invalid bank */
        if (res.status == 'ERROR') {
            verify.value = 'verify'
            $toast(false, res.msg)
            return
        }
        if (!res.status) {
            verify.value = 'verify'
            $toast(false, res.msg)
            return
        }
        verify.value = 'verified'
        step2.value.updateFirstname(res.data)
    }
    const clearBankName = async() => {
        verify.value = 'verify'
    }

watch(() => [userStore.loggedIn, step.value], ([isTrue, data]) => {
    if (step.value != 3 && userStore.loggedIn && !loading.value) {
        router.replace(localePath('/'));
    }
})
</script>