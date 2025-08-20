<template>
    <div v-if="canAccess">
        <VitePwaManifest />
        <MissionDailyModal v-if="!config.public?.IS_LITE_MODE && ![1].includes(config.public?.TMPL_TYPE)" />
        <NuxtLayout>
            <NuxtPage />
            <PreLoad :class="`${showPreload ? 'show' : ''}`"></PreLoad>
            <div v-if="['aw8','papua','siam369','siam345'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                <ContactBarMobile/>
            </div>
            <div v-else>
                <ContactBar v-if="!isMobile" />
                <ContactBarMobile v-if="isMobile" />
            </div>
            <MerchantAuthReg v-if="countryStore.ready" />
            <ForgotPassword v-if="countryStore.ready && !config.public?.FORGOT_PASSWORD_PAGE" />
            <IosModal />
            <CommunityModal />
            <MobileSideBar></MobileSideBar>
            <LeaderboardModal :show="mainStore.leaderboardModal" @close="mainStore.leaderboardModal = false"></LeaderboardModal>
            <SuccessRegisterModal />
            <AnnouncementModal></AnnouncementModal>
            <RewardsModal v-if="['nex191'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV) && route.path == localePath('/')" />
            <OrientationCheck></OrientationCheck>
            <SportVersionModal :show="gamesStore.showVersionModal" @close="gamesStore.showVersionModal = false" />
            <RedeemCodeModal />
            <AddBankModal />
            <LanguageModal :show="mainStore.languageModal" @close="mainStore.languageModal = false" />
            <StatusModalFuji9 :cta="$t('okay')" :show="mainStore.showSuccessDeposit" @close="mainStore.showSuccessDeposit = false">
                <div v-if="mainStore.successDepositMethod == 'bank_transfer'">{{ $t('deposit_successful_msg') }}</div>
                <div v-else>{{ $t('deposit_successful') }}</div>
            </StatusModalFuji9>
            <StatusModalFuji9 :success="false" :cta="$t('try_again')" :show="mainStore.showFailedDeposit"
                @close="mainStore.showFailedDeposit = false">
                <div>{{ $t('deposit_failed') }}</div>
                <div class="mt-4">
                    <div>{{ mainStore.showFailedDepositMsg }}</div>
                </div>
            </StatusModalFuji9>
            <LaiveChat v-if="config.public.MERCHANT == 'jw8' && config.public.ENV != 'production'" />
            <StatusModal :cta="$t('okay')" :show="mainStore.showSuccessPinUpdated" @close="mainStore.showSuccessPinUpdated = false">
                <div>{{ mainStore.showSuccessPinMessage }}</div>
            </StatusModal>
            <VerifyPlayPhoneModal />
            <CtaModal  />
        </NuxtLayout>
    </div>
    <div v-if="!canAccess">
        <NoAccess />
    </div>
</template>

<script setup>
import { registerSW } from 'virtual:pwa-register'
import { getJSON, cache } from '~/assets/js/cache'

const canAccess = ref(true)
onBeforeMount(async () => {
    try {
        await $fetch('https://common-public.s3.ap-southeast-1.amazonaws.com/s3_status.json')
    }
    catch (err) {
        canAccess.value = false
    }
})

onBeforeMount(() => {
    const updateSW = registerSW({
        onNeedRefresh() {
            updateSW()
        },
        onOfflineReady() { },
    })
    // navigator.serviceWorker.register('/push/OneSignalSDKWorker.js', {
    //     scope: '/push/'
    // });
})

onBeforeMount(() => {
    //  navigator.serviceWorker.register('/testing.js')
    //  navigator.serviceWorker.register('/push/OneSignalSDKWorker.js')
})

const { $getCurrency, $api, $toast, $pub, $setMeta, ssrContext, $trackEvent, $decodeString } = useNuxtApp()
const { isMobile, isIos } = useDevice();
const localePath = useLocalePath()

const { authFeildsSetting, socialSettingSetup } = useSocialAuth()

const config = useRuntimeConfig()
const userStore = useUserStore()
const gamesStore = useGamesStore()
const mainStore = useMainStore()
const showPreload = ref(false);
const triggerRegister = async (e) => {
    mainStore.loginModal = false;
    mainStore.regModal = true;
}
provide('triggerRegister', triggerRegister)

const triggerForgot = (e) => {
    mainStore.loginModal = false;
    mainStore.forgotPasswordModal = true;
}
provide('triggerForgot', triggerForgot)

const triggerLogin = (e) => {
    mainStore.regModal = false;
    mainStore.loginModal = true;
}
provide('triggerLogin', triggerLogin)

const router = useRouter()
watch(() => mainStore.regModal, () => {
    if (mainStore.regModal) {
        let qNewReg = { ...route.query };
        qNewReg['signup'] = 1;
        delete qNewReg.login;
        if (config.public?.REGISTER_PAGE) {
            router.push({ path: localePath('/register') })
        } else {
            router.replace({ query: qNewReg });
        }
    }
}, {
    immediate: false
})

watch(() => mainStore.loginModal, () => {
    if (mainStore.loginModal) {
        let qNewLog = { ...route.query };
        qNewLog['login'] = 1;
        delete qNewLog.signup;
        if (config.public?.LOGIN_PAGE) {
            router.push({ path: localePath('/login') })
        } else {
            router.replace({ query: qNewLog });
        }
    }
}, {
    immediate: false
})

const authModal = computed(() => {
    return (mainStore.loginModal && !config.public?.LOGIN_PAGE) || (mainStore.regModal && !config.public?.REGISTER_PAGE)
})

watch(() => authModal.value, () => {
    if (config.public.ENV != 'production' && config.public.MERCHANT == 'jolibet') {
        if (authModal) {
            let qNew = { ...route.query };
            if (mainStore.socialMediaLogin) return
            delete qNew.login;
            delete qNew.signup;
            router.replace({ query: qNew });
        }
    } else {
        if (authModal.value) {
            let qNew = { ...route.query };
            router.replace({ query: qNew });
        } else {
            let qNew = { ...route.query };
            delete qNew.login;
            delete qNew.signup;
            router.replace({ query: qNew });
        }
    }
}, {
    immediate: false
})

onMounted(async () => {
    const getVersion = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/game/version.json.gz`);
    if (getVersion && getVersion.data && getVersion.data.gameListVersion) {
        var getGameVersion = window.localStorage.getItem('gameListVersion');
        if (getGameVersion) {
            if (getGameVersion != getVersion.data.gameListVersion) {
                window.localStorage.setItem("oldGameListVersion", getGameVersion)
                window.localStorage.setItem("gameListVersion", getVersion.data.gameListVersion)
            }
        } else {
            window.localStorage.setItem("gameListVersion", getVersion.data.gameListVersion)
        }
    }

    if (getVersion && getVersion.data && getVersion.data.getProviderVersion) {
        var getProviderVersion = window.localStorage.getItem('providerListVersion');
        if (getProviderVersion) {
            if (getProviderVersion != getVersion.data.getProviderVersion) {
                window.localStorage.setItem("oldProviderListVersion", getProviderVersion)
                window.localStorage.setItem("providerListVersion", getVersion.data.getProviderVersion)
            }
        } else {
            window.localStorage.setItem("providerListVersion", getVersion.data.getProviderVersion)
        }
    }
    if ((
        (
            ['jaya11'].includes(config.public.MERCHANT) ||
            (['jw8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV))
        )
        && route.query.isSignup === '1'
    )) {
        const res1 = await socialSettingSetup()
        if (res1.status && res1.authType) {
            if (['google', 'line'].includes(res1.authType)) {
                const apiData = res1
                const param = {
                    email: apiData.email,
                    google_name: apiData.name,
                    google_token: apiData.token,
                    social_login: apiData.authType
                }
                const res = await $api('register/confirm', param)
                if (res.status) {
                    $toast(res.status, res.msg)
                    let loginRes = {}
                    if (authFeildsSetting?.type) {
                        const loginParam = {
                            social_app: authFeildsSetting?.type,
                            token: authFeildsSetting.token,
                            login: 1
                        }
                        loginRes = await userStore.login(loginParam, { authType: loginParam.social_app })
                    }
                    // mainStore.successRegisterModal = true
                    router.replace(localePath('/'))
                } else {
                    $toast(res.status, res.msg)
                    router.replace(localePath('/'))
                    return
                }
            }
        }
    } else if((
        (
            ['jaya11'].includes(config.public.MERCHANT) ||
            (['jw8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV))
        ) 
        && route.query.isLogin === '1'
    )) 
    {
        const query = useNuxtApp().$safeJsonParse(JSON.stringify(route.query))
        const authType = query.authType
        if (authType) {
            const token = query.authtoken
            let params = {
                "social_app": authType,
                "token": token,
                "login": 1
            }
            delete query.authtoken
            delete query.authType
            const res = await userStore.login(params, { authType: authType })
            router.replace(localePath('/'))
            if (!res.status) {
                $toast(res.status, res.msg)
                router.replace(localePath('/'))
                return
            }
        }
    }
})

//handle affiliate
onMounted(async () => {
    let affiliateCode = null
    if (Array.isArray(config.public.PRESET_REFERRAL_CODE)) {
        // find matching domain
        const matchedDomain = config.public.PRESET_REFERRAL_CODE.find(c => window.location.origin.indexOf(c.domain) > -1)
        if (matchedDomain) {
            affiliateCode = matchedDomain.code
        }
    }
    // if no matching domain, read from query
    if (!affiliateCode) {
        affiliateCode = route.query.aff || route.query.ref
    }
    if (affiliateCode) {
        const res = $api('user/update-click', {
            aff_code: affiliateCode
        })
        window.localStorage.setItem("aff", affiliateCode)
        if (!userStore.loggedIn && route.query.signup) {
            //m=1, pop up modal
            triggerRegister()
        }
    } else {
        if (!userStore.loggedIn && route.query.signup) {
            //signup=1, pop up modal
            triggerRegister()
        }

        if (!userStore.loggedIn && route.query.login) {
            //login=1, pop up modal
            triggerLogin()
        }
    }
})

/* No light or dark theme */
/* onBeforeMount(() => {
  // theme
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}) */

const route = useRoute()
//watch query social
watch(() => route.query.signup, (value) => {
    if (config.public.ENV != 'production' && config.public.MERCHANT == 'jolibet' && !userStore.loggedIn && value) {
        triggerRegister()
    }
})
const { t, locale, locales } = useI18n()

// dashboard
const dashboardStore = useDashboardStore()

watch(() => mainStore.noScrollCount, () => {
    if (mainStore.noScrollCount > 0) {
        contactStore.forceHideChat()
    } else {
        contactStore.setLiveChatDisplay()
    }
})

// get menu list
const menuStore = useMenuStore()
onMounted(async () => {

    var getProviderVersion = "";
    var getOldProviderListVersion = window.localStorage.getItem('oldProviderListVersion');
    if (getOldProviderListVersion) {
        cache.deleteData(`menu_${getOldProviderListVersion}`);
    }
    getProviderVersion = window.localStorage.getItem('providerListVersion');

    const menuList = await getJSON(config.public.MENU_LIST_URL, `menu_${getProviderVersion}`)
    if (menuList.status) {
        let menuData = menuList.data
        if (['gcwin99'].includes(config.public.MERCHANT)) {
            try {
                if (menuData?.reward) {
                    for (const [key, value] of Object.entries(menuData.reward)) {
                        if (menuData.reward[key]) {
                            if (menuData.reward[key]?.side) {
                                menuData.reward[key].side = menuData.reward[key].side.filter(e => e != 'predictor')
                            }
                            if (menuData.reward[key]?.top) {
                                menuData.reward[key].top = menuData.reward[key].top.filter(e => e != 'predictor')
                            }           
                        }
                    }
                }
            } catch (e) {}
        }
        menuStore.setMenu(menuData)
    }
})

// get partnership list
const partnershipStore = usePartnershipStore()
onMounted(async() => {
    if (config?.public?.PARTNERSHIP_JSON) {
        const res = await getJSON(config.public.PARTNERSHIP_JSON, 'partnership', 0)
        if (res?.status) {
            partnershipStore.setPartners(res.data)
        }
    }
})

// get contact list
const contactStore = useContactStore()
onMounted(async () => {
    const contactList = await getJSON(config.public.CONTACT_LIST_URL, 'contact')
    if (contactList.status) {
        contactStore.setContact(contactList.data, route.path)
    }
})

//hide chat icon when in game page
watch(() => route.path, (newPath) => {
    contactStore.initSSChat(route.path);
})

//reinit chat when login or logout
// watch(() => userStore.loggedIn, async (loggedIn) => {
//     contactStore.appendLiveChatScript(true)
//     console.log('reinit chat');
// })


// get country list
const countryStore = useCountryStore()
onMounted(async () => {
    countryStore.getCountries()
})

// get provider list
const providerStore = useProviderStore()
const getProviders = async () => {
    providerStore.getProviders()
}

onMounted(async () => {
    getProviders()
})

watch(() => mainStore.country, () => {
    getProviders()
})

// get banner json
const bannerStore = useBannerStore()
onMounted(async () => {
    const bannerList = await getJSON(config.public.BANNER_URL, 'banner_one')
    if (bannerList.status) {
        bannerStore.setBanners(bannerList.data)
        mainStore.getBannerJsonStatus = "2";
    } else {
        bannerStore.setBanners(null)
        mainStore.getBannerJsonStatus = "3";
    }
})

onMounted(async () => {
    if (config.public.PRELOAD == true) {
        showPreload.value = true
        setTimeout(() => {
            showPreload.value = false
        }, 2000)
    }

    var getQueryToken = route.query.token;
    if(getQueryToken) {
        await userStore.loginToken({ token: getQueryToken, isTeleLogin: true})
    }
    dashboardStore.init(true)
})

//dashboard (different data with or without login)
const getDashboardRestrict = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.restrict) {
        return true;
    }
    return false
})

watch(() => getDashboardRestrict.value, () => {
    getProviders()
    gamesStore.getGames(config.public.GAME_CATEGORY_LIST[0]);
})

watch(() => userStore.loggedIn, (loggedIn) => {
    dashboardStore.init(false)
    if (loggedIn) {
        $api('wallet/restore-balance')
        contactStore.setLiveChatSessionVariable()
    }
})

watch(() => locale.value, () => {
    dashboardStore.init(true)
    contactStore.setContactcommunity()
})

watch(() => locale.value, () => {
    const [lang, country] = locale.value.split("-")
    if (lang && country) {
        mainStore.lang = lang
        mainStore.country = country
    } else {
        const [defLang, defCountry] = config.public.DEFAULT_LOCALE.split('-')
        mainStore.lang = defLang;
        mainStore.country = defCountry
    }
}, {
    immediate: true
})

let root = null
let sizeTimer = null;
const syncHeight = () => {
    if (sizeTimer) {
        clearTimeout(sizeTimer);
        sizeTimer = null;
    }
    sizeTimer = setTimeout(() => {
        root.style.setProperty('--window-height', `${window.innerHeight - 1}px`);
        clearTimeout(sizeTimer);
        sizeTimer = null;
    }, 100)
}
onMounted(() => {
    root = document.documentElement;
    window.addEventListener('resize', syncHeight);
    syncHeight()
})

// appsflyer page tracking
watch(() => route.path, (newPath) => {
    if (window.AF) {
        AF('pba', 'event', { eventType: 'EVENT', eventValue: { 'page_url': newPath }, eventName: 'view_content' });
    }
})

// check if is from webview
const isApp = useCookie('isApp')
const appSource = useCookie('app_source')

if ('app' in route.query) {
    isApp.value = 1
    if ('source' in route.query && (route.query.source.indexOf('mobileapp') > -1)) {
        appSource.value = route.query.source
    }
}

const prevUrl = useCookie('prevUrl')
onMounted(() => {
    if (route.query.ref_source) {
        prevUrl.value = route.query.ref_source
    }
    else if (window.document.referrer) {
        prevUrl.value = window.document.referrer.replace('sw.js', '')
    }
})

// Local Notification
const iconImage = config.public.ENV != 'development' ? `${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/member_site/192x192_favicon.png` : `/${config.public.MERCHANT}/pwa-192x192.png`;

if (!['champ191'].includes(config.public.MERCHANT)) { // Temporary solution until further debug on PWA SW
    watch(() => userStore.loggedIn, async () => {
        if (!userStore.loggedIn) {
            return false;
        }

        navigator.serviceWorker.register('/swnoti.js');

        const perm = await Notification.requestPermission();
        if (perm === 'granted' && userStore.loggedIn) {
            const res = await $api('notice/notice-list', {
                'notification': 1
            })
            if (!res.status) {
                $toast(res.status, res.msg)
                return
            }

            if (res.data.item.length > 0) {
                navigator.serviceWorker.ready.then((registration) => {
                    res.data.item.forEach((noti, i) => {
                        registration.showNotification(noti.title, {
                            // body: noti.message,
                            icon: iconImage,
                            data: { ...noti, localePath: localePath('/notifications') },
                        })
                    })
                });
            }
        }
    })
}

//hotjar tracking code
onMounted(() => {
    navigator.permissions.query({name: 'notifications'}).then(function(permissionStatus) {
        console.log('Notification permission status:', permissionStatus.state);
        
        permissionStatus.onchange = function() {
            console.log('Permission changed to:', this.state);
        };
    });
    if (config.public.ENV == 'production' && config.public.MERCHANT == 'peso88') {
        let hjid = {
            'tl-ph': 'l8vwt7ofan',
            'en-ph': 'l8vw7t0bvg'
        }
        let script = document.createElement('script')
        let inline = document.createTextNode(`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${hjid[locale.value]}");`);
        script.appendChild(inline)
        document.head.appendChild(script)
    }

    if (config.public.ENV == 'production' && config.public.MERCHANT == 'pesobet') {
        let hjid = {
            'tl-ph': 'l7v8k8ckev',
            'en-ph': 'l7v7ei6x8o'
        }
        let script = document.createElement('script')
        let inline = document.createTextNode(`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${hjid[locale.value]}");`);
        script.appendChild(inline)
        document.head.appendChild(script)
    }
})

//SEO
const metas = ref(null)
onServerPrefetch(async () => {
    metas.value = await $setMeta(true)
})
useHead(metas)

onMounted(async () => {
    $setMeta()
})

watch(() => route.path, (newPath) => {
    $setMeta()
})

watch(() => mainStore.lang, () => {
    $setMeta()
})

watch(() => userStore.verifyPhoneModal, (newVal) => {
    if (newVal) {
        mainStore.noScrollCount++
    }
})

watch(() => mainStore.noScrollCount, () => {
    $setMeta()
})

// Set pixel clickid from URL to cookie
onMounted(() => {
  let pclickid = route.query.pixel_click_id
  if(pclickid){
    const pclickidCookie = useCookie('pclickid')
    pclickidCookie.value = pclickid;
  }
})

// Set campaign_id from URL to cookie
onMounted(() => {
  let urlCampaignId = route.query.campaign_id
  if(urlCampaignId){
    const campaignIdCookie = useCookie('campaignId')
    campaignIdCookie.value = urlCampaignId;
  }
})

// Set _oks_ext from URL to cookie
onMounted(() => {
  let urlOksExt = route.query._oks_ext
  if(urlOksExt){
    const oksExtCookie = useCookie('oksExt')
    oksExtCookie.value = urlOksExt;
  }
})

// Set clickid from URL to cookie
onMounted(() => {
    let clickid = route.query.cid || route.query.click_id || route.query.clickid || route.query['click-id']
    if (clickid) {
        const clickidCookie = useCookie('clickid')
        clickidCookie.value = clickid
    }
})

// Set vcid from URL to cookie
onMounted(() => {
    let vcid = route.query.vcid
    if (vcid) {
        const vcidCookie = useCookie('vcid')
        vcidCookie.value = vcid
    }
})

// Set bcid from URL to cookie
onMounted(() => {
    let bcid = route.query.bcid
    if (bcid) {
        const bcidCookie = useCookie('bcid')
        bcidCookie.value = bcid
    }
})

// Set utm_source from URL to cookie
onMounted(() => {
    let utmSource = route.query['utm_source']
    let utmMedium = route.query['utm_medium']
    let utmContent = route.query['utm_content']
    let utmCampaign = route.query['utm_campaign']
    if (utmSource) {
        const utmSourceCookie = useCookie('utm_source')
        utmSourceCookie.value = utmSource
    }
    if (utmMedium) {
        const utmMediumCookie = useCookie('utm_medium')
        utmMediumCookie.value = utmMedium
    }
    if (utmContent) {
        const utmContentCookie = useCookie('utm_content')
        utmContentCookie.value = utmContent
    }
    if (utmCampaign) {
        const utmCampaignCookie = useCookie('utm_campaign')
        utmCampaignCookie.value = utmCampaign
    }
})

onMounted(() => {
    if (isIos) {
        // Prevent pinch-to-zoom on mobile devices
        document.addEventListener('gesturestart', function (e) {
            e.preventDefault();
        });

        // Prevent pinch-to-zoom on iOS Safari
        document.addEventListener('touchmove', function (e) {
            if (e.scale !== 1) {
                e.preventDefault();
            }
        }, { passive: false });
    }
})

onMounted(() => {
    $trackEvent('pageView')
})

onMounted(async () => {
    const getGeneralData = ref('');
    if (config.public.ENV == 'production') {
        getGeneralData.value = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/production/general.json`, 'general')
    } else {
        getGeneralData.value = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/staging/general.json`, 'general')
    }
    if (getGeneralData.value) {
        mainStore.generalData = getGeneralData.value;
    }
})

onMounted(async () => {
    let usr = route.query.usr;
    let pwd = route.query.pw;
    let param = {
        username: usr,
        password: pwd ? $decodeString(pwd) : ''
    }
    
    if (route.query.usr && route.query.pw) {
        if (userStore.loggedIn) {
            await userStore.logout();
        }
        const res = await userStore.login(param)
        let qNewLogin = { ...route.query };
        delete qNewLogin.usr;
        delete qNewLogin.pw;
        if (res) {
            dashboardStore.init(true);
            navigateTo({
                path: localePath('/'),
                query: qNewLogin
            }, {
                replace: true
            })
        }
    }
})

let clickEventListener = null; // 用于存储监听器

const setupOneSignalClickListener = () => {
  if (process.client) {
    window.OneSignal = window.OneSignal || [];

    OneSignal.push(() => {
      console.log("✅ OneSignal 初始化完成，开始监听通知点击事件");

      // 定义监听函数
      clickEventListener = (event) => {
        console.log("🔔 用户点击了通知:", event);

        // 如果通知有 URL，则跳转
        // if (event.notification.url) {
        //   window.location.href = event.notification.url;
        // }
      };

      // 监听通知点击事件
      OneSignal.Notifications.addEventListener("click", clickEventListener);
    });
  }
};

// 移除监听
const removeOneSignalClickListener = () => {
  if (process.client && clickEventListener) {
    OneSignal.Notifications.removeEventListener("click", clickEventListener);
    console.log("❌ OneSignal 通知点击监听已移除");
  }
};

// 在组件挂载时添加监听
onMounted(() => {
    if(config.public.MERCHANT == 'jolibet' && config.public.ENV !=="production"){
        // setupOneSignalClickListener();
    }
});

// 在组件卸载时移除监听
onUnmounted(() => {
    if(config.public.MERCHANT == 'jolibet' && config.public.ENV !=="production"){
        // removeOneSignalClickListener();
    }
});

onMounted(() => {
    if (config.public.MERCHANT == 'aw8' && config.public.ENV != "production") {
        document.addEventListener("touchmove", function(event){
            event.preventDefault();
        });
    }
})

// Handle redirect loop for cycle test
if (['finbet8'].includes(config.public.MERCHANT)) {
    const allowedCycleTestDomain = ['localhost:3000','member-finbet8.ibstest.site','member-ecs.finbet8.com']

    let isAllowedCycleTestDomain = false

    if (process.server) {
        const url = useRequestURL()
        isAllowedCycleTestDomain = allowedCycleTestDomain.includes(url.host)
    }

    if (process.client) {
        isAllowedCycleTestDomain = allowedCycleTestDomain.includes(window.location.host)
    }

    if (isAllowedCycleTestDomain) {
        // Define base routes
        const baseRoutes = [
            '/',
            '/live',
            '/slot',
            '/card',
            '/fish',
            '/lottery',
            '/instantwin',
            '/app',
            '/about-us',
            '/deposit-tutorial',
            '/faq',
            '/contact-us',
            '/terms-and-conditions',
            '/privacy-policy',
            '/responsible-gaming',
            '/disconnect-policy',
            '/promotions',
            '/referral',
            '/leaderboard',
            // '/vip',
            // '/lucky-spin',
            // '/register',
        ];
        
        // Build localized routes array, including plain '/'
        function getLocalizedRoutes() {
            return baseRoutes.map(r => localePath(r));
        }
        
        // Find the next route in the loop
        function getNextRoute(current, routeList) {
            const index = routeList.indexOf(current);
            return routeList[(index + 1) % routeList.length];
        }
        
        let redirectTimer = null;
        
        function startTimedRedirectCycle(currentPath) {
            if (!(route.query['cycle_test'] && route.query['cycle_test'] == '13579')) return
            // Clear any existing timeout
            if (redirectTimer) {
                clearTimeout(redirectTimer);
            }
        
            const routes = getLocalizedRoutes();
        
            if (!routes.includes(currentPath)) return;
        
            redirectTimer = setTimeout(() => {
                const next = getNextRoute(currentPath, routes);
                router.push({ path: next, query: route.query });
            }, 500);
        }
        
        // Start on initial load
        onMounted(() => {
            startTimedRedirectCycle(route.path);
        });
        
        // Restart the cycle on every route change
        watch(() => route.path, (newPath) => {
            startTimedRedirectCycle(newPath);
        });
    }
}

if (process.client && ([1].includes(config.public?.TMPL_TYPE) || ['siam345','siam369'].includes(config.public.MERCHANT)) && isIos) {
  var activeInput = null;

  // Handle focus
  const handleFocus = (e) => {
    if (e.target.matches('input')) {
        activeInput = e.target;

        if(e.target.classList.contains('pin-input')){
            let targ = document.getElementById('pinz');
            activeInput = targ;
            targ.focus();
        }
    }
    else if(e.target.classList.contains('pin-box')){
        // pinInput 3 logic here
        let targ = document.getElementById('pinbox');
        activeInput = targ;
        targ.focus();
    }
    else if (activeInput) {
      activeInput.blur();
      activeInput = null;
    }
  };
  // Handle window scroll
  const handleScroll = (e) => {
    if (activeInput) {
      activeInput.blur();
      activeInput = null;
    }
  };

  onMounted(() => {
    document.addEventListener('click', handleFocus);
    document.addEventListener('touchmove', handleScroll);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('click', handleFocus);
    document.removeEventListener('touchmove', handleScroll);
  });
}

// push subscription event handler
  async function pushSubscriptionChangeListener(event) {
    if (event?.current?.optedIn === false && userStore?.data?.uid) {
      const res = await $api('user/update-signal-unsub-token', {
            uid: userStore.data?.uid || "",
            subscribe_domain: "",
        })

      }

      // jolibet subscribe
      if (event?.current?.optedIn === false && ['jolibet'].includes(config?.public?.MERCHANT)){
        const res = await $api('user/update-signal-unsub-tokenv2', {
            uid: userStore.data?.uid || "",
            subscribe_domain: "",
        })
      }

      // jolibet subscribe no auth
      if (event?.current?.optedIn === true && ['jolibet'].includes(config?.public?.MERCHANT)){
        const res = await $api('user/update-signal-token', {
            uid: "",
            subscribe_domain: window?.location?.origin,
        })
      }

  }

// detect user subscription changes
onMounted(()=> {
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(function(OneSignal) {
    OneSignal.User.PushSubscription.addEventListener("change", pushSubscriptionChangeListener);
  });
})

onMounted(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
    if (!isTouchDevice) {
        document.documentElement.classList.add('isDesktop')
    }

    // if(process.client && window && typeof window.TelegramWebviewProxy  !== 'undefined'){
    //   //telegraaam  
    // }
})


// Dynamic logo

const getLogoUrl = () => {
  let baseUrl = '';
  if (process.server && ssrContext?.event) {
    const url = useRequestURL();
    baseUrl = url.origin;
  } else if (process.client) {
    baseUrl = window.location.origin;
  }
  return baseUrl + config.public.LOGO_JSON;
};

const { data: logoData } = useAsyncData('logo', async () => {
    if (!config.public.LOGO_JSON) return null;
    const logoUrl = getLogoUrl();
    try {
        return await $fetch(logoUrl);
    } catch (e) {
        console.error('Failed to fetch logo data', logoUrl, e)
        return null;
    }
}, {
    server: true
})

const setLogo = () => {
    if (!logoData.value) return;

    const [currentLang, country] = locale.value.split('-');
    let data = logoData.value;
    let image_light = '';
    let image_dark = '';
    let image_app = '';
    let image_custom = '';
    let aspect_ratio = ''

    let currency = locales.value.find(l => l.code == locale.value)?.currency

    if (data[currency] && data[currency][currentLang]) {
        image_light = data[currency][currentLang].logo_light || data[currency].logo_light
        image_dark = data[currency][currentLang].logo_dark || data[currency].logo_dark
        image_app = data[currency][currentLang].logo_app || data[currency].logo_app
        image_custom = data[currency][currentLang]?.logo_custom || data[currency]?.logo_custom
        aspect_ratio = data[currency][currentLang].aspect_ratio || data[currency].aspect_ratio
    }
    else {
        image_light = data[currency] ? data[currency].logo_light : data.default.logo_light;
        image_dark = data[currency] ? data[currency].logo_dark : data.default.logo_dark;
        image_app = data[currency] ? data[currency].logo_app : data.default.logo_app;
        image_custom = data[currency] ? data[currency]?.logo_custom : data.default?.logo_custom;
        aspect_ratio = data[currency] ? data[currency].aspect_ratio : data.default.aspect_ratio;
    }

    document.documentElement.style.setProperty('--logo-light', `url(${image_light})`);
    document.documentElement.style.setProperty('--logo-dark', `url(${image_dark})`);
    document.documentElement.style.setProperty('--logo-app', `url(${image_app})`);
    document.documentElement.style.setProperty('--aspect-ratio', `${aspect_ratio}`);
    if (image_custom) {
        document.documentElement.style.setProperty('--logo-custom', `url(${image_custom})`);
    }
}

watch([logoData, locale], () => {
    if (config.public?.LOGO_JSON && logoData.value) {
        setLogo()
    }
}, { immediate: true })
</script>