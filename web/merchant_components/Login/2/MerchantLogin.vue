<template>
    <div>
        <div class="flex justify-between items-center border-b border-line py-3 pl-4 pr-[55px] bg-auth-modal-header">
            <div @click="mainStore.loginModal = false" class="login-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <button type="button" v-track="'reg_btn_3'" @click="pageHandler('reg')" class="btn uppercase !text-sm md:!text-base !py-[5px] login-sign-up" style="min-width: 100px;">{{ t('sign_up') }}</button>
        </div>
        <div class="px-[20px] md:px-[59px] bg-auth-modal">
            <div class="relative text-center">
                <div class="font-bold uppercase text-auth-title py-4 text-lg">{{ $t('login') }}</div>
            </div>
            
            <DForm @submit="submitHandler" novalidate>
                <div class="rounded-[5px] modal_login_form_box py-4 px-6 border">
                    <div class="relative mt-4">
                        <input v-model="username" class="o-input mt-2 login-inp" :placeholder="loginPH" autocapitalize="off">
                        <DError v-model="username" required />
                    </div>
                    <div class="relative mt-4">
                        <PasswordInput :placeholder="$t('password')" v-model="password" selectClass="login-inp"></PasswordInput>
                        <DError v-model="password" required />
                    </div>
                </div>
                <!-- <div class="loginModal mt-4">
                    <Checkbox class="order-1 md:order-2 w-full" v-model="remember_me">{{$t("remember_me")}}</Checkbox>
                </div> -->
                <hr class="mt-8 mb-6"/>
                <div class="relative flex justify-center">
                    <button v-if="!loggingIn && !socialLogginig" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{$t("login")}}</button>
                    <Spinner v-else />
                </div>
                <div class="relative text-center my-4">
                    <button @click="triggerForgot" type="button" class="login-forgot-color text-[14px] md:text-[12px] underline">{{$t("forgot_your_password_question_mark")}}</button>
                    <div v-if="socialSetting.length" >
                        <div class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400"  />
                        </div>
                    </div>
                </div>
            </DForm>
            <div class="text-sm mb-10 text-center reg-contact-us-text" v-html="$t('contact_cs', {link: `${localePath('/contact-us')}`})"></div>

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
const config = useRuntimeConfig()
const localePath = useLocalePath()
const {$toast, $trackEvent, $pub, $api, $getCurrency} = useNuxtApp()
const { t } = useI18n()
const triggerForgot = inject('triggerForgot')
const remember_me = ref(false); 
const mainStore = useMainStore()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const FR8298 = (config.public.ENV != 'production' && ['nepal'].includes(config.public.MERCHANT))
const loadingSocialSettings = ref(false)
const {
    socialSetting,
    socialSettingSetup,
    loggingIn:socialLogginig
} = useSocialAuth()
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
watch(username, (newValue) => {
    if (/\s/g.test(newValue)) {
        username.value = username.value.replace(/\s/g, '')
    }
})

const password = ref('')
const loggingIn = ref(false)
const pageHandler = inject('pageHandler')

const submitHandler = async (e) => {
    if (!e.isValid || loggingIn.value) return
    loggingIn.value = true
    //proceed to login
    let loginParam = {
        username: username.value,
        password: password.value
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1
    }
    else {
        loginParam.mobile_check = 0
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
onMounted(() => {
    socialSettingSetup(1)
})
</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    background-color: var(--auth-modal-bg);
}
</style> 