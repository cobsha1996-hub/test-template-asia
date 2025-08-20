<template>
    <div>
        <div class="flex justify-center items-center border-b border-line py-3 pl-4 bg-auth-modal-header">
            <div @click="mainStore.loginModal = false" class="login-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
        </div>
        <div class="px-[20px] md:px-[59px] bg-auth-modal">
            <!-- <div class="relative text-center">
                <div class="font-bold uppercase text-auth-title py-4 text-lg">{{ $t('login') }}</div>
            </div> -->

            <div class="flex flex-col items-center gap-1 mt-2">
                <span class="login-welcome-text-1">{{ $t('already_have_an_account_question_mark') }}</span>
                <span class="login-welcome-text-2 cursor-pointer font-semibold" @click="pageHandler('reg')">{{ $t('login_now_we_waiting') }}</span>
            </div>
            
            <DForm @submit="submitHandler" novalidate>
                <div class="relative mt-4">
                    <div class="auth-inp-label mb-1">{{ config.public.AUTH_MOBILE_CHECK ? $t('username_or_mobile') : $t('username') }}</div>
                    <input v-model="username" class="o-input mt-2 login-inp" :placeholder="config.public.AUTH_MOBILE_CHECK ? $t('enter_username_or_mobile') : $t('enter_username')" autocapitalize="off">
                    <DError v-model="username" required />
                </div>
                <div class="relative mt-4">
                    <div class="auth-inp-label mb-1">{{ $t('password') }}</div>
                    <PasswordInput :placeholder="$t('enter_password')" v-model="password" selectClass="login-inp"></PasswordInput>
                    <DError v-model="password" required />
                </div>
                <hr class="mt-8 mb-6"/>
                <div class="relative flex justify-center">
                    <button v-if="!loggingIn" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-full">{{$t("login")}}</button>
                    <Spinner v-else />
                </div>
            </DForm>
            <div class="relative text-center my-4">
                <button @click="triggerForgot" type="button" class="login-forgot-color text-[14px] md:text-[12px] underline">{{$t("forgot_your_password_question_mark")}}</button>
            </div>
            <div class="relative text-center my-4 text-[14px] md:text-[12px]">
                <span class="mr-1">{{ $t('dont_have_an_account') }}</span>
                <button @click="pageHandler('reg')" type="button" class="login-signup-color underline">{{$t("create_account")}}</button>
            </div>
            <div class="m-6 flex justify-center">
                <a class="flex items-center text-sm reg-contact-us-text font-bold cursor-pointer" :href="localePath('/contact-us')" target="_blank">
                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" class="mr-2">
                        <g transform="translate(-0.5 -9)">
                            <path  d="M3.442,26.184h-.1a2.791,2.791,0,0,1-2.009-.862A3,3,0,0,1,.5,23.24V20.952a3,3,0,0,1,.832-2.082,2.791,2.791,0,0,1,2.009-.862h.992v-.025A8.829,8.829,0,0,1,13,9a8.829,8.829,0,0,1,8.667,8.983v.025h.992a2.791,2.791,0,0,1,2.009.862,3,3,0,0,1,.832,2.082V23.24a3,3,0,0,1-.832,2.082,2.791,2.791,0,0,1-2.009.862H21.283a.487.487,0,0,1-.35-.15.523.523,0,0,1-.145-.363V17.983A7.934,7.934,0,0,0,13,9.911a7.934,7.934,0,0,0-7.788,8.072v7.688a.523.523,0,0,1-.145.363.487.487,0,0,1-.35.15h-.4a5.161,5.161,0,0,0,5.068,5.21h.85a2.175,2.175,0,0,1,.561-1.065,2.039,2.039,0,0,1,1.467-.63h1.465a2.152,2.152,0,0,1,0,4.3H12.268a2.1,2.1,0,0,1-2.029-1.7h-.85a6.057,6.057,0,0,1-5.947-6.121Zm11.487,5.665a1.219,1.219,0,0,0-1.2-1.24H12.268a1.175,1.175,0,0,0-.846.363,1.263,1.263,0,0,0-.35.877,1.219,1.219,0,0,0,1.2,1.24h1.465A1.219,1.219,0,0,0,14.929,31.849Zm-10.6-12.93H3.341a1.927,1.927,0,0,0-1.387.6,2.071,2.071,0,0,0-.575,1.438V23.24a2.071,2.071,0,0,0,.575,1.438,1.927,1.927,0,0,0,1.387.6h.992Zm17.334,0v6.354h.992a1.927,1.927,0,0,0,1.387-.6,2.071,2.071,0,0,0,.575-1.438V20.952a2.071,2.071,0,0,0-.575-1.438,1.927,1.927,0,0,0-1.387-.6Z" fill="currentColor"/>
                        </g>
                    </svg>
                    {{ $t('contact_us') }}
                </a>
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
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const { t } = useI18n()
const triggerForgot = inject('triggerForgot')
const remember_me = ref(false); 
const mainStore = useMainStore()
const userStore = useUserStore()
const username = ref('')
watch(username, (newValue) => {
    if (/\s/g.test(newValue)) {
        username.value = username.value.replace(/\s/g, '')
    }
})

const password = ref('')
const loggingIn = ref(false)
const pageHandler = inject('pageHandler')
const {$toast, $trackEvent} = useNuxtApp()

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
const {locale} = useI18n()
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
</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    background-color: var(--auth-modal-bg);
}
</style>