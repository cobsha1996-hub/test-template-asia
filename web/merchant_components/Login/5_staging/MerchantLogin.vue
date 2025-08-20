<template>
    <div class="text-text-home p-0 lg:p-8 flex flex-col flex-grow">
        <h2 class="font-bold text-xl text-center hidden lg:block mb-7">{{ $t('login') }}</h2>
        <div class="bg-auth-modal py-10 px-6 lg:max-w-[500px] mx-auto flex-grow w-full">
            <NuxtLink v-if="isMobile" :to="localePath('/')" class="mobile_auth_back_btn">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </NuxtLink>
            <div class="login-auth auth-logo-set relative mx-auto">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <div class="my-6 mx-auto grid grid-cols-2 relative max-w-[300px] auth-tab-bg rounded-full">
                <NuxtLink class="auth-tab-btn py-2 text-sm md:text-md" :to="localePath('/login')">{{ $t('login') }}
                </NuxtLink>
                <NuxtLink class="auth-tab-btn py-2 text-sm md:text-md" :to="localePath('/register')">{{ $t('sign_up') }}
                </NuxtLink>
            </div>
            <div v-if="accessSetttingData && accessSetttingData.main_switches == 1 && getAccessSettingLogin.length > 1" class="w-full grid my-6" :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                <div v-for="(option, index) in getAccessSettingLogin" :key="index" class="text-center cursor-pointer" :class="`${mainStore.selectedLoginTab == option.name ? 'login-active-tab' : ''}`" @click="setActiveTab(option)">
                    {{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`) }}
                </div>
            </div>
            <div class="mx-auto max-w-[500px]" :key="refreshKey">
                <DForm @submit="handleLogin" novalidate>
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1">
                        <div v-if="mainStore.selectedLoginTab == 'username_login'">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('username')}}</div>
                                <DError v-model="username" required />
                            </div>
                            <input v-model="username" class="o-input mt-2 auth-input"
                                :placeholder="$t('enter_your_username')" autocapitalize="off">
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'email_login'">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('email')}}</div>
                                <DError v-model="email" required validemail />
                            </div>
                            <input v-model="email" class="o-input mt-2 auth-input" :placeholder="$t('enter_your_email')" autocapitalize="off">
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'mobileno_login'">
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('phone_number')}}</div>
                                <!-- <DError v-model="mobileno" required validphone /> -->
                                 <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                            </div>
                            <template v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data?.currency === 'USD'" class="relative mt-4 login-inp-wrap">
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"  selectClass="o-input" 
                                :placeholder="$t('signup_1')" 
                                v-model="mobileno"  inputMode="numeric" />
                            </template>
                            <template v-else>
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"
                                    :countryDisabled="true" :countryHide="true" selectClass="auth-phone-input"
                                    :placeholder="!['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT)
                                    ? (
                                        ['goldbet888'].includes(config.public.MERCHANT)
                                            ? (dashboardStore.data.currency === 'SGD'
                                                ? '611-234-5678'
                                                : dashboardStore.data.currency === 'USD'
                                                ? '855-123-4567'
                                                : '614-1234-5678'
                                            )
                                            : '614-1234-5678'
                                        )
                                    : '016-123-4567'"
                                    v-model="mobileno" :removeCode="['pokiesroad', 'fastpokies'].includes (config.public.MERCHANT)"
                                    :removeFirstDigit="['mr8', 'powerlah'].includes(config.public.MERCHANT)"
                                    :isSpeedAuReg="['pokiesroad','fastpokies'].includes(config.public.MERCHANT)"
                                    inputMode="numeric" :disabled="false" />
                            </template>
                        </div>
                    </div>
                    <div v-else>
                        <div>
                            <div class="flex items-center justify-between mb-2">
                                <div class="text-sm">{{$t('phone_number')}}</div>
                                <DError v-model="mobileno" required validphone />
                            </div>
                            <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"
                                :countryDisabled="true" :countryHide="true" selectClass="auth-phone-input"
                                :placeholder="!['pokiesroad', 'fastpokies'].includes(config.public.MERCHANT) ? '016-123-4567' : '614-1234-5678'"
                                v-model="mobileno" :removeCode="['pokiesroad', 'fastpokies'].includes (config.public.MERCHANT)"
                                :removeFirstDigit="['mr8', 'powerlah'].includes(config.public.MERCHANT)"
                                :isSpeedAuReg="['pokiesroad','fastpokies'].includes(config.public.MERCHANT)"
                                inputMode="numeric" :disabled="false" />
                        </div>
                    </div>
                    <div class="mt-5">
                        <div class="flex items-center justify-between mb-2">
                            <div class="text-sm">{{$t('password')}}</div>
                            <DError ref="pwdTxtErrRef" v-model="password" required :minlength="6" :maxlength="16" />
                        </div>
                        <PasswordInput v-model="password" selectClass="auth-input"
                            :placeholder="$t('enter_password')" />
                        <div class="mt-1 text-right">
                            <NuxtLink class="text-sm" :to="localePath('/forgot-password')">{{$t('forgot_password')}}
                            </NuxtLink>
                        </div>
                    </div>
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1" class="mt-8">
                        <button v-if="!loggingIn" type="submit"
                            class="btn-primary w-full rounded-full disabled:opacity-50">{{$t('login')}}</button>
                        <Spinner v-else />
                    </div>
                    <div v-else class="mt-8">
                        <button v-if="!loggingIn && !socialLogginig" type="submit"
                            class="btn-primary w-full rounded-full disabled:opacity-50"
                            :disabled="disablePhoneNoConfirm">{{$t('login')}}</button>
                        <Spinner v-else />
                    </div>
                    <div v-if="socialSetting.length">
                        <div class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400"  />
                        </div>
                    </div>
                </DForm>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $api, $toast, $trackEvent, $getCurrency } = useNuxtApp()
const { isMobile } = useDevice();
const countryStore = useCountryStore()
const { t } = useI18n()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const selectedCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        var buildOject = {
            text: dashboardStore.data.currency
        }
        return buildOject;
    }
    return null;
})
const refreshKey = ref(1)
const mobileno = ref('')
const password = ref('')
const disablePhoneNoConfirm = computed(() => {
    return mobileno.value.replaceAll('-','').length >= 10 ? false : true
})
/* const disablePhoneNoPassword = computed(() => {
    if (showPinPwdInput.value) {
        return password.value.length >= 6 ? false : true
    } else {
        return passwordTxt.value.length >= 6 && passwordTxt.value.length <= 16 ? false : true
    }
}) */
const {
    socialSetting,
    socialSettingSetup,
    loggingIn:socialLogginig
} = useSocialAuth()
const loggingIn = ref(false)
const userStore = useUserStore()
const mainStore = useMainStore()
const username = ref('')
const email = ref('')
const config = useRuntimeConfig()
const emit = defineEmits(['login'])
const phoneError = ref(null)
const handleLogin = async (e) => {
    if (!e.isValid || loggingIn.value) {
        return
    }

    const isPhoneValid = checkPhone()
    if ((!isPhoneValid && mainStore.selectedLoginTab == 'mobileno_login')) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }
    loggingIn.value = true
    let param = {
        username: mobileno.value.replaceAll('-',''),
        password: password.value
    }
    if(accessSetttingData?.value?.main_switches == 1){
        param.email = email.value
        param.mobileno = mobileno.value ? mobileno.value.replaceAll('-','') :''
        param.username = username.value
        for (let key in param){
            if(!param[key]){
                delete param[key]
            }
        }
    }
    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        param.mobile_check = 1
    }
    else {
        param.mobile_check = 0
    }
    if(accessSetttingData?.value?.main_switches == 1){
       delete param.mobile_check
       param.type = mainStore.selectedLoginTab ? mainStore?.selectedLoginTab?.replace('_login','') : ''
    }
    const res = await userStore.login(param)
    loggingIn.value = false;
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    mobileno.value = ''
    mainStore.loginModal = false;
    // emit('login')
    nextTick(() => {
        navigateTo(localePath('/'))
    })
}
const accessSetttingData = computed(()=>{
    if(dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings){
        return dashboardStore.data.access_settings
    }
    else{
        return false
    }
})
watch(()=>accessSetttingData.value, (newval)=>{
    if(!newval) return;
    if(newval.settings && newval.settings.login && newval.settings.login.length){
        if(!mainStore.selectedLoginTab){
            mainStore.selectedLoginTab =  newval.settings.login.find((data)=> data.value == 1)?.name
        } 
    }
},{immediate: true})

const setActiveTab = (option)=>{
    mainStore.selectedLoginTab = option.name
    email.value = ''
    username.value = ''
    mobileno.value = ''
}

const getAccessSettingLogin = computed(()=>{
    if(dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.settings && dashboardStore.data.access_settings.settings.login && dashboardStore.data.access_settings.settings.login.length > 0) {
        var getArray = [];
        for (let i = 0; i < dashboardStore.data.access_settings.settings.login.length; i++) {
            if (dashboardStore.data.access_settings.settings.login[i].value == '1') {
                getArray.push(dashboardStore.data.access_settings.settings.login[i])
            }
        }
        return getArray
    }
    else{
        return []
    }
})

onActivated(() => {
    refreshKey.value++
    mobileno.value=''  
    password.value = ''
})


// ======================= social auth Implementation ===========================
onMounted(async () => {
    await socialSettingSetup(1)
    if(userStore.loggedIn) {
        mainStore.loginModal = false
        nextTick(() => {
            navigateTo(localePath('/'))
        })
    }
})
const checkPhone = () => {
    try {
        let lengthError = false
        const code = accessSetttingData?.value?.main_switches != 1 ? username.value.split('-')[0] : mobileno.value.split('-')[0]
        const number = mobileno.value.split('-').splice(1).join('').replace(/^0/, '')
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
</script>

<style scoped>
:deep(.auth-phone-input .o-phone) {
    color: var(--text-home);
    text-align: left !important;
}
.login-active-tab {
  color: var(--primary);
  position: relative;
  padding-bottom: 10px; 
}
.login-active-tab::after {
  content: ''; 
  position: absolute;
  bottom: -4px; 
  left: 50%; 
  width: 100%;
  height: 4px; 
  background-color: var(--primary); 
  transform: translateX(-50%);
}
</style>