<template>
    <!-- Web Version -->
    <div class="container relative h-full">
        <div class="hidden md:block md:text-xl font-bold reg-page-action-text md:py-5 py-5 px-7">
            {{ $t('login_title') }}
        </div>

        <div class="flex md:flex-row flex-col-reverse gap-3 h-full pb-3">
            <div class="w-[50%] md:max-w-[500px] max-w-full md:min-w-[300px] min-w-full min-h-full">
                <div
                    class="block md:hidden md:text-2xl text-xl font-bold reg-page-action-text pt-5 pb-0 px-7 register-container-bg">
                    {{ $t('login_title') }}
                </div>

                <div
                    class="px-5 py-0 md:py-8 md:px-8 register-container-bg min-h-full rounded-none md:rounded-md flex flex-col items-center">
                    <div v-show="false" class="mt-0 md:mt-6">
                        <div
                            class="flex flex-row items-center register-social-bg px-4 rounded-md justify-center gap-2 py-1">
                            <a href="https://web.telegram.org/a/1" target="_blank"
                                class="btn_telegram_rounded_icon rounded-full">
                                <img class="w-full" src="/img/icons/telegram.svg" alt="telegram">
                            </a>
                            <label class="hidden md:block">{{ t('telegram') }}</label>
                        </div>
                    </div>
                    <div v-show="false" class="w-full flex flex-row items-center justify-center gap-2 mt-4 md:mt-6">
                        <div class="line-seperator h-[1px] w-[48%]"></div>
                        <div class="text-sm">{{ t('or') }}</div>
                        <div class="line-seperator h-[1px] w-[48%]"></div>
                    </div>
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1 && getAccessSettingLogin.length > 1"
                        class="w-full grid my-6"
                        :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                        <div v-for="(option, index) in getAccessSettingLogin" :key="index"
                            class="text-center cursor-pointer"
                            :class="`${activeTab == option.name ? 'login-active-tab' : ''}`"
                            @click="setActiveTab(option)">
                            {{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login',
                            '')}`) }}
                        </div>
                </div>
                    <div class="w-full">
                        <div class="mb-6">
                            <DForm @submit="submitHandler" novalidate>
                                <div class="space-y-[18px] md:space-y-4 pt-2 pb-2 md:pb-8 px-0">
                                    <!-- USERNAME -->
                                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1">
                                        <div v-if="activeTab == 'mobileno_login'">
                                            <div
                                                class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                                <span class="hidden md:block">{{ $t('mobile') }}</span>
                                                <span class="text-red-700 ml-1 text-[16px]">*</span>
                                            </div>
                                            <div class="w-full">
                                                <PhoneInput :placeholder="$t('enter_your_mobileno')" v-model="mobileno" isLogin></PhoneInput>
                                                <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                                            </div>
                                        </div>
                                        <div v-if="activeTab == 'email_login'">
                                            <div
                                                class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                                <span class="hidden md:block">{{ $t('email') }}</span>
                                                <span class="text-red-700 ml-1 text-[16px]">*</span>
                                            </div>
                                            <div class="flex flex-row justify-between gap-1">
                                                <input v-model="email"
                                                    class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                    :placeholder="$t('email')" autocapitalize="off">
                                            </div>
                                            <DError class="text-left ms-[14px] pt-[7px] -mb-2" v-model="email" required
                                                validemail />
                                        </div>
                                        <div v-if="activeTab == 'username_login'">
                                            <div
                                                class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                                <span class="hidden md:block">{{ $t('username') }}</span>
                                                <span class="text-red-700 ml-1 text-[16px]">*</span>
                                            </div>
                                            <div class="flex flex-row justify-between gap-1">
                                                <input v-model="username"
                                                    class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                    :placeholder="$t('username')" autocapitalize="off">
                                            </div>
                                            <DError class="text-left ms-[14px] pt-[7px] -mb-2" v-model="username"
                                                required />
                                        </div>
                                    </div>
                                    <div v-else>
                                        <div>
                                            <div
                                                class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                                <span class="hidden md:block">{{ $t('username') }}</span>
                                                <span class="text-red-700 ml-1 text-[16px]">*</span>
                                            </div>
                                            <div class="flex flex-row justify-between gap-1">
                                                <input v-model="username"
                                                    class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                    :placeholder="$t('username')" autocapitalize="off">
                                            </div>
                                            <DError class="text-left ms-[14px] pt-[7px] -mb-2" v-model="username"
                                                required />
                                        </div>
                                    </div>

                                    <!-- PASSWORD -->
                                    <div>
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('password') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <div class="w-full">
                                                <PasswordInput v-model="password" :placeholder="$t('password')"
                                                    :selectClass="`login-select-currency-bg reg-page-input reg-input !text-md w-full py-[10px] !rounded-md px-4`">
                                                </PasswordInput>
                                            </div>
                                        </div>
                                        <DError class="text-left ms-[14px] pt-[7px] -mb-2" v-model="password" required
                                            :messages="{
                                            required: $t('register_password_enter')
                                        }" />
                                    </div>

                                    <!-- REMEMBER ME -->
                                    <div>
                                        <Checkbox class="w-full reg-page-input reg-checkbox mx-2" v-model="remember_me">
                                            {{$t("keep_me_logged_in")}}</Checkbox>
                                    </div>
                                </div>

                                <div class="relative flex justify-between gap-3 mt-14">
                                    <button type="submit"
                                        class="btn primary !text-sm !font-bold !block mx-auto !py-[10px] !rounded-md w-full h-[47px]">
                                        {{ $t('login_title') }}
                                    </button>
                                </div>
                            </DForm>
                        </div>
                        <div v-if="socialSetting.length">
                            <div  class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                                <div><hr/></div>
                                <div>{{$t('or')}}</div>
                                <div><hr/></div>
                            </div>
                            <div class="flex justify-center items-center gap-2 mb-2">
                                <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400"  />
                            </div>
                        </div>
                        <div class="flex items-center justify-center">
                            <button type="button" class="text-sm text-center reg-forgot-uname-pwd-text mb-1" @click="triggerForgotModal">{{ $t('forgot_your_password_question_mark') }}</button>
                        </div>
                        <div class="text-sm text-center reg-contact-us-text">
                            {{ $t('dont_have_an_account') }}
                            <span class="cursor-pointer" @click="mainStore.regModal = true">{{ $t('create_account') }}</span>
                        </div>

                        <div class="line-seperator h-[1px] w-full my-8"></div>

                        <div class="text-sm text-center reg-contact-us-text"
                            v-html="$t('login_contact_cs', { link: `${localePath('/contact-us')}` })"></div>

                        <div class="flex flex-row items-center justify-center my-8 md:hidden">
                            <div class="flex justify-center h-[40px] sm:h-[50px] md:h-[60px] lg:h-[70px] aspect-square">
                                <img :src="$pub(`/img/register/register_regulate.png`)" alt="icon-register_regulate">
                            </div>
                            <div class="ps-2">
                                <p class="text-[9px] font-bold">{{ $t("register_regulate_title") }}</p>
                                <p class="text-[8px]">{{ $t("register_regulate_desc") }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="hidden md:block register-form-bg w-full h-auto p-4 md:p-8 rounded-md">
                <div class="hidden md:block rounded-[8px] overflow-hidden">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                        <CardSlider :cards="banners" v-model="slide"
                            :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                            <template #default={card}>
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden"
                                    :class="card.link ? 'cursor-pointer' : ''">
                                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id"
                                        :src="isMobile ? card.mobile_img : card.desktop_img"
                                        :alt="`banner_${card.id}`" />
                                </div>
                            </template>
                        </CardSlider>
                    </div>
                </div>
                <div class="hidden md:block my-10 text-center">
                    <div class="lg:text-2xl md:text-xl text-lg font-bold reg-page-welcome-text">{{
                        $t('register_welcome', { merchant: config.public.TITLE }) }}</div>
                    <div class="lg:text-xl md:text-lg text-base font-medium reg-page-catchphrase-text">{{
                        $t('register_catchphrase') }}</div>
                </div>
                <div class="hidden md:flex flex-row justify-around w-full gap-2 md:gap-3 py-0 md:py-4">
                    <div class="text-center flex flex-col items-center justify-start">
                        <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                            <img :src="$pub(`/img/register/img_1.png`)" alt="icon-img_1">
                        </div>
                        <div class="text-center mt-2">
                            <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                                {{ $t('register_subtitle_1') }}</div>
                            <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                                $t('register_subcontent_1') }}</div>
                        </div>
                    </div>
                    <div class="text-center flex flex-col items-center justify-start">
                        <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                            <img :src="$pub(`/img/register/img_2.png`)" alt="icon-img_2">
                        </div>
                        <div class="text-center mt-2">
                            <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                                {{ $t('register_subtitle_2') }}</div>
                            <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                                $t('register_subcontent_2') }}</div>
                        </div>
                    </div>
                    <div class="text-center flex flex-col items-center justify-start">
                        <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                            <img :src="$pub(`/img/register/img_3.png`)" alt="icon-img_3">
                        </div>
                        <div class="text-center mt-2">
                            <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                                {{ $t('register_subtitle_3') }}</div>
                            <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                                $t('register_subcontent_3') }}</div>
                        </div>
                    </div>
                </div>
                <div class="md:flex flex-row items-center justify-center my-6 md:my-0 hidden pt-0 md:pt-10">
                    <div class="flex justify-center h-[40px] sm:h-[50px] md:h-[60px] lg:h-[70px] aspect-square">
                        <img :src="$pub(`/img/register/register_regulate.png`)" alt="icon-register_regulate">
                    </div>
                    <div class="ps-3">
                        <p class="text-[10px] font-bold reg-page-regulate-text">{{ $t("register_regulate_title") }}</p>
                        <p class="text-[8px] reg-page-regulate-text">{{ $t("register_regulate_desc") }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { t } = useI18n()
const triggerForgot = inject('triggerForgot')
const remember_me = ref(false); 
const mainStore = useMainStore()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const localePath = useLocalePath()
const router = useRouter()
const route = useRoute()
const countryStore = useCountryStore()
const FR8298 = config.public.ENV != 'production' && ['jolibet','qmoinc'].includes(config.public.MERCHANT)
const socialSetting = ref([])
const loadingSocialSettings = ref(false)

watch(() => userStore.loggedIn, (isTrue) => {
	if(isTrue) {
        router.replace(localePath('/'));
    }
})

const username = ref('')
watch(username, (newValue) => {
    if (/\s/g.test(newValue)) {
        username.value = username.value.replace(/\s/g, '')
    }
})

const password = ref('')
const loggingIn = ref(false)
const {$toast, $trackEvent, $api, $getCurrency} = useNuxtApp()
const phoneError = ref(null)

const checkPhone = () => {
    try {
        let lengthError = false
        const [code, number] =  mobileno.value.split('-')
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

const submitHandler = async (e) => {
    if (!e.isValid || loggingIn.value) return
    const isPhoneValid = checkPhone()
    if ((!isPhoneValid && activeTab.value == 'mobileno_login')) {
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
        loginParam.mobileno = mobileno.value ? mobileno.value.replaceAll('-','') :''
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
       loginParam.type = activeTab.value ? activeTab?.value?.split('_')[0]: ''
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

    // const oneSignalStore = useOneSignal()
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
const {locale} = useI18n()
const bannerStore = useBannerStore()
const email = ref('')
const mobileno = ref('')
const activeTab = ref("")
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
      activeTab.value =  newval.settings.login.find((data)=> data.value == 1)?.name
    }
},{immediate: true})
const setActiveTab = (option)=>{
    activeTab.value = option.name
    email.value = ''
    username.value = ''
    mobileno.value = ''
}


const triggerForgotModal = () => {
    mainStore.selectedLoginTab = activeTab.value;
    triggerForgot();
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
    validateSocialAuth()
    getSocialSetting()
})
</script>

<style scoped>
@media (max-width: 767px) {
    .container {
        padding: 0px 0px;
    }
}

:deep(.o-checkbox-wrapper) {
    justify-content: flex-start;
}

:deep(.o-checkbox-wrapper .o-checkbox-label) {
    color: #111111;
}

:deep(.__input .o-select-value-label) {
    justify-content: end;
}

:deep(.__input .password_icon) {
    right: 0;
}

.__input.valid {
    padding-right: 25px;
}

.__input.valid:after {
    position: absolute;
    right: 0;
    top: 0;
    content: '';
    background-image: url('data:image/svg+xml,<svg data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><g data-name="Group 6319"><path data-name="Path 32894" d="M7.5 0A7.5 7.5 0 1 1 0 7.5 7.479 7.479 0 0 1 7.458 0Z" fill="%23009d36"/><path data-name="Path 32895" d="m11.564 5.377-5.211 5.47-2.918-3.041 1.188-1.225 1.73 1.794 4.023-4.223Z" fill="%23fff"/></g></svg>');
    background-repeat: no-repeat;
    width: 15px;
    height: 15px;
    transform: translateY(25%);
}

.referral_arrow {
    width: 15px;
    margin-left: 10px;
    position: relative;
    transform: rotate(0deg);
    cursor: pointer;
    transition: all 0.3s;
}

.referral_arrow.close {
    transform: rotate(180deg);
}

.active-step-bg {
    background: var(--reg-step-active-bg-color);
}

.step-bg {
    background: #494949;
}

.line-seperator {
    background: #D8D8D8;
}

.btn_telegram_rounded_icon {
    background: #0088cc;
    padding: 4px;
    border-radius: 50px;
    width: 20px;
    height: 20px;
}

input,
input::placeholder {
    font-size: 14px;
}
.reg-steps-number-line.active {
    background: var(--primary);
}

@media (max-width: 767px) {
    :deep(.o-icon.password_icon) {
        display: none
    }
}

:deep(.o-phone-select) {
    /* margin-right: 5px; */
    padding-right: 8px;
}

:deep(.o-phone-select .o-icon) {
    padding-right: 10px !important;
}

:deep(.phone-inp .o-phone-select .phone-select-bg) {
    border-radius: 0.375rem;
}

:deep(.phone-inp .phone-input-bg) {
    border-radius: 0.375rem;
}

.phone-inp {
    background-color: transparent;
    border-color: transparent;
}

:deep(.reg-page-input .reg-select.o-input) {
	padding: 10px 2rem 10px 1rem !important;
	height: 41.2px;
    font-size: 15.5px;
}

:deep(.reg-page-input .o-icon.right svg) {
    display: none;
}

:deep(.reg-page-input .o-icon.right) {
    right: 1.05rem;
    background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>');
    background-size: 100%;
	background-position: center;
	background-repeat: no-repeat;
    width: 16px;
    height: 16px;
}

:deep(.reg-page-input .reg-select.o-input.reg-currency .o-select-value-label-img-container) {
    display: none;
}

:deep(.reg-page-input.reg-input.o-input) {
	padding: 10px 1.5rem !important;
	height: 41.2px;
    font-size: 15.5px;
}

:deep(.reg-page-input.reg-input.o-input::placeholder) {
    font-size: 15.5px;
}

:deep(.reg-page-input .o-input) {
	padding-top: 10px !important;
    padding-bottom: 10px !important;
	height: 41.2px;
    font-size: 15.5px;
}

:deep(.reg-page-input .phone-input-bg) {
	padding: 10px 1.5rem  !important;
	height: 41.2px;
    font-size: 15.5px;
    border-radius: 5px;
}

:deep(.reg-page-input.reg-aff) {
	height: 65px !important;
}

:deep(.reg-page-input .o-phone-select .o-input) {
	border: unset;
    min-width: 138px !important;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    border-radius: 5px;
}

:deep(.reg-page-input .o-phone-select .o-icon.right svg) {
    display: none;
}

:deep(.reg-page-input .o-phone-select .o-icon.right) {
    right: 1.15rem;
    background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>');
    background-size: 100%;
	background-position: center;
	background-repeat: no-repeat;
    width: 16px;
    height: 16px;
}

:deep(.reg-page-input .o-phone-select .o-input .o-select-value-label-img-container) {
    /* display: none; */
}

:deep(.reg-page-input .o-phone-select .o-input:focus) {
	border: var(--o-border-width) solid var(--primary) !important;
}

:deep(.reg-page-input .phone-input-bg) {
	border: unset;
}

:deep(.reg-page-input .phone-input-bg:focus) {
	border: unset;
}

:deep(.password-eye-icon) {
    display: none;
}
</style>

<style>
.o-select-content.reg-currency .o-select-option img {
    display: none;
}

._df_ErrMsg {
    font-size: 0.875rem;
    line-height: 1.00rem;
    letter-spacing: 0.3px;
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