<template>
    <div>
        <div v-if="gamesStore[type].ready && providerStore.ready" class="relative">
            <div v-if="mainStore.loadingGame" class="loading_bg">
                <Spinner></Spinner>
            </div>
            <div class="mt-5 bg-[#1A1A1A] px-[20px] py-[10px] rounded-[40px] flex items-center overflow-auto none-scrollbar" ref="providerTabList">
                <button @click="selectProviderTab(i, index)" v-for="(i, index) in gamesStore[type].list" :key="index" type="button" class="index_tab" :class="index == selected_index_tab ? 'active' : ''">{{index}}</button>
            </div>
            <div class="mt-5 home game_container" :key="gameListKey">
                <div v-for="g in gameList" :key="g.id" class="game_btn placeholder" :class="dashboardStore.maintenanceData[g.provider_id] ? 'maintenance' : ''">
                    <div class="game_btn_aspect_ratio"></div>
                    <img class="game_img" loading="lazy" :src="checkImg(g.img)" :alt="`${g.img}`">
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
                            <div class="maintenance_text_1">
                                <span v-if="dashboardStore.maintenanceData[g.provider_id].end_date != '-'">{{ $t('maintenance_note', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date, end_date: dashboardStore.maintenanceData[g.provider_id].end_date})}}</span>
                                <span v-else>{{ $t('maintenance_note_2', {start_date: dashboardStore.maintenanceData[g.provider_id].start_date})}}</span>
                            </div>
                            <div class="maintenance_text_2">[{{g.provider_name}}]</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-5">
                    <PaginationGame :totalPage="totalPage" :value="currentPage" @change="paginate"></PaginationGame>
            </div>
        </div>

        <div v-else class="relative">
            <div class="mt-5 bg-[#1A1A1A] px-[20px] py-[10px] rounded-[40px] flex items-center overflow-auto none-scrollbar">
                <button type="button" class="index_tab skeleton w-full h-[24px] !mr-0"></button>
            </div>
            <div class="mt-5 home game_container">
                <div v-for="i in 48" :key="i" class="game_btn">
                    <div class="game_btn_aspect_ratio skeleton"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    type: String
});
const route = useRoute();
const config = useRuntimeConfig();
const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore();
const providerStore = useProviderStore();
const mainStore = useMainStore();
const userStore = useUserStore();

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

const loaded = ref(true);

const providerTabList = ref();
const selected_index_tab = ref("ALL");
onMounted(() => {
    const homeProvider = window.localStorage.getItem('homeProvider');
    window.localStorage.removeItem("homeProvider")
    if (homeProvider) {
        selected_index_tab.value = homeProvider;
    }
})
const selectProviderTab = (e, name) => {
    currentPage.value = 1;
    selected_index_tab.value = name;
}

const currentPage = ref(1);
const paginate = (e) => {
    currentPage.value = e;
}

const gameListKey = ref(1)
const totalPage = ref(1)
function buildPagination(array, page_size, page_number) {
    totalPage.value = Math.ceil(array.length / page_size);
    gameListKey.value++
    return array.slice((page_number - 1) * page_size, page_number * page_size);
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

const playGame = (e) => {
    var game = {
        provider_name: e.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: e.provider_id,
        game_id: e.game_id,
        maintenance: dashboardStore.maintenanceData[e.provider_id]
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
    
    if (!gamesStore[props.type].list[selected_index_tab.value]) {
        return []
    }
    
    let allGames = gamesStore[props.type].list[selected_index_tab.value];

    // select the game for current page
    return buildPagination(allGames, 48, currentPage.value)
})

// Add watcher for route.params.provider
watch(() => route.params.provider, (newProvider) => {
    if (newProvider) {
        selected_index_tab.value = newProvider.toUpperCase();
    }
}, { immediate: true })
</script>


<style scoped>
.index_tab {
    text-transform: uppercase;
    font-weight: 700;
    font-size: 16px;
    color: #8F99A3;
    margin-right: 20px;
    position: relative;
}
.index_tab:before {
    content: "";
    width: 5px;
    height: 5px;
    border-radius: 100%;
    background-color: transparent;
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%);
    transition: all 0.3s;
}

.index_tab.active:before {
    background-color: #997DFF;
}
</style>