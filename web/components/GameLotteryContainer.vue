<template>
    <div>
        <div v-if="gamesStore[type].ready" class="container">
            <div class="lottery_tab_container">
                <button @click="selectProviderTab(i, index)" v-for="(i, index) in gamesStore[type].list" :key="index" type="button" class="lottery_tab_btn" :class="index == selected_index_tab ? 'active' : ''">
                    {{index}}
                </button>
            </div>
            <div v-if="gameList.length > 0" class="mt-10 w-full lg:w-[1000px] mx-auto relative">
                <div v-if="mainStore.loadingGame" class="loading_bg">
                    <Spinner></Spinner>
                </div>
                <div class="lottery_game_container" :key="gameListKey">
                    <button @click="playGame(g)" v-for="g in gameList" :key="g.id" type="button" class="lottery_game_btn">
                        <div class="lottery_game_img" :style="`background-image: url(${checkImg(g.img)});`">
                            <div class="lottery_game_img_aspect_ratio"></div>
                            <template v-if="ratioInfoDisplay">
                                <div v-for="(value, key) in providerStore.data['lottery']" :key="key">
                                    <div v-if="value.providerName == g.provider_name  && value.ratio" class="lottery-ratio-info">{{dashboardStore.data.currency}} {{value.ratio}} = 1</div>
                                </div>
                            </template>   
                        </div>
                         <div v-if="['jw8','nex191'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)">
                            <img v-if="providerStore.meta['lottery'][g.provider_name] && providerStore.meta['lottery'][g.provider_name].show_vpn == 1" class="vpn_tag select-none" draggable="false" src="/img/icons/VPN.png" alt="vpn_tag" />
                         </div>
                        <div class="text-base mt-2 game-name-text">{{(g.game_lang && g.game_lang[mainStore.lang]) ? g.game_lang[mainStore.lang] : g.game_name}}</div>
                    </button>
                </div>
                <div class="mt-5 w-full">
                    <PaginationGame :totalPage="totalPage" :value="currentPage" @change="paginate"></PaginationGame>
                </div>
            </div>
            <div v-else class="text-center mt-[20px] text-sm no-games-found-text">{{$t("no_games_found")}}</div>
        </div>
        <div v-else class="container">
            <div class="lottery_tab_container">
                <div class="skeleton w-[300px] h-[34px]"></div>
            </div>

            <div class="mt-10 w-full lg:w-[1000px] mx-auto relative">
                <div class="lottery_game_container">
                    <div v-for="i in 8" :key="i" class="skeleton w-[180px] h-[212px] m-2"></div>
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
const localePath = useLocalePath();
const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore();
const mainStore = useMainStore();
const providerStore = useProviderStore();
const { $setMeta } = useNuxtApp()

const game_input = ref("");
const searchTerm = ref('')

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
    $setMeta();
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
    if (!gamesStore[props.type].ready) {
        return []
    }
    if (route.params.provider) {
        selected_index_tab.value = route.params.provider.toUpperCase();
    }

    if (!gamesStore[props.type].list[selected_index_tab.value]) {
        return []
    }
    let allGames = gamesStore[props.type].list[selected_index_tab.value];
    // select the game for current page
    return buildPagination(allGames, 10, currentPage.value)
})

const ratioInfoDisplay = computed(() => {
  const merchant = config.public.MERCHANT;
  const currency = dashboardStore.data?.currency;
  const env = config.public.ENV;
  return (
    (merchant === 'jw8' && currency === 'IDR') ||
    (merchant === 'champ191' && ['IDR', 'VND'].includes(currency))
  );
});

</script>

<style scoped>
.lottery_game_container {
    width: 100%;
    position: relative;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.lottery_game_btn {
    margin: 10px;
    width: calc(20% - 20px);
    position: relative;
}

.lottery_game_img {
    width: 100%;
    border-radius: 10px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
}

.lottery_game_img .lottery_game_img_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.lottery_tab_container {
    display: inline-flex;
    margin: 50px auto 0px auto;
    background-color: rgba(0,0,0,0.5);
    padding: 10px;
    border-radius: 50px;
    position: relative;
    left: 50%;
    transform: translateX(-50%);
}

@media (max-width: 1200px) {
    .lottery_game_btn {
        width: 150px;
        max-width: 100%;
        margin: 5px auto;
    }
}

.lottery_game_container .lottery-ratio-info {
  color: white;
  position: absolute;
  border-radius: 9999px;
  font-size: 14px;
  text-align: center;
  background-color: var(--game-tab-menu-bg);
  z-index: 50;
  padding-left: 16px;
  padding-right: 16px;
  right: 10px;
  bottom: 35%;
}

@media (min-width: 1024px) {
  .lottery_game_container .lottery-ratio-info {
    bottom: 30%;
  }
}

</style>