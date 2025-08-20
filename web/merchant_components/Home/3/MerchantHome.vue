<template>
    <div>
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
            <MarqueeAnnounce></MarqueeAnnounce>
            <div class="container">
                <MerchantHomeGameContainer type="slot"></MerchantHomeGameContainer>
            </div>
            <div class="m-4 md:m-6" v-if="['mr8'].includes(config.public.MERCHANT)">
                <VideoSlider />
            </div>
            <ClientOnly v-if="['dis88','m3','mw99'].includes(config.public.MERCHANT) && dashboardStore.data && (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'NPR')">
                <div class="m-5 flex justify-center">
                    <template v-if="['mw99'].includes(config.public.MERCHANT)">
                        <div class="md:w-[95%] 2xl:w-[80%] overflow-hidden rounded-2xl">
                            <TutorialSlider/>
                        </div>
                    </template>
                    <template v-else>
                        <div class="md:w-[90%] 2xl:w-[60%] mx-auto overflow-hidden rounded-2xl p-5">
                            <TutorialSlider/>
                        </div>
                    </template>
                </div>
            </ClientOnly>
        </div>
        <FreeCreditFloat/>
        <!-- game container 100px is topbar 50px and 50px bottom nav menu -->
        <div v-if="isMobile">
            <div class="relative flex flex-col overflow-y-auto" :style="`height: calc(var(--window-height) - 99px - ${mainStore.redeemBannerHeight}px)`" @scroll="onScroll">
                <div :class="setMobileMinHeight ? 'min-h-full' : ''" ref="contentHeight">
                    <div class="relative" ref="mobileTopElementHeight">
                        <APKDownloadQuickLaunch v-if="config.public.MERCHANT == 'dis88' && isAndroid"></APKDownloadQuickLaunch>
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                            <template v-if="config.public.MERCHANT == 'dis88'">
                                <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="2.7">
                                    <template #default={card}>
                                        <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                            <div style="width: 100%; padding-top: calc(100% / 2.7);"></div>
                                            <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                        </div>
                                    </template>
                                </CardSlider>
                            </template>
                            <template v-else>
                                <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                    <template #default={card}>
                                        <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                            <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                        </div>
                                    </template>
                                </CardSlider>
                            </template>
                            
                        </div>
                        <HomeMarqueeAnnounceMobile></HomeMarqueeAnnounceMobile>
                        <div v-if="!['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="px-[10px] flex items-center justify-between">
                            <div v-if="config.public.MERCHANT == 'm3'" class="flex justify-center items-center w-full">
                                <div v-if="dashboardStore.ready && dashboardStore.data.agent_bonus_display?.agent_bonus == '1'" class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('agent-bonus')" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-agent-bonus"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_agentbonus.png')" alt="referral">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("agent_bonus")}}</div>
                                    </button>
                                </div>
                                <div v-if="!['m3'].includes(config.public.MERCHANT)" class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('referral')" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-referral"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_referral.png')" alt="referral">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("referral")}}</div>
                                    </button>
                                </div>
                                <div v-if="downloadDisplay && (androidDisplaySetting || iosDisplaySetting)" class="w-1/4 relative flex items-center justify-center">
                                    <NuxtLink v-if="(isAndroid && androidDisplaySetting) || (isIos && iosDisplaySetting)" :to="localePath('/app')" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-app"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                                    </NuxtLink>
                                    <button v-if="isIos && !iosDisplaySetting" @click="mainStore.iosModal = true" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-app"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                                    </button>
                                </div>
                                <div class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('deposit')" v-track="'deposit_btn_4'" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-deposit"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_deposit.png')" alt="deposit">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("deposit")}}</div>
                                    </button>
                                </div>
                                <div class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('withdrawal')" type="button" class="">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-withdraw"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_withdraw.png')" alt="withdrawal">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("withdraw")}}</div>
                                    </button>
                                </div>
                                <div v-if="dashboardStore?.data?.angpow?.left_icon == '1'" class="w-1/5 relative flex items-center justify-center">
                                    <button @click="goPage('angpow')" type="button" class="">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-withdraw"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button angpow-icon" :src="$pub('/img/icons/merchant_home/angpow.png')" alt="angpow">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("angpow")}}</div>
                                    </button>
                                </div>
                            </div>
                            <div v-else class="flex justify-center items-center w-full">
                                <div v-if="dashboardStore.ready && dashboardStore.data.agent_bonus_display?.agent_bonus == '1'" class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('agent-bonus')" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-agent-bonus"></i>
                                        </div>
                                        <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_agentbonus.png')" alt="referral">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("agent_bonus")}}</div>
                                    </button>
                                </div>
                                <div v-if="!['m3'].includes(config.public.MERCHANT)" class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('referral')" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-referral"></i>
                                        </div>
                                        <img v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data" class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_referral_new.png')" alt="referral">
                                        <img v-else class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_referral.png')" alt="referral">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("referral")}}</div>
                                    </button>
                                </div>
                                <div v-if="downloadDisplay && (androidDisplaySetting || iosDisplaySetting)" class="w-1/4 relative flex items-center justify-center">
                                    <NuxtLink v-if="(isAndroid && androidDisplaySetting) || (isIos && iosDisplaySetting)" :to="localePath('/app')" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-app"></i>
                                        </div>
                                        <img v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data" class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download_new.png')" alt="download">
                                        <img v-else class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                                    </NuxtLink>
                                    <button v-if="isIos && !iosDisplaySetting" @click="mainStore.iosModal = true" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-app"></i>
                                        </div>
                                        <img v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data" class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download_new.png')" alt="download">
                                        <img v-else class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download"> 
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                                    </button>
                                </div>
                                <div class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('deposit')" v-track="'deposit_btn_4'" type="button" class="text-center">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-deposit"></i>
                                        </div>
                                        <img v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data" class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_deposit_new.png')" alt="deposit">
                                        <img v-else class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_deposit.png')" alt="deposit">    
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("deposit")}}</div>
                                    </button>
                                </div>
                                <div class="w-1/4 relative flex items-center justify-center">
                                    <button @click="goPage('withdrawal')" type="button" class="">
                                        <div class="inhouse_home_menu_button">
                                            <i class="icon-h5-menu-withdraw"></i>
                                        </div>
                                        <img v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore?.data" class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_withdraw_new.png')" alt="whithdrawal">
                                        <img v-else class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_withdraw.png')" alt="withdrawal">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("withdraw")}}</div>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="px-[10px] mt-2">
                            <MobileHomeWalletInfo />
                        </div>
                        <div v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="px-[10px] mt-2">
                            <ReferralMenuBanner />
                        </div>
                    </div>
                    <MerchantHomeGameContainerMobile :category="category" :changeMenuStyle="changeMenuStyle" @tabTrigger="tabTrigger"></MerchantHomeGameContainerMobile>
                </div>
            </div>
        </div>
        
        <PartnershipSideButton v-if="PartnerMenu" />
		<QuickLaunch />
        <AffiliateBanner></AffiliateBanner>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const props = defineProps({
    category: String
});
const dashboardStore = useDashboardStore();
const { isMobile, isIos, isAndroid } = useDevice();
const mainStore = useMainStore();
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
const localePath = useLocalePath();
const partnershipStore = usePartnershipStore();
const PartnerMenu = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && partnershipStore.ready && partnershipStore.settings && partnershipStore.settings[dashboardStore.data.currency] && partnershipStore.settings[dashboardStore.data.currency].display_sidemenu !== null) {
        return partnershipStore.settings[dashboardStore.data.currency].display_sidemenu
    } else {
        return null;
    }
})
const homeHeight = ref(0);
const mobileTopElementHeight = ref();
const changeMenuStyle = ref(false);
const onScroll = (e) => {
    const { scrollTop, offsetHeight, scrollHeight } = e.target
    if ((scrollTop + 10) >= mobileTopElementHeight.value.clientHeight) {
        changeMenuStyle.value = true;
    } else if ((scrollTop + 60) < mobileTopElementHeight.value.clientHeight) {
        changeMenuStyle.value = false;
    }
}

const downloadDisplay = ref(false);
onMounted(() => {
    if (route.query.app || window.localStorage.getItem('isAPP')) {
        window.localStorage.setItem("isAPP", true);
        downloadDisplay.value = false;
    } else {
        var standalone = window.navigator.standalone;
        var userAgent = window.navigator.userAgent.toLowerCase();
        var safari = /safari/.test(userAgent);

        if (isIos) {
            if (standalone) {
                downloadDisplay.value = false;
            } else if (!standalone && safari) {
                // Safari
                downloadDisplay.value = true;
            } else if (!standalone && !safari) {
                // iOS webview
                downloadDisplay.value = true;
            }
        } else {
            if (userAgent.includes('wv')) {
                if (userAgent.includes('mozilla/5.0 (linux; android 12; v2131; wv) applewebkit/537.36 (khtml, like gecko) version/4.0 chrome/87.0.4280.141 mobile safari/537.36') || userAgent.includes('vivo')) {
                    //For stupid vivo browser
                    downloadDisplay.value = true;
                } else {
                    // Android webview
                    downloadDisplay.value = false;
                }
            } else {
                // Chrome
                downloadDisplay.value = true;
            }
        };
    }
    
    if (isMobile && route.params.provider) {
        router.replace(localePath('/'));
    } else if (!isMobile && route.params.category) {
        router.replace(localePath('/'));
    }
    
    homeHeight.value = window.innerHeight;
})

const contentHeight = ref();
const setMobileMinHeight = ref(false);
const tabTrigger = (e) => {
    setMobileMinHeight.value = false;
    nextTick(() => {
        if (contentHeight.value.clientHeight <= window.innerHeight) {
            setMobileMinHeight.value = true;
        }
    })
}

watch(() => contentHeight.value, (isGot) => {
    if (isGot) {
        tabTrigger();
    }
}, {
    immediate: true
})


const slide = ref(0);
const {locale} = useI18n()
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.home) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].home.length; i++) {
            if (bannerStore.data[locale.value].home[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].home[i]);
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

const goPage = (e) => {
	if (userStore.loggedIn || e == 'referral') {
		router.push(localePath(e))
	} else {
		mainStore.loginModal = true;
	}
}

//get balance
const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

watch(() => dashboardStore.callNumber, () => {
    if (dashboardStore.data) {
        var is_popup_flag = "0";
        if (dashboardStore.data.announce) {
            for (let i = 0; i < dashboardStore.data.announce.length; i++) {
                if (dashboardStore.data.announce[i].is_popup == '1') {
                    is_popup_flag = "1"
                }
            }
        }
        if (is_popup_flag == "1" || (dashboardStore.data.advertisement && dashboardStore.data.advertisement.length > 0)) {
            var getAnnouncementShow = window.localStorage.getItem('dontShowAnnouncement');
            if (getAnnouncementShow) {
                mainStore.announcementModal = false;
            } else {
                mainStore.announcementModal = true;
            }
        } else {
            mainStore.announcementModal = false;
        }
    }
})

const androidDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]];
    }
    return "";
})

const iosDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]];
    }
    return "";
})

const redeemBannerHeight = ref(0);
let getRedeemBanner = null;

const initBannerCheck = () => {
    if (getRedeemBanner) { // already added event, skip
        return
    }
    getRedeemBanner = document.querySelector(".redeemBanner");
    if (!getRedeemBanner) { // element not found, skip
        return
    }
    window.addEventListener('resize', resizeHandlerRedeemBanner);
    resizeHandlerRedeemBanner();
}

const resizeHandlerRedeemBanner = () => {
    if (getRedeemBanner) {
        redeemBannerHeight.value = getRedeemBanner.clientHeight;
    } else {
        redeemBannerHeight.value = 0;
    }
}

onMounted(() => {
    if (mainStore.showRedeemBanner) {
        setTimeout(() => {
            initBannerCheck()
        }, 300)
    }
})


watch(() => mainStore.showRedeemBanner, (isTrue) => {
    if (isTrue) {
        nextTick(() => {
			setTimeout(() => {
				initBannerCheck()
			}, 300)
        })
    }
    else {
        window.removeEventListener('resize', resizeHandlerRedeemBanner);
        resizeHandlerRedeemBanner();
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandlerRedeemBanner);
})
</script>