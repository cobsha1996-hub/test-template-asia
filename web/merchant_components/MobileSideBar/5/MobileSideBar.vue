<template>
    <div v-if="isMobile" class="sidebar flex flex-col" :class="mainStore.sidebar ? 'toggle' : ''">
        <img class="sidebar_bg" :src="$pub('/img/sidebar_bg.svg')" alt="sidebar_bg">
        <div class="sidebar_btn_container flex-shrink-0">
            <button @click="mainStore.sidebar = !mainStore.sidebar" type="button" class="btn_sidebar_toggle">
                <svg class="btn_sidebar_toggle_icon_arrow hidden md:block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 13.544">
                    <path id="Path_91166" data-name="Path 91166" d="M13.328.669,12.884.222a.743.743,0,0,0-1.048,0L6.775,5.283,1.708.216A.743.743,0,0,0,.66.216L.217.66a.742.742,0,0,0,0,1.048L6.249,7.762A.757.757,0,0,0,6.775,8h0A.757.757,0,0,0,7.3,7.762l6.027-6.038a.748.748,0,0,0,.216-.529A.741.741,0,0,0,13.328.669Z" transform="translate(8) rotate(90)" />
                </svg>
                <svg class="btn_sidebar_toggle_icon_menu block md:hidden" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
                    <path id="Path_32869" data-name="Path 32869" d="M22,7.274,18.726,4,13,9.726,7.274,4,4,7.274,9.726,13,4,18.726,7.274,22,13,16.274,18.726,22,22,18.726,16.274,13Z" transform="translate(-4 -4)" />
                </svg>
            </button>
        </div>
        
        <div class="sidebar_scrollbar">
            <div v-if="!isInHouseMerchant" class="grid sidebar_reward_box gap-2 px-[15px]" :class="mainStore.sidebar ? 'toggle' : ''">
                <NuxtLink v-if="checkLuckySpin" :to="localePath('/lucky-spin')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_star" :src="$pub('/img/icons/star.svg')" alt="star">
                        <Lottie class="sidebar_icon hidden md:block" file="lucky_spin_icon.json" :width="mainStore.sidebar ? 30 : 40" />
                        <Lottie class="sidebar_icon block md:hidden" file="lucky_spin_icon.json" :width="40" />
                    </div>
                    <div class="text" v-html="$t('lucky_split_spin')"></div>
                </NuxtLink>
                <button v-if="!userStore.loggedIn" type="button" class="btn_sidebar_1" @click="mainStore.loginModal = true; closeSidebar()">
                    <div class="icon">
                        <img class="sidebar_star" :src="$pub('/img/icons/star.svg')" alt="star">
                        <img class="sidebar_icon w-[40px]" :src="$pub('/img/icons/daily_mission.svg')" alt="daily_mission">
                    </div>
                    <div class="text" v-html="$t('mission_split_daily')"></div>
                </button>
                <NuxtLink v-if="userStore.loggedIn" :to="localePath('/mission-diary')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_star" :src="$pub('/img/icons/star.svg')" alt="star">
                        <img class="sidebar_icon w-[40px]" :src="$pub('/img/icons/daily_mission.svg')" alt="daily_mission">
                    </div>
                    <div class="text" v-html="$t('mission_split_daily')"></div>
                </NuxtLink>
                <NuxtLink v-if="checkAngPow" :to="localePath('/angpow')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_star" :src="$pub('/img/icons/star.svg')" alt="star">
                        <img class="sidebar_icon w-[40px]" :src="$pub('/img/icons/angpao.svg')" alt="angpao">
                    </div>
                    <div class="text" v-html="$t('angpow')"></div>
                </NuxtLink>
                <NuxtLink v-if="checkPredictor" :to="localePath('/football-prediction')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_icon w-[40px]" :src="$pub('/img/icons/predictor.svg')" alt="angpao">
                    </div>
                    <div class="text" v-html="$t('predictor')"></div>
                </NuxtLink>
            </div>
            <div v-else class="grid sidebar_reward_box gap-2 px-[15px]" :class="mainStore.sidebar ? 'toggle' : ''">
                <NuxtLink v-if="isInHouseMerchant && userStore.loggedIn" :to="localePath('/reward-center')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_icon w-[40px]" :src="$pub('/img/icons/reward-center.svg')" alt="reward-center">
                    </div>
                    <div class="text">{{$t('reward_center')}}</div>
                </NuxtLink>
                <NuxtLink v-if="checkPredictor" :to="localePath('/football-prediction')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_icon w-[40px]" :src="$pub('/img/icons/predictor.svg')" alt="angpao">
                    </div>
                    <div class="text" v-html="$t('predictor')"></div>
                </NuxtLink>
            </div>

            <div v-if="dashboardStore.data?.deposit_restore == 1 || dashboardStore.data?.promo_minmax?.bal_total" class="grid-cols-2 gap-2 px-[15px] my-[10px] sidebar_promotion_btn_display">
                <button v-if="dashboardStore.data?.deposit_restore == 1" @click="restoreHandler" type="button" class="topbar_btn_4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25.923" viewBox="0 0 24 25.923">
                        <g id="money-back" transform="translate(-18.993 -0.001)">
                            <path id="Path_93633" data-name="Path 93633" d="M39.621,5.585A11.932,11.932,0,0,0,32.7,2.046l.749-.749A.759.759,0,0,0,32.379.224L30.456,2.147a.759.759,0,0,0,0,1.074l1.923,1.923A.759.759,0,0,0,33.453,4.07l-.43-.43a10.473,10.473,0,1,1-5.555.411.759.759,0,1,0-.511-1.431A12,12,0,1,0,39.621,5.585Z" transform="translate(0 0)" fill="#fff"/>
                            <path id="Path_93634" data-name="Path 93634" d="M101.884,128.68a7.8,7.8,0,1,0,7.8-7.8A7.812,7.812,0,0,0,101.884,128.68Zm8.269.676a7.606,7.606,0,0,1-2.186-1.052,2.031,2.031,0,0,1-.676-2,2.271,2.271,0,0,1,1.559-1.78l.033-.009v-.306a.759.759,0,0,1,1.519,0v.257a2.9,2.9,0,0,1,1.05.478.759.759,0,0,1-.909,1.217,1.385,1.385,0,0,0-1.254-.183.769.769,0,0,0-.5.606.553.553,0,0,0,.12.523,6.927,6.927,0,0,0,1.755.815,2.4,2.4,0,0,1,1.632,2.719,2.732,2.732,0,0,1-.841,1.552,2.61,2.61,0,0,1-1.048.591v.364a.759.759,0,0,1-1.519,0v-.289a3.239,3.239,0,0,1-1.494-.586.759.759,0,1,1,.832-1.271,1.952,1.952,0,0,0,1.417.371,1.165,1.165,0,0,0,1.156-.983A.883.883,0,0,0,110.153,129.356Z" transform="translate(-78.694 -114.756)" fill="#fff"/>
                        </g>
                    </svg>
                    <div class="text">{{$t("restore")}}</div>
                </button>
                <button v-if="dashboardStore.data?.promo_minmax?.bal_total" @click="mainStore.minMaxModal = true" type="button" class="topbar_btn_4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="19.377" height="24" viewBox="0 0 19.377 24">
                        <g id="money-bag_1_" data-name="money-bag (1)" transform="translate(-49.315)">
                            <g id="Group_39698" data-name="Group 39698" transform="translate(49.315 4.774)">
                                <g id="Group_39697" data-name="Group 39697">
                                    <path id="Path_93635" data-name="Path 93635" d="M59.017,101.846c-4.352,0-9.7,6.735-9.7,12.215a6.106,6.106,0,0,0,2.2,4.951c1.656,1.368,4.18,2.061,7.5,2.061s5.827-.7,7.48-2.077a6.17,6.17,0,0,0,2.195-4.981C68.692,108.555,63.357,101.846,59.017,101.846Zm.374,9.411c1.111.587,2.494,1.318,2.494,2.768a2.861,2.861,0,0,1-2.078,2.747v.371a.779.779,0,1,1-1.559,0v-.371a2.861,2.861,0,0,1-2.078-2.747.779.779,0,1,1,1.559,0,1.3,1.3,0,1,0,2.6,0c0-.51-.845-.957-1.663-1.389-1.111-.587-2.494-1.318-2.494-2.768a2.861,2.861,0,0,1,2.078-2.747v-.371a.779.779,0,1,1,1.559,0v.371a2.861,2.861,0,0,1,2.078,2.747.779.779,0,0,1-1.559,0,1.3,1.3,0,1,0-2.6,0C57.728,110.378,58.573,110.825,59.391,111.257Z" transform="translate(-49.315 -101.846)" fill="#fff"/>
                                </g>
                            </g>
                            <g id="Group_39700" data-name="Group 39700" transform="translate(54.341)">
                                <g id="Group_39699" data-name="Group 39699">
                                    <path id="Path_93636" data-name="Path 93636" d="M165.459.963a.78.78,0,0,0-1.017.28,1.347,1.347,0,0,1-1.1.671,1.819,1.819,0,0,1-1.521-.741,3.38,3.38,0,0,0-5.119,0,.778.778,0,0,0-.11.781,11.566,11.566,0,0,0,1.226,2.18,6.717,6.717,0,0,1,6.783,0,11.566,11.566,0,0,0,1.227-2.181A.78.78,0,0,0,165.459.963Z" transform="translate(-156.529)" fill="#fff"/>
                                </g>
                            </g>
                        </g>
                    </svg>
                    <div class="text">{{$t("min_max")}}</div>
                </button>
            </div>

            <div v-if="checkVIP" class="mt-2 px-[15px]">
                <NuxtLink v-if="!userStore.loggedIn" :to="localePath('/vip')" class="btn_sidebar_1" @click="closeSidebar">
                    <div class="icon">
                        <img class="sidebar_icon w-[35px]" :src="$pub('/img/icons/vip.svg')" alt="vip">
                    </div>
                    <div class="text">
                        <div class="text-white">{{$t('vip')}}</div>
                        <div class="sidebar_vip_desc">{{$t('sidebar_vip_desc')}}</div>
                    </div>
                </NuxtLink>
                <NuxtLink v-if="userStore.loggedIn && dashboardStore.data.vip_details" :to="localePath('/my-vip')" class="btn_sidebar_vip" :class="mainStore.sidebar ? 'toggle' : ''" @click="closeSidebar">
                    <div class="sidebar_vip_icon">
                        <img v-if="dashboardStore.data.vip_details.img" class="w-[40px]" :src="dashboardStore.data.vip_details.img" alt="vip_rank_icon">
                        <Lottie v-else :width="40" file="vip.json" />
                    </div>
                    <div class="sidebar_vip_content">
                        <div class="sidebar_vip_content_1">
                            <div>{{$t("your_vip_progress")}}</div>
                            <div class="vip_text_color_1">{{$fn(progressVIP, 2, true)}}%</div>
                        </div>
                        <div class="rounded-full bg-vip-progressbar relative w-full h-[5px] my-2 overflow-hidden">
                            <div :style="`width: ${$fn(progressVIP, 2, true)}%`" class="absolute z-10 rounded-full h-full left-0 top-0 bg-vip-progressbar-current"></div>
                        </div>
                        <div class="sidebar_vip_content_1">
                            <div>{{dashboardStore.data.vip_details.current_level}}</div>
                            <div class="vip_text_color_2">{{dashboardStore.data.vip_details.next_level}}</div>
                        </div>
                    </div>
                </NuxtLink>
            </div>

            <div class="grid grid-cols-1 gap-2 mt-2 relative">
                <div class="px-[15px] relative grid grid-cols-1 gap-2">
                    <NuxtLink :to="localePath('/')" class="btn_sidebar_2" @click="closeSidebar">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-home.png')" alt="home">
                        </div>
                        <div class="text">{{$t("home")}}</div>
                    </NuxtLink>
                    <NuxtLink v-if="sidebarPartnerMenu" :to="localePath('/partnership')" class="btn_sidebar_2" @click="closeSidebar">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-partnership.png')" alt="partnership">
                        </div>
                        <div class="text">{{$t("partnership")}}</div>
                    </NuxtLink>
                    <template v-for="m in menuList" :key="m.type">
                        <div v-if="m.isDropdown">
                            <div class="hidden md:block">
                                <NuxtLink v-if="mainStore.sidebar" :to="localePath(`${m.url}/ALL`)" class="btn_sidebar_2" @click="closeSidebar">
                                    <div class="icon">
                                        <img class="sidebar_icon w-[22px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                                    </div>
                                    <div class="text">{{m.message}}</div>
                                </NuxtLink>
                                <SideBarDropdown v-if="!mainStore.sidebar">
                                    <template v-slot:head>
                                        <button class="btn_sidebar_2">
                                            <div class="icon">
                                                <img class="sidebar_icon w-[22px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                                            </div>
                                            <div class="text">{{m.message}}</div>
                                        </button>
                                    </template>
                                    <template v-slot:body>
                                        <button type="button" class="btn_sidebar_dropdown" :class="`${m.type}-all` == mainStore.gameFilterType ? 'router-link-active' : ''" @click="filterSelected('all', m)">
                                            <div class="text">{{$t("all_games")}}</div>
                                        </button>
                                        <button type="button" class="btn_sidebar_dropdown" :class="`${m.type}-new` == mainStore.gameFilterType ? 'router-link-active' : ''" @click="filterSelected('new', m)">
                                            <div class="text">{{$t("new_games")}}</div>
                                        </button>
                                        <button type="button" class="btn_sidebar_dropdown" :class="`${m.type}-hot` == mainStore.gameFilterType ? 'router-link-active' : ''" @click="filterSelected('hot', m)">
                                            <div class="text">{{$t("hot_games")}}</div>
                                        </button>
                                    </template>
                                </SideBarDropdown>
                            </div>
                            <div class="block md:hidden">
                                <SideBarDropdown>
                                    <template v-slot:head>
                                        <button class="btn_sidebar_2">
                                            <div class="icon">
                                                <img class="sidebar_icon w-[22px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                                            </div>
                                            <div class="text">{{m.message}}</div>
                                        </button>
                                    </template>
                                    <template v-slot:body>
                                        <button type="button" class="btn_sidebar_dropdown" :class="`${m.type}-all` == mainStore.gameFilterType ? 'router-link-active' : ''" @click="filterSelected('all', m)">
                                            <div class="text">{{$t("all_games")}}</div>
                                        </button>
                                        <button type="button" class="btn_sidebar_dropdown" :class="`${m.type}-new` == mainStore.gameFilterType ? 'router-link-active' : ''" @click="filterSelected('new', m)">
                                            <div class="text">{{$t("new_games")}}</div>
                                        </button>
                                        <button type="button" class="btn_sidebar_dropdown" :class="`${m.type}-hot` == mainStore.gameFilterType ? 'router-link-active' : ''" @click="filterSelected('hot', m)">
                                            <div class="text">{{$t("hot_games")}}</div>
                                        </button>
                                    </template>
                                </SideBarDropdown>
                            </div>
                        </div>
                        <NuxtLink v-else :to="localePath(`${m.url}/ALL`)" class="btn_sidebar_2" @click="closeSidebar">
                            <div class="icon">
                                <img class="sidebar_icon w-[22px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                            </div>
                            <div class="text">{{m.message}}</div>
                        </NuxtLink>
                    </template>
                    <div class="sidebar_line"></div>
                    <NuxtLink :to="localePath('/promotions')" class="btn_sidebar_2" @click="closeSidebar">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-promotion.png')" alt="promotion">
                        </div>
                        <div class="text">{{$t("promotions")}}</div>
                    </NuxtLink>
                    <NuxtLink :to="localePath('/contact-us')" class="btn_sidebar_2" @click="closeSidebar">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons/contact_us.svg')" alt="contact_us">
                        </div>
                        <div class="text">{{$t("contact_us")}}</div>
                    </NuxtLink>
                    <NuxtLink v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1" :to="localePath('/blog')" class="btn_sidebar_2" @click="closeSidebar">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-blog.png')" alt="icon-blog">
                        </div>
                        <div class="text">{{$t("blog")}}</div>
                    </NuxtLink>
                    <a v-if="config.public.AFFILIATE_URL[locale.split('-')[1] || '']" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`" target="_blank" class="btn_sidebar_2">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-affiliate.png')" alt="affiliate">
                        </div>
                        <div class="text">{{$t("affiliate")}}</div>
                    </a>
                    <button v-if="dashboardStore.data && (!isMobile || (isAndroid && config.public.DOWNLOAD_URL_ANDROID[locale.split('-')[1]]) || (isIos && config.public.DOWNLOAD_URL_IOS[locale.split('-')[1]]))" type="button" class="btn_sidebar_2" @click="openAppModal">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-download.png')" alt="icon-download">
                        </div>
                        <div class="text">{{$t("download")}}</div>
                    </button>
                    <button v-if="dashboardStore.data && isIos && !config.public.DOWNLOAD_URL_IOS[locale.split('-')[1]]" type="button" class="btn_sidebar_2" @click="openIosModal">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="$pub('/img/icons_png/icon-download.png')" alt="icon-download">
                        </div>
                        <div class="text">{{$t("download")}}</div>
                    </button>
                    <a v-if="contactList?.community_line_url" :href="`${contactList.community_line_url}`" target="_blank" class="btn_sidebar_2 sidebar_telegram_icon_after_login">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="`${config.public.STATIC_ROOT}img/icons/line.svg`" alt="line">
                        </div>
                        <div class="text">{{$t("line")}}</div>
                    </a>  
                    <a v-if="contactList?.community_whatsapp_url" :href="`${contactList.community_whatsapp_url}`" target="_blank" class="btn_sidebar_2 sidebar_telegram_icon_after_login">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="`${config.public.STATIC_ROOT}img/icons/whatsapp.svg`" alt="whatsapp">
                        </div>
                        <div class="text">{{$t("whatsapp")}}</div>
                    </a>  
                    <a v-if="contactList?.community_tele_url" :href="`${contactList.community_tele_url}`" target="_blank" class="btn_sidebar_2 sidebar_telegram_icon_after_login">
                        <div class="icon">
                            <img class="sidebar_icon w-[22px]" :src="`${config.public.STATIC_ROOT}img/icons/telegram.svg`" alt="telegram">
                        </div>
                        <div class="text">{{$t("telegram")}}</div>
                    </a>
                </div>
            </div>
        </div>
        <SideBarDropdownLanguage></SideBarDropdownLanguage>

    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore();
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const userStore = useUserStore();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const { isMobile, isIos, isAndroid } = useDevice();
const { $api, $toast } = useNuxtApp();


const providerStore = useProviderStore()

const partnershipStore = usePartnershipStore();
const sidebarPartnerMenu = computed(() => {
    if (partnershipStore.ready && dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && partnershipStore.settings && partnershipStore.settings[dashboardStore?.data?.currency] && partnershipStore.settings[dashboardStore?.data?.currency].display_sidebarmenu) {
        return partnershipStore.settings[dashboardStore?.data?.currency].display_sidebarmenu
    } else {
        return false;
    }
})

const checkLuckySpin = ref(false);
const checkVIP = ref(false);
const checkLeaderBoard = ref(false);
const checkAngPow = ref(false);
const checkPredictor = ref(false)

const menuList = computed(() => {
    if (!menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return []
    }

    if (dashboardStore.data.rewards_display) {
        if (dashboardStore.data.rewards_display.angpow.display_icon == "on") {
            checkAngPow.value = true;
        }
        if (dashboardStore.data.rewards_display.lucky_wheel.display_icon == "on") {
            checkLuckySpin.value = true;
        }
        if (dashboardStore.data.rewards_display.tournament.display_icon == "on") {
            checkLeaderBoard.value = true;
        }
    }

    if (dashboardStore.ready && menuStore.data?.reward[dashboardStore.data?.currency]?.top.indexOf('predictor') > -1) {
        checkPredictor.value = true
    }

    if (dashboardStore.data.vip_display_setting && dashboardStore.data.vip_display_setting.display_integration_menu == "1") {
        checkVIP.value = true;
    } else {
        checkVIP.value = false;
    }

    var buildMenu = [];

    if (menuStore.data.game_category[locale.value]) {
        Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
            if (m.type == 'sport' || m.type == 'live' || m.type == 'slot' || m.type == 'fish' || m.type == 'lottery') {
                buildMenu.push({
                    cat_id: m.cat_id,
                    message: t(`category_${m.type}`),
                    type: m.type,
                    width: 0,
                    url: `/${m.type}`,
                    isDropdown: true,
                });
            } else {
                buildMenu.push({
                    cat_id: m.cat_id,
                    message: t(`category_${m.type}`),
                    type: m.type,
                    width: 0,
                    url: `/${m.type}`,
                    isDropdown: false,
                });
            }
        })
    }
    return buildMenu;
})


const progressVIP = ref(0);
const runProgressVIP = async (e) => {
    var currentPointValue = parseFloat(dashboardStore.data.vip_details.current_point).toFixed(2);
    var nextLevelPointValue = parseFloat(dashboardStore.data.vip_details.next_level_point).toFixed(2);
    var currentDepositValue = dashboardStore.data.vip_details.current_deposit;
    var nextLevelDepositValue = dashboardStore.data.vip_details.next_level_deposit;
    var currentComparePointValue = await compareVipProgressValue(currentPointValue, nextLevelPointValue);
    var currentCompareDepositValue = await compareVipProgressValue(currentDepositValue, nextLevelDepositValue);
    var currentCombinedValue = currentComparePointValue + currentCompareDepositValue;
    var totalCombinedValue = Number(nextLevelPointValue) + Number(nextLevelDepositValue);
    if (totalCombinedValue == 0) {
        progressVIP.value = 0;
    } else {
        progressVIP.value = `${(((currentCombinedValue) / (totalCombinedValue)) * 100 ) > 100 ? "100" : (Math.trunc((currentCombinedValue / totalCombinedValue) * 100 ))}`;
    }
    
}

const compareVipProgressValue = async (current, next) => {
    if(Number(current) > Number(next)) {
        return Number(next);
    } else {
        return Number(current);
    }
}

const getVIPData = computed(() => {
    if (!dashboardStore.ready || !dashboardStore.data.vip_details) {
        return false
    }
    return true
})

watch(() => getVIPData.value, (v) => {
    if (v) {
        runProgressVIP();
    }
}, {
    immediate: true
})


const closeSidebar = (e) => {
    mainStore.gameFilterType = "";
    if (window.innerWidth < 768) {
        mainStore.sidebar = false;
    }
}

const openAppModal = (e) => {
    if (window.innerWidth < 768) {
        mainStore.sidebar = false;
    }
    mainStore.appDownload = true;
}

const openIosModal = (e) => {
    if (window.innerWidth < 768) {
        mainStore.sidebar = false;
    }
    mainStore.iosModal = true;
}

const router = useRouter();

const filterSelected = (filter, data) => {
    mainStore.gameFilterType = `${data.type}-${filter}`;
    router.push(localePath(`${data.url}/ALL`));
    if (window.innerWidth < 768) {
        mainStore.sidebar = false;
    }
}

const applying = ref(false);
const restoreHandler = async (e) => {
    if (applying.value) return;
    applying.value = true;
    const res = await $api('promotion/restore-promotion', {})
    if (!res.status) {
        $toast(res.status, res.msg);
        return
    }
    mainStore.restoreStatusModal = true;
    applying.value = false;
    dashboardStore.init(true)
}

const contactStore = useContactStore()
const contactList = computed(() => {
    if (!contactStore.ready) {
        return ""
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return "";
})

const startSoonURL = ref("");
const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data.currency) {
        return dashboardStore.data.currency
    }
    return "";
})
watch(() => getDashboardCurrency.value, () => {
    if (getDashboardCurrency.value == "PHP") {
        startSoonURL.value = "?bt-path=/basketball/usa/nba-1669819088278523904";
    } else if (getDashboardCurrency.value == "THB") {
        startSoonURL.value = "?bt-path=/soccer/england/premier-league-1669818860469096448";
    }
})

const isInHouseMerchant = computed(() => {
    if(['22win'].includes(config.public.MERCHANT)) {
        return true 
    } else if (!['production'].includes(config.public.ENV)) {
        return true
    }
    return false
})

</script>
