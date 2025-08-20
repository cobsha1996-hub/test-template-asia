<template>
    <div>
        <div class="flex flex-col"> 
            <div class="relative shrink-0">
                <div v-if="!bannerStore.ready" class="skeleton w-full">
                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                </div>
                <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                    <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                        <template #default={card}>
                            <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                            </div>
                        </template>
                    </CardSlider>
                </div>
                <HomeMarqueeAnnounceMobile></HomeMarqueeAnnounceMobile>
                <div class="px-[10px] flex items-center justify-between">
                    <div class="flex justify-center items-center w-full">
                        <div class="w-1/4 relative flex items-center justify-center">
                            <button @click="goPage('referral')" type="button" class="text-center">
                                <div class="inhouse_home_menu_button">
                                    <img v-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_referral.svg`)" :alt="`icon-referral`">
                                    <i v-else class="icon-h5-menu-referral"></i>
                                </div>
                                <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_referral.png')" alt="referral">
                                <div class="text-[12px] quick-access-text mx-auto">{{$t("referral")}}</div>
                            </button>
                        </div>
                        <div v-if="config.public.MERCHANT == 'dee99'" class="w-1/4 relative flex items-center justify-center">
                            <a href="https://bit.ly/dee99homepagevip" target="_blank" class="text-center">
                                <div class="inhouse_home_menu_button">
                                    <i class="icon-h5-menu-app"></i>
                                </div>
                                <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                <div class="text-[12px] quick-access-text mx-auto">{{$t("vip")}}</div>
                            </a>
                        </div>
                        <div v-else-if="downloadDisplay && (androidDisplaySetting || iosDisplaySetting)" class="w-1/4 relative flex items-center justify-center">
                            <NuxtLink v-if="(isAndroid && androidDisplaySetting) || (isIos && iosDisplaySetting)" :to="localePath('/app')" class="text-center">
                                <div class="inhouse_home_menu_button">
                                    <img v-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_app.svg`)" :alt="`icon-app`">
                                    <i v-else class="icon-h5-menu-app"></i>
                                </div>
                                <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                            </NuxtLink>
                            <button v-if="isIos && !iosDisplaySetting" @click="mainStore.iosModal = true" type="button" class="text-center">
                                <div class="inhouse_home_menu_button">
                                    <img v-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_app.svg`)" :alt="`icon-app`">
                                    <i v-else class="icon-h5-menu-app"></i>
                                </div>
                                <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                            </button>
                        </div>
                        <div class="w-1/4 relative flex items-center justify-center">
                            <button @click="goPage('deposit')" v-track="'deposit_btn_6'" type="button" class="text-center">
                                <div class="inhouse_home_menu_button">
                                    <img v-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_deposit.svg`)" :alt="`icon-deposit`">
                                    <i v-else class="icon-h5-menu-deposit"></i>
                                </div>
                                <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_deposit.png')" alt="deposit">
                                <div class="text-[12px] quick-access-text mx-auto">{{$t("deposit")}}</div>
                            </button>
                        </div>
                        <div class="w-1/4 relative flex items-center justify-center">
                            <button @click="goPage('withdrawal')" type="button" class="">
                                <div class="inhouse_home_menu_button">
                                    <img v-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px] mx-auto" :src="$pub(`/img/icons_svg/icon-h5_menu_withdraw.svg`)" :alt="`icon-withdrawa`">
                                    <i v-else class="icon-h5-menu-withdraw"></i>
                                </div>
                                <img class="w-[30px] mx-auto outhouse_home_menu_button" :src="$pub('/img/icons/merchant_home/icon_mobile_withdraw.png')" alt="withdrawal">
                                <div class="text-[12px] quick-access-text mx-auto">{{$t("withdraw")}}</div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <MerchantHomeGameContainerMobile :category="category"></MerchantHomeGameContainerMobile>
        </div>
        <div v-if="isMobile && config.public.GAME_LICENSE">
            <FooterJW8 v-if="['jw8','wic11','champ191'].includes(config.public.MERCHANT)" />
            <div v-else class="flex flex-wrap relative px-[10px] py-5 mobile_footer_bg">
                <div class="w-1/3">
                    <div class="text-xs mobile_footer_text_color font-normal">{{$t("gaming_license")}}</div>
                    <div class="flex flex-col items-start">
                        <img class="w-[70px] my-2" :src="$pub('/img/license/gc.png')" alt="gc">
                    </div>
                </div>
                <div class="w-2/3">
                    <div class="text-xs mobile_footer_text_color font-normal">{{$t("certification")}}</div>
                    <div class="flex flex-wrap items-center">
                        <img class="w-[30px] m-2" :src="$pub('/img/license/bmm_mobile.png')" alt="bmm">
                        <img class="w-[70px] m-2" :src="$pub('/img/license/godaddy_mobile.png')" alt="godaddy">
                        <img class="w-[30px] m-2" :src="$pub('/img/license/itech_mobile.png')" alt="itech">
                        <img class="w-[30px] m-2" :src="$pub('/img/license/tst_mobile.png')" alt="tst">
                        <img class="w-[70px] m-2" :src="$pub('/img/license/cf_mobile.png')" alt="cf">
                        <img class="w-[50px] m-2" :src="$pub('/img/license/lgms_mobile.png')" alt="lgms">
                        <img class="w-[30px] m-2" :src="$pub('/img/license/gl_mobile.png')" alt="gl">
                    </div>
                </div>
                <FooterSEO />
                <div class="w-full mt-2">
                    <div class="mobile_footer_text_color text-xs font-normal">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
                </div>
            </div>
        </div>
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

const homeHeight = ref(0);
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
    
    setTimeout(() => {
        homeHeight.value = window.innerHeight;
    }, 150)
    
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

</script>