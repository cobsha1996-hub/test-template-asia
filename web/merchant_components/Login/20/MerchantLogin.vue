<template>
    <div>
        <Modal :show="mainStore.loginModal" :max-width="550" @close="closeModal"
            container-class="h-full md:h-auto !p-0 lg:rounded-[20px]">
            <div class="relative auth-modal overflow-hidden h-full">
                <DForm @submit="submitHandler" novalidate>
                    <img class="absolute" :src="`/${config.public.MERCHANT}/img/bg-login.png`" />
                    <div class="pt-6 pb-10 px-6 relative z-10">
                        <div class="flex justify-end">
                            <button type="button" class="btn_modal_close" @click="closeModal">
                                <svg class="btn_modal_close_icon" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 18 18">
                                    <path
                                        d="M22,7.274,18.726,4,13,9.726,7.274,4,4,7.274,9.726,13,4,18.726,7.274,22,13,16.274,18.726,22,22,18.726,16.274,13Z"
                                        transform="translate(-4 -4)" />
                                </svg>
                            </button>
                        </div>
                        <div class="md:px-6">
                            <div class="modal_title mb-5">{{ $t('login') }}</div>
                            <div v-if="accessSetttingData && accessSetttingData.main_switches == 1 && getAccessSettingLogin.length > 1"
                                class="w-full grid my-6 multi_tab_bg"
                                :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                                <div v-for="(option, index) in getAccessSettingLogin" :key="index"
                                    class="text-center cursor-pointer multi-login-tab"
                                    :class="`${mainStore.selectedLoginTab == option.name ? 'login-active-tab' : ''}`"
                                    @click="setActiveTab(option)">
                                    <img class="login-icons" :src="$pub(`/img/icons/${loginIcons[option?.name]}.svg`)"/>
                                    {{ option.name == 'mobileno_login' ? $t('mobile') :
                                        $t(`${option?.name?.replace('_login', '')}`) }}
                                </div>
                            </div>
                            <DForm @submit="submitHandler" novalidate>
                                <div class="">
                                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1">
                                        <div v-show="mainStore.selectedLoginTab == 'username_login'"
                                            class="relative mt-4">
                                            <img class="absolute w-[18px] top-3 left-3 z-[2]" :src="$pub(`/img/icons/icon-account.svg`)"/>
                                            <input :id="isAutomationPage ? 'pgt_modal_login_username' : null"
                                                v-model="username" class="o-input mt-2 login-inp"
                                                :placeholder="$t('enter_your_username')" autocapitalize="off">
                                            <DError v-if="mainStore.selectedLoginTab == 'username_login'"
                                                v-model="username" required />
                                        </div>
                                        <div v-show="mainStore.selectedLoginTab == 'email_login'" class="relative mt-4">
                                            <img class="absolute w-[18px] top-3 left-3 z-[2]" :src="$pub(`/img/icons/icon-email.svg`)"/>
                                            <input :id="isAutomationPage ? 'pgt_modal_login_email' : null"
                                                v-model="email" class="o-input mt-2 login-inp"
                                                :placeholder="$t('enter_your_email')" autocapitalize="off">
                                            <DError v-if="mainStore.selectedLoginTab == 'email_login'" v-model="email"
                                                required validemail />
                                        </div>
                                        <div v-show="mainStore.selectedLoginTab == 'mobileno_login'"
                                            class="relative mt-4 auth-input">
                                            <img class="absolute w-[18px] top-3 left-3 z-[2]" :src="$pub(`/img/icons/icon-mobile.svg`)"/>
                                            <PhoneInput @change="setDefaultCurrency" icon selectClass="skin-gray mt-2"
                                                :placeholder="$t('enter_your_mobileno')" v-model="mobileno" isLogin>
                                            </PhoneInput>
                                            <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                                        </div>
                                    </div>
                                    <div v-else>
                                        <div class="relative mt-4">
                                            <input v-model="username"
                                                :id="isAutomationPage ? 'pgt_modal_username' : null"
                                                class="o-input mt-2 login-inp" :placeholder="loginPH"
                                                autocapitalize="off">
                                            <DError v-model="username" required />
                                        </div>
                                    </div>
                                    <div class="relative mt-4">
                                        <img class="absolute w-[16px] top-2.5 left-3 z-[2]" :src="$pub(`/img/icons/icon-password.svg`)"/>
                                        <PasswordInput :placeholder="$t('password')"
                                            :inputId="isAutomationPage ? 'pgt_modal_password' : null" v-model="password"
                                            selectClass="login-inp"></PasswordInput>
                                        <DError v-model="password" required />
                                    </div>
                                </div>
                                <div class="relative text-end">
                                    <button @click="triggerForgot" type="button"
                                        :id="isAutomationPage ? 'pgt_modal_forgot_btn' : null"
                                        class="login-forgot-color text-[14px] md:text-[12px]">{{ $t("forgot_your_password_question_mark") }}</button>
                                </div>
                                <div class="relative flex justify-center mt-8 mb-6">
                                    <button v-if="!(loggingIn || socialLogginig)" type="submit"
                                        :id="isAutomationPage ? 'pgt_modal_login_btn' : null"
                                        class="btn primary !block mx-auto uppercase !py-[8px] rounded-md w-full">{{ $t("login") }}</button>
                                    <Spinner v-else />
                                </div>
                                <div class="w-full not_a_member">{{ $t('not_a_member') }} <span class="cursor-pointer join-now underline" @click="handleSignupBtn">{{ $t('join_now') }}</span></div>
                                <div v-if="socialSetting.length">
                                    <div class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center">
                                        <div>
                                            <hr />
                                        </div>
                                        <div>{{ $t('or') }}</div>
                                        <div>
                                            <hr />
                                        </div>
                                    </div>
                                    <div class="flex justify-center items-center gap-2">
                                        <SocialAuth v-for="app in socialSetting" :authType="app.name"
                                            btnClass="!border-gray-400" />
                                    </div>
                                </div>
                            </DForm>

                        </div>
                    </div>
                </DForm>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $toast, $trackEvent, $pub, $api, $getCurrency } = useNuxtApp()
const { t } = useI18n()
const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const triggerForgot = inject('triggerForgot')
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
    else if (config.public.MERCHANT == 'speedau2') {
        return t('login_id')
    }
    return t('enter_username')
})
const {
    socialSetting,
    socialSettingSetup,
    loggingIn: socialLogginig
} = useSocialAuth()
const username = ref('')
const email = ref('')
const mobileno = ref('')
const phoneError = ref(null)

// FPT - 1284
const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

const closeModal = () => {
    mainStore.loginModal = false;
}

const loginIcons = {
    mobileno_login: 'icon-mobile',
    email_login: 'icon-email',
    username_login: 'icon-account'
}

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
    catch (err) {
        return false
    }
}

const setDefaultMobile = (currency) => {
    let mobileNumber = mobileno.value.split('-')[1] || ''
    const countryCode = countryStore.data.filter(i => i.currency == currency)?.[0]?.code
    mobileno.value = `${countryCode}-${mobileNumber}`
}

watch(username, (newValue) => {
    if (/\s/g.test(newValue)) {
        username.value = username.value.replace(/\s/g, '')
    }
})

const password = ref('')
const loggingIn = ref(false)

const accessSetttingData = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings) {
        return dashboardStore.data.access_settings
    }
    else {
        return false
    }
})
watch(() => accessSetttingData.value, (newval) => {
    if (!newval) return;
    if (newval.settings && newval.settings.login && newval.settings.login.length && newval.main_switches == 1) {
        if (!mainStore.selectedLoginTab) {
            mainStore.selectedLoginTab = newval.settings.login.find((data) => data.value == 1)?.name
        }
    }
}, { immediate: true })
const setActiveTab = (option) => {
    mainStore.selectedLoginTab = option.name
    email.value = ''
    username.value = ''
    nextTick(() => {
        setDefaultMobile($getCurrency())
    })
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
    if (accessSetttingData?.value?.main_switches == 1) {
        loginParam.email = email.value
        loginParam.mobileno = mobileno.value ? mobileno.value.replace('-', '') : ''
        loginParam.username = username.value
        for (let key in loginParam) {
            if (!loginParam[key]) {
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
    if (accessSetttingData?.value?.main_switches == 1) {
        delete loginParam.mobile_check
        loginParam.type = mainStore.selectedLoginTab ? mainStore.selectedLoginTab.replace('_login', '') : ''
    }

    const res = await userStore.login(loginParam)
    loggingIn.value = false;
    if (!res.status) {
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
        nextTick(() => {
            setDefaultMobile($getCurrency())
        })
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
    nextTick(() => {
        setDefaultMobile($getCurrency())
    })
});


// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const { locale, locales } = useI18n()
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

const getAccessSettingLogin = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.settings && dashboardStore.data.access_settings.settings.login && dashboardStore.data.access_settings.settings.login.length > 0) {
        var getArray = [];
        for (let i = 0; i < dashboardStore.data.access_settings.settings.login.length; i++) {
            if (dashboardStore.data.access_settings.settings.login[i].value == '1') {
                getArray.push(dashboardStore.data.access_settings.settings.login[i])
            }
        }
        return getArray
    }
    else {
        return []
    }
})

const handleSignupBtn = () => {
    mainStore.loginModal = false
    mainStore.regModal = true
}

const setDefaultCurrency = (mobile) => {
    if (config.public.MERCHANT == 'goldbet888' && !['production'].includes(config.public.ENV)) return
    let countryCode = mobile.split('-')[0] || ''
    const currency = countryStore.data.find(i => i.code == countryCode)?.currency || ''
    mainStore.triggerCurrencyLocale(currency, {
        locales: locales.value,
        router,
        switchLocalePath,
    })
}
// ======================= social auth Implementation ===========================
onMounted(() => {
    socialSettingSetup(1)
})


</script>