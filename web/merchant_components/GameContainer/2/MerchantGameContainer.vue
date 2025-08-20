<template>
    <div>
        <div v-if="gamesStore[type].ready && providerStore.ready">
            <div class="mt-5 grid min-[384px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 min-[1800px]:grid-cols-10 gap-4 w-full pb-[10px]" ref="providerTabList">
                <button @click="selectProviderTab(i, index)" v-for="(i, index) in gamesStore[type].list" :key="index" type="button" class="block" :class="index == selected_index_tab ? 'active' : ''">
                    <div class="tab_btn_bg relative overflow-hidden p-2">
                        <template v-if="config.public.MERCHANT == 'dis88'">
                            <template v-if="getMaintenanceStatus(index)">
                                <img class="maintenance-tag" draggable="false" src="/img/icons/warning.png" alt="warning" />
                            </template>
                            <template v-else>
                                <div v-if="providerStore.meta[type][index] && providerStore.meta[type][index].show_hot == 1" class="provider_hot_tag_2">
                                    <img class="w-[35px] select-none" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
                                </div>
                                <img v-else-if="providerStore.meta[type][index] && providerStore.meta[type][index].show_new == 1" class="app_tag select-none" draggable="false" src="/img/icons/new_tag.png" alt="new_tag" />
                            </template>
                        </template>
                        <template v-else>
                            <template v-if="getMaintenanceStatus(index)">
                                <img class="maintenance-tag" draggable="false" src="/img/icons/warning.png" alt="warning" />
                            </template>
                            <template v-else>
                                <div v-if="providerStore.meta[type][index] && providerStore.meta[type][index].show_hot == 1" class="provider_hot_tag">
                                    <img class="w-[20px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                                </div>
                                <img v-else-if="providerStore.meta[type][index] && providerStore.meta[type][index].show_new == 1" class="app_tag select-none" draggable="false" src="/img/icons/new_tag.png" alt="new_tag" />
                            </template>
                        </template>
                        <img v-if="providerStore.meta[type][index] && providerStore.meta[type][index].show_vpn == 1" class="app_tag select-none" draggable="false" src="/img/icons/vpn_tag.png" alt="vpn_tag" />
                        <img class="h-full select-none invert" draggable="false" :src="getProviderLogo(index)" :alt="`provider_${index}`" />
                    </div>
                    <!-- <div class="tab_btn_text text-center text-xs mt-2 uppercase">{{index}}</div> -->
                </button>
                
                <button v-for="i in providerListAPP" :key="`${i.providerName}_app`" @click="openAPP(i)" type="button" class="block">
                    <div class="tab_btn_bg relative overflow-hidden">
                        <img class="app_tag select-none" draggable="false" src="/img/icons/app_tag.png" alt="app_tag" />
                        <img class="w-[30px] select-none" draggable="false" :src="getProviderLogo(i.providerName)" :alt="`provider_${i.providerName}`" />
                    </div>
                    <!-- <div class="tab_btn_text text-center text-xs mt-2 uppercase">{{i.providerName}}</div> -->
                </button>
            </div>

            <div class="mt-5 flex justify-between items-center">
                <div class="inline-flex items-center py-[10px] cat-btn-container">
                    <button @click="selectedCategoryFunction(1)" type="button" class="category_btn mr-5" :class="selectedCategory == 1 ? 'active' : ''">
                        <div class="text">{{$t("all_games")}}</div>
                    </button>
                    <button @click="selectedCategoryFunction(2)" type="button" class="category_btn mr-5" :class="selectedCategory == 2 ? 'active' : ''">
                        <div class="text">{{$t("hot_games")}}</div>
                    </button>
                    <button @click="selectedCategoryFunction(3)" type="button" class="category_btn mr-5" :class="selectedCategory == 3 ? 'active' : ''">
                        <div class="text">{{$t("new_games")}}</div>
                    </button>
                </div>
                <DForm novalidate>
                    <div class="search_box">
                        <div class="relative">
                            <input v-model="game_input" @input="searchBuffer()" type="text" class="search_input border_search_custom" :placeholder="$t('search_game_dot')" autocapitalize="off">
                            <svg v-if="game_input"  @click="game_input = ''; handleSearch()" class="clean_search" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                            </svg>
                        </div>
                        <!-- <button v-if="config.public.ENV == 'production'" type="submit" class="search_btn rounded-r-[10px] h-[40px] aspect-square px-3 flex justify-center items-center mx-auto">
                            <svg xmlns="http://www.w3.org/2000/svg" width="23.992" height="25.744" viewBox="0 0 23.992 25.744">
                                <g id="Icon_feather-search" data-name="Icon feather-search" transform="translate(-10.5 -7)">
                                    <path id="Path_47" data-name="Path 47" d="M22.014,13.695a8.984,8.984,0,0,1-8.757,9.195A8.984,8.984,0,0,1,4.5,13.695,8.984,8.984,0,0,1,13.257,4.5a8.984,8.984,0,0,1,8.757,9.195Z" transform="translate(7.5 4)" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>
                                    <path id="Path_48" data-name="Path 48" d="M30.689,30.689l-5.714-5.714" transform="translate(1.682 -0.066)" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>
                                </g>
                            </svg>
                        </button> -->
                    </div>
                </DForm>
            </div>
            <div v-if="gameList.length > 0" class="game_container" :key="gameListKey">
                <div v-if="mainStore.loadingGame" class="loading_bg">
                    <Spinner></Spinner>
                </div>
                <div v-if="gameList[0]" class="game_container_main">
                    <div class="aspect_ratio_box"></div>
                    <!-- <div class="game_container_main_bg">
                        <img class="w-full h-full" :src="checkImg(gameList[0].img)" :alt="`${gameList[0].img}`" loading="lazy">
                    </div> -->
                    <div v-for="i in 1" class="game_btn placeholder" ref="gameRefs">
                        <div class="game_btn_aspect_ratio"></div>
                        <img class="game_img" :src="checkImg(gameList[0].img)" :alt="`${gameList[0].img}`" loading="lazy">
                        <img v-if="gameList[0].hot_game == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                        <img v-else-if="gameList[0].new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                        <div class="game_btn_content" :class="checkFavourite(gameList[0])">
                            <div class="game_btn_section">
                                <!-- <button @click="favouriteGame(gameList[0])" type="button" class="text-base text-[#fff] bg-[var(--primary)] py-[5px] w-full rounded-[50px]">{{$t("favourite")}}</button> -->
                                <button @click="playGame(gameList[0])" type="button" class="mt-3 text-base bg-playnow-btn py-[5px] w-full rounded-[50px]">{{$t("play_now")}}</button>
                            </div>
                            <div class="game_btn_content_text">{{(gameList[0].game_lang && gameList[0].game_lang[mainStore.lang]) ? gameList[0].game_lang[mainStore.lang] : gameList[0].game_name}}</div>
                            <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                            </svg> -->
                        </div>
                    </div>
                    <div v-if="dashboardStore.maintenanceData[gameList[0].provider_id]" class="maintenance_box">
                        <div class="maintenance_text">
                            <div class="maintenance_text_1">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[gameList[0].provider_id].start_date, end_date: dashboardStore.maintenanceData[gameList[0].provider_id].end_date})}}</div>
                            <div class="maintenance_text_2">[{{gameList[0].provider_name}}]</div>
                        </div>
                    </div>
                </div>
                <div class="game_container_top">
                    <div v-for="g in topGameList" :key="g.id" class="game_btn placeholder" ref="gameRefs" :class="dashboardStore.maintenanceData[g.provider_id] ? 'maintenance' : ''">
                        <div class="game_btn_aspect_ratio"></div>
                        <img class="game_img" :src="checkImg(g.img)" :alt="`${g.img}`" loading="lazy">
                        <img v-if="g.hot_game == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                        <img v-else-if="g.new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                        <div class="game_btn_content" :class="checkFavourite(g)">
                            <div class="game_btn_section">
                                <!-- <button @click="favouriteGame(g)" type="button" class="text-base text-[#fff] bg-[var(--primary)] py-[5px] w-full rounded-[50px]">{{$t("favourite")}}</button> -->
                                <button @click="playGame(g)" type="button" class="mt-3 text-base bg-playnow-btn py-[5px] w-full rounded-[50px]">{{$t("play_now")}}</button>
                            </div>
                            <div class="game_btn_content_text">{{(g.game_lang && g.game_lang[mainStore.lang]) ? g.game_lang[mainStore.lang] : g.game_name}}</div>
                            <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                            </svg> -->
                        </div>
                        <div v-if="dashboardStore.maintenanceData[g.provider_id]" class="maintenance_box">
                            <div class="maintenance_text">
                                <div class="maintenance_text_1">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date, end_date: dashboardStore.maintenanceData[g.provider_id].end_date})}}</div>
                                <div class="maintenance_text_2">[{{g.provider_name}}]</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="game_container_bottom">
                    <div v-for="g in bottomGameList" :key="g.id" class="game_btn placeholder" ref="gameRefs" :class="dashboardStore.maintenanceData[g.provider_id] ? 'maintenance' : ''">
                        <div class="game_btn_aspect_ratio"></div>
                        <img class="w-full h-full game_img" :src="checkImg(g.img)" :alt="`${g.img}`" loading="lazy">
                        <img v-if="g.hot_game == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/hot-tag.png`" alt="hot-tag" loading="lazy">
                        <img v-else-if="g.new == 1" class="game_hot_icon" :src="`${config.public.STATIC_ROOT}img/icons/new-tag.png`" alt="new-tag" loading="lazy">
                        <div class="game_btn_content" :class="checkFavourite(g)">
                            <div class="game_btn_section">
                                <!-- <button @click="favouriteGame(g)" type="button" class="text-base text-[#fff] bg-[var(--primary)] py-[5px] w-full rounded-[50px]">{{$t("favourite")}}</button> -->
                                <button @click="playGame(g)" type="button" class="mt-3 text-base bg-playnow-btn py-[5px] w-full rounded-[50px]">{{$t("play_now")}}</button>
                            </div>
                            <div class="game_btn_content_text">{{(g.game_lang && g.game_lang[mainStore.lang]) ? g.game_lang[mainStore.lang] : g.game_name}}</div>
                            <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                            </svg> -->
                        </div>
                        <div v-if="dashboardStore.maintenanceData[g.provider_id]" class="maintenance_box">
                            <div class="maintenance_text">
                                <div class="maintenance_text_1">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date, end_date: dashboardStore.maintenanceData[g.provider_id].end_date})}}</div>
                                <div class="maintenance_text_2">[{{g.provider_name}}]</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-5 w-full">
                    <PaginationGame :totalPage="totalPage" :value="currentPage" @change="paginate"></PaginationGame>
                </div>
            </div>
            <div v-else class="text-center mt-[20px] text-sm no_game_found_text_color">{{$t("no_games_found")}}</div>
        </div>
        <div v-else>
            <div class="mt-5 flex justify-between items-center">
                <div class="inline-flex items-center border-[1px] cat-btn-container rounded-[30px] px-[20px] py-[10px]">
                    <button type="button" class="category_btn skeleton w-[400px] h-[24px]"> </button>
                </div>
                <div class="skeleton w-[279px] h-[40px]"></div>
            </div>
            <div class="mt-5 flex items-center w-full overflow-auto light-scrollbar-h pb-[10px]">
                <div class="skeleton w-full h-[70px]"></div>
            </div>
            <div class="game_container">
                <div class="game_container_main">
                    <div class="skeleton w-full h-full"></div>
                </div>
                <div class="game_container_top">
                    <div v-for="i in 10" :key="i" class="game_btn">
                        <div class="game_btn_aspect_ratio skeleton"></div>
                    </div>
                </div>
                <div class="game_container_bottom">
                    <div v-for="i in 35" :key="i" class="game_btn">
                        <div class="game_btn_aspect_ratio skeleton"></div>
                    </div>
                </div>
            </div>
        </div>

        <AppModal :show="appModal" :appModalData="appModalData" @close="appModal = false"></AppModal>

    </div>
</template>

<script setup>
const props = defineProps({
    type: String
});
const route = useRoute();
const config = useRuntimeConfig();
const localePath = useLocalePath();
const router = useRouter();
const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore();
const mainStore = useMainStore();
const userStore = useUserStore();
const { $pub } = useNuxtApp();
const providerStore = useProviderStore();
const { screenHeight, screenWidth } = useScreenHeight();

const gameRefs = ref([])
const selectedCategory = ref(1);
onMounted(() => {
    const category = window.localStorage.getItem('category');
    window.localStorage.removeItem("category")
    window.localStorage.removeItem("homeProvider")
    if (category) {
        selectedCategory.value = category;
    }
})
const selectedCategoryFunction = (e) => {
    selectedCategory.value = e;
    game_input.value = "";
    searchTerm.value = "";
    currentPage.value = 1;
}

let bufferTimer = null
const searchBuffer = () => {
    if (bufferTimer) {
        clearTimeout(bufferTimer)
    }
    bufferTimer = setTimeout(() => {
        handleSearch()
        clearTimeout(bufferTimer)
        bufferTimer = null
    }, 300)
}

onBeforeUnmount(() => {
    clearTimeout(bufferTimer)
    bufferTimer = null
})

const game_input = ref("");
const searchTerm = ref('')
const handleSearch = async () => {
    searchTerm.value = game_input.value
}

const wait = (miliseconds) => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve()
        }, miliseconds)
    })
}

const providerTabList = ref();
const selected_index_tab = ref("ALL");
const selectProviderTab = (e, name) => {
    if (name == selected_index_tab.value) {
        return;
    }
    game_input.value = "";
    searchTerm.value = "";
    currentPage.value = 1;
    selected_index_tab.value = name;
    route.params.provider = name;
    history.state.current = localePath(`/${props.type}/${name}`);
    history.pushState(history.state, "", localePath(`/${props.type}/${name}`));
    $setMeta()
}

const currentPage = ref(1);
const paginate = (e) => {
    currentPage.value = e;
}

const gameListKey = ref(1)
const totalPage = ref(1)
function buildPagination(array, page_size, page_number) {
    let curr_page_number = page_number;
    
    if(localStorage.getItem('lastgame')) {
        let game_hash = localStorage.getItem('lastgame')
        let game_index = array.map(e => e.game_id).indexOf(game_hash)
        if (game_index >= 0) {
            curr_page_number = Math.ceil((game_index + 1) / page_size)
            currentPage.value = curr_page_number;
        }
    }

    totalPage.value = Math.ceil(array.length / page_size);
    gameListKey.value++
    return array.slice((curr_page_number - 1) * page_size, curr_page_number * page_size);
}

watch(gameListKey, (ko, kn) => {
    if (ko != kn) {
        gameRefs.value = [];
    }
})

watchEffect(() => {
	if (gameRefs.value.length > 0) {
        nextTick(() => {
            if(localStorage.getItem('lastgame')) {
                let game_hash = localStorage.getItem('lastgame')
                window.localStorage.removeItem("lastgame")
                let game_ref_index = gameList.value.findIndex(e => e.game_id == game_hash)
                if (game_ref_index >= 0 && gameRefs.value[game_ref_index]) {
                    setTimeout(() => {
                        const element = gameRefs.value[game_ref_index]
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition - 50 - (screenWidth.value >= 1024 ? 90 : 50);
                        window.scrollBy({
                            top: offsetPosition,
                            behavior: "smooth"
                        });
                    }, 1000)
                }
            }
        })
    }
}, {
	flush: 'post'
})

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

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_long_white/${p.toUpperCase()}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const playGame = (e) => {
    var game = {
        provider_name: e.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: e.provider_id,
        game_id: e.game_id,
        maintenance: dashboardStore.maintenanceData[e.provider_id],
        category: selectedCategory.value
    }
    gamesStore.playGame(game);
}

const checkFavourite = (e) => {
    var checkGameFavourite = mainStore.userFavourite.find(obj => obj == e.game_id);
    if (checkGameFavourite) {
        return "favourite"
    } else {
        return ""
    }
}

const favouriteGame = async(e) => {
	if (userStore.loggedIn) {
        var checkGameFavourite = mainStore.userFavourite.find(obj => obj == e.game_id);
        if (checkGameFavourite) {
            const findGameID = mainStore.userFavourite.indexOf(e.game_id);
            mainStore.userFavourite.splice(findGameID, 1);
        } else {
            mainStore.userFavourite.push(e.game_id);
        }
	} else {
		mainStore.loginModal = true;
	}
}

const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    providerTabList.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: providerTabList.value.scrollLeft,
        top: providerTabList.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    providerTabList.value.scrollTop = pos.value.top - dy;
    providerTabList.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    providerTabList.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(providerTabList, (el) => {
    if (el) {
        providerTabList.value.addEventListener('mousedown', mouseDownHandler);
    }
})

const gameList = computed(() => {
    if (!providerStore.ready || !gamesStore[props.type].ready) {
        return []
    }
    var obj = gamesStore[props.type].list;
    if (route.params.provider) {
        selected_index_tab.value = route.params.provider.toUpperCase();
    } else {
        selected_index_tab.value = Object.keys(obj)[0];
    }
    if (!gamesStore[props.type].list[selected_index_tab.value]) {
        return []
    }
    
    let allGames = []

    if (selectedCategory.value == 1) { // all games
        allGames = gamesStore[props.type].list[selected_index_tab.value]
    } else if (selectedCategory.value == 2) { // hot games
        allGames = gamesStore[props.type].list[selected_index_tab.value].filter(game => game.hot_game == 1)
    } else if (selectedCategory.value == 3) { // fav games
        allGames = gamesStore[props.type].list[selected_index_tab.value].filter(game => game.new == "1")
    } else if (selectedCategory.value == 4) { // fav games
        allGames = gamesStore[props.type].list[selected_index_tab.value].filter(game => mainStore.userFavourite.indexOf(game.game_id) !== -1);
    } else { // favorite, temporary return empty
        return []
    }


    // filter by search term
    if (searchTerm.value) {
        allGames = allGames.filter(game => {
            let gameNameUpperCase = (game.game_lang && game.game_lang[mainStore.lang]) ? game.game_lang[mainStore.lang].toUpperCase() : game.game_name.toUpperCase()
            let searchTermUpperCase = searchTerm.value.toUpperCase()
            return gameNameUpperCase.indexOf(searchTermUpperCase) > -1
        })
    }

    // select the game for current page
    return buildPagination(allGames, 46, currentPage.value)
})

const topGameList = computed(() => {
    return gameList.value.slice(1, 11)
})

const bottomGameList = computed(() => {
    return gameList.value.slice(11)
})


// APP LIST
const providerListAPP = computed(()=> {
    if (providerStore.ready && providerStore.data && providerStore.data[props.type]) {
        var totalGame = [];
        var arrayAPP = providerStore.data[props.type].filter(obj => obj.mobile_status == '1');
        for (let i = 0; i < arrayAPP.length; i++) {
            totalGame.push(arrayAPP[i]);
        }
        return totalGame; 
    }
    return []
})

const { $api, $toast, $setMeta } = useNuxtApp()
const appModal = ref(false);
const appModalData = ref({
    provider: "",
    provider_name: "-",
    username: "-",
    password: "-",
    url: "-",
    provider_data: null,
});

const openAPP = async (e) => {
    if (!userStore.loggedIn) {
        mainStore.loginModal = true;
        return
    }
    if (mainStore.loadingGame == true) {
        return;
    }
    mainStore.loadingGame = true;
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

    appModal.value = true;
    mainStore.loadingGame = false;
}

const getMaintenanceStatus = (p) => {
    if (providerStore.data[props.type]) {
        var getProviderData = providerStore.data[props.type].find(obj => obj.providerName == p);
        if (getProviderData && getProviderData.id && dashboardStore.maintenanceData && dashboardStore.maintenanceData[getProviderData.id]) {
            return true;
        }
        return false;
    }
    return false;
}
</script>

<style scoped>
.category_btn {
    display: flex;
    align-items: center;
}
.category_btn svg {
    width: 20px;
    height: 20px;
    margin-right: 5px;
}
.category_btn svg path {
    fill: var(--category-btn);
    transition: all 0.3s;
}
.category_btn .text {
    font-weight: 700;
    font-size: 16px;
    color: var(--category-btn);
    transition: all 0.3s;
}

.category_btn.active svg path {
    fill: var(--category-svg-active);
}
.category_btn.active .text {
    color: var(--category-btn-active);
}
.clean_search {
    width: 20px;
    height: 20px;
    cursor: pointer;
    position: absolute;
    top: 50%;
    right: 10px;
    transform: translateY(-50%);
}

.provider_hot_tag {
    position: absolute;
    top: 0px;
    left: 0px;
}

.provider_hot_tag_2 {
    position: absolute;
    top: -10px;
    left: -5px;
}

.border_search_custom{
    border-radius: 50px !important;
}

.maintenance-tag {
    width: 20px;
    position: absolute;
    top: 5px;
    left: 5px;
    -webkit-user-select: none;
    -moz-user-select: none;
    user-select: none;
}
</style>