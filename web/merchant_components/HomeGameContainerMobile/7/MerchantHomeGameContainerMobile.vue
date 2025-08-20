<template>
    <div class="">
        <div class="relative" ref="mobileTopElement">
             <HomeBanner/>
            <HomeMarqueeAnnounceMobile></HomeMarqueeAnnounceMobile>
        </div>
        <div v-if="!props.category" ref="categoryContainer" :style="`top: calc(${mainStore.topBarHeight}px + ${mainStore.redeemBannerHeight}px + ${mainStore.downloadBarHeight}px)`">
            <div class="mobile-category-container">
                <div class="mt-3 md:mt-10">
                    <GameSlider2 containerClass="game_slider game_slider_black_gradient" type="show" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('game_show') }}</GameSlider2>
                </div>
                <div class="mt-3 md:mt-10">
                    <GameSlider2 containerClass="game_slider game_slider_black_gradient" type="exclusivepriority" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('exclusive_games') }}</GameSlider2>
                </div>
                <div class="mt-3 md:mt-10">
                    <GameSlider2 containerClass="game_slider game_slider_black_gradient" type="top" provider="ALL" :aspectRatio="0.75" :rows="1" more_url="slot">{{ $t('top') }}</GameSlider2>
                </div>
            </div>
            <div class="my-4 md:mt-10 px-[10px]">
                <HomeProviderList2></HomeProviderList2>
            </div>
            <MerchantFooter />
        </div>
        <div v-else  class="">
            <div ref="categoryContainer" class="mobile-category-container" :style="`top: calc(${mainStore.topBarHeight}px + ${mainStore.redeemBannerHeight}px + ${mainStore.downloadBarHeight}px)`">
                <div v-if="menuList.length > 0" class="flex gap-2" ref="providerScroll">
                    <div class="providerBox none-scrollbar">
                        <div v-for="m in menuList" :key="m.type" class="mobile-category-menu-btn-container" :class="selectedTab == m.type ? 'active' : ''">
                            <div class="mobile-category-menu-btn-glow">
                                <button @click="selectTab(m)" type="button" class="sidebar_button" :class="selectedTab == m.type ? 'active' : ''">
                                    <div class="sidebar_button_content">
                                        <div class="sidebar_button_img relative mx-auto">
                                            <template v-if="config.public.MERCHANT == 'nex289'">
                                                <Icon :iconClass="`menu-icon-default ${m.type === 'hot_game' ? 'icon-hot' : `icon-${m.type}`} text-[25px]`" :alt="`icon_${m.type}`"/>
                                                <img class="menu-icon-active" :src="$pub(`/img/icons/category/${m.type}.png`)"/>
                                            </template>
                                            <template v-else-if="config.public.MERCHANT == 'god855'">
                                                <!-- <img class="menu-icon-active" :src="$pub(`/img/icons/category/${m.type}.png`)"/> -->
                                                <img class="mobile-menu-btn-icon-default" :src="$pub(`/img/icons/category/${m.type}.png`)" :alt="`icon-${m.type}`">
                                                <img class="mobile-menu-btn-icon-active" :src="$pub(`/img/icons/category/${m.type}_hover.png`)" :alt="`icon-${m.type}-selected`">
                                            </template>
                                            <img v-else class="sidebar_btn_icon" :src="$pub(`/img/icons/category/${m.type}.${config.public.GAME_CATEGORY_ICON}`)" :alt="`icon_${m.type}`">
                                        </div>
                                        <div class="text">{{m.message}}</div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="relative sidebar_button_container">
                        <div class="game-search-btn-bg"></div>
                        <button @click="searchModal = true" type="button" class="sidebar_button grid place-content-center game-search-btn">
                            <div class="sidebar_button_content">
                                <div class="flex justify-center items-center w-[30px] h-[30px] relative mx-auto">
                                    <img v-if="['god855'].includes(config.public.MERCHANT)" class="icon-referral w-[25px] mobile_bottom_menu_icon" :src="$pub(`/img/icons_png/icon-search.png`)" alt="icon-referral">
                                    <Icon v-else iconClass="icon-search text-2xl relative"></Icon>
                                </div>
                                <div class="text">{{ $t('search')}} </div>
                            </div>
                        </button>
                    </div>
                </div>
                <div v-else class="h-[65px] overflow-x-auto none-scrollbar flex items-center relative">
                    <button v-for="i in 10" :key="i" type="button" class="sidebar_button">
                        <div class="skeleton w-full h-full"></div>
                    </button>
                </div>
            </div>
            <div v-if="tab_game_list.length > 0" class="mobile-game-container" :class="`${selectedTab}`" ref="gameList">
                <div v-if="mainStore.loadingGame" class="loading_bg">
                    <Spinner></Spinner>
                </div>
                <div v-if="selectedTab == 'hot_game'" class="grid grid-cols-3 gap-3 relative items-start" :key="gameListKey" ref="hot_game_box">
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
                <div v-else>
                    <div v-if="selectedTab == 'cricket'" class="gap-3 grid grid-cols-3 relative">
                        <template v-for="(t, index) in tab_game_list" :key="index">
                            <button @click="playGame(t)" v-if="t.category == 'cricket'" class="category_tab_game tab_game sport" :class="`${iswon66npr ? 'iswon66npr' : ''}`">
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
                        </template>
                    </div>
                    <MerchantGameContainerMobileDisplay1 v-else :type="selectedTab" :providerName="selectedProvider" :isStickyProvider="isStickyProvider" :key="refreshKey" :categoryMenuHeight="categoryMenuHeight" :mobileTopElementHeight="mobileTopElementHeight" />
                </div>
            </div>
            <div v-else class="mt-[10px] px-[10px]" style="height: calc(100% - 75px);">
                <template v-if="selectedTab">
                    <div v-if="gamesStore[selectedTab] && gamesStore[selectedTab].ready" class="flex flex-wrap -mt-[5px]">
                        <div class="home-game-container-mobile-no-record-text">{{$t('no_record')}}</div>
                    </div>
                    <div v-else class="flex flex-wrap mt-[10px] gap-3" :class="`${selectedTab == 'cricket' ? 'grid grid-cols-1 long-version' : 'grid grid-cols-3'}`">
                        <div v-for="i in 10" :key="i" class="skeleton skeleton_tab_game"></div>
                    </div>
                </template>
                <template v-else>
                    <div v-if="menuList.length > 0 && gamesStore[menuList[0].type] && gamesStore[menuList[0].type].ready" class="flex flex-wrap -mt-[5px]">
                        <div class="home-game-container-mobile-no-record-text">{{$t('no_record')}}</div>
                    </div>
                    <div v-else class="flex flex-wrap mt-[10px] gap-3" :class="`${selectedTab == 'cricket' ? 'grid grid-cols-1 long-version' : 'grid grid-cols-3'}`">
                        <div v-for="i in 10" :key="i" class="skeleton skeleton_tab_game"></div>
                    </div>
                </template>
            </div>
            <AppModal :show="appModal" :appModalData="appModalData" @close="appModal = false"></AppModal>
            <Modal :show="searchModal" :max-width="500" clickClose containerClass="!p-0 rounded-[0] !h-full" wrapperClass="">
                <MobileQuickNav @back="searchModal = false" :title="$t('search')"></MobileQuickNav>
                <div class="p-3">
                    <div class="search-input relative">
                        <input v-model="game_input" @input="handleSearch" class="w-full o-input !py-3 !pl-10" :placeholder="$t('find_a_game')">
                        <Icon iconClass="icon-search absolute top-1/2 -translate-y-1/2 left-4"></Icon>
                    </div>
                    <div v-if="currentGameList.length" class="grid gap-3 pt-3">
                        <div class="flex justify-between mt-3">
                            <div class="search_history_text">{{ $t('result') }}</div>
                            <div class="result_text">
                            <span>{{ allGameListShow?.length ? allGameListShow?.length : 0 }}</span>
                            </div>
                        </div>
                        <button v-for="(t, index) in currentGameList" :key="index" type="button" class="search-btn-list flex w-full justify-between items-center" @click="playHotGame(t)">
                            <div class="flex items-center gap-3">
                                <img class="w-[65px] h-[65px] rounded-md" :src="checkImg(t.img)" alt="hot_tag">
                                <div class="text-start">
                                    <p class="search_modal_game_name">{{(t.game_lang && t.game_lang[mainStore.lang]) ? t.game_lang[mainStore.lang] : t.game_name}}</p>
                                    <p class="search_modal_provider_name">{{ t.provider_name }}</p>
                                </div>
                            </div>
                            <i class="icon-arrow-next serch_modal_next_icon"></i>
                        </button>
                        <div class="my-10 text-center w-full">
                            <button v-if="currentGameList.length < allGameListShow.length" @click="loadMore" type="button"
                                class="game_container_pagination_next_page">{{ $t("load_more") }}</button>
                        </div>
                    </div>
                    <div v-else-if="searchTerm.length == 0" class="grid gap-3 pt-3">
                        <button v-for="(t, index) in hotGameList" :key="index" type="button" class="search-btn-list flex w-full justify-between items-center" @click="playHotGame(t)">
                            <div class="flex items-center gap-3">
                                <img class="w-[65px] h-[65px] rounded-md" :src="checkImg(t.img)" alt="hot_tag">
                                <div class="text-start">
                                    <p class="search_modal_game_name">{{(t.game_lang && t.game_lang[mainStore.lang]) ? t.game_lang[mainStore.lang] : t.game_name}}</p>
                                    <p class="search_modal_provider_name">{{ t.provider_name }}</p>
                                </div>
                            </div>
                            <i class="icon-arrow-next btn-size-32"></i>
                        </button>
                    </div>
                    <div v-else-if="searchTerm.length > 0">
                      <div class="text-center mt-10">{{ $t('no_results_found_for_your_search') }}</div>
                    </div>
                </div>
            </Modal>
        </div>
    
    </div>
</template>

<script setup>
const props = defineProps({
    category: String,
    changeMenuStyle: Boolean,
});
const { isMobile, isIos, isAndroid } = useDevice();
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
const mainStore = useMainStore();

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

const mobileTopElement = ref();
const mobileTopElementHeight = ref(0);
const getMobileTopElement = computed(() => {
    if (mobileTopElement.value) {
        return true;
    }
    return false;
})

watch(() => getMobileTopElement.value, (isTrue) => {
    if (isTrue) {
        observerHandler();
    }
})

const divHeight = ref(0);
let resizeObserver = null;
const observerHandler = (e) => {
    if (mobileTopElement.value) {
        divHeight.value = mobileTopElement.value.clientHeight;

        resizeObserver = new ResizeObserver((el) => {
            divHeight.value = el[0].target.clientHeight;
        });

        resizeObserver.observe(mobileTopElement.value);
    }
}

onBeforeUnmount(() => {
    if (resizeObserver) {
        resizeObserver.disconnect();
    }
});

watch(divHeight, (newHeight) => {
    mobileTopElementHeight.value = newHeight;
});

const searchModal = ref(false)

const game_input = ref("");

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
const selectedProvider = ref("");
const refreshKey = ref(1);
const tab_game_list = ref([]);

onMounted(() => {
    if (isMobile && route.params.provider) {
        selectedProvider.value = route.params.provider;
    }
})

const selectTab = (e) => {
    if (e.type == selectedTab.value) {
        return;
    }
    refreshKey.value++;
    if (gameList.value) {
        gameList.value.scrollTop = 0;
    }
	if (e.cat_id) {
		tab_game_list.value = [];
		selectedTab.value = e.type;
        currentPage.value = 1;

        const scrollY = window.scrollY;
        if (scrollY > mobileTopElementHeight.value) {
            document.documentElement.style.scrollBehavior = 'auto';
            window.scrollTo({
                top: mobileTopElementHeight.value,
            });
            document.documentElement.style.removeProperty('scroll-behavior');
        }
        if (e.type == "hot_game") {
            tab_game_list.value = totalGameList.value;
            if (config.public?.IS_HOT_PAGE) {
                history.state.current = localePath(`/hot`);
                history.pushState(history.state, "", localePath(`/hot`));
            } else {
                history.state.current = localePath(`/`);
                history.pushState(history.state, "", localePath(`/`));
            }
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
                selectedProvider.value = "";
                if (e.type == 'cricket') {
                    history.state.current = localePath(`/${e.type}`);
                    history.pushState(history.state, "", localePath(`/${e.type}`));
                } else {
                    selectedProvider.value = providerDropdownList.value[e.type][0].providerName.toUpperCase();
                    history.state.current = localePath(`/${e.type}/${providerDropdownList.value[e.type][0].providerName.toUpperCase()}`);
                    history.pushState(history.state, "", localePath(`/${e.type}/${providerDropdownList.value[e.type][0].providerName.toUpperCase()}`));
                }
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
        if (config.public?.IS_HOT_PAGE) {
            buildMenu.push({
                cat_id: "hot_games",
                message: t("hot_games"),
                type: 'hot_game',
                width: 0,
                url: `/hot`
            });
        } else {
            buildMenu.push({
                cat_id: "hot_games",
                message: t("hot_games"),
                type: 'hot_game',
                width: 0,
                url: `/`
            });
        }
        
    }

    if (menuStore.data.game_category[locale.value]) {
        // Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
        //     buildMenu.push({
        //         cat_id: m.cat_id,
		// 		message: m.message,
        //         type: m.type,
        //         width: 0,
        //         url: `/${m.type}`
        //     });
        // })
        Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
            if (providerStore.data[m.type]) {
                var buildNewURL = `/${m.type}/${providerStore.data[m.type][0].providerName}`;
                buildMenu.push({
                    cat_id: m.cat_id,
                    message: m.message,
                    type: m.type,
                    width: 0,
                    url: buildNewURL
                });
            }
        })
        // Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
        //     if (providerStore.data[m.type]) {
        //         var buildNewURL = `/${m.type}/${providerStore.data[m.type][0].providerName}`;
        //         buildMenu.push({
        //             cat_id: m.cat_id,
        //             message: m.message,
        //             type: m.type,
        //             width: 0,
        //             url: buildNewURL
        //         });
        //     }
        // })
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


const categoryContainer = ref();
const categoryMenuHeight = ref(0);
const getCategoryContainer = computed(() => {
    if (categoryContainer.value) {
        return true;
    }
    return false;
})

watch(() => getCategoryContainer.value, (isTrue) => {
    if (isTrue) {
        categoryMenuHeight.value = categoryContainer.value.clientHeight;
    }
})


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

const getProviderLogo = (p, category) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/${category}/mobile/${(p.toUpperCase())}_provider.png`;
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
    if (e.category == 'cricket') {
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
    if (e.category == 'cricket') {
        game.needChooseVersion = true
    }
    if (!userStore.loggedIn) {
        searchModal.value = false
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

const currentModalPage = ref(1)
const loadMore = (e) => {
    paginateModal(currentModalPage.value + 1);
} 

const paginateModal = (e) => {
  currentModalPage.value = e
}
const paginate = (e) => {
    currentPage.value = e;
}

const allGameList = computed(() => {
  if (!providerStore.ready || !gamesStore.all_games.ready) {
    return
  }
  return gamesStore.all_games.list.ALL
})

const wait = (miliseconds) => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve()
        }, miliseconds)
    })
}

const searchTerm = ref('')
const allGameListShow = ref([])
const handleSearch = async () => {
    await wait(300);
    searchTerm.value = game_input.value;
    if (searchTerm.value) {
        allGameListShow.value = allGameList.value.filter(game => {
            let gameNameUpperCase = (game.game_lang && game.game_lang[mainStore.lang]) ? game.game_lang[mainStore.lang].toUpperCase() : game.game_name.toUpperCase()
            let searchTermUpperCase = searchTerm.value.toUpperCase()
            return gameNameUpperCase.indexOf(searchTermUpperCase) > -1
        })
    }
    else {
      allGameListShow.value = []
    }
    gameListKey.value++;
}

const currentGameList = computed(() => {
    if (allGameListShow.value.length > 0) {
        if (window.innerWidth > 768) {
            return allGameListShow.value.slice(0, 12 * currentModalPage.value)
        } else {
            return allGameListShow.value.slice(0, 12 * currentModalPage.value)
        }
    }
    return []
});

const hotGameList = computed(() => {
    if (!providerStore.ready || !gamesStore.hot.ready) {
        return
    }
    return gamesStore.hot.list
})

const isStickyProvider = ref(false);
function handleScroll() {
    const scrollY = window.scrollY
    if (scrollY >= mobileTopElementHeight.value) {
        isStickyProvider.value = true
    } else {
        isStickyProvider.value = false
    }
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>


<style scoped>
.stickyBox {
    background: var(--content);
    width: 100%;
    position: sticky;
    top: 0;
    bottom: 0;
    z-index: 1;
}
.style_2 .stickyBox {
    padding-bottom: 10px;
}

.mobile-category-menu-btn-container {
    margin-right: 8px;
}

.mobile-category-menu-btn-container:last-child {
    margin-right: 0px;
}

.mobile-category-menu-btn-container.active {
    position: sticky;
    left: 0;
    right: 0;
    z-index: 1;
}

.sidebar_button {
    min-width: 65px;
    width: 65px;
    height: 65px;
    padding: 5px;
    border-radius: 10px;
    background: var(--sidebar-btn-bg);
    transition: all 0.3s;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    position: relative;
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
    width: 100%;
    height: 65px;
    overflow-x: auto;
    display: flex;
    align-items: center;
    position: relative;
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

.search_modal_provider_name {
  font-size: 12px;
  color: var(--text-light);
}

.search_modal_game_name {
  font-size: 14px;
}

.game_container_pagination_next_page {
  background: var(--primary);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 8px;
}

.skeleton_tab_game {
    width: 100%;
    padding-top: calc(100% / 1);
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    border-radius: 10px;
    position: relative;
    overflow: hidden;
    outline: unset;
}

.long-version .skeleton_tab_game {
    padding-top: 41%;
}

.mobile-category-container {
    width: 100%;
    padding: 10px 0.75rem 10px 0.75rem;
    position: sticky;
    z-index: 10;
    background: var(--content);
}

.game-search-btn {
    z-index: 1;
}

.mobile-game-container.hot_game {
	padding: 0px 12px;
}
</style>