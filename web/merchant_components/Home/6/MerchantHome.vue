<template>
    <div>
        <div v-if="!isMobile">
            <div v-if="!bannerStore.ready" class="skeleton w-full">
                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
            </div>
            <div v-if="bannerStore.ready && banners.length > 0 && !isAutomationPage" class="relative overflow-hidden">
                <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                    <template #default={card}>
                        <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                            <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                        </div>
                    </template>
                </CardSlider>
            </div>
            <MarqueeAnnounce v-if="!isAutomationPage"></MarqueeAnnounce>

            <ClientOnly>
                <div v-if="!isMobile && !['papua','siam345','siam369'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data" class="my-5 flex justify-center">
                    <div class="container">
                       <Aw8TutorialSlider />
                   </div>
                </div>
            </ClientOnly>

                <template v-if="['aw8'].includes(config.public.MERCHANT) && ['SGD','MYR'].includes(dashboardStore.data?.currency)" >
                    <div class="container">
                        <div >
                            <FirstDepositReward/>
                        </div>
                        <div class="hot-game-margin"></div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeAW8GameSlider containerClass="game_slider game_slider_black_gradient" type="hot" provider="ALL" :aspectRatio="1.1" :rows="1">{{ $t('hot_games') }}</MerchantHomeAW8GameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="slot" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('slots') }}</MerchantHomeGameSlider>
                        </div>
                        <div  class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="live" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="live">{{ $t('casino') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="sport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="sport">{{ $t('sports') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="esport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="esport">{{ $t('esports') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="fish" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="fish">{{ $t('fish') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="card" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="card">{{ $t('card') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="lottery" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="lottery">{{ $t('lottery') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="cockfight" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="cockfight">{{ $t('cockfight') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="instantwin" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="instantwin">{{ $t('instant_win') }}</MerchantHomeGameSlider>
                        </div>
                    </div>
                </template>
                <template v-else >
                    <div class="container">
                        <div v-if="!['papua'].includes(config.public.MERCHANT)">
                            <FirstDepositReward/>
                        </div>
                        <div class="hot-game-margin"></div>
                        <div v-if="!['papua'].includes(config.public.MERCHANT)" class="mt-2 md:mt-5">
                            <MerchantHomeAW8GameSlider containerClass="game_slider game_slider_black_gradient" type="hot" provider="ALL" :aspectRatio="1.1" :rows="1">{{ $t('hot_games') }}</MerchantHomeAW8GameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="live" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="live">{{ $t('casino') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="sport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="sport">{{ $t('sports') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="slot" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('slots') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="card" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="card">{{ $t('card') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="fish" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="fish">{{ $t('fish') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="esport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="esport">{{ $t('esports') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="lottery" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="lottery">{{ $t('lottery') }}</MerchantHomeGameSlider>
                        </div>
                        <div class="mt-2 md:mt-5">
                            <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="cockfight" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="cockfight">{{ $t('cockfight') }}</MerchantHomeGameSlider>
                        </div>
                    </div>
                </template>
        </div>

        <!-- <ClientOnly>
            <div v-if="isMobile && !['papua','siam345','siam369'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data" class="my-5 flex justify-center">
                <div class="w-[95%] mx-auto overflow-hidden rounded-2xl">
                   <Aw8TutorialSlider/>
               </div>
            </div>
        </ClientOnly> -->

        <div v-if="!isMobile && !['papua'].includes(config.public.MERCHANT)">
            <AccreditedPage />
        </div>

        <FreeCreditFloat/>

        <!-- game container 100px is topbar 50px and 50px bottom nav menu -->
        <div v-if="isMobile">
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
                </div>
                <template v-if="!category">
                    <div class="px-[10px]">
                        <div class="flex gap-x-4 whitespace-nowrap none-scrollbar overflow-x-scroll w-full pt-1">
                            <NuxtLink :to="localePath(m.url)" v-for="m in menuList" class="text-center">
                                <div class="grid place-content-center mx-auto border rounded-xl w-[50px] h-[50px] game-list-icon"><i :class="`icon-${m.type}`" class="game-icon text-3xl"></i></div>
                                <div class="capitalize text-xs mt-1 text-text-base">{{ m.message }}</div>
                            </NuxtLink>
                        </div>
                        <div v-if="!['papua'].includes(config.public.MERCHANT)">
                            <FirstDepositReward/>
                        </div>
                        <template v-if="['aw8'].includes(config.public.MERCHANT) && ['SGD','MYR'].includes(dashboardStore.data?.currency)" >
                            <div>
                                <div class="mt-2 md:mt-5">
                                    <MerchantHomeAW8GameSlider containerClass="game_slider game_slider_black_gradient" type="hot" provider="ALL" :aspectRatio="1.25" :rows="1">{{ $t('hot_games') }}</MerchantHomeAW8GameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="slot" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('slots') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-2 md:mt-5">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="live" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="live">{{ $t('casino') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="sport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="sport">{{ $t('sports') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="esport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="esport">{{ $t('esports') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="fish" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="fish">{{ $t('fish') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="card" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="card">{{ $t('card') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="lottery" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="lottery">{{ $t('lottery') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="cockfight" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="cockfight">{{ $t('cockfight') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="instantwin" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="instantwin">{{ $t('instant_win') }}</MerchantHomeGameSlider>
                                </div>
                            </div>
                        </template>
                        <template v-else >
                            <div>
                                <div v-if="!['papua'].includes(config.public.MERCHANT)" class="mt-2 md:mt-5">
                                    <MerchantHomeAW8GameSlider containerClass="game_slider game_slider_black_gradient" type="hot" provider="ALL" :aspectRatio="1.25" :rows="1">{{ $t('hot_games') }}</MerchantHomeAW8GameSlider>
                                </div>
                                <div class="mt-2 md:mt-5">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="live" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="live">{{ $t('casino') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="hot" provider="ALL" :aspectRatio="0.75" :rows="1">{{ $t('hot_games') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="sport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="sport">{{ $t('sports') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="slot" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('slots') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="card" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="card">{{ $t('card') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="fish" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="fish">{{ $t('fish') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="esport" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="esport">{{ $t('esports') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="lottery" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="lottery">{{ $t('lottery') }}</MerchantHomeGameSlider>
                                </div>
                                <div class="mt-4 md:mt-10">
                                    <MerchantHomeGameSlider containerClass="game_slider game_slider_black_gradient" type="cockfight" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="cockfight">{{ $t('cockfight') }}</MerchantHomeGameSlider>
                                </div>
                            </div>
                        </template>
                    </div>
                </template>
                <template v-else>
                    <div :style="stickyBox" :class="{'bg-body' : config.public.MERCHANT == 'aw8' || config.public.MERCHANT == 'papua' || config.public.MERCHANT == 'siam369' || config.public.MERCHANT == 'siam345'}">
                        <div class="px-[10px] flex items-center py-1" :class="userStore.loggedIn ? ['aw8','papua','siam345','siam369'].includes(config.public.MERCHANT) ? 'justify-between' : 'justify-end' : 'justify-between'">
                            <div v-if="!userStore.loggedIn" class="flex gap-1 items-center text-primary">
                                <button @click="mainStore.loginModal = true" type="button" class="text-primary">{{$t("login")}}</button> /
                                <button @click="mainStore.regModal = true" type="button" class="text-primary">{{$t("register")}}</button>
                            </div>
                            <div v-else-if="['aw8','papua','siam345','siam369'].includes(config.public.MERCHANT) && userStore.loggedIn">
                                <button class="home-credit-balance"  @click="refreshBal" :class="!dashboardStore.ready ? 'skeleton min-w-[60px]': ''">
                                    <div class="flex items-center md:hidden gap-1 ml-1">
                                        <div :class="!dashboardStore.ready ? 'opacity-0': ''">{{$fn(processedBal, 2)}}</div>
                                        <svg class="flex-shrink-0 !w-4 icon_restore !bg-transparent" :key="spiningKey" :class="{'spin' :spining, 'opacity-0': !dashboardStore.ready}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                                            <g transform="translate(3034 14600)">
                                                <rect transform="translate(-3034 -14600)" fill="none"/>
                                                <g transform="translate(-3029 -14595)">
                                                    <g>
                                                        <path d="M249.568,22.579l2.025-.253a1.669,1.669,0,0,0,1.445-1.854,1.643,1.643,0,0,0-1.853-1.446l-6.09.76a1.666,1.666,0,0,0-1.445,1.846l.751,6.175a1.658,1.658,0,1,0,3.29-.408l-.278-2.3a16.617,16.617,0,0,1-9.87,29.953,1.66,1.66,0,1,0,0,3.316,19.93,19.93,0,0,0,12.025-35.793Z" transform="translate(-217.446 -18.372)" fill="currentColor"/>
                                                        <path d="M24.04,41.666a1.658,1.658,0,1,0-3.29.408l.278,2.3A16.617,16.617,0,0,1,30.9,14.416a1.66,1.66,0,1,0,0-3.316A19.934,19.934,0,0,0,18.88,46.9l-2.025.253a1.669,1.669,0,0,0-1.445,1.854,1.643,1.643,0,0,0,1.853,1.446l6.09-.76A1.666,1.666,0,0,0,24.8,47.849Z" transform="translate(-11.003 -11.1)" fill="currentColor"/>
                                                    </g>
                                                </g>
                                            </g>
                                        </svg>
                                    </div>
                                </button>
                            </div>
                            <div class="flex justify-center items-center gap-4">
                                <div v-if="downloadDisplay && (androidDisplaySetting || iosDisplaySetting)">
                                    <NuxtLink v-if="(isAndroid && androidDisplaySetting) || (isIos && iosDisplaySetting)" :to="localePath('/app')" class="text-center">
                                        <img class="w-[50px] mx-auto" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                                    </NuxtLink>
                                    <button v-if="isIos && !iosDisplaySetting" @click="mainStore.iosModal = true" type="button" class="text-center">
                                        <img class="w-[50px] mx-auto" :src="$pub('/img/icons/merchant_home/icon_mobile_download.png')" alt="download">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("app")}}</div>
                                    </button>
                                </div>
                                <div>
                                    <button @click="goPage('deposit')" v-track="'deposit_btn_5'" type="button" class="text-center">
                                        <img class="w-[50px] mx-auto" :src="$pub('/img/icons/merchant_home/icon_mobile_deposit.png')" alt="deposit">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("deposit")}}</div>
                                    </button>
                                </div>
                                <div>
                                    <button @click="goPage('withdrawal')" type="button" class="">
                                        <img class="w-[50px] mx-auto" :src="$pub('/img/icons/merchant_home/icon_mobile_withdraw.png')" alt="withdrawal">
                                        <div class="text-[12px] quick-access-text mx-auto">{{$t("withdraw")}}</div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <MerchantHomeGameContainerMobile :category="category"></MerchantHomeGameContainerMobile>
                </template>
            </div>
            <div v-if="isMobile && !['papua'].includes(config.public.MERCHANT)">
                <AccreditedPage />
            </div>
            <MerchantFooterMobile v-if="!category" />
        </div>
        <PartnershipSideButton v-if="PartnerMenu" />
        <QuickLaunch v-if="!isAutomationPage"/>
        <AffiliateBanner></AffiliateBanner>
    </div>
</template>

<script setup>
import MerchantHomeAW8GameSlider from './MerchantHomeAW8GameSlider.vue';

const { t } = useI18n();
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
const { locale, locales } = useI18n()
const menuStore = useMenuStore();
const gamesStore = useGamesStore();
const providerStore = useProviderStore();
const menuList = computed(() => {
    if (!menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return []
    }

    var buildMenu = [];

    // if (gamesStore.hot.ready && !gamesStore.hot.noFound && !gamesStore.hot.getting && gamesStore.hot.list.length) {
    //     buildMenu.push({
    //         cat_id: "",
    //         message: t("hot"),
    //         type: "promo-hot",
    //         width: 0,
    //         url: `/`
    //     })
    // }

    if (menuStore.data.game_category[locale.value]) {
        Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
            buildMenu.push({
                cat_id: m.cat_id,
				message: m.message,
                type: m.type,
                width: 0,
                url: `/${m.type}`
            });
        })
    }
    
    return buildMenu;
})

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('slot')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('slot')
})

const partnershipStore = usePartnershipStore();
const PartnerMenu = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && partnershipStore.ready && partnershipStore.settings && partnershipStore.settings[dashboardStore.data.currency] && partnershipStore.settings[dashboardStore.data.currency].display_sidemenu !== null) {
        return partnershipStore.settings[dashboardStore.data.currency].display_sidemenu
    } else {
        return null;
    }
})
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

//get user balance
const {canStart, startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRefresh'})
const refreshing = ref(false)
const spining = ref(false);
const spiningKey = ref(1);
const showCommunityModal = ref(false)
const refreshBal = async () => {
    const started = startTimer()
    if (!spining.value) {
        spining.value = true;
    }
    refreshing.value = true
    if (started) {
        const res = await userStore.getBal()
        if(!res.status) {
            $toast(res.status, res.msg)
        }
    }
    refreshing.value = false
    if (spining.value) {
        setTimeout(() => {
            spiningKey.value++;
            spining.value = false;
        }, 1000);
    }
}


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


const slide = ref(0);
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
                if (!isAutomationPage.value) {
                    mainStore.announcementModal = true;
                }
            }
        } else {
            mainStore.announcementModal = false;
        }
    }
})

// FPT - 1284
const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

const getCurrentCurrency = computed(() => {
    if (locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency) {
            return findCurrency
        }
        return ""
    }
    return ""
})

const stickyBox = computed(() => {
    if (config.public.MERCHANT == 'aw8','papua') {
        return { 
            position: 'sticky', 
            top: `${mainStore.topBarHeight + mainStore.redeemBannerHeight}px`, 
            zIndex: 3,
        }
    }
    return {}
})
</script>
