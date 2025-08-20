<template>
    <div class="sidebar_container" :class="mainStore.sidebar ? 'active' : ''">
        <div @click="mainStore.sidebar = !mainStore.sidebar" class="mobile_sidebar_bg" :class="mainStore.sidebar ? 'block' : 'hidden'"></div>
        <div v-if="menuList.length > 0" class="sidebar_menu">
            <div class="mobile_sidebar_logo">
                <div class="flex items-center justify-between pr-10">
                    <div class="sidebar-auth auth-logo-set relative">
                        <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                        <NuxtLink v-else :to="localePath('/')" @click="mainStore.sidebar = false" class="auth-logo"></NuxtLink>
                    </div>
                </div>
                <button type="button" class="close_btn" @click="mainStore.sidebar = false">
                    <img src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>

            <div class="overflow-auto" style="height: calc(var(--window-height) - 60px);">
                <div class="px-2 pt-3">
                    <div class="grid mb-2 items-center gap-2" :class="hasPredictor ? 'grid-cols-2' : 'grid-cols-1'">
                        <div class="w-full sidebar-refer-btn">
                            <NuxtLink :to="localePath('/referral')" @click="mainStore.sidebar = false" class="sidebar_button gap-5">
                                <img class="header_icon_referral_light" :src="$pub('/img/icons/icon-referral-light.png')" alt="header_icon_referral_light"/>
                                <img class="w-[20px]" :src="$pub('/img/icons/icon-referral.svg')" alt="header_icon_referral"/>
                                <div class="sidebar-top-btn-text">{{$t("refer_and_earn")}}</div>
                            </NuxtLink>
                        </div>
                        <div v-if="hasPredictor" class="w-full h-full sidebar-predictor-btn">
                            <NuxtLink :to="localePath('/football-prediction')" @click="mainStore.sidebar = false" class="sidebar_button h-full gap-5">
                                <img class="w-[24px]" :src="`${config.public.STATIC_ROOT}img/icons/quick_predictor.png`" alt="predictor"/>
                                <div class="sidebar-top-btn-text">{{$t("predictor")}}</div>
                            </NuxtLink>
                        </div>
                    </div>
        
                    <div class="grid grid-cols-2 mb-2 items-center gap-2">
                        <div v-if="checkLuckySpin" class="w-full h-full flex items-center sidebar-lucky-spin-btn">
                            <NuxtLink :to="localePath('/lucky-spin')" @click="mainStore.sidebar = false" class="sidebar_button">
                                <div class="w-[20px] mr-5">
                                    <Lottie file="lucky_spin_icon.json" :width="20" />
                                </div>
                                <div class="sidebar-top-btn-text">{{$t("lucky_spin")}}</div>
                            </NuxtLink>
                        </div>
                        <div v-if="userStore.loggedIn" class="w-full h-full flex items-center sidebar-mission-diary-btn">
                            <NuxtLink :to="localePath('/mission-diary')" @click="mainStore.sidebar = false" class="sidebar_button gap-5">
                                <img class="w-[20px]" :src="$pub('/img/icons/icon-mission.png')" alt="header_icon_mission"/>
                                <div class="sidebar-top-btn-text">{{$t("mission_diary")}}</div>
                            </NuxtLink>
                        </div>
                        <div v-if="checkAngPow" class="w-full h-full flex items-center sidebar-angpow-btn">
                            <NuxtLink :to="localePath('/angpow')" @click="mainStore.sidebar = false" class="sidebar_button gap-5">
                                <img class="w-[20px]" :src="$pub('/img/icons/icon-angpow.png')" :alt="`header_icon_angpow`"/>
                                <div class="sidebar-top-btn-text">{{$t("angpow")}}</div>
                            </NuxtLink>
                        </div>
                        <div v-if="checkLeaderBoard" class="w-full h-full flex items-center sidebar-leaderboard-btn">
                            <button @click="triggerLeaderboard" class="sidebar_button gap-5">
                                <img class="w-[20px]" :src="$pub('/img/icons/icon-leaderboard.png')" :alt="`header_icon_leaderboard`"/>
                                <div class="sidebar-top-btn-text">{{$t("leaderboard")}}</div>
                            </button>
                        </div>
                    </div>
                </div>

                <div v-if="checkVIP && userStore.loggedIn" class="px-2 pt-3">
                    <SideBarVIP></SideBarVIP>
                </div>

                <NuxtLink :to="localePath('/')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-home.png`)" alt="icon-home">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-home.svg`)" alt="icon-home">
                    <i v-else class="text-[20px] icon-home"></i>
                    <div class="text">{{$t("home")}}</div>
                </NuxtLink>

                <NuxtLink v-if="sidebarPartnerMenu" :to="localePath('/partnership')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-partnership.png`)" alt="icon-partnership">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-partnership.svg`)" alt="icon-partnership">
                    <i v-else class="text-[20px] icon-partnership"></i>
                    <div class="text">{{$t("partnership")}}</div>
                </NuxtLink>

                <template v-if="config.public.MERCHANT == '66thb'">
                    <NuxtLink :to="localePath('/promotions')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
                        <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-promotion.svg`)" alt="icon-promotion">
                        <i v-else class="text-[20px] icon-promotion"></i>
                        <div class="text">{{$t("promotions")}}</div>
                    </NuxtLink>
                    <div v-if="userStore.loggedIn">
                        <button @click="mainStore.redeemCodeModal = true" class="mobile_sidebar_button gap-3">
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-redeem.png`)" alt="icon-redeem">
                            <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-redeem.svg`)" alt="icon-redeem">
                            <i v-else class="text-[20px]" :class="`icon-redeemption-code`"></i>
                            <div class="flex items-center gap-2">
                                <div class="text">{{$t("redeem_code")}}</div>
                                <div class="w-[20px] h-[20px] relative overflow-hidden">
                                    <img v-if="config.public.MERCHANT == 'dis88'" class="redeem_code_hot_gif_sidebar" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
                                    <img class="w-[20px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                                </div>
                            </div>
                        </button>
                    </div>
                </template>

                <template v-for="m in menuList" :key="m.type">
                    <NuxtLink :to="localePath(m.url)" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
					    <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
                        <i v-else class="text-[20px]" :class="`icon-${m.type}`"></i>
                        <div class="text">{{m.message}}</div>
                    </NuxtLink>
                </template>

                <template v-if="config.public.MERCHANT != '66thb'">
                    <NuxtLink :to="localePath('/promotions')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
                        <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-promotion.svg`)" alt="icon-promotion">
                        <i v-else class="text-[20px] icon-promotion"></i>
                        <div class="text">{{$t("promotions")}}</div>
                    </NuxtLink>
                    <div v-if="userStore.loggedIn">
                        <button @click="mainStore.redeemCodeModal = true" class="mobile_sidebar_button gap-3">
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-redeem.png`)" alt="icon-redeem">
                            <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-redeem.svg`)" alt="icon-redeem">
                            <i v-else class="text-[20px]" :class="`icon-redeemption-code`"></i>
                            <div class="flex items-center gap-2">
                                <div class="text">{{$t("redeem_code")}}</div>
                                <div class="w-[20px] h-[20px] relative overflow-hidden">
                                    <img v-if="config.public.MERCHANT == 'dis88'" class="redeem_code_hot_gif_sidebar" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
                                    <img class="w-[20px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                                </div>
                            </div>
                        </button>
                    </div>
                </template>
                
                <a v-if="config.public.MERCHANT != 'dee99' && config.public.MERCHANT != 'peso88' && checkAff" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
                    <i v-else class="text-[20px] icon-affiliate"></i>
                    <div class="text">{{$t("affiliate")}}</div>
                </a>
                <NuxtLink :to="localePath('/about-us')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-info-center-sidemenu.png`)" alt="icon-info-center-sidemenu">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-info-center-sidemenu.svg`)" alt="icon-info-center-sidemenu">
                    <i v-else class="text-[20px] icon-info-center-sidemenu"></i>
                    <div class="text">{{$t("info_center")}}</div>
                </NuxtLink>
                <NuxtLink v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1" :to="localePath('/blog')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-blog.png`)" alt="icon-blog">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-blog.svg`)" alt="icon-blog">
                    <i v-else class="text-[20px] icon-blog"></i>
                    <div class="text">{{$t("blog")}}</div>
                </NuxtLink>
                <NuxtLink :to="localePath('/language')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-language-sidemenu.png`)" alt="icon-language-sidemenu">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-language-sidemenu.svg`)" alt="icon-language-sidemenu">
                    <i v-else class="text-[20px] icon-language-sidemenu"></i>
                    <div class="text">{{$t("language")}}</div>
                </NuxtLink>
                <button v-if="userStore.loggedIn" @click="logout(); mainStore.sidebar = false;" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-logout.png`)" alt="icon-logout">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-logout.svg`)" alt="icon-logout">
                    <i v-else class="text-[20px] icon-logout"></i>
                    <div class="text">{{$t("logout")}}</div>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const router = useRouter();
const userStore = useUserStore()
const localePath = useLocalePath();
const { t, locale } = useI18n();
const {$categoryName} = useNuxtApp()
const config = useRuntimeConfig();
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore();
const pageSlugMapping = {
	'lucky_wheel': 'lucky_spin',
	'tournament': 'leaderboard'
}

const partnershipStore = usePartnershipStore();
const sidebarPartnerMenu = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && partnershipStore.ready && partnershipStore.settings && partnershipStore.settings[dashboardStore.data.currency] && partnershipStore.settings[dashboardStore.data.currency].display_sidebarmenu !== null) {
        return partnershipStore.settings[dashboardStore.data.currency].display_sidebarmenu
    } else {
        return null;
    }
})

const logout = () => {
    userStore.logout(localePath('/'))
}

const checkLuckySpin = ref(false);
const checkVIP = ref(false);
const checkLeaderBoard = ref(false);
const checkAngPow = ref(false);

const mainStore = useMainStore()

const menuList = computed(() => {
    if (!menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return []
    }

    if (menuStore.data.reward[dashboardStore.data.currency].side) {
        var shortcutPath = menuStore.data.reward[dashboardStore.data.currency].side;

        var luckySpinPath = shortcutPath.find(obj => obj == 'lucky_wheel');
        if (luckySpinPath) {
            checkLuckySpin.value = true;
        }

        var vipPath = shortcutPath.find(obj => obj == 'vip');
        if (vipPath) {
            checkVIP.value = true;
        }

        var leaderboardPath = shortcutPath.find(obj => obj == 'tournament');
        if (leaderboardPath) {
            checkLeaderBoard.value = true;
        }
    }

    if (dashboardStore.data?.angpow?.left_icon == 1) {
		checkAngPow.value = true;
	}


    var buildMenu = [];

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

const hasPredictor = computed(() => {
    return menuStore.data?.reward[dashboardStore.data.currency].top.indexOf('predictor') > -1
})

const triggerLeaderboard = () => {
    mainStore.leaderboardModal = true;
    mainStore.sidebar = false;
}

const changeCategory = (e) => {
    mainStore.sidebar = false;
    router.push(localePath(`/${e.type}`));
}

const checkAff = computed(() => {
    if (config.public.AFFILIATE_URL[locale.value.split('-')[1] || '']) {
        return true
    }
    return false
})
</script>


<style scoped>
.sidebar_container {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    overflow: hidden;
    visibility: hidden;
    z-index: 51;
}

.sidebar_container.active {
    visibility: visible;
}
.mobile_sidebar_bg {
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.sidebar_menu {
    width: 280px;
    background: var(--sidepanel-bg);
    height: 100%;
    overflow: auto;
    position: fixed;
    top: 0;
    left: 0;
    transform: translateX(-280px);
    transition: all 0.3s;
}

.active .sidebar_menu {
    transform: translateX(0%);
}

.mobile_sidebar_logo {
    position: relative;
    background-color: #212122;
    padding: 15px;
}

.mobile_sidebar_button {
    display: flex;
    align-items: center;
    padding: 15px 20px;
}

.mobile_sidebar_button .text {
    font-weight: 700;
    font-size: 14px;
    color: #fff;
}
.mobile_sidebar_button i {
    background: var(--bg-main);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
.close_btn {
    width: 20px;
    height: 20px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 10px;
    z-index: 1;
}

.close_btn img {
    width: 15px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.header_icon_referral_light {
    width: 60px;
    position: absolute;
    top: 50%;
    left: -12px;
    transform: translateY(-50%);
}
</style>