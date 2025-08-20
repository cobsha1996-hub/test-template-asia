<template>
    <div class="sidebar_container" :class="mainStore.sidebar ? 'active' : ''">
        <div @click="mainStore.sidebar = !mainStore.sidebar" class="mobile_sidebar_bg" :class="mainStore.sidebar ? 'block' : 'hidden'"></div>
        <div v-if="menuList.length > 0" class="sidebar_menu">
            <div class="mobile_sidebar_logo">
                <div class="flex items-center pr-5 gap-2" :class="{'justify-between pr-10': !['uubuzz'].includes(config.public.MERCHANT)}">
                    <div class="sidebar-auth auth-logo-set relative">
                        <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                        <NuxtLink v-else :to="localePath('/')" @click="mainStore.sidebar = false" class="auth-logo"></NuxtLink>
                    </div>
                    <div class="flex justify-center gap-1 items-center" v-if="['uubuzz'].includes(config.public.MERCHANT)">
                        <div class="flex items-center gap-1" v-if="contactList && contactList.community_tele_url && contactList.community_whatsapp_url">
                            <button type="button" class="btn_communication_icon" @click="mainStore.communityModal = true">
                                <img class="w-[24px]" :src="`${config.public.STATIC_ROOT}img/icons/communication.svg`" alt="telegram" />
                            </button>
                        </div>
                        <NuxtLink @click="mainStore.sidebar = false" :to="localePath('/promotions')" class="promotion_box_btn rounded-[5px] flex items-center justify-center">
                            <svg class="promotion_box_btn_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </NuxtLink>
                    </div>
                </div>
                <button type="button" class="close_btn" @click="mainStore.sidebar = false">
                    <img src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>

            <div class="overflow-auto sidemenu-bg" style="height: calc(var(--window-height) - 60px);">
                <div v-if="['66thb'].includes(config.public.MERCHANT)" class="px-2 pt-3">
                    <div class="grid grid-cols-1 mb-2 items-center gap-2">
                        <div class="w-full sidebar-refer-btn">
                            <NuxtLink :to="localePath('/referral')" @click="mainStore.sidebar = false" class="sidebar_button gap-5">
                                <img class="header_icon_referral_light" :src="$pub('/img/icons/icon-referral-light.png')" alt="header_icon_referral_light"/>
                                <img class="w-[20px]" :src="$pub('/img/icons/icon-referral.svg')" alt="header_icon_referral"/>
                                <div class="sidebar-top-btn-text">{{$t("refer_and_earn")}}</div>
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
                <div class="w-full sidebar-refer-btn" v-if="['dbo88'].includes(config.public.MERCHANT)">
                    <NuxtLink :to="localePath('/referral')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                        <img class="header_icon_referral_light" :src="$pub('/img/icons/icon-referral-light.png')" alt="header_icon_referral_light"/>
                        <img class="w-[20px]" :src="$pub('/img/icons/icon-referral.svg')" alt="header_icon_referral"/>
                        <div class="sidebar-top-btn-text">{{$t("referral_and_earn")}}</div>
                    </NuxtLink>
                </div>
                <a v-if="['dbo88'].includes(config.public.MERCHANT)" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
                    <i v-else class="text-[20px] icon-affiliate"></i>
                    <div class="text">{{$t("affiliate_text")}}</div>
                </a>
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
                <template v-for="m in menuList" :key="m.type">
                    <button v-if="m.type == 'reward-center' && config.public.MERCHANT == 'peso2u'" type="button" @click="m.click(m.url)" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
					    <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
                        <i v-else class="text-[20px]" :class="`icon-${m.type}`"></i>
                        <div class="text">{{m.message}}</div>
                    </button>
                    <NuxtLink v-else :to="localePath(m.url)" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
					    <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
                        <i v-else class="text-[20px]" :class="`icon-${m.type}`"></i>
                        <div class="text">{{m.message}}</div>
                    </NuxtLink>
                </template>
                
                <NuxtLink v-if="checkVIP && config.public.MERCHANT != '66thb'" :to="localePath('/vip')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-vip.png`)" alt="icon-vip">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-vip.svg`)" alt="icon-vip">
                    <i v-else class="text-[20px] icon-vip"></i>
                    <div class="text">{{$t("vip")}}</div>
                </NuxtLink>

                <NuxtLink :to="['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT) ? localePath('/promo-center') : localePath('/promotions')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
					<img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-promotion.svg`)" alt="icon-promotion">
                    <i v-else class="text-[20px] icon-promotion"></i>
                    <div class="text">{{$t("promotions")}}</div>
                </NuxtLink>
                <div v-if="userStore.loggedIn && !['codslot'].includes(config.public.MERCHANT)">
                    <button @click="mainStore.redeemCodeModal = true" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_ICON_TYPE == '3' && config.public.MERCHANT != 'jj8'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-redeem.png`)" alt="icon-redeem">
                        <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-redeem.svg`)" alt="icon-redeem">
                        <i v-else class="text-[20px]" :class="`icon-redeemption-code`"></i>
                        <div class="flex items-center gap-2">
                            <div class="text">{{$t("redeem_code")}}</div>
                            <div class="w-[20px] h-[20px] relative overflow-hidden">
                                <img v-if="config.public.MERCHANT == 'dis88'" class="redeem_code_hot_gif_sidebar" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
                                <img v-else class="w-[20px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                            </div>
                        </div>
                    </button>
                </div>
                <div v-if="['fastpokies', 'pokiesroad'].includes(config.public.MERCHANT)"  @click="mainStore.sidebar = false">
                    <NuxtLink v-if="!userStore.loggedIn" @click="() => !['pokiesroad'].includes(config.public.MERCHANT) ? mainStore.loginModal = true : null" :to="['pokiesroad'].includes(config.public.MERCHANT) ? localePath('/referral') : null" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
                        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-referral.svg`)" alt="icon-referral">
                        <i v-else class="text-[20px] icon-referral"></i>
                        <div class="text">{{$t("referral")}}</div>
                    </NuxtLink>
                    <NuxtLink v-else :to="localePath('/referral-user')" @click="mainStore.sidebar = false" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-referral.png`)" alt="icon-referral">
                        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-referral.svg`)" alt="icon-referral">
                        <i v-else class="text-[20px] icon-referral"></i>
                        <div class="text">{{$t("referral")}}</div>
                    </NuxtLink>
                </div>
                <div v-else>
                    <a v-if="checkAff" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`" class="mobile_sidebar_button gap-3">
                        <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
                        <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
                        <i v-else class="text-[20px] icon-affiliate"></i>
                        <div class="text">{{$t("affiliate")}}</div>
                    </a>
                </div>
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

                <div v-if="['powerlah','mr8', 'fastpokies', 'changwin9','pokiesroad','majubaji','ew8'].includes(config.public.MERCHANT)">
                    <template v-if="isIos">
                        <button @click="() =>{
                            mainStore.iosModal = true
                            mainStore.sidebar = false
                            }" type="button" class="mobile_sidebar_button gap-3">
                            <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-download.png`)" alt="icon-download">
                            <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-download.svg`)" alt="icon-download">
                            <i v-else class="text-[20px] icon-download"></i>
                            <div class="text">{{$t("app")}}</div>
                        </button>
                    </template>
                    <template v-if="isAndroid">
                        <NuxtLink @click="mainStore.sidebar = false" :to="localePath('/app')" class="mobile_sidebar_button gap-3">
                            <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[20px]" :src="$pub(`/img/icons_png/icon-download.png`)" alt="icon-download">
                            <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[20px]" :src="$pub(`/img/icons_svg/icon-download.svg`)" alt="icon-download">
                            <i v-else class="text-[20px] icon-download"></i>
                            <div class="text">{{$t("app")}}</div>
                        </NuxtLink>
                    </template>
                </div>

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
const {isMobile, isIos, isAndroid} = useDevice();
const config = useRuntimeConfig();
const dashboardStore = useDashboardStore();
const contactStore = useContactStore()
const menuStore = useMenuStore();
const { $pub } = useNuxtApp()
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

    if (menuStore.data.reward[dashboardStore.data.currency]?.side) {
        var shortcutPath = menuStore.data.reward[dashboardStore.data.currency]?.side;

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

    // FR-9413
	if (config.public.MERCHANT == 'peso2u') {
		buildMenu.push(
			{
				cat_id: "",
				message: t('rewards2u'),
				type: "reward-center",
				width: 0,
				url: 'https://p2reward.com/',
                click: navigateToRewards
			}
		);
	}

    if (dashboardStore.ready && menuStore.data?.reward[dashboardStore.data?.currency]?.top.indexOf('predictor') > -1) {
        buildMenu.push({
			cat_id: "",
			message: t("predictor"),
			type: "predictor",
			width: 0,
			url: `/football-prediction`
        })
    }
    
    return buildMenu;
})

const triggerLeaderboard = () => {
    mainStore.leaderboardModal = true;
    mainStore.sidebar = false;
}

const changeCategory = (e) => {
    mainStore.sidebar = false;
    router.push(localePath(`/${e.type}`));
}

const contactList = computed(() => {
    if (!contactStore.ready) {
        return ""
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return "";
})

const checkAff = computed(() => {
    if (['dee99','pokiesroad'].includes(config.public.MERCHANT)) {
        return false
    }
    if (config.public.AFFILIATE_URL[locale.value.split('-')[1] || '']) {
        return true
    }
    return false
})

// FR-9413
const navigateToRewards = (url) => {
	window.open(`${url}`)
}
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