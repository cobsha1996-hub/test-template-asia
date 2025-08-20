<template>
    <div>
        <div class="relative max-w-[230px] md:max-w-[350px] w-full mx-auto h-[60px]">
            <div class="absolute w-full flex items-center justify-between gap-3">
                <div class="register_step_line_1" :class="step > 1 ? 'active': ''"></div>
                <div class="register_step_line_2" :class="step > 2 ? 'active': ''"></div>
                <button @click="stepHandler(1)" class="step rounded-full grid place-items-center" :class="{'active': [1,2,3].indexOf(step) > -1, 'pass': [2,3].indexOf(step) > -1}">1</button>
                <button @click="stepHandler(2)" class="step rounded-full grid place-items-center" :class="{'active': [2,3].indexOf(step) > -1, 'pass': [3].indexOf(step) > -1}">2</button>
                <button class="step rounded-full grid place-items-center" :class="{'active': step == 3}">3</button>
            </div>
        </div>
        
        <div v-if="authFeildsSetting.type && step != 3" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
            <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
            {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
        </div>
        <div v-show="step == 1">
            <DForm @submit="step1Handler" novalidate>
                <div class="grid gap-6">
                    <div class="md:mt-6 grid gap-4">
                        <div class="grid gap-2">
                            <div class="label text-sm">{{ $t('username') }}</div>
                            <div class="o-input-wrapper">
                                <input type="text" class="o-input mobile-big " :placeholder="$t('enter_your_username_dot')" v-model="form.username" autocapitalize="off">
                                <div class="o-icon" style="top: 50%; right: 10px">
                                    <Tooltip class="ml-2" direction="topleft" :width="200">
                                        <template #tooltip>
                                            <div>*{{$t("tooltip_username_1")}}</div>
                                            <div class="mt-2">{{$t("tooltip_username_2", {username_eg: "sentosa88"})}}</div>
                                        </template>
                                    </Tooltip>
                                </div>
                            </div>
                            <DError v-model="form.username" required/>
                        </div>
                        <div  v-if="!authFeildsSetting.hiddenFields.includes('password')" class="grid gap-2">
                            <div class="label text-sm">{{ $t('password') }}</div>
                            <PasswordInput :selectClass="'mobile-big'" v-model="form.pwd" :placeholder="$t('enter_your_password_dot')" tooltip/>
                            <DError v-model="form.pwd" required minlength="6" maxlength="16"/>
                        </div>
                        <div  v-if="!authFeildsSetting.hiddenFields.includes('password')" class="grid gap-2">
                            <div class="label text-sm">{{ $t('confirm_password') }}</div>
                            <PasswordInput :selectClass="'mobile-big'" v-model="form.con_pwd" :placeholder="$t('enter_confirm_password')" tooltip/>
                            <DError v-model="form.con_pwd" required minlength="6" maxlength="16" :equalto="form.pwd" :messages="{equalto: $t('passwords_do_not_match')}"  />
                        </div>
                        <div class="grid gap-2">
                            <div class="label text-sm">{{ $t('currency') }}</div>
                            <Select :selectClass="'register-currency-input mobile-big'" v-model="form.currency" :options="currencies" />
                            <DError v-model="form.currency" />
                        </div>
                        <div class="grid gap-2">
                            <div class="label text-sm flex items-center gap-2">
                                <span>{{$t("referral_slash_affiliate")}}</span>
                                <svg @click="toggleRef" class="referral_arrow" :class="isReferral ? '' : 'close'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                    <path d="M288.662 352H31.338c-17.818 0-26.741-21.543-14.142-34.142l128.662-128.662c7.81-7.81 20.474-7.81 28.284 0l128.662 128.662c12.6 12.599 3.676 34.142-14.142 34.142z"/>
                                </svg>
                            </div>
                            <div class="relative">
                                <input v-model="form.ref" class="o-input mt-2 mobile-big" :class="isReferral ? '' : 'opacity-0'" :placeholder="$t('enter_referral_code')" :disabled="refInput ? true : false" autocapitalize="off">
                            </div>
                        </div>
                    </div>
                    <button v-if="!loading" type="submit" class="btn outline-primary text-sm !py-[8px] uppercase">{{ $t('next') }}</button>
                    <Spinner v-else />
                    <div v-if="!authFeildsSetting.type">
                        <div v-if="socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div  class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400" v-if="step == 1 " />
                        </div>
                    </div>
                </div>
            </DForm>
        </div>
        <div v-if="step == 2">
            <DForm @submit="step2Handler" novalidate>
                <div class="grid gap-6">
                    <RegInputs ref="step2" :inputs="processedDispInputs?.page2" :selectedCurrency="selectedCurrency" :phoneCountryDisabled="['ufun'].includes(config.public.MERCHANT) ? false : true" @clearBankName="clearBankName" @needVerifyBank="(e) => needVerifyBank = e"/>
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
                    <NuxtLink :to="localePath('/deposit')" class="btn bg-main register-deposit uppercase text-white w-full max-w-[180px]" v-track="'deposit_btn_5'">{{$t("deposit")}}</NuxtLink>
                </div>
            </div>
        </div>
        <SocialLoadingModal :open="requestUserStatus.requestingAuth" />
    </div>
</template>

<script setup>
const {$api,$toast} = useNuxtApp()
const router = useRouter()
const localePath = useLocalePath()
const config = useRuntimeConfig()
const switchLocalePath = useSwitchLocalePath()
const isSetpThreePage = ref(false)
const {t,locales} = useI18n()
const form = reactive({
    username: '',
    firstname: '',
    pwd: '',
    con_pwd: '',
    currency: '',
    ref: '',
    mobileno: ''
})

const refInput = inject('refInput')
const isReferral = inject('isReferral')
const toggleRef = inject('toggleRef')
const {
    socialSetting,
    authFeildsSetting,
    requestUserStatus,
    socialSettingSetup
} = useSocialAuth()

watch(() => refInput.value, () => {
    if (refInput.value) {
        form.ref = refInput.value
    }
})

const displayInputs = inject('displayInputs')
const processedDispInputs = computed(() => {
    let o = {
        page1: {},
        page2: {
            mobileno: {
                display: true,
                required: true
            }
        }
    }

    if (displayInputs.value) {
        let ipts = displayInputs.value[form.currency] ?? null
        //temp only used for step 2
        if (ipts) {
            o.page2 = {...o.page2, ...ipts}
        }
    }
    return o
})
const step = ref(1)
const stepHandler = (s) => {
    if (s > step.value) return
    if (step.value == 3) return
    if (s == 1) {
        showTopToggle(true)
    } else {
        showTopToggle(false)
    }
    step.value = s
}

const currency = computed(() => {
    return form.currency
})
provide('currency', currency)
watch(() => form.username, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.username = form.username.replace(/\s/g, '')
    }
})

watch(() => form.fullname, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.fullname = form.fullname.replace(/\s/g, '')
    }
})

watch(() => form.ref, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.ref = form.ref.replace(/\s/g, '')
    }
})

const countryStore = useCountryStore()
const currencies = computed(() => {
    if(countryStore.ready) {
        if (config.public.MERCHANT == 'ufun') {
            let cList = countryStore.data.map(c => ({
                value: c.currency,
                text: c.currency,
                countryCode: c.abr.toLowerCase()
            }))
            return [cList[0]]
        } else {
            return countryStore.data.map(c => ({
                icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
                value: c.currency,
                text: c.currency,
                countryCode: c.abr.toLowerCase()
            }))
        }
    }
    return []
})
const getSettings = inject('getSettings')
const getBanks = inject('getBanks')
const mainStore = useMainStore()
let getSocialSettingMount = ref(false)
watch(() => currencies.value, async (v) => {
    if (v.length) {
        const matchedCurrency = v.find(c => c.countryCode == mainStore.country)
        if (!matchedCurrency) {
            form.currency = v[0].value
        }
        else {
            form.currency = matchedCurrency.value
        }
        await getSettings()
    }
}, {immediate: true})

const selectedCurrency = ref("");
const loading = ref(false)
const showTopToggle = inject('showTopToggle')
const step1Handler = async(e) => {
    if (!e.isValid) return
    loading.value = true
    const resCheck = await $api('register/check-username', {
        username: form.username
    })
    if (!resCheck.status) {
        loading.value = false
        $toast(resCheck.status,resCheck.msg)
        return
    }

    let param = {
        username: form.username,
        new_password: form.pwd,
        confirm_new_password: form.con_pwd,
        currency: form.currency,
        ref: form.ref
    }

    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    selectedCurrency.value = param.currency;
    step.value = 2
    showTopToggle(false)
}

const step2 = ref()
const userStore = useUserStore()
const step2Handler = async(e) => {
    if (!e.isValid) return
    var getStep2Value = step2.value.getValue();
    if (!getStep2Value) return;
    if (needVerifyBank.value && verify.value != 'verified' && verify.value != 'invalid') {
        verifyBankName(getStep2Value)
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
    param = {...param, ...getStep2Value}
    if(authFeildsSetting.type == 'google'){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.email = form.email
        param.auth_type = authFeildsSetting.type
    }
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
    isSetpThreePage.value = true
    let loginRes = {}
    
    if(authFeildsSetting.type){
        const loginParam = {
            "social_app": authFeildsSetting.type,
            "token": authFeildsSetting.token,
            "login": 1
        }
        loginRes = await userStore.login(loginParam,{authType:loginParam.social_app})
    }else{
        loginRes = await userStore.login(loginParam)
    }
    if (!loginRes.status) {
        loading.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }
    step.value = 3

    loading.value = false
    localStorage.removeItem('_cd_register')
    step.value = 3
}

/* verify bank */
const needVerifyBank = ref(false)
const verify = ref('verify')
provide('verify', verify)
const submitBtnDisplay = computed(() => {
    if (needVerifyBank.value) {
        return verify.value == 'verified' ? t('submit') : t('next')
    }
    return t('next')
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

watch(()=>form.currency,(val)=>{
    mainStore.triggerCurrencyLocale(val, {
        locales: locales.value,
        router,
        switchLocalePath,
    })
})

// ======================= social auth Implementation ===========================
const getSocialSetting = async () =>{
    const res =await socialSettingSetup()
    if(res.status && res.authType) {
        if(['google', 'line'].includes(res.authType)) {
            form.email =  res.email || ''
        } else if (['telegram', 'whatsapp'].includes(res.authType)) {
            form.mobileno = res.mobileno
            nextTick(() => form.mobileno = res.mobileno)
        }
    }
}
// onMounted(async() => {
//     await getSocialSetting()
//     getSocialSettingMount.value = true
// })

// watch(()=> form.currency,async()=>{
//     if(!getSocialSettingMount.value) {
//         return
//     }
//     await getSocialSetting()
// })

// xxxxxxxxxxxxxxxxx social auth Implementation xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
</script>
<style scoped>
    .step { 
        font-size: 14px;
        width: 25px;
        height: 25px;
        position: relative;
    }
    .step.active {
        font-size: 18px;
        background: var(--primary);
        color: #000;
        width: 35px;
        height: 35px;
    }

    .step.active.pass {
        font-size: 14px;
        background: var(--primary);
        width: 25px;
        height: 25px;
    }

    .register_step_line_1 {
        width: 50%;
        height: 3px;
        background: #000;
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
    }
    .register_step_line_1.active {
        background: var(--primary);
    }
    .register_step_line_2 {
        width: 50%;
        height: 3px;
        background: #000;
        position: absolute;
        top: 50%;
        right: 0;
        transform: translateY(-50%);
    }
    .register_step_line_2.active {
        background: var(--primary);
    }
</style>