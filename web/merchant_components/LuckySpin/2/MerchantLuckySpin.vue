<template>
    <div v-if="allowAccess" class="overflow-auto flex flex-col">
        <div v-if="isMobile"
            class="w-full sticky top-0 left-0 z-50 min-h-[55px] uppercase text-lg flex items-center justify-center header-back-container-mob" :class="Champ191Prod ? 'env-stage-champ191': ''">
            <button @click="goBack()" class="header_back_btn btn-size-32">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                    <path class="icon-svg-close" fill-rule="evenodd"
                        d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
                </svg>
            </button>
            {{ $t("lucky_spin") }}
        </div>

        <div class="flex flex-col" :style="{ height: `calc(var(--window-height) - ${isMobile ? '50px' : '0px'})` }">
            <div class="section01">
                <div class="animation_bg">
                    <img class="bg_candy" src="~/assets/img/lucky/bg_candy.png">
                    <img class="bg_balloon" src="~/assets/img/lucky/bg_balloon.png">
                </div>
                <div class="lucky_spin_container">
               

                    <!-- FPT-1837 start -->

                    <div class="flex justify-between items-center relative">
                        <div v-if="!isMobile" class="mt-4">
                            <div  class="text-white">
                                <NuxtLink :to="Champ191Prod ? localePath('/reward-center') : localePath('/')" class="flex gap-2 text-white"> <svg class="mt-1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="18" height="18" viewBox="0 0 256 256" xml:space="preserve">
                                <defs>
                                </defs>
                                <g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: #fff; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
                                    <path d="M 65.75 90 c 0.896 0 1.792 -0.342 2.475 -1.025 c 1.367 -1.366 1.367 -3.583 0 -4.949 L 29.2 45 L 68.225 5.975 c 1.367 -1.367 1.367 -3.583 0 -4.95 c -1.367 -1.366 -3.583 -1.366 -4.95 0 l -41.5 41.5 c -1.367 1.366 -1.367 3.583 0 4.949 l 41.5 41.5 C 63.958 89.658 64.854 90 65.75 90 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: #fff; fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
                                </g>
                                </svg>
                           <span>{{ $t('back') }}</span></NuxtLink>   
                            </div>
                        </div>
                        <div class="relative">
                            <div class="mt-4 overflow-x-auto">
                                <div
                                    class="flex space-x-2 bg-[#48044B] rounded-md flex-nowrap md:flex-wrap justify-start md:justify-center min-w-max">
                                    <button v-for="(tab, id) in tabs" :key="id" @click="changeTab(id)"
                                        class="px-3 py-3 md:px-5 md:py-3 rounded-md text-white transition-all whitespace-nowrap snap-start"
                                        :class="activeTab === id ? 'bg-[#FFBD00] !text-black' : ''">
                                        {{ tab }}
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div></div>
                    </div>
                    <div v-if="loading" class="items-center justify-center flex mt-[-30px]">
                        <div class="w-[50%] h-[50px] skeleton">

                        </div>
                    </div>
                    <div class="flex flex-wrap items-center justify-center overflow-hidden pt-[20px]">
                        <div v-if="luckyWheelPrizeList.length > 0" class="wheel_left">
                            <div v-for="l in luckyWheelPrizeList" :key="l.id"
                                class="relative flex items-center w-[300px] h-[65px] px-[20px] mt-[20px]">
                                <img class="frame" src="~/assets/img/lucky/frame.png" alt="lucky_frame">
                                <div
                                    class="min-w-[40px] w-[40px] h-[40px] relative flex items-center justify-center font-black lucky-prize-container text-xl mr-3">
                                    <img class="rank_icon"
                                        :src="`${config.public.STATIC_ROOT}img/lucky/rank_${l.sequence < 4 ? l.sequence : 4}.png`">
                                    <div class="relative">{{ l.sequence }}</div>
                                </div>
                                <img v-if="l.image_path" class="w-[40px] mr-3 relative" :src="l.image_path">
                                <div class="font-medium text-base lucky-prize-prize-text relative">{{ l.prize }}</div>
                            </div>
                        </div>
                        <div v-else class="wheel_left">
                            <div v-for="l in 6" :key="l"
                                class="relative flex items-center w-[300px] h-[65px] px-[20px] mt-[20px]">
                                <img class="frame" src="~/assets/img/lucky/frame.png" alt="lucky_frame">
                                <div class="w-full h-[40px] skeleton"></div>
                            </div>
                        </div>
                        <div class="wheel_wrapper">
                            <div class="wheel_wrapper_aspect_ratio"></div>
                            <div class="wheel_wrapper_box">
                                <div class="wheel_wrapper_box_aspect_ratio"></div>
                                <div class="wheel_date">{{ $fds(new Date()) }}</div>
                                <div class="wheel_frame" :key="wheelRefreshKey">
                                    <div v-if="luckyWheelPrizeList.length > 0" class="wheel_container"
                                        ref="wheelContainer">
                                        <div v-for="(l, index) in luckyWheelPrizeList" :key="l.id"
                                            class="lucky_spin_box"
                                            :style="calculatePie(luckyWheelPrizeList.length, index)">
                                            <div class="lucky_spin_box_triangle"
                                                :style="calculateTriangle(luckyWheelPrizeList.length)">
                                                <img v-if="l.wheel_display == '1' && l.wheel_image_path"
                                                    class="lucky_prize_img" :src="l.wheel_image_path" alt="lucky_prize">
                                                <div class="wheel_product"
                                                    :class="l.wheel_display == '1' && l.wheel_image_path ? 'isImage' : ''">
                                                    {{ l.prize }}</div>
                                                <div class="wheel_num">{{ l.sequence }}</div>
                                            </div>
                                        </div>
                                        <div v-for="(l, index) in luckyWheelPrizeList" :key="l.id"
                                            class="lucky_spin_divider"
                                            :style="calculateDevider(luckyWheelPrizeList.length, index)">
                                            <div class="divider_box"></div>
                                        </div>
                                    </div>
                                    <div v-else class="wheel_container_load">
                                        <div v-for="(l, index) in 6" :key="l.id" class="lucky_spin_box"
                                            :style="calculatePie(6, index)">
                                            <div class="lucky_spin_box_triangle">
                                                <div class="wheel_product skeleton h-[21px]"></div>
                                                <div class="wheel_num">{{ l }}</div>
                                            </div>
                                        </div>
                                        <div v-for="(l, index) in 6" :key="l.id" class="lucky_spin_divider"
                                            :style="calculateDevider(6, index)">
                                            <div class="divider_box"></div>
                                        </div>
                                    </div>
                                    <img class="w-full relative" src="~/assets/img/lucky/wheel_frame.png">
                                </div>
                                <div class="coin_effect">
                                    <div class="aspect_ratio_box"></div>
                                    <img class="coin_1" src="~/assets/img/lucky/coin_1.png">
                                    <img class="coin_2" src="~/assets/img/lucky/coin_2.png">
                                    <img class="coin_3" src="~/assets/img/lucky/coin_3.png">
                                    <img class="coin_4" src="~/assets/img/lucky/coin_4.png">
                                    <img class="coin_5" src="~/assets/img/lucky/coin_5.png">
                                    <img class="coin_6" src="~/assets/img/lucky/coin_6.png">
                                </div>
                                <div class="wheel_count_frame">
                                    <div class="wheel_point_box"><span class="wheel_point_text_1">{{
                                            luckyWheelSpinPoints }}</span> <span class="wheel_point_text_2">{{
                                            $t("wheel_point") }}</span></div>
                                    <img src="~/assets/img/lucky/wheel_count_frame.png">
                                    <div class="text">{{ luckyWheelSpinCount }} {{ $t("spins") }}</div>
                                </div>
                                <button @click="startGame" type="button" class="start_button"
                                    :class="rotating || luckyWheelPrizeList.length < 1 ? 'gray' : ''">
                                    <img class="start_button_icon" src="~/assets/img/lucky/start_button.png">
                                    <div class="start_button_logo"></div>
                                    <div class="start_button_glow"></div>
                                </button>
                            </div>
                        </div>
                        <div class="wheel_right">
                            <img class="w-full" src="~/assets/img/lucky/frame_2.png">
                            <div class="winner_box" :class="banners.length > 0 ? 'has_banner' : ''">
                                <div class="lucky_banner_box">
                                    <div v-if="!bannerLoaded" class="skeleton w-full mb-5">
                                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    </div>
                                    <div v-if="bannerLoaded && banners.length > 0"
                                        class="relative overflow-hidden mb-5">
                                        <CardSlider :cards="banners" v-model="slide"
                                            :config="{ maxDegree: 0, cardDistance: 0, maxScale: 0 }"
                                            classes="lucky_spin" :aspectStyle="3.2">
                                            <template #default={card}>
                                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden"
                                                    :class="card.link ? 'cursor-pointer' : ''">
                                                    <div class="slider_placeholder"
                                                        style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                                    <img class="pointer-events-none w-full absolute top-0 left-0"
                                                        :key="card.id" :src="card.img" :alt="`banner_${card.id}`" />
                                                </div>
                                            </template>
                                        </CardSlider>
                                    </div>
                                </div>
                                <div
                                    class="winner_box_wrapper grid grid-cols-2 mx-auto bg-[rgba(201,141,255,0.2)] rounded-[50px]">
                                    <button @click="changeWinnerTab(1)" type="button" class="winner_tab_btn"
                                        :class="winner_tab == 1 ? 'active' : ''">
                                        <img class="w-full" src="~/assets/img/lucky/winner_tab_bg.png">
                                        <div class="winner_tab_text">{{ $t("winners_list") }}</div>
                                    </button>
                                    <button @click="changeWinnerTab(2)" type="button" class="winner_tab_btn"
                                        :class="winner_tab == 2 ? 'active' : ''">
                                        <img class="w-full" src="~/assets/img/lucky/winner_tab_bg.png">
                                        <div class="winner_tab_text">{{ $t("winning_record") }}</div>
                                    </button>
                                </div>

                                <div v-if="winner_list.length > 0">
                                    <div class="winner_box_list overflow-hidden relative"
                                        :class="banners.length > 0 ? 'has_banner' : ''">
                                        <div class="ranking_container" :class="{ 'below': winner_list_loop.length < 9 }"
                                            ref="rankingcontainer">
                                            <div v-for="(w, index) in winner_list_loop" :key="index"
                                                class="ranking_box">
                                                <div class="winner-box-date">{{ w.date }}</div>
                                                <div>
                                                    <div class="winner-box-username-text text-right">{{ w.username }}</div>
                                                    <div class="winner-box-prize-text text-right">
                                                        {{ w.prize }}&nbsp;{{ w.prize_type == 'activity_point' ?
                                                            $t('lucky_spin_points') : w.prize_type == 'actual_prize' ? '' :
                                                                w.prize_type }}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else>
                                    <div class="winner_box_list overflow-hidden relative"
                                        :class="banners.length > 0 ? 'has_banner' : ''">
                                        <div class="text-center mt-[20px] text-sm no-record-text">{{ $t("no_record") }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="section02">
                <div class="lucky_spin_container">
                    <div class="relative flex justify-center items-center">
                        <img class="w-[450px]" src="~/assets/img/lucky/lucky_label.png">
                        <div class="lucky_label">{{ $t("terms_and_conditions") }}</div>
                    </div>
                    <div class="lucky_desc_box">
                        <div class="html-content-wrapper" v-html="text"></div>
                    </div>
                    <div class="mt-10 md:mt-20">
                        <FooterSEO />
                    </div>
                </div>
            </div>
        </div>

        <FullScreenOverlay :show="statusPop" :maxWidth="300">
            <div class="status_box" :class="`status_${status_type}`">
                <div v-if="status_type !== 6" class="status_label">
                    <img v-if="status_type == 5" src="~/assets/img/lucky/status_label_dark.png">
                    <img v-else src="~/assets/img/lucky/status_label.png">

                    <div class="text">
                        <span v-if="FRTicket8022 && (status_type == 5 || status_type == 0)">{{ $t("apologize") }}</span>
                        <span v-else-if="status_type == 5 || status_type == 0">{{ $t("sorry") }}</span>
                        <span v-else>{{ $t("congratulations") }}</span>
                    </div>
                </div>
                <div class="status_face_box">
                    <img class="status_face"
                        :src="`${config.public.STATIC_ROOT}img/lucky/status_face_${status_type}.png`">
                </div>
                <div v-if="status_type == 0" class="uppercase font-black text-base status-light-text text-center">{{ wheel_msg }}</div>
                <div v-if="status_type > 0 && status_type < 5" class="text-xs status-white-text text-center">{{ $t("you_have_won") }}</div>
                <div v-if="status_type == 1" class="uppercase font-black text-base status-light-text text-center">iPhone 14 pro max</div>
                <div v-if="status_type == 2" class="uppercase font-black text-base status-light-text text-center">10 Activity Points</div>
                <div v-if="status_type == 3" class="uppercase font-black text-base status-light-text text-center">10 Points</div>
                <div v-if="status_type == 4" class="uppercase font-black text-base status-light-text text-center">{{ wheel_msg }}</div>
                <div v-if="status_type == 5" class="uppercase font-black text-base status-white-text text-center">{{ wheel_msg }}</div>
                <div v-if="status_type == 6" >
                    <div class="font-black text-base status-white-text text-center">
                        {{wheel_msg}}
                    </div>
                    <div class="font-black text-base status-white-text text-center my-3">
                        {{wheel_msg2}}
                    </div>
                </div>
                <div v-if="status_type == 6">
                    <div>
                        <NuxtLink :to="localePath('/deposit')" @click="ctaToastStore.handleClose()" type="button" class="flex">
                            <div class="status_button">
                                <img class="absolute !w-[20px] -right-1 -top-2" src="~/assets/img/lucky/luckyspin_deposit.png" />
                                <img src="~/assets/img/lucky/status_button.png" />
                                <div class="text">{{$t("deposit")}}</div>
                            </div>
                        </NuxtLink>
                    </div>
                    <button @click="statusPop = false" type="button" class="status_button -top-2">
                        <div class="text">{{$t("close")}}</div>
                    </button>
                </div>
                <button v-else @click="statusPop = false" type="button" class="status_button">
                    <img src="~/assets/img/lucky/status_button.png">
                    <div class="text">{{ $t("okay") }}</div>
                </button>
            </div>
        </FullScreenOverlay>

    </div>
</template>

<script setup>
import { getText } from 'assets/js/cache';
const { isMobile } = useDevice();
const { locale, locales } = useI18n();
const config = useRuntimeConfig();
const localePath = useLocalePath()
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const router = useRouter()
const userStore = useUserStore()
const loading = ref(true)
const tabs = ref([]);

const changeTab = (tab) => {
    activeTab.value = tab;
};

const mainStore = useMainStore()
const { $api, $toast } = useNuxtApp();

const goBack = () => {
    if (window.history.state.back) {
        router.replace(window.history.state.back)
        return
    } else {
        router.replace(localePath('/'))
    }
}

const luckyWheelPrizeList = ref([]); // Store prizes for active tab
const wheel_data = ref(null);
const winner_list = ref([]);
const winner_list_loop = ref([]);
const luckyWheelSpinCount = ref(0);
const allowedSpin = ref(false)
const luckyWheelSpinPoints = ref(0);
const event_id = ref("");
const allData = ref({}); // Store all tab-wise prizes
const activeTab = ref('');
const winner_list_display_count = ref(8);
const FRTicket8022 = !['production'].includes(config.public.ENV) && ['changwin9'].includes(config.public.MERCHANT)
const getLuckyWheel = async () => {
    const res = await $api('lucky-wheel/get-lucky-wheel-data', {});
    if (res.status == false) {
        $toast(res.status, res.msg);
        return;
    }

    loading.value = false;

    // Store all activities with prizes & winners
    allData.value = Object.values(res.data);

    // Store tab names based on activity_name
    tabs.value = allData.value.map(activity => activity.activity_name);

    if (tabs.value.length > 0) {
        
        const firstAllowedTabIndex = allData.value.findIndex(activity => activity.allow_spin == 1); // required because what if 1st data allow_spin is 0 ?

        if (firstAllowedTabIndex === -1) {
            $toast(false, 'Not Available for lucky spin ');
            return;
        }

        activeTab.value = firstAllowedTabIndex; // Set active only if that particluar data allow_spin is 1

        const firstEventId = Object.keys(res.data)[firstAllowedTabIndex]; // Get the event ID of the allowed tab
        const activeActivity = res.data[firstEventId]; // Fetch the data for the allowed tab

        if (activeActivity) {
            event_id.value = firstEventId;
            luckyWheelPrizeList.value = activeActivity.prize || [];
            winner_list.value = activeActivity.winning_record || [];
            updateWinnerList();
            luckyWheelSpinCount.value = activeActivity.ticket || 0;
            luckyWheelSpinPoints.value = activeActivity.activity_point || 0;
            allowedSpin.value = activeActivity.allow_spin == 1 ? true : false;
        }
    }

    wheel_data.value = res.data;
};


const updateWinnerList = () => {
    winner_list_loop.value = [];
    winner_loop_count.value = 1;

    if (winner_list.value.length > winner_list_display_count.value) {
        rebuildRankList();
    } else {
        winner_list_loop.value = winner_list.value;
    }
};


watch(activeTab, (newTab, oldTab) => {
    if (!allData.value || allData.value.length === 0) return;

    const activeActivity = allData.value[newTab];
    if (!activeActivity) return;

    const isAllowed = activeActivity.allow_spin == 1;
    if (!isAllowed) {
        $toast(false, 'Not Available for lucky spin');
        activeTab.value = oldTab; 
        return;
    }

    // Extract event_id from the prize list
    const eventIds = activeActivity.prize?.map(p => p.event_id) || []; // Pick the event for the corresponding prize
    event_id.value = eventIds.length > 0 ? eventIds[0] : null; 
    luckyWheelPrizeList.value = activeActivity.prize || [];
    luckyWheelSpinCount.value = activeActivity.ticket || 0;
    luckyWheelSpinPoints.value = activeActivity.activity_point || 0;
    allowedSpin.value = isAllowed;
    changeWinnerTab(winner_tab.value); // Change the winner list
});




const winner_loop_count = ref(1);
const rankingcontainer = ref();
const timeoutFunction = ref(null);
const timeoutRebuildArray = ref(null);
const rebuildRankList = (e) => {
    if (winner_loop_count.value == 1) {
        if (winner_list.value.length <= winner_list_display_count.value) {
            return;
        }
        winner_list_loop.value.push(winner_list.value[winner_list.value.length - 1]);
        for (var i = 0; i < winner_list.value.length; i++) {
            if (i < (winner_list_display_count.value + 1)) {
                winner_list_loop.value.push(winner_list.value[i]);
            }
        }
        winner_loop_count.value++;
    } else {
        var rebuildArray = [];
        for (var i = 0; i < winner_list.value.length; i++) {
            if (i >= (winner_loop_count.value - 2) && i <= (winner_loop_count.value + (winner_list_display_count.value - 1))) {
                rebuildArray.push(winner_list.value[i]);
            }
        }
        if (winner_loop_count.value + (winner_list_display_count.value - 1) >= winner_list.value.length) {
            var minusCount = (winner_loop_count.value + winner_list_display_count.value) - winner_list.value.length;
            for (var i = 0; i < minusCount; i++) {
                rebuildArray.push(winner_list.value[i]);
            }
        }
        rankingcontainer.value.classList.add('move');
        timeoutRebuildArray.value = setTimeout(() => {
            winner_list_loop.value = [];
            winner_list_loop.value = rebuildArray;
            rankingcontainer.value.classList.remove('move');
            if (winner_loop_count.value > winner_list.value.length) {
                winner_loop_count.value = 2;
            } else {
                winner_loop_count.value++;
            }
        }, 1000);
    }
    timeoutFunction.value = setTimeout(() => {
        rebuildRankList();
    }, 2000);
}

const winner_tab = ref(1);
const changeWinnerTab = (e) => {
    winner_tab.value = e;
    clearTimeout(timeoutFunction.value);
    clearTimeout(timeoutRebuildArray.value);

    if (!wheel_data.value || !event_id.value) return;

    const activeActivity = wheel_data.value[event_id.value]; // Get data for active tab
    if (!activeActivity) return;

    winner_list.value = []; // Reset winner list

    if (e === 2) {
        // Set `winning_record` if available
        winner_list.value = activeActivity.winning_record || [];
    } else {
        // Set `winning_list` if available
        winner_list.value = activeActivity.winning_list || [];
    }

    // Reset loop
    winner_list_loop.value = [];
    winner_loop_count.value = 1;

    // Start rebuilding the list if necessary
    if (winner_list.value.length > winner_list_display_count.value) {
        rebuildRankList();
    } else {
        winner_list_loop.value = winner_list.value;
    }
};



const bannerLoaded = ref(false);
const slide = ref(0);
const banners = ref([]);
const getLuckyWheelBanner = async () => {
    bannerLoaded.value = false;
    const res = await $api('lucky-wheel/get-lucky-wheel-banner', {});
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    bannerLoaded.value = true;
    banners.value = res.data;
    if (res.data.length > 0) {
        winner_list_display_count.value = 7;
    }
    winner_loop_count.value = 1;
}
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

onMounted(() => {
    getLuckyWheelBanner();
    getLuckyWheel();
})

onBeforeUnmount(() => {
    clearTimeout(timeoutFunction.value);
    clearTimeout(timeoutRebuildArray.value);
})

watch(() => userStore.loggedIn, (isTrue) => {
    if (isTrue) {
        getLuckyWheelBanner();
        getLuckyWheel();
    }
})


const calculatePie = (e, index) => {
    return {
        transform: `translate(-50%, -50%) rotate(${(360 / e) * index}deg)`,
        width: `calc(${(360 / e)}% - 25px)`
    }
}

const calculateTriangle = (e) => {
    if (e < 3) {
        return {
            'clip-path': `unset`,
        }
    } else {
        return {
            'clip-path': `polygon(50% 100%, 100% ${((360 / e) + 6) / 10}%, 100% 0, 0 0, 0 ${((360 / e) + 6) / 10}%)`,
        }
    }
}

const calculateDevider = (e, index) => {
    return {
        transform: `translate(-50%, -50%) rotate(${(360 / e) * index + ((360 / e) / 2)}deg)`,
    }
}

const statusPop = ref(false);

const status_type = ref(1);
const wheel_msg = ref("");
const wheel_msg2 = ref("");

const ctaToastStore = useCtaToastStore();
const wheelContainer = ref();
const rotating = ref(false);
const wheelRefreshKey = ref(1);

const startGame = async (e) => {
    if (!userStore.loggedIn) {
        mainStore.loginModal = true;
        return;
    }

    if (rotating.value) return;

    rotating.value = true;

    const res = await $api('lucky-wheel/play-lucky-wheel', {
        currency: userStore.data.currency,
        member_group: userStore.data.member_group,
        username: userStore.data.username,
        id: event_id.value,
    });

    if (!res.status) {
        if (res.data && res.data.label) {
            if(res.data.modal_type == 'Per Transaction'){ modal_type =
                ctaToastStore.showToast(res.data.label, res.data.value_deposit, res.data.value_transaction)
            }else if(res.data.modal_type == 'Insufficient Ticket'){
                wheel_msg.value = res.data.label;
                wheel_msg2.value = res.data.value;
                status_type.value = 6;
                statusPop.value = true;
                rotating.value = false;
            }else {
                ctaToastStore.showToast(res.data.label, res.data.type, res.data.value)
            }
            rotating.value = false;
            return
        } 

        wheel_msg.value = res.msg;
        status_type.value = 5;
        statusPop.value = true;
        rotating.value = false;
        return;
    }

    if (res.data.draw_point) {
        luckyWheelSpinPoints.value -= Number(res.data.draw_point);
    }
    luckyWheelSpinCount.value--;

    const prize = res.data.sequence;
    const eachItemDeg = 360 / luckyWheelPrizeList.value.length;
    const selectedPrize = (prize - 1) * eachItemDeg;

    // Wait for DOM updates before modifying the element
    await nextTick();

    if (!wheelContainer.value) {
        await new Promise((resolve) => setTimeout(resolve, 100)); // Small delay before retrying
    }

    if (wheelContainer.value) {
        wheelContainer.value.style.transform = `translate(-50%, -50%) rotate(${3600 - selectedPrize}deg)`;
    } else {
        rotating.value = false;
        return;
    }

    setTimeout(() => {
        wheelRefreshKey.value++;
        rotating.value = false;
        wheel_msg.value = res.data.prize;
        status_type.value = res.data.win_lose === 'lose' ? 0 : 4;
        statusPop.value = true;

        clearTimeout(timeoutFunction.value);
        clearTimeout(timeoutRebuildArray.value);
        winner_list.value = [];
        getLuckyWheel();
    }, 6000);
};


const text = ref('')
onMounted(async () => {
    try {
        const res = await getText(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'development' ? 'staging' : config.public.ENV}/${locale.value}/lucky_wheel_tnc.html`, `lucky_wheel_tnc_${locale.value}`);
        if (res.status) {
            text.value = res.data
        }
    }
    catch (err) {
        console.log(err)
    }
})

const defaultCurrency = ref("");
watchEffect(() => {
    if (menuStore.ready && dashboardStore.ready && dashboardStore.data.currency) {
        defaultCurrency.value = dashboardStore.data.currency;
        nextTick(() => {
            checkAccess()
        })
    }
}, {
    flush: 'post'
})


const allowAccess = ref(false);
const checkAccess = () => {
    if (menuStore.data.reward[defaultCurrency.value] && menuStore.data.reward[defaultCurrency.value].side.includes("lucky_wheel")) {
        allowAccess.value = true;
    } else {
        router.replace(localePath('/'))
    }
}

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

</script>

<style scoped>
.lucky_spin_menu {
    display: flex;
    align-items: center;
    justify-content: center;
}

.section01 {
    background-image: url("~/assets/img/lucky/bg.png");
    background-size: cover;
    background-position: bottom;
    background-repeat: no-repeat;
    position: relative;
}

.animation_bg {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    overflow: hidden;
}

.bg_candy {
    height: 80%;
    position: absolute;
    left: 40%;
    top: 10%;
    transform: translateX(-50%) rotate(0deg);
    animation: candybg 10s infinite ease-in-out;
}

@keyframes candybg {
    0% {
        transform: translateX(-50%) rotate(0deg);
    }

    50% {
        transform: translateX(-50%) rotate(15deg);
    }

    100% {
        transform: translateX(-50%) rotate(0deg);
    }
}


.bg_balloon {
    height: 80%;
    position: absolute;
    right: 50%;
    top: 10%;
    transform: translateX(50%) rotate(-15deg);
    animation: balloonbg 15s infinite ease-in-out;
}

@keyframes balloonbg {
    0% {
        transform: translateX(50%) rotate(-15deg);
    }

    50% {
        transform: translateX(50%) rotate(0deg);
    }

    100% {
        transform: translateX(50%) rotate(-15deg);
    }
}

.header_btn {
    font-weight: 500;
    font-size: 20px;
    color: #fff;
    padding: 10px 0px;
    margin-right: 40px;
    position: relative;
}

.header_btn:after {
    content: "";
    width: 100%;
    height: 2px;
    background-color: #FFD81A;
    border-radius: 5px;
    transition: all 0.3s;
    position: absolute;
    left: 50%;
    bottom: 0px;
    transform: translateX(-50%);
    opacity: 0;
}

.isDesktop .header_btn:hover:after {
    opacity: 1;
}

.header_btn:last-child {
    margin-right: 0px;
}

.frame {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.rank_icon {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.winner_box {
    width: 100%;
    position: absolute;
    top: 170px;
    left: 50%;
    transform: translateX(-50%);
}

.winner_box.has_banner {
    top: 160px;
}

.winner_box_wrapper {
    width: 250px;
}

.winner_box_list {
    width: 60%;
    margin: 0 auto;
    margin-top: 20px;
    height: 475px;
}

.winner_box_list.has_banner {
    height: 406px;
}

.winner_tab_btn {
    position: relative;
    padding: 8px;
}

@media (max-width: 768px) {
    .winner_tab_btn {
        padding: 4px;
    }
}

.winner_tab_btn img {
    opacity: 0;
    transition: all 0.3s;
    position: absolute;
    top: 0px;
    right: 0px;
    height: 100%;
}

.winner_tab_btn.active img {
    opacity: 1;
}

.winner_tab_text {
    font-weight: 500;
    font-size: 15px;
    color: #fff;
    width: 100%;
    text-align: center;
    position: relative;
}

body.tl .winner_tab_text {
    font-size: 10px;
}

.wheel_left {
    width: 300px;
    position: relative;
}

.wheel_right {
    width: 400px;
    position: relative;
}

.wheel_wrapper {
    max-width: 660px;
    width: calc(100% - 800px);
    margin-left: 20px;
    position: relative;
}

.wheel_wrapper .wheel_wrapper_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.wheel_wrapper_box {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.wheel_date {
    font-weight: 500;
    font-size: 170%;
    color: #FFF1A2;
    text-align: center;
    position: absolute;
    top: 7%;
    left: 50%;
    transform: translateX(-50%);
}

.wheel_frame {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    overflow: hidden;
}

.wheel_container {
    width: 85%;
    height: 85%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    background: rgb(255, 255, 255);
    background: radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 212, 0, 1) 100%);
    border-radius: 100%;
    overflow: hidden;
    transition: all 5s;
    transition-timing-function: cubic-bezier(.13, .85, .4, 1);
}

.wheel_container_load {
    width: 85%;
    height: 85%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    background: rgb(255, 255, 255);
    background: radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 212, 0, 1) 100%);
    border-radius: 100%;
    overflow: hidden;
}

.wheel_product {
    font-weight: 700;
    font-size: 70%;
    width: 50%;
    text-align: center;
    position: absolute;
    color: #fff;
    top: 25%;
    left: 50%;
    transform: translateX(-50%);
}

.wheel_product.isImage {
    top: 41%;
}

.wheel_num {
    font-weight: 900;
    font-size: 35px;
    color: #fff;
    text-shadow: -2px -2px 0 #E41C97, 2px -2px 0 #E41C97, -2px 2px 0 #E41C97, 2px 2px 0 #E41C97;
    position: absolute;
    bottom: 8%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 35px;
}

.img-spin-word {
    width: 26px;
    margin-bottom: 4rem;
}

.coin_effect {
    width: 100%;
    position: relative;
}

.coin_effect .aspect_ratio_box {
    width: 100%;
    padding-top: 100%;
}

.coin_1 {
    position: absolute;
    animation: coin1 4s infinite ease-in-out;
    width: 10%;
    top: 5%;
    left: 10%;
}

@keyframes coin1 {
    0% {
        width: 0%;
        top: 30%;
        left: 35%;
        opacity: 0;
    }

    60% {
        opacity: 1;
    }

    80% {
        opacity: 0;
    }

    100% {
        width: 10%;
        top: 5%;
        left: 10%;
        opacity: 0;
    }
}

.coin_2 {
    position: absolute;
    animation: coin2 3s infinite ease-in-out;
    width: 15%;
    top: 26%;
    left: 0%;
}

@keyframes coin2 {
    0% {
        width: 0%;
        top: 40%;
        left: 30%;
        opacity: 0;
    }

    60% {
        opacity: 1;
    }

    80% {
        opacity: 0;
    }

    100% {
        width: 15%;
        top: 26%;
        left: 0%;
        opacity: 0;
    }
}

.coin_3 {
    position: absolute;
    animation: coin3 5s infinite linear;
    width: 35%;
    top: 60%;
    left: 5%;
}

@keyframes coin3 {
    0% {
        width: 0%;
        top: 65%;
        left: 40%;
        opacity: 0;
    }

    60% {
        opacity: 1;
    }

    80% {
        opacity: 0;
    }

    100% {
        width: 35%;
        top: 60%;
        left: 5%;
        opacity: 0;
    }
}

.coin_4 {
    position: absolute;
    animation: coin4 3s infinite linear;
    width: 20%;
    top: 15%;
    right: 0%;
}

@keyframes coin4 {
    0% {
        width: 0%;
        top: 40%;
        right: 35%;
        opacity: 0;
    }

    60% {
        opacity: 1;
    }

    80% {
        opacity: 0;
    }

    100% {
        width: 20%;
        top: 15%;
        right: 0%;
        opacity: 0;
    }
}

.coin_5 {
    position: absolute;
    animation: coin5 4s infinite linear;
    width: 15%;
    top: 50%;
    right: 0%;
}

@keyframes coin5 {
    0% {
        width: 0%;
        top: 50%;
        right: 35%;
        opacity: 0;
    }

    60% {
        opacity: 1;
    }

    80% {
        opacity: 0;
    }

    100% {
        width: 15%;
        top: 50%;
        right: 0%;
        opacity: 0;
    }
}

.coin_6 {
    position: absolute;
    animation: coin6 3s infinite linear;
    width: 15%;
    top: 75%;
    right: 15%;
}

@keyframes coin6 {
    0% {
        width: 0%;
        top: 60%;
        right: 40%;
        opacity: 0;
    }

    60% {
        opacity: 1;
    }

    80% {
        opacity: 0;
    }

    100% {
        width: 15%;
        top: 75%;
        right: 15%;
        opacity: 0;
    }
}

.wheel_count_frame {
    width: 20%;
    position: absolute;
    top: 10%;
    right: 10%;
}

.wheel_count_frame img {
    width: 100%;
}

.wheel_count_frame .text {
    font-weight: 700;
    font-style: italic;
    font-size: 20px;
    color: #FF3B15;
    text-shadow: 0px 0px 5px #F3C519;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    text-align: center;
    white-space: nowrap;
}

.bu .wheel_count_frame .text {
    font-size: 10px;
}

.bn .wheel_count_frame .text {
    font-size: 15px;
    top: 60%;
}

.start_button {
    width: 15%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    cursor: pointer;
}

.start_button_icon {
    width: 100%;
    height: 100%;
    position: relative;
}

.start_button::before {
    content: "";
    box-shadow: 0px 0px 30px 20px rgba(61, 31, 173, 0.5);
    -webkit-box-shadow: 0px 0px 30px 20px rgba(61, 31, 173, 0.5);
    -moz-box-shadow: 0px 0px 30px 20px rgba(61, 31, 173, 0.5);
    border-radius: 100%;
    animation: glowshadow 2s infinite ease-in-out;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
}

@keyframes glowshadow {
    0% {
        opacity: 0;
    }

    50% {
        opacity: 1;
    }

    100% {
        opacity: 0;
    }
}

.start_button_glow {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 100%;
    overflow: hidden;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.start_button_glow::before {
    content: "";
    width: 200%;
    height: 15%;
    background-color: #fff;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-100%, -50%) rotate(-45deg);
    filter: blur(5px);
    opacity: 0.8;
    animation: moveglow 3s infinite ease-in-out;
}

@keyframes moveglow {
    0% {
        transform: translate(-100%, -50%) rotate(-45deg);
    }

    100% {
        transform: translate(0%, -50%) rotate(-45deg);
    }
}

.start_button.gray {
    filter: grayscale(1);
    cursor: unset;
}

.lucky_label {
    font-weight: 700;
    font-size: 25px;
    color: #fff;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.lucky_desc_box {
    margin: -50px auto 0px auto;
    width: 70%;
    padding: 80px 30px;
    background: rgb(44, 5, 69);
    background: linear-gradient(0deg, rgba(44, 5, 69, 1) 0%, rgba(93, 13, 121, 1) 100%);
    border-radius: 10px;
    box-shadow: 0px 0px 10px 0px rgba(255, 255, 255, 0.5) inset;
    -webkit-box-shadow: 0px 0px 10px 0px rgba(255, 255, 255, 0.5) inset;
    -moz-box-shadow: 0px 0px 10px 0px rgba(255, 255, 255, 0.5) inset;
}

.lucky_desc_box :deep(ol),
.lucky_desc_box :deep(ul),
.lucky_desc_box :deep(menu) {
    list-style: revert;
    margin: revert;
    padding: revert;
}

.section02 {
    padding-top: 100px;
    padding-bottom: 50px;
    background: rgb(28, 2, 40);
    background: linear-gradient(0deg, rgba(28, 2, 40, 1) 0%, rgba(52, 0, 82, 1) 100%);
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: auto;
}

.lucky_spin_container {
    margin: 0 auto;
    width: 100%;
    padding: 0px 50px;
    max-width: 1920px;
}

.ranking_container {
    width: 100%;
    position: absolute;
    left: 0;
    bottom: -58px;
    transform: translateY(0);
}

.ranking_container.below {
    bottom: unset;
    top: 0;
}

.ranking_container.move {
    transition: all 0.5s;
    transform: translateY(-58px);
}

.ranking_box {
    width: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    font-size: 16px;
    margin: 10px 0px;
}


@media (max-width: 1800px) {
    .wheel_wrapper {
        width: calc(100% - 720px);
    }
}

@media (max-width: 1400px) {
    .wheel_num {
        margin-bottom: 25px;
    }
}

@media (max-width: 1300px) {
    .wheel_left {
        order: 1;
    }

    .wheel_right {
        order: 2;
    }

    .wheel_wrapper {
        width: 100%;
        order: 3;
        margin-left: 0px;
    }

    .lucky_desc_box {
        width: 100%;
    }

    .bg_candy {
        width: 100%;
        height: auto;
        top: unset;
        bottom: 0;
    }

    .bg_balloon {
        width: 100%;
        height: auto;
        top: unset;
        bottom: 0;
    }

}

@media (max-width: 850px) {
    .wheel_wrapper_box {
        margin-top: 0;
    }

    .lucky_spin_container {
        padding: 0px 20px;
    }

    .header_btn {
        font-size: 14px;
        margin-right: 10px;
    }

    .product-name {
        width: 70px;
        font-size: 10px;
    }

    .wheel_num {
        font-size: 40px;
        text-shadow: -1px -1px 0 #E41C97, 1px -1px 0 #E41C97, -1px 1px 0 #E41C97, 1px 1px 0 #E41C97;
    }

    .wheel_wrapper {
        width: 100%;
        order: 1;
    }

    .wheel_wrapper .wheel_wrapper_aspect_ratio {
        width: 100%;
        padding-top: 100%;
    }

    .wheel_wrapper_box {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100%;
        transform: translate(-50%, -50%);
    }

    .wheel_wrapper_box .wheel_wrapper_box_aspect_ratio {
        width: 100%;
        padding-top: 100%;
    }

    .wheel_left {
        width: 300px;
        margin: 50px auto 0px auto;
        order: 2;
    }

    .wheel_right {
        margin: 0 auto;
        order: 3;
        overflow: hidden;
    }

    .bg_candy {
        width: 100%;
        height: auto;
        top: 10%;
        bottom: unset;
    }

    .bg_balloon {
        width: 100%;
        height: auto;
        top: 10%;
        bottom: unset;
    }

    .coin_effect {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
}

@media (max-width: 600px) {
    .wheel_wrapper {
        margin-top: 50px;
        overflow: unset;
    }

    .wheel_date {
        top: -13%;
        font-size: 6vw;
    }

    .wheel_product {
        font-size: 2vw;
    }

    .wheel_num {
        font-size: 5vw;
        margin-bottom: 20%;
    }

    .winner_box {
        top: 150px;
    }

    .winner_tab_text {
        font-size: 12px;
    }

    body.tl .winner_tab_text {
        font-size: 10px;
        line-height: 10px;
    }

    .section02 {
        padding: 50px 0px 50px 0px;
    }

    .lucky_label {
        font-size: 16px;
    }

    .wheel_count_frame {
        width: 30%;
        top: 10px;
        right: 10px;
    }

    .wheel_count_frame .text {
        font-size: 14px;
    }

    .bu .wheel_count_frame .text {
        font-size: 10px;
    }

    .bn .wheel_count_frame .text {
        font-size: 10px;
    }

    .wheel_num {
        margin-bottom: 20px;
    }
}

.status_box {
    border: 1px solid #F781D9;
    background-color: #1F022F;
    border-radius: 10px;
    padding: 15px;
    position: relative;
}

.status_box.status_5 {
    border: 1px solid #F4F4F4;
    background-color: #000000;

}

.status_label {
    width: 100%;
    top: -30px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
}

.status_label img {
    width: 100%;
}

.status_label .text {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    font-weight: 700;
    color: #fff;
    font-size: 14px;
    text-shadow: 0px 0px 10px #F781D9;
}

.status_face_box {
    width: 200px;
    height: 150px;
    overflow: hidden;
    margin: 0 auto;
    position: relative;
}

.status_face {
    width: 200px;
    max-height: unset;
    max-width: unset;
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.status_button {
    position: relative;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 10px;
}

.status_button img {
    width: 70px;
}

.status_button .text {
    font-weight: 700;
    font-size: 9px;
    color: #fff;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
}

@media (max-width: 767px) {
    .lucky_spin_menu {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        background-color: #190023;
        padding: 0px 35px;
        justify-content: space-between;
        z-index: 1;
        height: 40px;
    }

    .lucky_desc_box {
        margin-top: 20px;
        padding: 20px;
    }
}


.lucky_spin_box {
    padding-top: 100%;
    position: absolute;
    background-color: transparent;
    overflow: hidden;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.lucky_spin_box_triangle {
    /* clip-path: polygon(50% calc(100% - 10px), 0 0, 100% 0); */
    /* clip-path: polygon(50% 100%, 0 0, 100% 0); */
    clip-path: polygon(50% 100%, 100% 9%, 100% 0, 0 0, 0 9%);
    width: 100%;
    height: 50%;
    position: absolute;
    top: 0%;
    left: 50%;
    transform: translateX(-50%);
    background-color: #fff;
}

.lucky_spin_box:nth-child(odd) .lucky_spin_box_triangle {
    background: rgb(104, 60, 255);
    background: linear-gradient(0deg, rgba(104, 60, 255, 1) 0%, rgba(158, 113, 255, 1) 100%);
}

.lucky_spin_box:nth-child(even) .lucky_spin_box_triangle {
    background: rgb(138, 72, 255);
    background: linear-gradient(0deg, rgba(138, 72, 255, 1) 0%, rgba(180, 151, 255, 1) 100%);
}

.lucky_spin_divider {
    width: 10px;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    overflow: hidden
}

.divider_box {
    width: 100%;
    height: 50%;
    background: rgb(255, 212, 0, 1);
    background: linear-gradient(0deg, rgba(255, 255, 255, 1) 0%, rgba(255, 212, 0, 1) 100%);
    position: absolute;
    top: 0;
    left: 0;
}

.lucky_banner_box {
    width: 250px;
    margin: 0 auto;
}

.wheel_point_box {
    background: rgb(96, 21, 141);
    background: linear-gradient(0deg, rgba(96, 21, 141, 1) 0%, rgba(179, 34, 237, 1) 100%);
    border-radius: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #D840EC;
    width: 120px;
    height: 35px;
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
}

.wheel_point_text_1 {
    font-weight: 700;
    font-size: 14px;
    color: #FEF351;
    text-shadow: 0px 0px 5px #FF00E2;
    margin-right: 5px;
}

.wheel_point_text_2 {
    font-weight: 700;
    font-size: 14px;
    color: #fff;
    text-shadow: 0px 0px 5px #FF00E2;
}

.lucky_prize_img {
    width: 25%;
    position: absolute;
    top: 30px;
    left: 50%;
    transform: translateX(-50%);
}

@media (max-width: 450px) {
    .wheel_right {
        min-width: 320px;
        width: 320px;
    }

    .lucky_banner_box {
        width: 200px;
    }

    .winner_box_wrapper {
        width: 200px;
    }

    .winner_box {
        top: 150px;
    }

    .winner_box.has_banner {
        top: 130px;
    }

    .ranking_box {
        font-size: 12px;
    }

    .ranking_container {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: -46px;
        transform: translateY(0);
    }

    .ranking_container.move {
        transition: all 0.5s;
        transform: translateY(-46px);
    }

    .winner_box_list.has_banner {
        height: 322px;
    }

    .winner_box_list {
        height: 368px;
    }

    .winner_box_list.has_banner {
        height: 322px;
    }

    .wheel_point_box {
        width: 100px;
        height: 30px;
    }

    .wheel_point_text_1 {
        font-size: 12px;
    }

    .wheel_point_text_2 {
        font-size: 12px;
    }

    .lucky_prize_img {
        width: 20%;
        top: 20px;
    }

    .wheel_product.isImage {
        top: 50px;
    }

    .frame {
        width: 90%;
    }
}
</style>