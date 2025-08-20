<template>
    <div class="pl-[10px] pr-[5px] flex-grow overflow-hidden">
        <div class="flex h-full pt-[10px]">
            <div class="relative" style="height: calc(100% - 40px);">
                <div class="w-[65px] h-[20px] bg-[var(--sidebar-btn-arrow-bg)] flex items-center justify-center">
                    <svg class="w-[15px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path class="fill-[var(--sidebar-btn-arrow-color)]" d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z"/>
                    </svg>
                </div>
                <div v-if="menuList.length > 0" class="w-[70px] h-full overflow-y-auto none-scrollbar" ref="providerScroll">
                    <button @click="selectTab(m)" v-for="m in menuList" :key="m.type" type="button" class="sidebar_button" :class="selectedTab == m.type ? 'active' : ''">
                        <div v-if="config.public.MERCHANT == 'pesobet'" class="sidebar_button_content">
                            <div class="sidebar_button_img relative mx-auto">
                                <i class="sidebar_btn_fonticon" :class="`icon-${m.type == 'hot_game' ? 'hot-game-fill' : m.type}`"></i>
                            </div>
                            <div class="text">{{m.message}}</div>
                        </div>
                        <div v-else class="sidebar_button_content">
                            <div class="sidebar_button_img relative mx-auto">
                                <img class="sidebar_btn_icon" :src="$pub(`/img/icons/category/${m.type}.${config.public.GAME_CATEGORY_ICON}`)" :alt="`icon_${m.type}`">
                                <img class="sidebar_btn_icon_hover" :src="$pub(`/img/icons/category/${m.type}_hover.${config.public.GAME_CATEGORY_ICON}`)" :alt="`icon_${m.type}`">
                            </div>
                            <div class="text">{{m.message}}</div>
                        </div>
                    </button>
                </div>
                <div v-else class="w-[70px] h-full overflow-y-auto none-scrollbar">
                    <button v-for="i in 10" :key="i" type="button" class="sidebar_button">
                        <div class="skeleton w-full h-full"></div>
                    </button>
                </div>
                <div class="w-[65px] h-[20px] bg-[var(--sidebar-btn-arrow-bg)] flex items-center justify-center">
                    <svg class="w-[15px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path class="fill-[var(--sidebar-btn-arrow-color)]" d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                    </svg>
                </div>
            </div>
            <div v-if="tab_game_list_length > 0" class="overflow-y-auto none-scrollbar" style="width: calc(100% - 70px);" :class="selectedTab" ref="gameList">
                <div :key="gameListKey">
                    <div v-if="selectedTab == 'hot_game'" class="flex flex-wrap -mt-[5px] relative items-start"  ref="hot_game_box">
                        <div v-if="mainStore.loadingGame" class="loading_bg">
                            <Spinner></Spinner>
                        </div>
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
                                        <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag"  loading="lazy">
                                        <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag"     loading="lazy">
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
                    <div v-else class="flex flex-wrap -mt-[5px] relative items-start">
                        <div v-if="mainStore.loadingGame" class="loading_bg">
                            <Spinner></Spinner>
                        </div>
                        <template v-for="(t, index) in tab_game_list" :key="index">
                            <button @click="playGame(t)" v-if="t.category == 'sport' || t.category == 'lottery' || t.category == 'esport' || t.category == 'cockfight' || t.category == 'cricket'" class="category_tab_game tab_game">
                                <div class="tab_triangle"></div>
                                <div class="tab_bg" :class="t.category"></div>
                                <img v-if="t.mobile_status == '1'" class="app_tag select-none" draggable="false" src="/img/icons/app_tag.png" alt="app_tag" />
                                <img v-else-if="t.show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                                <div class="provider_img">
                                    <div class="provider_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getProviderLogo(t.providerName)" :alt="`${t.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                    </div>
                                </div>
                                <div class="game_img">
                                    <div class="game_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getGameImage(`${t.providerName}${t.mobile_status == '1' ? 'APPS' : ''}`)" :alt="`${t.providerName}`" imageClass="w-full"></PlaceholderImage>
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
                            <button v-else @click="toProviderPage(t)" class="category_tab_game tab_game">
                                <div class="tab_triangle"></div>
                                <div class="tab_bg" :class="t.category"></div>
                                <img v-if="t.mobile_status == '1'" class="app_tag select-none" draggable="false" src="/img/icons/app_tag.png" alt="app_tag" />
                                <img v-else-if="t.show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                                <div class="provider_img">
                                    <div class="provider_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getProviderLogo(t.providerName)" :alt="`${t.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                    </div>
                                </div>
                                <div class="game_img">
                                    <div class="game_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getGameImage(`${t.providerName}${t.mobile_status == '1' ? 'APPS' : ''}`)" :alt="`${t.providerName}`" imageClass="w-full"></PlaceholderImage>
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
                        <template v-for="(t, index) in tag_game_list_app" :key="`${index}_app`">
                            <button @click="playGame(t)" v-if="t.category == 'sport' || t.category == 'lottery' || t.category == 'esport' || t.category == 'cockfight' || t.category == 'cricket'" class="category_tab_game tab_game">
                                <div class="tab_triangle"></div>
                                <div class="tab_bg" :class="t.category"></div>
                                <img v-if="t.mobile_status == '1'" class="app_tag select-none" draggable="false" src="/img/icons/app_tag.png" alt="app_tag" />
                                <img v-else-if="t.show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                                <div class="provider_img">
                                    <div class="provider_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getProviderLogo(t.providerName)" :alt="`${t.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                    </div>
                                </div>
                                <div class="game_img">
                                    <div class="game_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getGameImage(`${t.providerName}${t.mobile_status == '1' ? 'APPS' : ''}`)" :alt="`${t.providerName}`" imageClass="w-full"></PlaceholderImage>
                                    </div>
                                </div>
                                <template v-if="t.show_hot == 1 || t.show_new == 1">
                                    <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                    <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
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
                            <button v-else @click="toProviderPage(t)" class="category_tab_game tab_game">
                                <div class="tab_triangle"></div>
                                <div class="tab_bg" :class="t.category"></div>
                                <img v-if="t.mobile_status == '1'" class="app_tag select-none" draggable="false" src="/img/icons/app_tag.png" alt="app_tag" />
                                <img v-else-if="t.show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                                <div class="provider_img">
                                    <div class="provider_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getProviderLogo(t.providerName)" :alt="`${t.providerName}_h5`" imageClass="w-full"></PlaceholderImage>
                                    </div>
                                </div>
                                <div class="game_img">
                                    <div class="game_img_aspect_ratio"></div>
                                    <div class="absolute top-px left-0 w-full h-full">
                                        <PlaceholderImage :imgPath="getGameImage(`${t.providerName}${t.mobile_status == '1' ? 'APPS' : ''}`)" :alt="`${t.providerName}`" imageClass="w-full"></PlaceholderImage>
                                    </div>
                                </div>
                                <template v-if="t.show_hot == 1 || t.show_new == 1">
                                    <img v-if="t.show_hot == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                                    <img v-else-if="t.show_new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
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
            </div>
            <div v-else class="overflow-y-auto none-scrollbar slot" style="width: calc(100% - 65px);">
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
        </div>

        <AppModal :show="appModal" :appModalData="appModalData" @close="appModal = false"></AppModal>
    </div>
</template>

<script setup>
const props = defineProps({
    category: String
});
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
const tag_game_list_app = ref([]);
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
        tag_game_list_app.value = [];
		selectedTab.value = e.type;
        currentPage.value = 1;
        gameListKey.value++;
        if (e.type == "hot_game") {
            tab_game_list.value = totalGameList.value;
            history.state.current = localePath(`/`);
            history.pushState(history.state, "", localePath(`/`));
            $setMeta()
            mainStore.seoFooterRefreshKey++;
        } else if (providerDropdownList.value[e.type]) {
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
    
    tab_game_list.value = rebuildList;
    
    if (e.type != 'egames') {
        if (providerStore.data[e.type]) {
            var arrayAPP = providerStore.data[e.type].filter(obj => obj.mobile_status == '1');
            for (let i = 0; i < arrayAPP.length; i++) {
                totalAppGame.push(arrayAPP[i]);
            }
        }
        tag_game_list_app.value = totalAppGame;
    }
}

const tab_game_list_length = computed(() => {
    return tab_game_list.value.length + tag_game_list_app.value.length;
})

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
}, {
    immediate: true
})


const autoProviderScroll = (e) => {
    var getMenuList = menuList.value;
    const selectedProviderIndex = getMenuList.findIndex(obj => obj.type == selectedTab.value)
    const providerButton = document.querySelector('.sidebar_button')
    const providerButtonbuttonStyle = window.getComputedStyle(providerButton)
    const providerButtonMarginTop = parseInt(providerButtonbuttonStyle.marginTop)
    const providerButtonHeight = providerButton.clientHeight + providerButtonMarginTop
    const providerButtonOffsetHeight = selectedProviderIndex * providerButtonHeight
    if (providerButtonOffsetHeight < providerScroll.value.clientHeight / 2) {
        return
    }
    providerScroll.value.scrollTop = providerButtonOffsetHeight - (providerScroll.value.clientHeight - providerButtonHeight) / 2
}

const stopWatching = watchEffect(() => {
    if (dashboardStore.ready && providerScroll.value && menuList.value.length > 0) {
        nextTick(() => {
            autoProviderScroll(route.query.provider);
        })
        stopWatching()
    }
}, {
    flush: 'post'
})

const getProviderLogo = (p) => {
	if (p) {
        if (config.public.MERCHANT == "8mbets" && dashboardStore.data.currency == "BDT"  && p == "SABA") {
            return `${config.public.COMMON_BUCKET}game/provider_name/SABA_CRICKET_white.png`;
        } else {
            if(config?.public?.MOBILE_HOME_PROVIDER_LOGO){
                return `${config.public.COMMON_BUCKET}game/provider_name/${(p.toUpperCase())}${config.public.MOBILE_HOME_PROVIDER_LOGO}.png?v=${config.public.VERSION}`;
            }
            return `${config.public.COMMON_BUCKET}game/provider_name/${(p.toUpperCase())}_white.png?v=${config.public.VERSION}`;
        }
	} else {
		return $pub('/img/logo.png');
	}
}

const getGameImage = (p) => {
    if (p) {
		return `${config.public.COMMON_BUCKET}game/games/${selectedTab.value}/${p.toUpperCase()}/H5.png`;
	} else {
		return $pub('/img/logo.png');
	}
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
</script>


<style scoped>


.sidebar_button {
    width: 65px;
    height: 60px;
    border-radius: 10px;
    background: var(--sidebar-btn-bg);
    margin-top: 5px;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
}
.sidebar_button:last-child {
    margin-bottom: 5px;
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
    width: 100%;
    font-weight: 400;
    font-size: 9px;
    line-height: 11px;
    text-align: center;
}
.bu .sidebar_button .sidebar_button_content .text {
    font-size: 9px;
    line-height: 10px;
}
.sidebar_button.active {
    background: var(--sidebar-btn-bg-active);
    position: sticky;
    top: 0;
    bottom: 0;
    z-index: 1;
}

.tab_game {
    width: calc(100% - 10px);
    padding-bottom: 41%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--tab-game-bg);
    border-radius: 10px;
    position: relative;
	margin: 5px;
    overflow: hidden;
    outline: unset;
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

.tab_game .tab_bg.sport {
    background-image: url("~/assets/img/sport_bg.png");
    background-size: cover;
    width: 100%;
    height: 100%;
    position: absolute;
    right: 0;
    bottom: 0;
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
    left: 5%;
}

.tab_game .provider_img .provider_img_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.tab_game .game_img {
    width: 43%;
    position: absolute;
    right: 0;
    bottom: 0px;
}

.tab_game .game_img .game_img_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.slot .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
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
    width: 70%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.bingo .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
}

.bingo .tab_game .provider_img {
    width: 38%;
    position: absolute;
    top: 1%;
    left: 1%;
    transform: unset;
    z-index: 2;
}

.bingo .tab_game .game_img {
    width: 70%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.egames .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
}

.egames .tab_game .provider_img {
    width: 38%;
    position: absolute;
    top: 1%;
    left: 1%;
    transform: unset;
    z-index: 2;
}

.egames .tab_game .game_img {
    width: 70%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.card .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
}

.card .tab_game .provider_img {
    width: 38%;
    position: absolute;
    top: 1%;
    left: 1%;
    transform: unset;
    z-index: 2;
}

.card .tab_game .game_img {
    width: 70%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.fish .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
}

.fish .tab_game .provider_img {
    width: 38%;
    position: absolute;
    top: 1%;
    left: 1%;
    transform: unset;
    z-index: 2;
}

.fish .tab_game .game_img {
    width: 70%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.instantwin .tab_game {
	width: calc(50% - 10px);
    padding-bottom: 32%;
}

.instantwin .tab_game .provider_img {
    width: 38%;
    position: absolute;
    top: 1%;
    left: 1%;
    transform: unset;
    z-index: 2;
}

.instantwin .tab_game .game_img {
    width: 70%;
    height: auto;
    position: absolute;
    right: 0px;
    bottom: 0px;
    z-index: 1;
}

.hot_game .tab_game {
	width: calc(20% - 10px);
    padding-bottom: 0px;
    display: block;
    background: unset;
    border-radius: 0px;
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

@media (max-width: 767px) {
    .hot_game .tab_game {
        width: calc(33.333% - 10px);
    }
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