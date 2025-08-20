<template>
    <div>
        <div class="border-b border-line py-3">
            <div class="container">
                <div class="flex justify-between items-center">
                    <div class="sidebar-auth auth-logo-set relative">
                        <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                        <NuxtLink v-else :to="localePath('/')" @click="mainStore.sidebar = false" class="auth-logo"></NuxtLink>
                    </div>
                    <NuxtLink v-track="'reg_btn_3'" :to="localePath('/register')" class="btn uppercase !text-sm md:!text-base !py-[5px] login-sign-up" style="min-width: 100px;">{{ t('sign_up') }}</NuxtLink>
                </div>
            </div>
        </div>
        <div class="relative flex items-center gap-2 p-2.5 bg-primary text-white">
            <div @click="navigateToHome" class="svg-arrow-bg cursor-pointer w-[38px] h-[38px] rounded grid place-content-center">
                <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="18px" width="18px" xmlns="http://www.w3.org/2000/svg"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 73.4-73.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-128 128z"></path></svg>
            </div>
            <div class="font-bold uppercase">{{ $t('login') }}</div>
        </div>
        <div class="p-2.5">
            <div v-if="accessSetttingData && accessSetttingData.main_switches == 1 && getAccessSettingLogin.length > 1" class="w-full login-nepal-tab border-b pb-2 grid gap-1 mb-3.5" :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                <div v-for="(option, index) in getAccessSettingLogin" :key="index" class="login-nepal-list text-center cursor-pointer" :class="`${mainStore.selectedLoginTab == option.name ? 'active' : ''}`" @click="setActiveTab(option)">
                    <div class="list grid place-content-center">
                        <img :src="$pub(`/img/icons/${option.name}.svg`)" alt="" class="w-[20px]">
                    </div>
                    <div class="text-sm pt-1">{{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`) }}</div>
                </div>
            </div>
            <DForm @submit="submitHandler" novalidate>
                <div class="modal_login_form_box">
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1">
                        <div v-if="mainStore.selectedLoginTab == 'username_login'" class="relative">
                            <input :id="isAutomationPage ? 'pgt_modal_login_username' : null" v-model="username" class="o-input login-inp" :placeholder="$t('enter_your_username')" autocapitalize="off">
                            <DError v-model="username" required />
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'email_login'" class="relative">
                            <input :id="isAutomationPage ? 'pgt_modal_login_email' : null" v-model="email" class="o-input login-inp" :placeholder="$t('enter_your_email')" autocapitalize="off">
                            <DError v-model="email" required validemail/>
                        </div>
                        <div v-if="mainStore.selectedLoginTab == 'mobileno_login'" class="relative">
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
                <div class="nepallite flex flex-wrap items-center justify-between gap-1 pt-4 pb-4">
                    <div class="rememberme">
                        <Checkbox class=" w-full" v-model="remember_me">{{$t("remember_me")}}</Checkbox>
                    </div>
                    <div class="relative text-center">
                        <NuxtLink :to="localePath('/forgot-password')" :id="isAutomationPage ? 'pgt_modal_forgot_btn' : null" class="login-forgot-color text-sm underline">{{$t("forgot_your_password_question_mark")}}</NuxtLink>
                    </div>
                </div>
                <div class="relative flex justify-center">
                    <button v-if="!loggingIn" type="submit" :id="isAutomationPage ? 'pgt_modal_login_btn' : null" class="btn primary !block mx-auto auth-login-btn uppercase !py-[10px] rounded-md">{{$t("login")}}</button>
                    <Spinner v-else />
                </div>
            </DForm>
            <hr class="mt-4"/>
            <div class="text-sm py-4 text-center">
                <div class="text-text-light" v-html="$t('dont_have_account', {link: `${localePath('/register')}`})"></div>
                <div class="text-sm pt-1 reg-contact-us-text">
                    <p>{{ $t('any_issues_please_contact') }}</p>
                    <NuxtLink :to="localePath('/contact-us')" class="lowercase">{{ $t('customer_service') }}</NuxtLink>
                </div>
            </div>
            <div class="rounded-[10px] overflow-hidden">
                <div v-if="!isMobile">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                        <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                            <template #default={card}>
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                                </div>
                            </template>
                        </CardSlider>
                    </div>
                </div>
                <div v-if="isMobile">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 1.7);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                        <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                            <template #default={card}>
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                    <div style="width: 100%; padding-top: calc(100% / 1.7);"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                </div>
                            </template>
                        </CardSlider>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>  

<script setup>
const localePath = useLocalePath()
const config = useRuntimeConfig()
const {$toast, $trackEvent, $pub} = useNuxtApp()
const { t } = useI18n()
const remember_me = ref(false); 
const mainStore = useMainStore()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const route = useRoute()
const countryStore = useCountryStore()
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

const navigateToHome = () => {
    navigateTo(localePath('/'), {
        replace: true
    })
}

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
    navigateTo(localePath('/'))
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

const goPage = computed(() => {
    return `/${locale.value}/contact-us`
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