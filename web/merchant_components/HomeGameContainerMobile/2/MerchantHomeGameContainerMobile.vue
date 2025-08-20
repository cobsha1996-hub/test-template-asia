<template>
    <div class="py-[10px]">
        <div :class="changeMenuStyle ? 'style_2' : 'px-[10px]'">
            <div class="stickyBox w-full !z-10" :class="hideMenu ? 'hidden' : 'flex'">
                <div class="w-[20px] h-[60px] bg-[var(--sidebar-btn-arrow-bg)] flex items-center justify-center style_arrow">
                    <svg class="w-[15px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path class="fill-[var(--sidebar-btn-arrow-color)]"  d="m3.86 8.753 5.482 4.796c.646.566 1.658.106 1.658-.753V3.204a1 1 0 0 0-1.659-.753l-5.48 4.796a1 1 0 0 0 0 1.506z"/>
                    </svg>
                </div>
                <div v-if="menuList.length > 0" class="providerBox none-scrollbar" ref="providerScroll">
                    <button @click="selectTab(m)" v-for="m in menuList" :key="m.type" type="button" class="sidebar_button" :class="selectedTab == m.type ? 'active' : ''">
                        <div class="sidebar_button_content">
                            <div class="sidebar_button_img relative mx-auto">
                                <img class="sidebar_btn_icon" :src="$pub(`/img/icons/category/${m.type}.${config.public.GAME_CATEGORY_ICON}`)" :alt="`icon_${m.type}`">
                                <img class="sidebar_btn_icon_hover" :src="$pub(`/img/icons/category/${m.type}_hover.${config.public.GAME_CATEGORY_ICON}`)" :alt="`icon_${m.type}`">
                            </div>
                            <i class="icon_icon" :class="`icon-${m.type == 'hot_game' ? 'promo-hot' : m.type}`"></i>
                            <div class="text">{{m.message}}</div>
                        </div>
                    </button>
                </div>
                <div v-else class="h-[60px] overflow-x-auto none-scrollbar flex items-center relative">
                    <button v-for="i in 10" :key="i" type="button" class="sidebar_button">
                        <div class="skeleton w-full h-full"></div>
                    </button>
                </div>
                <div class="w-[20px] h-[60px] bg-[var(--sidebar-btn-arrow-bg)] flex items-center justify-center style_arrow">
                    <svg class="w-[15px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path class="fill-[var(--sidebar-btn-arrow-color)]" d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"/>
                    </svg>
                </div>
            </div>
            <div v-if="tab_game_list.length > 0" class="mt-[10px]" :class="`${selectedTab} ${changeMenuStyle ? 'px-[10px]' : ''}`" ref="gameList">
                <div v-if="mainStore.loadingGame" class="loading_bg">
                    <Spinner></Spinner>
                </div>
                <div v-if="selectedTab == 'hot_game'" class="grid grid-cols-4 gap-2 relative items-start" :key="gameListKey" ref="hot_game_box">
                    <template v-for="(t, index) in tab_game_list" :key="index">
                        <button type="button" class="tab_game" @click="playHotGame(t)">
                            <div class="relative rounded-md overflow-hidden">
                                <div class="mobile_game placeholder"></div>
                                <div class="game_img" :style="`background-image: url(${checkImg(t.img)})`">
                                    <div class="game_img_aspect_ratio"></div>
                                </div>
                                <img class="game_hot" :src="`${config.public.STATIC_ROOT}img/icons/hot_tag.png`" alt="hot_tag">
                            </div>
                            <div class="game_content">
                                <div class="game_name">{{(t.game_lang && t.game_lang[mainStore.lang]) ? t.game_lang[mainStore.lang] : t.game_name}}</div>
                            </div>
                            <img v-if="getMaintenanceStatus(t)" class="maintenance-tag" draggable="false" src="/img/icons/warning.png" alt="warning" />
                            <template v-else>
                                    <template v-if="t.show_hot == 1 || t.show_new == 1">
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                                    </template>
                                </template>
                            <div v-if="dashboardStore.maintenanceData[t.provider_id]" class="maintenance_box !rounded-[10px]">
                                <div class="maintenance_text">
                                    <div class="maintenance_text_1">
                                        <span v-if="dashboardStore.maintenanceData[t.provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[t.provider_id].start_date, end_date: dashboardStore.maintenanceData[t.provider_id].end_date})}}</span>
                                        <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[t.provider_id].start_date})}}</span>
                                    </div>
                                    <div class="maintenance_text_2">[{{t.provider_name}}]</div>
                                </div>
                            </div>
                        </button>
                    </template>
                </div>
                <div v-else class="gap-2 grid grid-cols-4 relative">
                    <template v-for="(t, index) in tab_game_list" :key="index">
                        <button @click="playGame(t)" v-if="t.category == 'sport' || t.category == 'cricket'" class="category_tab_game tab_game sport" :class="`${iswon66npr ? 'iswon66npr' : ''}`">
                            <div v-if="!iswon66npr" class="tab_bg" :class="t.category"></div>
                            <div v-if="iswon66npr" class="">
                                <div class="absolute top-px left-0 w-full h-full">
                                    <PlaceholderImage :imgPath="getGameImage(t.providerName, t.category)" :alt="`${t.providerName}`" imageClass="w-full" containerClass="h-full"></PlaceholderImage>
                                </div>
                            </div>
                            <div class="provider_img">
                                <div class="provider_img_aspect_ratio"></div>
                                <div class="provider_img_position">
                                    <PlaceholderImage :imgPath="getProviderLogo(t.providerName, t.category)" :alt="`${t.providerName}_h5`" imageClass="w-full" containerClass="h-full"></PlaceholderImage>
                                </div>
                            </div>
                            <div v-if="!iswon66npr" class="game_img">
                                <div class="game_img_aspect_ratio"></div>
                                <div class="absolute top-px left-0 w-full h-full">
                                    <PlaceholderImage :imgPath="getGameImage(t.providerName, t.category)" :alt="`${t.providerName}`" imageClass="w-full" containerClass="h-full"></PlaceholderImage>
                                </div>
                            </div>
                            <img v-if="getMaintenanceStatus(t)" class="maintenance-tag" draggable="false" src="/img/icons/warning.png" alt="warning" />
                            <template v-else>
                                    <template v-if="t.show_hot == 1 || t.show_new == 1">
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                                    </template>
                                </template>                        
                            <div v-if="dashboardStore.maintenanceData[t.provider_id]" class="maintenance_box !rounded-[10px]">
                                <div class="maintenance_text">
                                    <div class="maintenance_text_1">
                                        <span v-if="dashboardStore.maintenanceData[g.provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date, end_date: dashboardStore.maintenanceData[g.provider_id].end_date})}}</span>
                                        <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date})}}</span>
                                    </div>
                                    <div class="maintenance_text_2">[{{t.providerName}}]</div>
                                </div>
                            </div>
                        </button>
                        <button @click="playGame(t)" v-else-if="t.category == 'lottery' || t.category == 'esport' || t.category == 'cockfight'" class="category_tab_game_2">
                            <div class="game_img">
                                <div class="absolute top-px left-0 w-full h-full">
                                    <PlaceholderImage :imgPath="getGameImage2(t.providerName, t.category)" :alt="`${t.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                </div>
                            </div>
                            <div v-if="!iswon66npr" class="tab_bg"></div>
                            <div v-if="!iswon66npr" class="provider_img">
                                <div class="absolute top-px left-0 w-full h-full">
                                    <PlaceholderImage :imgPath="getProviderLogo2(t.providerName)" :alt="`${t.providerName}`" imageClass="w-full"></PlaceholderImage>
                                </div>
                            </div>
                            <img v-if="getMaintenanceStatus(t)" class="maintenance-tag" draggable="false" src="/img/icons/warning.png" alt="warning" />
                            <template v-else>
                                <template v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore.data && dashboardStore.data.currency == 'SGD' && (selectedTab == 'esport' || selectedTab == 'live') ">
                                    <template v-if="t.show_hot == 1 || t.show_new == 1 || t.show_vpn == 1">
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                        <img v-else-if="t.show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                                  </template>
                                </template>
                                <template v-else>
                                     <template v-if="t.show_hot == 1 || t.show_new == 1">
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                                     </template>
                                </template>
                            </template>
                            <div v-if="dashboardStore.maintenanceData[t.provider_id]" class="maintenance_box !rounded-[10px]">
                                <div class="maintenance_text">
                                    <div class="maintenance_text_1">
                                        <span v-if="dashboardStore.maintenanceData[g.provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date, end_date: dashboardStore.maintenanceData[g.provider_id].end_date})}}</span>
                                        <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date})}}</span>
                                    </div>
                                    <div class="maintenance_text_2">[{{t.providerName}}]</div>
                                </div>
                            </div>
                        </button>
                        <button v-else @click="toProviderPage(t)" class="category_tab_game_2">
                            <div class="game_img">
                                <div class="absolute top-px left-0 w-full h-full">
                                    <PlaceholderImage :imgPath="getGameImage2(t.providerName, t.category)" :alt="`${t.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                </div>
                            </div>
                            <div v-if="!iswon66npr" class="tab_bg"></div>
                            <div v-if="!iswon66npr" class="provider_img">
                                <div class="absolute top-px left-0 w-full h-full">
                                    <PlaceholderImage :imgPath="getProviderLogo2(t.providerName)" :alt="`${t.providerName}`" imageClass="w-full"></PlaceholderImage>
                                </div>
                            </div>
                               <template v-if="['goldbet888'].includes(config.public.MERCHANT) && dashboardStore.data && dashboardStore.data.currency == 'SGD' && (selectedTab == 'esport' || selectedTab == 'live')">
                                    <template v-if="t.show_hot == 1 || t.show_new == 1 || t.show_vpn == 1">
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                        <img v-else-if="t.show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                                    </template>
                               </template>
                               <template v-else>
                                    <template v-if="t.show_hot == 1 || t.show_new == 1">
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                                    </template>
                               </template>
                            <div v-if="dashboardStore.maintenanceData[t.provider_id]" class="maintenance_box !rounded-[10px]">
                                <div class="maintenance_text">
                                    <div class="maintenance_text_1">
                                        <span v-if="dashboardStore.maintenanceData[g.provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date, end_date: dashboardStore.maintenanceData[g.provider_id].end_date})}}</span>
                                        <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date})}}</span>
                                    </div>
                                    <div class="maintenance_text_2">[{{t.providerName}}]</div>
                                </div>
                            </div>
                        </button>
                    </template>
                </div>
            </div>
            <div v-else class="mt-[10px] px-[10px]" style="height: calc(100% - 75px);">
                <template v-if="selectedTab">
                    <div v-if="gamesStore[selectedTab] && gamesStore[selectedTab].ready" class="flex flex-wrap -mt-[5px]">
                        <div class="home-game-container-mobile-no-record-text">{{$t('no_record')}}</div>
                    </div>
                    <div v-else class="flex flex-wrap -mt-[5px]">
                        <div v-for="i in 10" :key="i" class="skeleton tab_game"></div>
                    </div>
                </template>
                <template v-else>
                    <div v-if="menuList.length > 0 && gamesStore[menuList[0].type] && gamesStore[menuList[0].type].ready" class="flex flex-wrap -mt-[5px]">
                        <div class="home-game-container-mobile-no-record-text">{{$t('no_record')}}</div>
                    </div>
                    <div v-else class="flex flex-wrap -mt-[5px]">
                        <div v-for="i in 10" :key="i" class="skeleton tab_game"></div>
                    </div>
                </template>
            </div>
            <ClientOnly v-if="['dis88','m3','mw99'].includes(config.public.MERCHANT) && dashboardStore.data && (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'NPR')">
                <div class="my-5 px-3 carousel">
                    <template v-if="['mw99'].includes(config.public.MERCHANT)">
                        <div class="2xl:w-[90%] overflow-hidden rounded-2xl">
                            <TutorialSlider/>
                        </div>
                    </template>
                    <template v-else>
                        <div class="overflow-hidden mx-auto lg:w-[90%] rounded-2xl">
                            <TutorialSlider/>
                        </div>
                    </template>
                </div>
            </ClientOnly>
            <div class="m-4 md:m-6" v-if="['mr8'].includes(config.public.MERCHANT)">
                <VideoSlider />
            </div>
        </div>
        <div v-if="config.public.GAME_LICENSE">
            <div v-if="config.public.MERCHANT == 'gcwin99' || config.public.MERCHANT == 'mamubaji' || config.public.MERCHANT == 'dis88' || config.public.MERCHANT == 'mr8' || config.public.MERCHANT == 'fastpokies' || config.public.MERCHANT == 'powerlah' || config.public.MERCHANT == 'm3' || config.public.MERCHANT == 'codslot' || config.public.MERCHANT == 'pokiesroad' || config.public.MERCHANT == 'majubaji' || config.public.MERCHANT == 'sanuk99'|| config.public.MERCHANT == 'fuji9' || config.public.MERCHANT == 'mw99' || config.public.MERCHANT == 'nbpay9' || config.public.MERCHANT == 'wawin8' || config.public.MERCHANT == 'finbet8' || config.public.MERCHANT == 'wawin8' || config.public.MERCHANT == '855won' || config.public.MERCHANT == 'jj8' || config.public.MERCHANT == 'mooveebet' || config.public.MERCHANT == 'goldbet888'" :class="`${changeMenuStyle ? 'px-[10px]' : ''}`">
                <FooterGCWIN99 :containerClass="changeMenuStyle" />
            </div>
            <div v-else class="flex flex-wrap relative px-[10px] py-5 mobile_footer_bg h-[170px]">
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

                <FooterSEO v-if="config.public.MERCHANT == 'won66npr'"/>

                <div class="w-full mt-2">
                    <div class="mobile_footer_text_color text-xs font-normal">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
                </div>
            </div>
        </div>

        <AppModal :show="appModal" :appModalData="appModalData" @close="appModal = false"></AppModal>
    </div>
</template>

<script setup>
const props = defineProps({
    category: String,
    changeMenuStyle: Boolean,
    hideMenu: Boolean,
});
const emit = defineEmits(['tabTrigger'])
const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();
const { t, locale } = useI18n();
const config = useRuntimeConfig();
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore();
const gamesStore = useGamesStore();
const { $pub, $categoryName } = useNuxtApp();
const providerStore = useProviderStore();
const userStore = useUserStore();


const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('hot')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('hot')
})


const pageSlugMapping = {
	'lucky_wheel': 'lucky_spin',
	'tournament': 'leaderboard'
}

const providerDropdownList = computed(() => {
	if (providerStore.ready) {
		let buildArray = []
		Object.keys(providerStore.data).forEach(function(e){
			buildArray[e] = providerStore.data[e]
		})
		return buildArray
	}
	return []
})

const selectedTab = ref(1);
const tab_game_list = ref([]);
const mainStore = useMainStore()

const selectTab = (e) => {    
    if (e.type == selectedTab.value) {
        return;
    }
    if (gameList.value) {
        gameList.value.scrollTop = 0;
    }
	if (e.cat_id) {
		tab_game_list.value = [];
		selectedTab.value = e.type;
        currentPage.value = 1;
        if (e.type == "hot_game") {
            tab_game_list.value = totalGameList.value;
            history.state.current = localePath(`/`);
            history.pushState(history.state, "", localePath(`/`));
            $setMeta()
            mainStore.seoFooterRefreshKey++;
        } else if (providerDropdownList.value[e.type]) {
            if (props.changeMenuStyle) {
                router.push(localePath(`/${e.type}/${providerStore.data[e.type][0].providerName}`));
            } else {
                if (!gamesStore[e.type].ready && !gamesStore[e.type].noFound) {
                    setTimeout(() => {
                        loopGamesStore(e);
                    }, 2000);
                    return
                }
                rebuildFunction(e);
                history.state.current = localePath(`/${e.type}`);
                history.pushState(history.state, "", localePath(`/${e.type}`));
                $setMeta()
                mainStore.seoFooterRefreshKey++;
            }
		} else {
			router.push(localePath('/'));
		}
	} else {
		if (e.type == "leaderboard") {
			mainStore.leaderboardModal = true;
		} else {
			router.push(localePath(e.url));
		}
	}
}

const loopGamesStore = (e) => {
    if (!gamesStore[e.type].ready && !gamesStore[e.type].noFound) {
        setTimeout(() => {
            loopGamesStore(e);
        }, 2000);
        return
    }
    rebuildFunction(e);
    history.state.current = localePath(`/${e.type}`);
    history.pushState(history.state, "", localePath(`/${e.type}`));
    $setMeta()
    mainStore.seoFooterRefreshKey++;
}

const gameList = ref();
const hot_game_box = ref();
const totalGameList = ref([]);
const currentPage = ref(1);
const gameListKey = ref(1);
const selectTabButton = (e) => {
    tab_game_list.value = [];
    selectedTab.value = e.type;
    totalGameList.value = gamesStore.hot.list;
    if (e.type == "hot_game") {
        tab_game_list.value = totalGameList.value;
    } else if (providerDropdownList.value[e.type]) {
        rebuildFunction(e);
    }
}

const rebuildFunction = (e) => {
    var rebuildList = []
    var totalAppGame = [];
    if (e.type == 'egames') {
        for (let i = 0; i < providerDropdownList.value[e.type].length; i++) {
            Object.keys(gamesStore.egames.list).forEach(function(p){
                if (p != 'ALL') {
                    var findProvider = providerDropdownList.value[e.type].find(obj => obj.providerName.toUpperCase() == p)
                    if (findProvider) {
                        var checkSameGameID = rebuildList.find(obj => obj.game_id == findProvider.game_id);
                        if(!checkSameGameID) {
                            rebuildList.push(findProvider)
                        }
                    }
                }
            })
        }
        rebuildList = rebuildList.filter(obj => obj.mobile_status == "1");
    } else {
        for (let i = 0; i < providerDropdownList.value[e.type].length; i++) {
            if (gamesStore[e.type].list[providerDropdownList.value[e.type][i].providerName.toUpperCase()]) {
                rebuildList.push(providerDropdownList.value[e.type][i]);
            }
        }
        rebuildList = rebuildList.filter(obj => obj.mobile_status == "0");
    }
    
    var listOne = rebuildList;
    var listTwo = [];
    if (e.type != 'egames') {
        if (providerStore.data[e.type]) {
            var arrayAPP = providerStore.data[e.type].filter(obj => obj.mobile_status == '1');
            for (let i = 0; i < arrayAPP.length; i++) {
                totalAppGame.push(arrayAPP[i]);
            }
        }
        listTwo = totalAppGame;
    }
    tab_game_list.value = [...listOne, ...listTwo];
}

const detectHotGame = computed(() => {
    if (menuStore.ready && providerStore.ready) {
        if (config.public.GAME_CATEGORY_LIST.indexOf('hot') > -1) {
            if (gamesStore.hot.noFound && !gamesStore.hot.getting) {
                return true
            } else if (gamesStore.hot.ready && !gamesStore.hot.getting) {
                return true
            }
        } else {
            return true
        }
    }
    return false
})

const menuList = computed(() => {
    if (!detectHotGame.value) {
        return []
    }
    var buildMenu = [];
    if (gamesStore.hot.ready && !gamesStore.hot.noFound && !gamesStore.hot.getting && gamesStore.hot.list.length) {
        buildMenu.push({
            cat_id: "hot_games",
            message: t("hot_games"),
            type: 'hot_game',
            width: 0,
            url: `/`
        });
    }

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

const providerScroll = ref();
const prepareContainerRef = computed(() => {
    if (menuList.value.length > 0 && providerScroll.value) {
        if (!props.category) {
            if (menuList.value[0].type == 'hot_game') {
                return 1
            } else if (gamesStore[menuList.value[0].type] && gamesStore[menuList.value[0].type].ready) {
                return 2
            } else {
                return 0
            }
        }
        if (gamesStore[props.category] && gamesStore[props.category].ready) {
            return 2
        }
    }
    return 0
})

watch(prepareContainerRef, () => {
    if (prepareContainerRef.value != 0) {
        if (props.category) {
            var findMenu = menuList.value.find(obj => obj.type == props.category);
            if (findMenu) {
                selectedTab.value = props.category;
                selectTabButton(findMenu);
            }
        } else if (route.params.category) {
            var findMenu = menuList.value.find(obj => obj.type == route.params.category);
            if (findMenu) {
                selectedTab.value = route.params.category;
                selectTabButton(findMenu);
            }
        } else {
            selectTabButton(menuList.value[0]);
        }
    }
}, {immediate: true})


const autoProviderScroll = (e) => {
    var getMenuList = menuList.value;
    const selectedProviderIndex = getMenuList.findIndex(obj => obj.type == selectedTab.value)
    const providerButton = document.querySelector('.sidebar_button')
    const providerButtonbuttonStyle = window.getComputedStyle(providerButton)
    const providerButtonMarginRight = parseInt(providerButtonbuttonStyle.marginRight)
    const providerButtonWidth = providerButton.clientWidth + providerButtonMarginRight
    const providerButtonOffsetWidth = selectedProviderIndex * providerButtonWidth
    nextTick(() => {
        if (providerScroll.value) {
            if (providerButtonOffsetWidth < providerScroll.value.clientWidth / 2) {
                return
            }
            providerScroll.value.scrollLeft = providerButtonOffsetWidth - (providerScroll.value.clientWidth - providerButtonWidth) / 2;
        }
    })
    
}

// const stopWatching = watchEffect(() => {
//     if (dashboardStore.ready && providerScroll.value) {
//         nextTick(() => {
//             autoProviderScroll(route.query.provider);
//         })
//         stopWatching()
//     }
// }, {
//     flush: 'post'
// })

const getProviderLogo = (p, category) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_name/${(p.toUpperCase())}${config.public.GAME_PROVIDER_MOBILE_LOGO}.png?v=${config.public.VERSION}`;
	} else {
		return $pub('/img/logo.png');
	}
}

const getGameImage = (p, category) => {
	if (p) {if (iswon66npr.value) {
            return `${config.public.COMMON_BUCKET}game/won66npr/${selectedTab.value}/${p.toUpperCase()}.png`;
        } else {
		    return `${config.public.COMMON_BUCKET}game/${category}/mobile/${(p.toUpperCase())}_char.png`;
        }
	} else {
		return $pub('/img/logo.png');
	}
}

const getProviderLogo2 = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_long_white/${(p.toUpperCase())}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const imageAvailableMap = ref({})
const getGameImage2 = (p, type) => {
    if (p) {
        const key = `${type}_${p.toUpperCase()}`;
        if (iswon66npr.value) {
            const basePath = `${config.public.COMMON_BUCKET}game/won66npr/${selectedTab.value}/${p.toUpperCase()}`;

            if (!(key in imageAvailableMap.value)) {
                imageAvailableMap.value[key] = null
                checkImageExists(`${basePath}.png`, key)
            }

            if (imageAvailableMap.value[key] === true) {
                return `${basePath}.png`
            } else if (imageAvailableMap.value[key] === false) {
                return `${basePath}.webp`
            } else {
                return `${basePath}.png`
            }
        } else {
		    const basePath = `${config.public.COMMON_BUCKET}game/171x305/${selectedTab.value}/${p.toUpperCase()}`;

            if (!(key in imageAvailableMap.value)) {
                imageAvailableMap.value[key] = null
                checkImageExists(`${basePath}.jpg`, key)
            }

            if (imageAvailableMap.value[key] === true) {
                return `${basePath}.jpg`
            } else if (imageAvailableMap.value[key] === false) {
                return `${basePath}.webp`
            } else {
                return `${basePath}.jpg`
            }
        }

	} else {
		return $pub('/img/logo.png');
	}
}

const checkImageExists = (url, key) => {
	const img = new Image()
	img.onload = () => (imageAvailableMap.value[key] = true)
	img.onerror = () => (imageAvailableMap.value[key] = false)
	img.src = url
}

const toProviderPage = (e) => {
    if (e.game_maintenance == "1") {
        return
    }

    if (e.mobile_status == '1') {
        openAPP(e);
        return;
    }

    if (!config.public.LIVE_CASINO_INHOUSE && e.category == 'live') {
        playGame(e);
        return;
    }

    router.push(localePath(`/${selectedTab.value}/${e.providerName}`));
}


const {$api, $toast, $setMeta} = useNuxtApp()
const appModal = ref(false);
const appModalData = ref({
    provider: "",
    provider_name: "-",
    username: "-",
    password: "-",
    url: "-",
});

const openAPP = async (e) => {
    if (!userStore.loggedIn && (!e.url || (e.url && e.url == ''))) {
        mainStore.loginModal = true;
        return
    }
    if (mainStore.loadingGame == true) {
        return;
    }
    mainStore.loadingGame = true;

    if (!userStore.loggedIn && e.url && e.url != '') {
        appModalData.value = {
            provider: e.providerName.toUpperCase(),
            provider_name: e.display_name,
            username: '',
            password: '',
            url: e.url,
            provider_data: e,
        }
    } else {
        const res = await $api('mobile/mobile-login', {
            provider_id: e.id,
            currency: dashboardStore.data.currency,
        });
        if (!res.status) {
            mainStore.loadingGame = false;
            $toast(false, res.msg)
            return
        }
        appModalData.value = {
            provider: e.providerName.toUpperCase(),
            provider_name: e.display_name,
            username: res.data.username,
            password: res.data.password,
            url: res.data.url,
            play_link: res.data.play_link,
            provider_data: e,
        }
    }

    appModal.value = true;
    mainStore.loadingGame = false;
}


const playGame = (e) => {
    if (e.category == 'lottery' && config?.public?.IS_NORMAL_LOTTERY_PAGE) {
        router.push(localePath(`/${selectedTab.value}/${e.providerName}`));
        return
    }
    var game = {
        provider_name: e.providerName,
        currency: dashboardStore.data.currency,
        provider_id: e.id,
        game_id: e.game_id,
        maintenance: dashboardStore.maintenanceData[e.provider_id]
    }
    if (e.category == 'sport' || e.category == 'cricket') {
        game.needChooseVersion = true
    }
    gamesStore.playGame(game);
}

const playHotGame = (e) => {
    var game = {
        provider_name: e.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: e.provider_id,
        game_id: e.game_id,
        maintenance: dashboardStore.maintenanceData[e.provider_id],
    }
    if (e.category == 'sport' || e.category == 'cricket') {
        game.needChooseVersion = true
    }
    gamesStore.playGame(game);
}

const checkImg = (e) => {
    if (e) {
        if (e.includes('https')) {
            return e;
        } else {
            return `${config.public.PUBLIC_FE_BUCKET}frontend/web/${e}`;
        }
    } else {
        return `/${config.public.MERCHANT}/img/logo.png`;
    }
	
}

const getMaintenanceStatus = (p) => {
    if (p.category && providerStore.data[p.category]) {
        var getProviderData = providerStore.data[p.category].find(obj => obj.providerName == p.providerName);
        if (getProviderData && getProviderData.id && dashboardStore.maintenanceData && dashboardStore.maintenanceData[getProviderData.id]) {
            return true;
        }
        return false;
    }
    return false;
}

const iswon66npr = computed(() => {
	if (config.public.MERCHANT == 'won66npr') {
        return true
	}
	return false
})
</script>


<style scoped>
.stickyBox {
    background: var(--content-bg);
    width: 100%;
    position: sticky;
    top: 0;
    bottom: 0;
    z-index: 1;
}

.sidebar_button {
    min-width: 60px;
    width: 60px;
    height: 60px;
    padding: 5px;
    border-radius: 10px;
    background: var(--sidebar-btn-bg);
    margin-right: 5px;
    transition: all 0.3s;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    position: relative;
}
.sidebar_button:last-child {
    margin-right: 0px;
}
.sidebar_button .sidebar_button_content {
    width: 100%;
    position: relative;
    text-align: center;
}

.sidebar_button .sidebar_button_content img {
    width: 30px;
    height: 30px;
    margin: 0 auto;
    user-drag: none;
    -webkit-user-drag: none;
    user-select: none;
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    pointer-events: none;
}
.sidebar_button .sidebar_button_content .text {
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    font-weight: 400;
    font-size: 9px;
    line-height: 11px;
}
.sidebar_button.active {
    background: var(--sidebar-btn-bg-active);
    position: sticky;
    left: 0;
    right: 0;
    z-index: 1;
}

.tab_game {
    width: 100%;
    padding-bottom: 41%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    background: var(--tab-game-bg);
    border-radius: 10px;
    position: relative;
    overflow: hidden;
    outline: unset;
}

.tab_game.iswon66npr {
    background: unset;
}

.tab_game.sport {
    grid-column: span 4 / span 4;
}

.game_hot_icon {
    right: 10px !important;
}

.tab_game .tab_triangle {
    clip-path: polygon(50% 0, 100% 0, 100% 100%, 0% 100%);
    width: 100px;
    height: 100%;
    position: absolute;
    top: 50%;
    right: -30px;
    transform: translateY(-50%);
    background: var(--tab-game-bg-triangle);
}

.tab_game .tab_bg.live {
    background-image: url("~/assets/img/live_bg.png");
    background-size: cover;
    width: 100%;
    height: 100%;
    position: absolute;
    right: 0;
    bottom: 0;
}

.tab_game .provider_img {
    width: 28%;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 10%;
}

.tab_game .provider_img .provider_img_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.tab_game .game_img {
    width: 50%;
    position: absolute;
    left: 0%;
    bottom: 0px;
}

.tab_game .game_img .game_img_aspect_ratio {
    width: 100%;
    padding-top: calc(100% / 1.27);
}

.slot .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
    margin-right: 5px;
}

.slot .tab_game .provider_img {
    width: 38%;
    position: absolute;
    top: 1%;
    left: 1%;
    transform: unset;
    z-index: 2;
}

.slot .tab_game .game_img {
    width: 90%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.hot_game .tab_game {
    padding-bottom: 0px;
    display: block;
    background: unset;
}

.hot_game .tab_game .game_img {
    width: 100%;
    position: relative;
    overflow: hidden;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 5px;
}

.hot_game .tab_game .game_hot {
    width: 30px;
    position: absolute;
    top: 0;
    left: 0;
}

.hot_game .tab_game .game_img .game_img_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.hot_game .tab_game .game_content {
    margin-top: 5px;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
}

.hot_game .tab_game .game_content .game_name {
    width: calc(100% - 15px);
    font-weight: 400;
    font-size: 11px;
    text-align: left;
    word-break: break-word;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
}


.category_tab_game_2 {
    position: relative;
    border-radius: 5px;
    overflow: hidden;
}

.category_tab_game_2 .game_img {
    width: 100%;
    padding-top: calc(100% / 0.56);
    position: relative;
}

.category_tab_game_2 .provider_img {
    width: 100%;
    padding-top: calc(100% / 2.88);
    position: absolute;
    left: 50%;
    bottom: 10px;
    transform: translateX(-50%);
}

.category_tab_game_2 .tab_bg {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
}

.category_tab_game_2:nth-child(1n+0) .tab_bg {
    background: rgb(197,92,2);
    background: linear-gradient(0deg, rgba(197,92,2,1) 10%, rgba(197,92,2,0) 70%);
}
.category_tab_game_2:nth-child(2n+0) .tab_bg {
    background: rgb(129,23,23);
    background: linear-gradient(0deg, rgba(129,23,23,1) 10%, rgba(129,23,23,0) 70%);
}
.category_tab_game_2:nth-child(3n+0) .tab_bg {
    background: rgb(14,65,203);
    background: linear-gradient(0deg, rgba(14,65,203,1) 10%, rgba(14,65,203,0) 70%);
}
.category_tab_game_2:nth-child(4n+0) .tab_bg {
    background: rgb(16,108,30);
    background: linear-gradient(0deg, rgba(16,108,30,1) 10%, rgba(16,108,30,0) 70%);
}
.category_tab_game_2:nth-child(5n+0) .tab_bg {
    background: rgb(175,27,175);
    background: linear-gradient(0deg, rgba(175,27,175,1) 10%, rgba(175,27,175,0) 70%);
}
.category_tab_game_2:nth-child(6n+0) .tab_bg {
    background: rgb(15,109,126);
    background: linear-gradient(0deg, rgba(15,109,126,1) 10%, rgba(15,109,126,0) 70%);
}
.category_tab_game_2:nth-child(7n+0) .tab_bg {
    background: rgb(110,40,206);
    background: linear-gradient(0deg, rgba(110,40,206,1) 10%, rgba(110,40,206,0) 70%);
}
.category_tab_game_2:nth-child(8n+0) .tab_bg {
    background: rgb(196,91,0);
    background: linear-gradient(0deg, rgba(196,91,0,1) 10%, rgba(196,91,0,0) 70%);
}
.category_tab_game_2:nth-child(9n+0) .tab_bg {
    background: rgb(160,121,55);
    background: linear-gradient(0deg, rgba(160,121,55,1) 10%, rgba(160,121,55,0) 70%);
}
.category_tab_game_2:nth-child(10n+0) .tab_bg {
    background: rgb(28,115,147);
    background: linear-gradient(0deg, rgba(28,115,147,1) 10%, rgba(28,115,147,0) 70%);
}
.category_tab_game_2:nth-child(11n+0) .tab_bg {
    background: rgb(211,93,31);
    background: linear-gradient(0deg, rgba(211,93,31,1) 10%, rgba(211,93,31,0) 70%);
}
.category_tab_game_2:nth-child(12n+0) .tab_bg {
    background: rgb(72,76,183);
    background: linear-gradient(0deg, rgba(72,76,183,1) 5%, rgba(172,96,190,1) 30%, rgba(172,96,190,0) 70%);
}

.providerBox {
    width: calc(100% - 40px);
    height: 60px;
    overflow-x: auto;
    display: flex;
    align-items: center;
    position: relative;
}
.icon_img {
    display: block;
}
.icon_icon {
    display: none;
}

.style_2 .style_arrow {
    display: none;
}
.style_2 .stickyBox {
    background: var(--game-menu-bg);
}
.style_2 .sidebar_button {
    width: auto;
    height: auto;
    margin-right: 6px;
    padding: 5px 8px;
    background: unset;
    height: 31px;
    display: flex;
    align-items: center;
}
.style_2 .sidebar_button.active:before {
    content: "";
    width: 90%;
    height: 90%;
    background: var(--primary);
    border-radius: 5px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
.style_2 .providerBox {
    width: 100%;
    height: unset;
}
.style_2 .icon_img {
    display: none;
}
.style_2 .icon_icon {
    display: block;
    margin-right: 4px;
    font-size: 14px;
    color: #3C3C3C;
}
.style_2 .sidebar_button_content {
    display: flex;
    align-items: center;
}

.style_2 .sidebar_button .sidebar_button_content .text {
    font-weight: 400;
    font-size: 14px;
    line-height: auto;
    color: #3C3C3C;
    height: unset;
}

.style_2 .active .icon_icon {
    color: #fff;
}

.style_2 .sidebar_button.active .sidebar_button_content .text {
    color: #fff;
}

.sidebar_btn_icon {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 1;
    transition: all 0.3s;
}
.sidebar_btn_icon_hover {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: all 0.3s;
}

.sidebar_button.active .sidebar_btn_icon {
    opacity: 0;
}

.sidebar_button.active .sidebar_btn_icon_hover {
    opacity: 1;
}

.provider_img_position {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%)
}

.maintenance-tag {
    width: 20px;
    position: absolute;
    top: 5px;
    right: 5px;
    -webkit-user-select: none;
    -moz-user-select: none;
    user-select: none;
}
</style>