<template>
    <div>
        <div class="px-[20px] py-8 md:px-[50px] bg-auth-modal text-auth-modal">
            <div class="relative text-center">
                <div class="font-bold text-auth-title text-lg">{{ $t('login_title') }}</div>
            </div>
            <div v-if="accessSetttingData && accessSetttingData.main_switches == 1 && getAccessSettingLogin.length > 1" class="w-full grid my-6 multi_tab_bg" :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                <div v-for="(option, index) in getAccessSettingLogin" :key="index" class="text-center cursor-pointer multi-login-tab" :class="`${mainStore.selectedLoginTab == option.name ? 'login-active-tab' : ''}`" @click="setActiveTab(option)">
                    {{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`) }}
                </div>
            </div>
            <DForm @submit="submitHandler" novalidate>
                <div class="romodal_login_form_box">
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1">
                        <div v-if="mainStore.selectedLoginTab == 'username_login'" class="relative mt-4">
                            <input :id="isAutomationPage ? 'pgt_modal_login_username' : null" v-model="username" class="o-input mt-2 login-inp" :placeholder="$t('enter_your_username')" autocapitalize="off">
                            <DError v-model="username" required />
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'email_login'" class="relative mt-4">
                            <input :id="isAutomationPage ? 'pgt_modal_login_email' : null" v-model="email" class="o-input mt-2 login-inp" :placeholder="$t('enter_your_email')" autocapitalize="off">
                            <DError v-model="email" required validemail/>
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'mobileno_login'" class="relative mt-4">
                            <PhoneInput :placeholder="$t('enter_your_mobileno')" v-model="mobileno" isLogin></PhoneInput>
                            <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                        </div>
                    </div>
                    <div v-else>
                        <div class="relative mt-4">
                            <input v-model="username" :id="isAutomationPage ? 'pgt_modal_username' : null" class="o-input mt-2 login-inp" :placeholder="loginPH" autocapitalize="off">
                            <DError v-model="username" required />
                        </div>
                    </div>
                    <div class="relative mt-4">
                        <PasswordInput :placeholder="$t('password')" :inputId="isAutomationPage ? 'pgt_modal_password' : null" v-model="password" selectClass="login-inp"></PasswordInput>
                        <DError v-model="password" required />
                    </div>
                </div>
                <div class="remember-me me-auto mt-4">
                    <Checkbox class="order-1 md:order-2 w-full" v-model="remember_me">{{$t("remember_me")}}</Checkbox>
                </div>
                <div class="relative flex justify-center mt-8">
                    <button v-if="!loggingIn" type="submit" :id="isAutomationPage ? 'pgt_modal_login_btn' : null" class="btn primary !block mx-auto uppercase !py-[8px] rounded-md w-full">{{$t("login")}}</button>
                    <Spinner v-else />
                </div>
                <div class="relative text-center my-4">
                    <button @click="triggerForgot" type="button" :id="isAutomationPage ? 'pgt_modal_forgot_btn' : null" class="login-forgot-color text-sm">{{$t("forgot_password_question_mark")}}</button>
                </div>
                <div v-if="FR8298 && socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                    <div><hr/></div>
                    <div>{{$t('or')}}</div>
                    <div><hr/></div>
                </div>
                <div v-if="FR8298" class="flex justify-center items-center gap-2">
                    <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400"  />
                </div>
            </DForm>
            <div class="reg-contact-us-text text-center text-sm">
                <div class="pb-2" v-html="$t('contact_cs', {link: `${localePath('/contact-us')}`})"></div>
                <div>{{ $t('not_a_member') }} <span class="cursor-pointer join-now underline" @click="pageHandler('reg')">{{ $t('join_now') }}</span></div>
            </div>            
        </div>
    </div>
</template>  

<script setup>
const config = useRuntimeConfig()
const {$toast, $trackEvent, $pub, $api, $getCurrency} = useNuxtApp()
const { t } = useI18n()
const triggerForgot = inject('triggerForgot')
const remember_me = ref(false); 
const mainStore = useMainStore()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const route = useRoute()
const router = useRouter()
const countryStore = useCountryStore()
const loadingSocialSettings = ref(false)
const socialSetting = ref([])
const loginPH = computed(() => {
    if (config.public.AUTH_MOBILE_CHECK) {
        return t('enter_username_or_mobile')
    }
    else if (config.public.MERCHANT == 'speedau2'){
        return t('login_id')
    }
    return t('enter_username')
})
const username = ref('')
const email = ref('')
const mobileno = ref('')
const phoneError = ref(null)

const FR8298 = (config.public.ENV != 'production' && ['jw8','wic11','cambo8','8mbets','au77','aw8','codslot','dbo88','dis88','fuji9','pikaclub','goat77','jaya11','ime88','majubaji','m3','khalti88','mamubaji','nex8v2','peso88','pesobet','siam66','uea8','uubuzz','siam345','siam369'].includes(config.public.MERCHANT)) || ['champ191','gcwin99'].includes(config.public.MERCHANT)
// FPT - 1284
const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

const checkPhone = () => {
    try {
        let lengthError = false
        const [code, number] = accessSetttingData?.value?.main_switches != 1 ? username.value.split('-') : mobileno.value.split('-')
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
watch(username, (newValue) => {
    if (/\s/g.test(newValue)) {
        username.value = username.value.replace(/\s/g, '')
    }
})

const password = ref('')
const loggingIn = ref(false)
const pageHandler = inject('pageHandler')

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
    if(newval.settings && newval.settings.login && newval.settings.login.length && newval.main_switches == 1){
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
const submitHandler = async (e) => {
    if (!e.isValid || loggingIn.value) return
    const isPhoneValid = checkPhone()
    if ((!isPhoneValid && mainStore.selectedLoginTab == 'mobileno_login')) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }
    loggingIn.value = true
    //proceed to login
    let loginParam = {
        username: username.value,
        password: password.value
    }
    if(accessSetttingData?.value?.main_switches == 1){
        loginParam.email = email.value
        loginParam.mobileno = mobileno.value ? mobileno.value.replace('-','') :''
        loginParam.username = username.value
        for (let key in loginParam){
            if(!loginParam[key]){
                delete loginParam[key]
            }
        }
    }
    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1
    }
    else {
        loginParam.mobile_check = 0
    }
    if(accessSetttingData?.value?.main_switches == 1){
       delete loginParam.mobile_check
       loginParam.type = mainStore.selectedLoginTab ? mainStore.selectedLoginTab.replace('_login',''): ''
    }

    const res = await userStore.login(loginParam)
    loggingIn.value = false;
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if (remember_me.value) {
        window.localStorage.setItem("username", username.value);
    } else {
        window.localStorage.removeItem("username")
    }
    
    mainStore.loginModal = false;
}

watch(() => mainStore.loginModal, (isShown) => {
    if (isShown) {
        var getRememberedUsername = window.localStorage.getItem('username');
        if (getRememberedUsername) {
            username.value = getRememberedUsername;
            password.value = "";
            remember_me.value = true;
        } else {
            username.value = "";
            password.value = "";
            remember_me.value = false;
        }
    }
})


onMounted(() => {
    var getRememberedUsername = window.localStorage.getItem('username');
    if (getRememberedUsername) {
        username.value = getRememberedUsername;
        password.value = "";
        remember_me.value = true;
    } else {
        username.value = "";
        password.value = "";
        remember_me.value = false;
    }
});


// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const {locale, locales} = useI18n()
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.login) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].login.length; i++) {
            if (bannerStore.data[locale.value].login[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].login[i]);
            }
        }
    }
    return bannerList;
})
const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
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


// ======================= social auth Implementation ===========================
const getSocialSetting = async() => {
        loadingSocialSettings.value = true
        const res = await $api('register/social-setting', {
            currency:$getCurrency()
        })
        loadingSocialSettings.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        if(Array.isArray(res.data)){
            socialSetting.value = res.data.filter(e => e.show == "1").sort((a, b) => a.sequence - b.sequence)
        }   
}

const validateSocialAuth = async () => {
    const query = useNuxtApp().$safeJsonParse(JSON.stringify(route.query))
    const authType = query.authType
    if(authType){
        const token = query.authtoken
        let params = {
            "social_app": authType,
            "token": token,
            "login": 1
        }

        // cler auth params
        delete query.authtoken
        delete query.authType
        nextTick(() => router.replace({query})) 
        loggingIn.value = true
        const res = await userStore.login(params,{authType:authType})
        loggingIn.value = false;
        if(!res.status) {
            $toast(res.status, res.msg)
            return
        }
        if (remember_me.value) {
            window.localStorage.setItem("username", username.value);
        } else {
            window.localStorage.removeItem("username")
        }
        
        mainStore.loginModal = false;
    }
}
onMounted(() => {
    if (FR8298) {
        validateSocialAuth()
        getSocialSetting()
    }
})

</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    background-color: var(--auth-modal-bg);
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