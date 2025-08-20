<template>
    <div class="sidebar_container" :class="mainStore.sidebar ? 'active' : ''">
        <div @click="mainStore.sidebar = !mainStore.sidebar" class="mobile_sidebar_bg"
            :class="mainStore.sidebar ? 'block' : 'hidden'"></div>
        <div v-if="menuList.length > 0" class="sidebar_menu">
            <div class="sidepanel-header-bg p-[10px] bg-[var(--sidepanel-header-bg)] relative mb-5">
                <div class="flex items-center justify-between pr-6" :class="{'pr-10':!['dbo88'].includes(config.public.MERCHANT)}">
                    <div class="flex gap-2">
                        <div class="sidebar-auth auth-logo-set relative">
                            <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                            <NuxtLink v-else :to="localePath('/')" @click="mainStore.sidebar = false" class="auth-logo"></NuxtLink>
                        </div>
                        <div class="flex justify-center gap-1 items-center" v-if="['dbo88'].includes(config.public.MERCHANT)">
                            <div class="flex items-center gap-1" v-if="contactList && contactList.community_tele_url && contactList.community_whatsapp_url">
                                <button type="button" class="promotion_box_btn" @click="mainStore.communityModal = true">
                                    <img class="" :src="`${config.public.STATIC_ROOT}img/icons/communication.svg`" alt="telegram" />
                                </button>
                            </div>
                            <NuxtLink :to="localePath('/promotions')" @click="mainStore.sidebar = false"
                                class="promotion_box_btn promo rounded-[5px] flex items-center justify-center">
                                <svg class="promotion_box_btn_icon" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 16 16">
                                    <path
                                        d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z" />
                                </svg>
                            </NuxtLink>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <NuxtLink :to="localePath('/')" @click="mainStore.sidebar = false" class="sidebar_button home">
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px] mr-2"
                                :src="$pub(`/img/icons_png/icon-home.png`)" alt="icon-home">
                            <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px] mr-2"
                                :src="$pub(`/img/icons_svg/icon-home.svg`)" alt="icon-home">
                            <i v-else class="text-[15px] icon-home mr-2"></i>
                            <div class="text">{{ $t("home") }}</div>
                        </NuxtLink>
                    </div>
                </div>
                <button type="button" class="close_btn btn-size-32" @click="mainStore.sidebar = false">
                    <img src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>


            <div class="grid mb-2 items-center gap-2" :class="hasPredictor ? 'grid-cols-2' : 'grid-cols-1'">
                <div class="w-full bg_refer">
                    <NuxtLink :to="localePath('/referral')" @click="mainStore.sidebar = false"
                        class="sidebar_button gap-5">
                        <img class="header_icon_referral_light" :src="$pub('/img/icons/icon-referral-light.png')"
                            alt="header_icon_referral_light" />
                        <img class="w-[20px]" :src="$pub('/img/icons/icon-referral.svg')" alt="header_icon_referral" />
                        <div class="text !text-white" v-if="['dbo88'].includes(config.public.MERCHANT)">
                            {{ $t("referral_and_earn") }}</div>
                        <div class="text !text-white" v-else>{{ config.public.MERCHANT === 'aw8' ? $t("refer_and_earn_2") : $t("refer_and_earn") }}</div>
                    </NuxtLink>
                </div>
                <div v-if="hasPredictor" class="w-full h-full bg_predictor flex items-center">
                    <NuxtLink :to="localePath('/football-prediction')" @click="mainStore.sidebar = false"
                        class="sidebar_button gap-5">
                        <img class="w-[24px]" :src="`${config.public.STATIC_ROOT}img/icons/quick_predictor.png`"
                            alt="predictor" />
                        <div class="text !text-white">{{ $t("predictor") }}</div>
                    </NuxtLink>
                </div>
            </div>
            <div class="bg-affiliate relative mb-2" v-if="config.public.MERCHANT == 'dbo88'">
                <a :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`"
                    class="sidebar_button gap-5">
                    <img class="w-[15px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
                    <div class="text !text-white">{{ $t("affiliate_text") }}</div>
                </a>
            </div>
            <div class="grid mb-2 items-center gap-2"
                :class="`${checkRewardStatus > 1 ? 'grid-cols-2' : 'grid-cols-1'}`">
                <div v-if="checkLuckySpin" class="w-full bg_lucky_spin">
                    <NuxtLink :to="localePath('/lucky-spin')" @click="mainStore.sidebar = false" class="sidebar_button">
                        <div class="w-[20px] mr-5">
                            <Lottie file="lucky_spin_icon.json" :width="20" />
                        </div>
                        <div class="text !text-white">{{ config.public.MERCHANT === 'aw8' ? $t("lucky_spin_2") : $t("lucky_spin") }}</div>
                    </NuxtLink>
                </div>
                <div v-if="userStore.loggedIn" class="w-full bg_mission">
                    <NuxtLink :to="localePath('/mission-diary')" @click="mainStore.sidebar = false"
                        class="sidebar_button gap-5">
                        <img class="w-[20px]" :src="$pub('/img/icons/icon-mission.png')" alt="header_icon_mission" />
                        <div class="text !text-white">{{ $t("mission_diary") }}</div>
                    </NuxtLink>
                </div>
                <div v-if="checkAngPow" class="w-full bg_angpow">
                    <NuxtLink :to="localePath('/angpow')" @click="mainStore.sidebar = false"
                        class="sidebar_button gap-5">
                        <img class="w-[20px]" :src="$pub('/img/icons/icon-angpow.png')" :alt="`header_icon_angpow`" />
                        <div class="text !text-white">{{ $t("angpow") }}</div>
                    </NuxtLink>
                </div>
                <div v-if="checkLeaderBoard" class="w-full bg_leaderboard">
                    <button @click="triggerLeaderboard" class="sidebar_button gap-5">
                        <img class="w-[20px]" :src="$pub('/img/icons/icon-leaderboard.png')"
                            :alt="`header_icon_leaderboard`" />
                        <div class="text !text-white">{{ $t("leaderboard") }}</div>
                    </button>
                </div>
            </div>

            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink v-if="sidebarPartnerMenu"
                    :to="localePath('/partnership')" @click="mainStore.sidebar = false" class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-partnership.png`)" alt="icon-partnership">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-partnership.svg`)" alt="icon-partnership">
                    <i v-else class="text-[15px] icon-partnership"></i>
                    <div class="text capitalize">{{ $t("partnership") }}</div>
                </NuxtLink>
                <NuxtLink v-if="checkVIP" :to="localePath('/vip')" @click="mainStore.sidebar = false"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-vip.png`)" alt="icon-vip">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-vip.svg`)" alt="icon-vip">
                    <i v-else class="text-[15px] icon-vip"></i>
                    <div class="text uppercase">{{ $t("vip") }}</div>
                </NuxtLink>
                <NuxtLink :to="['ew8'].includes(config.public.MERCHANT) ? localePath('/promo-center') : localePath('/promotions')" @click="mainStore.sidebar = false"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-h5_menu_promotion.png`)" alt="icon-promotion">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-h5_menu_promotion.svg`)" alt="icon-promotion">
                    <i v-else class="text-[15px] icon-promotion"></i>
                    <div class="text">{{ config.public.MERCHANT === 'aw8' ? $t("promotion_2") : $t("promotions")}}</div>
                </NuxtLink>
                <div v-if="userStore.loggedIn">
                    <button @click="mainStore.redeemCodeModal = true" class="sidebar_button gap-5">
                        <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                            :src="$pub(`/img/icons_png/icon-redeem.png`)" alt="icon-redeem">
                        <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                            :src="$pub(`/img/icons_svg/icon-redeem.svg`)" alt="icon-redeem">
                        <i v-else class="text-[15px]" :class="`icon-redeemption-code`"></i>
                        <div class="flex items-center gap-2">
                            <div class="text">{{ config.public.MERCHANT === 'aw8' ? $t("redeem_code_2") : $t("redeem_code") }}</div>
                            <div class="w-[15px] h-[15px] relative overflow-hidden">
                                <img v-if="config.public.MERCHANT == 'dis88'" class="redeem_code_hot_gif_sidebar" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
                                <img v-else class="w-[20px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                            </div>
                        </div>
                    </button>
                </div>
                <a v-if="checkJackpot" target="_blank" href="https://www.jolibet.io/millionaireclub/"
                    class="sidebar_button gap-5">
                    <i class="text-[15px] icon-jackpot"></i>
                    <div class="text">{{ $t('millionaire_club') }}</div>
                    <div class="w-[15px] h-[15px] relative overflow-hidden">
                        <img class="w-[20px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                    </div>
                </a>
            </div>

            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-2 mt-2">
                <template v-for="m in menuList" :key="m.type">
                    <NuxtLink :to="localePath(m.url)" @click="mainStore.sidebar = false" class="sidebar_button gap-5">
                        <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                            :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                        <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                            :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
                        <i v-else class="text-[15px]" :class="`icon-${m.type}`"></i>
                        <div class="text">{{ m.message }}</div>
                    </NuxtLink>
                </template>
            </div>

            <div v-if="displayDownload" class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink :to="localePath('/app')" @click="mainStore.sidebar = false;" class="sidebar_button gap-5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="25.001" viewBox="0 0 25 25.001">
                        <g id="icon" transform="translate(-8.524 -4)">
                            <g id="Group_40490" data-name="Group 40490">
                                <path id="Path_93913" data-name="Path 93913"
                                    d="M27.213,23.2a.446.446,0,0,0-.446.446v3.571a.894.894,0,0,1-.893.893H14.311a.894.894,0,0,1-.893-.893V5.786a.894.894,0,0,1,.893-.893h2.335l.345,1.034a.446.446,0,0,0,.423.305h5.357a.446.446,0,0,0,.423-.305l.345-1.034h2.335a.894.894,0,0,1,.893.893V9.357a.446.446,0,1,0,.893,0V5.786A1.788,1.788,0,0,0,25.873,4H14.311a1.788,1.788,0,0,0-1.786,1.786V27.214A1.788,1.788,0,0,0,14.311,29H25.873a1.788,1.788,0,0,0,1.786-1.786V23.643a.446.446,0,0,0-.446-.446ZM22.6,4.893l-.149.446H17.735l-.149-.446Z"
                                    fill="#fafafa" />
                                <path id="Path_93914" data-name="Path 93914"
                                    d="M24.922,54a.446.446,0,1,0,0,.893h3.571a.446.446,0,1,0,0-.893Z"
                                    transform="translate(-6.615 -27.678)" fill="#fafafa" />
                                <path id="Path_93915" data-name="Path 93915"
                                    d="M30.96,20.339A1.341,1.341,0,0,0,29.621,19H26.814a1.341,1.341,0,0,0-1.339,1.339v2.806a1.341,1.341,0,0,0,1.339,1.339h2.806a1.341,1.341,0,0,0,1.339-1.339Zm-.893,2.806a.447.447,0,0,1-.446.446H26.814a.447.447,0,0,1-.446-.446V20.339a.447.447,0,0,1,.446-.446h2.806a.447.447,0,0,1,.446.446Z"
                                    transform="translate(-7.169 -8.303)" fill="#fafafa" />
                                <path id="Path_93916" data-name="Path 93916"
                                    d="M43.335,19H40.528a1.341,1.341,0,0,0-1.339,1.339v2.806a1.341,1.341,0,0,0,1.339,1.339h2.806a1.341,1.341,0,0,0,1.339-1.339V20.339A1.341,1.341,0,0,0,43.335,19Zm.446,4.145a.447.447,0,0,1-.446.446H40.528a.447.447,0,0,1-.446-.446V20.339a.447.447,0,0,1,.446-.446h2.806a.447.447,0,0,1,.446.446Z"
                                    transform="translate(-14.761 -8.303)" fill="#fafafa" />
                                <path id="Path_93917" data-name="Path 93917"
                                    d="M30.96,36.86V34.054a1.341,1.341,0,0,0-1.339-1.339H26.814a1.341,1.341,0,0,0-1.339,1.339V36.86A1.341,1.341,0,0,0,26.814,38.2h2.806A1.341,1.341,0,0,0,30.96,36.86Zm-4.592,0V34.054a.447.447,0,0,1,.446-.446h2.806a.447.447,0,0,1,.446.446V36.86a.447.447,0,0,1-.446.446H26.814A.447.447,0,0,1,26.368,36.86Z"
                                    transform="translate(-7.169 -15.895)" fill="#fafafa" />
                                <path id="Path_93918" data-name="Path 93918"
                                    d="M43.335,32.714H40.528a1.341,1.341,0,0,0-1.339,1.339V36.86A1.341,1.341,0,0,0,40.528,38.2h2.806a1.341,1.341,0,0,0,1.339-1.339V34.054A1.341,1.341,0,0,0,43.335,32.714Zm.446,4.145a.447.447,0,0,1-.446.446H40.528a.447.447,0,0,1-.446-.446V34.054a.447.447,0,0,1,.446-.446h2.806a.447.447,0,0,1,.446.446Z"
                                    transform="translate(-14.761 -15.895)" fill="#fafafa" />
                            </g>
                            <path id="path3966" d="M0-682.665H25v25H0Z" transform="translate(8.524 686.666)"
                                fill="none" />
                        </g>
                    </svg>
                    <div class="text">{{ config.public.MERCHANT == 'jolibet' ? $t('download') : $t("app") }}</div>
                </NuxtLink>
            </div>
            <div v-if="['ime88'].includes(config.public.MERCHANT)" class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink :to="localePath('/app')" @click="mainStore.sidebar = false"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[15px]" :src="$pub(`/img/icons_png/icon-download.png`)" alt="icon-download">
                    <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[15px]" :src="$pub(`/img/icons_svg/icon-download.svg`)" alt="icon-download">
                    <i v-else class="text-[15px] icon-download"></i>
                    <div class="text">{{ $t("app") }}</div>
                </NuxtLink>
            </div>
            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]"
                v-if="checkAff && config.public.MERCHANT != 'dee99' && config.public.MERCHANT != 'dbo88'">
                <a :href="`${affLink}`"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
                    <i v-else class="text-[15px] icon-affiliate"></i>
                    <div class="text" v-if="['dbo88'].includes(config.public.MERCHANT)">{{ $t("affiliate_text") }}</div>
                    <div class="text" v-else-if="config.public.MERCHANT === 'aw8'">{{ $t("affiliate_text_2") }}</div>
                    <div class="text" v-else>{{ $t("affiliate") }}</div>
                </a>
            </div>
            <div v-if="['nepal'].includes(config.public.MERCHANT)" class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <button type="button" @click="navigateToLite" class="sidebar_button gap-5 w-full">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-lite-web.png`)" alt="icon-lite-web">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-lite-web.svg`)" alt="icon-lite-web">
                    <i v-else class="text-[15px] icon-lite-web"></i>
                    <div class="text">{{ $t("lite_web") }}</div>
                </button>
            </div>
            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink :to="localePath('/about-us')" @click="mainStore.sidebar = false;"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-info-center_sidemenu.png`)" alt="icon-info-center">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-info-center_sidemenu.svg`)" alt="icon-info-center">
                    <i v-else class="text-[15px] icon-info-center-sidemenu"></i>
                    <div class="text">{{ $t("info_center") }}</div>
                </NuxtLink>
            </div>
            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink :to="localePath('/contact-us')" @click="mainStore.sidebar = false;"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-contact-us_sidemenu.png`)" alt="icon-contact-us">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-contact-us_sidemenu.svg`)" alt="icon-contact-us">
                    <i v-else class="text-[15px] icon-contact-us-sidemenu"></i>
                    <div class="text">{{ $t("contact_us") }}</div>
                </NuxtLink>
            </div>

            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink
                    v-if="config.public.MERCHANT != 'dis88' && dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1"
                    :to="localePath('/blog')" @click="mainStore.sidebar = false;" class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-blog.png`)" alt="icon-blog">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-blog.svg`)" alt="icon-blog">
                    <i v-else class="text-[15px] icon-blog"></i>
                    <div class="text">{{ $t("blog") }}</div>
                </NuxtLink>
                <a v-else-if="config.public.MERCHANT == 'dis88'" href="https://www.dis88.vip/"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-blog.png`)" alt="icon-blog">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-blog.svg`)" alt="icon-blog">
                    <i v-else class="text-[15px] icon-blog"></i>
                    <div class="text">{{ $t("blog") }}</div>
                </a>
            </div>
            <div v-if="['ew8','nex8v2'].includes(config.public.MERCHANT)" class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink :to="localePath('/app')" @click="mainStore.sidebar = false"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_SIDE_ICON_TYPE == '3'" class="w-[15px]" :src="$pub(`/img/icons_png/icon-download.png`)" alt="icon-download">
                    <img v-else-if="config.public.MENU_SIDE_ICON_TYPE == '2'" class="w-[15px]" :src="$pub(`/img/icons_svg/icon-download.svg`)" alt="icon-download">
                    <i v-else class="text-[15px] icon-download"></i>
                    <div class="text">{{ $t("app") }}</div>
                </NuxtLink>
            </div>
            <div class="bg-[var(--sidepanel-btn-bg)] relative mb-[1px]">
                <NuxtLink v-if="!['aw8','jw8','wic11','papua','siam345','siam369'].includes(config.public.MERCHANT)" :to="localePath('/language')" @click="mainStore.sidebar = false;"
                    class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-language_sidemenu.png`)" alt="icon-language">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-language_sidemenu.svg`)" alt="icon-language">
                    <i v-else class="text-[15px] icon-language-sidemenu"></i>
                    <div class="text">{{ $t("language") }}</div>
                </NuxtLink>
                <button v-else @click="mainStore.sidebar = false, mainStore.languageModal = true" type="button" class="w-full sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-language_sidemenu.png`)" alt="icon-language">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-language_sidemenu.svg`)" alt="icon-language">
                    <i v-else class="text-[15px] icon-language-sidemenu"></i>
                    <div class="text">{{ $t("language") }}</div>
                </button>
            </div>
            <div v-if="userStore.loggedIn" class="bg-[var(--sidepanel-btn-bg)] relative mt-2">
                <button @click="logout(); mainStore.sidebar = false;" class="sidebar_button gap-5">
                    <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[15px]"
                        :src="$pub(`/img/icons_png/icon-Logout.png`)" alt="icon-logout">
                    <img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[15px]"
                        :src="$pub(`/img/icons_svg/icon-Logout.svg`)" alt="icon-logout">
                    <i v-else class="text-[15px] icon-logout"></i>
                    <div class="text">{{ $t("logout") }}</div>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const router = useRouter();
const userStore = useUserStore()
const localePath = useLocalePath();
const { t, locale, locales } = useI18n();
const { $categoryName } = useNuxtApp()
const contactStore = useContactStore()
const config = useRuntimeConfig();
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore();
const { isMobile , isIos, isAndroid} = useDevice()
const seoStore = useSeoStore()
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

const BASE_URLS = {
    production: 'https://lite.w108.com',
    staging: 'https://lite-nepal.ibstest.site',
}

const userdetails = ref({
    username: '',
    password: '',
});

const getLocalUser = () => {
    const route = useRoute();
    
    const base = config.public.ENV === 'production' ? BASE_URLS.production : BASE_URLS.staging;
    const local = localStorage.getItem('user-auto-login');
    if (local) {
        const parsed = useNuxtApp().$safeJsonParse(local);
        if (userdetails.value.username === '' && userdetails.value.password === '') {
            userdetails.value = parsed;
        }
    }

    let urlParams = new URLSearchParams(route.query);
    if (userdetails.value.username && userdetails.value.password) {
        urlParams.set('usr', userdetails.value.username);
        urlParams.set('pw', userdetails.value.password);
    }

    return `${base}${route.path}${ urlParams.size > 0 ? '?'+urlParams.toString() : ''  }`;
}

const navigateToLite = () => {
    const page = getLocalUser();
    userStore.logout();
    window.location.href = page;
}

const logout = () => {
    userStore.logout(localePath('/'))
}

const checkLuckySpin = ref(false);
const checkVIP = ref(false);
const checkLeaderBoard = ref(false);
const checkAngPow = ref(false);
const checkJackpot = ref(false);

const mainStore = useMainStore()
const menuList = computed(() => {
    if (!menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return []
    }

    if (menuStore.data.reward && menuStore.data.reward[dashboardStore.data.currency] && menuStore.data.reward[dashboardStore.data.currency].top) {
        var shortcutPath = menuStore.data.reward[dashboardStore.data.currency].top;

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

    if (config.public.MERCHANT == 'jolibet') {
        checkJackpot.value = true;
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

const checkRewardStatus = computed(() => {
    var getActiveNumber = 0;
    if (checkLuckySpin.value) {
        getActiveNumber = getActiveNumber + 1;
    }
    if (userStore.loggedIn) {
        getActiveNumber = getActiveNumber + 1;
    }
    if (checkAngPow.value) {
        getActiveNumber = getActiveNumber + 1;
    }
    if (checkLeaderBoard.value) {
        getActiveNumber = getActiveNumber + 1;
    }
    return getActiveNumber;
})

const hasPredictor = computed(() => {
    return menuStore.data?.reward[dashboardStore.data.currency].top.indexOf('predictor') > -1
})

const triggerLeaderboard = () => {
    mainStore.leaderboardModal = true;
    mainStore.sidebar = false;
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

const affLink = computed(() => {
    if (locale.value) {
        var checkAff = config.public.AFFILIATE_URL[locale.value.split('-')[1] || ''];
        if (seoStore.domain.includes('66mkt.me')) {
            checkAff = "https://aff.66mkt.me/"
        }
        if (seoStore.domain.includes('66mkt.pro')) {
            checkAff = "https://aff.66mkt.pro/"
        }
        if (seoStore.domain.includes('66mkt.xyz')) {
            checkAff = "https://aff.66mkt.xyz/"
        }
        if (seoStore.domain.includes('66mkt.lol')) {
            checkAff = "https://aff.66mkt.lol/"
        }
        if (seoStore.domain.includes('66thb.net')) {
            checkAff = "https://aff.66thb.net/"
        }        
        if (seoStore.domain.includes('5codgame.com')) {
            checkAff = "https://aff.5codgame.com/"
        }
        //AW8 Merchant
        if (seoStore.domain.includes('aw8sgdplay1.com') && (locale.value.split('-')[1] == 'sg')) {
            checkAff = "https://aff.aw8sgdplay1.com/"
        }
        if (seoStore.domain.includes('aw8myplay1.com') && (locale.value.split('-')[1] == 'my')) {
            checkAff = "https://aff.aw8myplay1.com/"
        }
        return `${checkAff}${locale.value}`
    }
    return '';
})

const displayDownload = computed(() => {
    if (config.public.MERCHANT == 'jolibet') {
        return true;
    }
    if (config.public.MERCHANT == 'khalti88') {
        return true;
    }
    return false;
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
    width: 100%;
    background-color: var(--sidepanel-bg);
    height: 100%;
    overflow: auto;
    position: fixed;
    top: 0;
    left: 0;
    transform: translateX(-100%);
    transition: all 0.3s;
    padding: 20px 10px 20px 10px;
}

.active .sidebar_menu {
    transform: translateX(0%);
}

.close_btn {
    width: 20px;
    height: 20px;
    position: absolute;
    top: 18px;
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

.bg_lucky_spin {
    background: rgb(34, 84, 110);
    background: linear-gradient(90deg, rgba(34, 84, 110, 1) 40%, rgba(34, 84, 110, 0) 100%);
    border-radius: 5px;
}

.bg_mission {
    background: rgb(37, 67, 122);
    background: linear-gradient(90deg, rgba(37, 67, 122, 1) 40%, rgba(37, 67, 122, 0) 100%);
    border-radius: 5px;
}

.bg_angpow {
    background: rgb(111, 35, 35);
    background: linear-gradient(90deg, rgba(111, 35, 35, 1) 40%, rgba(111, 35, 35, 0) 100%);
    border-radius: 5px;
}

.bg_leaderboard {
    background: rgb(110, 34, 105);
    background: linear-gradient(90deg, rgba(110, 34, 105, 1) 40%, rgba(110, 34, 105, 0) 100%);
    border-radius: 5px;
}

.bg_refer {
    background: rgb(71, 36, 23);
    background: linear-gradient(90deg, rgba(71, 36, 23, 1) 40%, rgba(71, 36, 23, 0) 100%);
    border-radius: 5px;
}

.bg-affiliate {
    background: #009006;
    background: linear-gradient(90deg, #009006 40%, rgba(71, 36, 23, 0) 100%);
    border-radius: 5px;
}

.bg_predictor {
    background: rgb(32, 41, 216);
    background: linear-gradient(90deg, rgba(32, 41, 216, 1) 40%, rgba(71, 36, 23, 0) 100%);
    border-radius: 5px;
}

.header_icon_referral_light {
    width: 60px;
    position: absolute;
    top: 50%;
    left: -12px;
    transform: translateY(-50%);
}
</style>