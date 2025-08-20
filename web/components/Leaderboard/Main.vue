<template>
    <div>
        <div v-if="baseRouteName != 'leaderboard'">
            <div v-if="requesting" class="loading_bg">
                <Spinner></Spinner>
            </div>
            <div class="bg-leaderboard-modal flex items-center text-lg py-[10px] px-[20px]">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-leaderboard text-xl mr-3"></Icon>
                <svg v-else class="mr-2 w-[20px] leaderboard-icon" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25"><path d="M17.008 22.316a7.7 7.7 0 0 0-1.227-.2 1.009 1.009 0 0 1-.91-1.031l.016-.616a11.069 11.069 0 0 1-2.359.265h-.012a11.069 11.069 0 0 1-2.359-.265c0 .207.01.415.016.616a1.008 1.008 0 0 1-.91 1.03 7.737 7.737 0 0 0-1.227.2c-.946.242-1.2.662-1.234 1.18.031.518.288.94 1.234 1.179a20.785 20.785 0 0 0 4.487.324 20.785 20.785 0 0 0 4.487-.324c.946-.24 1.2-.661 1.234-1.179-.033-.518-.29-.937-1.236-1.179Zm7.311-16.787a1.961 1.961 0 0 0-1.422-.632h-1.516c.013-.649.011-1.183-.008-1.474C21.29 1.897 20.227.597 17.962.316a46.878 46.878 0 0 0-10.881 0c-2.266.281-3.327 1.581-3.41 3.111-.02.293-.021.825-.008 1.474H2.104a1.961 1.961 0 0 0-1.421.628 2.6 2.6 0 0 0-.68 1.9 30.68 30.68 0 0 0 .375 3.656v.01a6.28 6.28 0 0 0 4.16 4.951 14.579 14.579 0 0 0 1.477.259 8.307 8.307 0 0 0 2.691 2.592 8.738 8.738 0 0 0 3.816.938 8.747 8.747 0 0 0 3.815-.938 8.307 8.307 0 0 0 2.7-2.6 14.29 14.29 0 0 0 1.43-.252 6.285 6.285 0 0 0 4.16-4.948v-.01a30.6 30.6 0 0 0 .375-3.656 2.581 2.581 0 0 0-.678-1.9ZM4.983 14.248a4.474 4.474 0 0 1-2.776-3.467 28.875 28.875 0 0 1-.351-3.432.738.738 0 0 1 .171-.538.161.161 0 0 1 .081-.055h1.619a30.211 30.211 0 0 0 .276 3.067 38.553 38.553 0 0 0 1.008 4.431l-.025-.006Zm9.632-.723a53.05 53.05 0 0 1-1.894-.655.579.579 0 0 0-.4 0c-.643.235-1.275.456-1.894.655a.681.681 0 0 1-.826-.639q-.045-1.037-.046-2.076a.626.626 0 0 0-.138-.388c-.444-.558-.883-1.1-1.309-1.633a.6.6 0 0 1 .342-.933c.683-.215 1.367-.433 2.045-.648a.649.649 0 0 0 .337-.25c.41-.59.815-1.184 1.2-1.774a.571.571 0 0 1 .973 0c.39.59.794 1.184 1.2 1.774a.648.648 0 0 0 .337.25c.677.215 1.36.434 2.044.648a.6.6 0 0 1 .342.933c-.425.528-.865 1.074-1.309 1.633a.626.626 0 0 0-.138.388q0 1.039-.046 2.076a.687.687 0 0 1-.82.639Zm8.179-2.742a4.481 4.481 0 0 1-2.762 3.461 38.315 38.315 0 0 0 1.005-4.42 30.224 30.224 0 0 0 .276-3.067h1.584a.159.159 0 0 1 .081.055.745.745 0 0 1 .167.537 28.8 28.8 0 0 1-.351 3.433Z"/></svg>
                <span>{{ $t("leaderboard") }}</span>
            </div>
        </div>
        <div v-if="loaded" class="leaderboard-content">
            <div v-if="menuStore.data.tournament && (typeof menuStore.data.tournament !== 'undefined')">
                <div v-if="list.length > 0" class="leaderboard-timer-container py-[5px] px-[20px]">
                    <Marquee>
                        <div class="flex gap-x-5">
                            <div v-for="r in list" :key="r.ranking" class="leaderboard-ranking-text text-[13px] md:text-sm flex items-center flex-shrink-0 grow-0">
                                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-countdown mr-1 text-lg"></Icon>
                                <img v-else class="w-[15px] mr-1" src="~/assets/img/leaderboard/time_icon.png" />
                                <span>{{ r.completed_date }} {{ r.username }}
                                    {{ $t( dashboardStore.ready && dashboardStore.data.tournament.turnover ? "turnover" : "deposit") }} 
                                    {{ $fn(r.total_amount, 2) }}</span>
                            </div>
                        </div>
                    </Marquee>
                </div>
                <div class="md:grid grid-cols-10 leaderboard-table-container">
                    <div class="grid md:block gap-3 md:col-span-2 leaderboard_left_bar relative" :class="`grid-cols-${tourTypes.length}`, isMobile ? 'leaderboard_left_bar_mobile' : 'leaderboard_left_bar_web'">
                        <button type="button" v-for="t in tourTypes" :key="t" @click="selTour = t" class="col-span-1 text-white w-full p-4 leaderboard_left_bar_btn text-sm" :class="{ 'leaderboard_left_bar_btn_active active !text-primary': selTour == t }">{{ $t(t) }}</button>
                        <div class="md:hidden h-[3px] bg-primary transition-all duration-300 absolute bottom-0" :style="tourTypeIndicatorPosition"></div>
                    </div>
                    <div class="col-span-8 leaderboard-ranking-container">
                        <div class="leaderboard-date-types flex items-center font-semibold relative px-4 md:px-0 py-3 md:py-0">
                            <div class="grid grow gap-2 md:gap-0" :class="`grid-cols-${drTypes.length}`">
                                <button v-for="(t, i) in drTypes" :key="t" class="col-span-1 rounded-2xl md:rounded-none border md:border-none py-2 px-[10px] md:p-4 text-xs md:text-sm text-white transition-all duration-300 leaderboard-cycle-btn" :class="{'active': selDr == i, 'leaderboard-date-range': isMobile}" @click="selDr = i">{{ $t(t) }}</button>
                            </div>
                            <div class="hidden md:block h-[3px] bg-primary transition-all duration-300 absolute bottom-0 leaderboard_underline" :style="drTypeIndicatorPosition"></div>
                        </div>
                        <div v-if="selTour != 'deposit'" class="overflow-y-auto p-3 md:px-4 md:py-3 none-scrollbar bg-black leaderboard-win-loss-header" ref="categoryList">
                            <div class="flex">
                                <button v-for="c in categories" :key="c.type" @click="selCategory = c.type" type="button"
                                    class="text-white whitespace-nowrap py-1 px-3 rounded-md text-sm" :class="{'bg-main merchant_text_color': selCategory == c.type}">
                                    {{ $t(`category_${c.type}`) }}
                                </button>
                            </div>
                        </div>
                        <div class="relative" :class="{'pb-[95px] md:pb-0': userStore.loggedIn}">
                            <div>
                                <div class="leaderboard-table-title text-center font-bold py-1">{{ leaderboardTitle }}</div>
                                <div v-if="list.length > 0" class="leaderboard-table-rank-container px-4 pt-3 leaderboard-table-container">
                                    <div class="leaderboard-table">
                                        <div class="head">
                                            <div class="tr grid grid-flow-col auto-cols-fr">
                                                <div class="col-span-1 th text-xs md:text-md">{{ $t('rank') }}</div>
                                                <div v-if="display.username" class="col-span-2 th text-xs md:text-md">{{ $t('username') }}</div>
                                                <div v-if="display.email" class="col-span-2 th text-xs md:text-md">{{ $t('email') }}</div>
                                                <div v-if="display.mobileno" class="col-span-2 th text-xs md:text-md">{{ $t('phone_number') }}</div>
                                                <div v-if="display.reward" class="col-span-3 th text-xs md:text-md">{{ $t('reward') }}</div>
                                                <div v-if="display.total_amount" class="col-span-2 th text-xs md:text-md">{{ $t(selTour) }}</div>
                                            </div>
                                        </div>
                                        <div class="body relative">
                                            <LeaderboardRank v-for="(rank, index) in upperRanks" :key="rank" :childClass="`relative z-10 rank-${index+1}`" :iconRank="index+1" :rank="rank" :display="display"/>
                                            <TransitionGroup v-if="!isMobile" name="fade">
                                                <LeaderboardRank v-for="rank in lowerRanks" :key="rank" :rank="rank" :display="display"/>
                                            </TransitionGroup>
                                            <TransitionGroup v-if="isMobile" name="fade">
                                                <LeaderboardRank v-for="rank in mobileRanks" :key="rank" :rank="rank" :display="display"/>
                                            </TransitionGroup>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="leaderboard-coming-soon py-5 text-center">
                                    {{ $t("coming_soon") }}
                                </div>
                            </div>
                            
                            <div v-if="userStore.loggedIn && userRanking && list.length > 0" class="mx-auto my-2 px-4" :class="{'fixed bottom-3 mx-auto left-0 right-0': isMobile}">
                                <div class="leaderboard-table leaderboard-footer bg-leaderboard-modal rounded-md">
                                    <div class="body">
                                        <LeaderboardRank :rank="userRanking" childClass="relative z-10 user-rank" :display="display" />
                                    </div>
                                </div>
                            </div>
                            <div v-if="selTour != 'deposit' && providers.length" class="p-2 flex items-center mx-4 my-3 gap-2 game-provider-msg-container">
                                <svg xmlns="http://www.w3.org/2000/svg" height="18" viewBox="0 -960 960 960" width="18"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" fill="#919191"/></svg>
                                <div class="text-xs game-provider-msg-content">
                                    {{ $t("game_provider_msg") }}
                                    <div class="flex items-center text-sm text-primary cursor-pointer"
                                        @click="viewProviders = true">
                                        {{ $t("view_game_providers") }} &gt;
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class=" leaderboard-coming-soon-else text-sm py-5 text-center">{{ $t("coming_soon") }}</div>
        </div>
        <div v-else class="leaderboard-content-coming-soon text-sm py-5 text-center">{{ $t("coming_soon") }}</div>
        <ViewGameProvidersModal :show="viewProviders" :list="list" :providers="providers" @close="viewProviders = false"></ViewGameProvidersModal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {isMobile} = useDevice()
const route = useRoute()
const getRouteBaseName = useRouteBaseName()
const baseRouteName = computed(() => {
    return getRouteBaseName(route)
})
const userStore = useUserStore()
const viewProviders = ref(false)
const providers = computed(() => {
    if (tournament.value && selTour.value != 'deposit') {
        return [...new Set(tournament.value[selTour.value].filter(i => i.date_type == drTypes.value[selDr.value])?.[0]['provider_name']?.map(i => i.split('-')?.[0].toUpperCase() || i.toUpperCase()))]
    }
    return []
})

const categories = ref([])
const selCategory = ref("")
const leaderboardTitle = ref("")
const localData = ref({})
const list = ref([])
const upperRanks = computed(() => {
    return list.value.slice(0 ,3)
});
const lowerRanks = computed(() => {
    if (list.value.length > 3) {
        let lowerRankRows = 7;
        if (list.value.length <= 3 + lowerRankRows) {
            return list.value.slice(3);
        }
        let frontSlicedList = list.value.slice(3 + lowerRankTick.value);
        let backSlicedList = list.value.slice(3, 3 + lowerRankTick.value);
        const slicedList = [...frontSlicedList, ...backSlicedList];
        return slicedList.slice(0, lowerRankRows);
    }
    return []
});

const mobileRanks = computed(() => {
    // if (list.value && list.value.length > 3) {
    //     return list.value.splice(3, list.value.length)
    // }
    // return []
    if (list.value.length > 3) {
        let lowerRankRows = 12;
        if (list.value.length <= 3 + lowerRankRows) {
            return list.value.slice(3);
        }
        let frontSlicedList = list.value.slice(3 + lowerRankTick.value);
        let backSlicedList = list.value.slice(3, 3 + lowerRankTick.value);
        const slicedList = [...frontSlicedList, ...backSlicedList];
        return slicedList.slice(0, lowerRankRows);
    }
    return []
})

const { $api, $toast } = useNuxtApp();
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore();

const tournament = computed(() => {
    if (menuStore.ready && dashboardStore.ready) {
        return menuStore.data.tournament?.[dashboardStore.data.currency];
    }
});

const tourTypes = computed(() => {
    if (tournament.value) {
        return Object.keys(
            menuStore.data.tournament?.[dashboardStore.data.currency]
        );
    }
    return []
})

const display = computed(() => {
    let obj = {
        total_amount: false,
        reward: false,
        username: false,
        email: false,
        mobileno: false
    }

    const tourData = localData.value[selTour.value];
    const drTypeData = drTypes.value?.[selDr.value];
    const displayData = tourData?.[drTypeData]?.display || tourData?.[drTypeData]?.[selCategory.value]?.display;

    if (displayData) {
        Object.keys(obj).forEach((key) => {
            obj[key] = displayData[key] == '1';
        });
    }

    return obj;
})

const selTour = ref("");
const tourTypeIndicatorPosition = computed(() => {
    let index = tourTypes.value.findIndex(i => i == selTour.value)
    return {
        width: `${100 / tourTypes.value.length}%`,
        left: `${(index / tourTypes.value.length) * 100}%`,
    }
});
watch(
    () => tourTypes.value,
    (newValue) => {
        if (newValue && newValue.length > 0 && !selTour.value) {
            selTour.value = newValue[0];
        }
    },
    {
        immediate: true,
    }
);

const drTypes = computed(() => {
    if (!tournament.value) return [];
    const t = tournament.value[selTour.value]?.map((i) => i.date_type) || [];
    return [...new Set(t)];
});

const selDr = ref(0);
const drTypeIndicatorPosition = computed(() => {
    return {
        width: `${100 / drTypes.value.length}%`,
        left: `${(selDr.value / drTypes.value.length) * 100}%`,
    };
});

watch(
    () => selTour.value,
    () => {
        selDr.value = 0;
    }
);

const loadCategory = async () => {
    const res = await $api("leaderboard/get-tournament-provider-category", {});
    if (!res.status) {
        $toast(false, res.msg);
        return;
    }
    categories.value = res.data;
    if (res.data.length) {
        selCategory.value = res.data[0].type;
    }
};

const loaded = ref(false);
onMounted(() => {
    loadCategory();
});

const categoryList = ref();

const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    categoryList.value.style.userSelect = "none";
    pos.value = {
        // The current scroll
        left: categoryList.value.scrollLeft,
        top: categoryList.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener("mousemove", mouseMoveHandler);
    document.addEventListener("mouseup", mouseUpHandler);
};
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    categoryList.value.scrollTop = pos.value.top - dy;
    categoryList.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    categoryList.value.style.removeProperty("user-select");
    document.removeEventListener("mousemove", mouseMoveHandler);
    document.removeEventListener("mouseup", mouseUpHandler);
};
watch(categoryList, (el) => {
    if (el) {
        categoryList.value.addEventListener("mousedown", mouseDownHandler);
    }
});

const userRanking = ref()
const requesting = ref(false);
const loadRankList = async (e) => {
    let data = null;
    if (selTour.value != "deposit") {
        data = localData.value[selTour.value]?.[drTypes.value[selDr.value]]?.[selCategory.value] || null;
    } else {
        data = localData.value[selTour.value]?.[drTypes.value[selDr.value]] || null;
    }

    if (!data) {
        let param = {
            currency: dashboardStore.data.currency,
            date_type: drTypes.value[selDr.value],
            type: selTour.value,
        };

        if (selTour.value != "deposit") {
            param.category = selCategory.value;
        }
        

        requesting.value = true;
        const res = await $api("leaderboard/get-leaderboard-detail", param);
        if (!res.status) {
            $toast(false, res.msg);
            return;
        }
        data = res.data
    }

    if (data) {
        let o = {...localData.value}
        if (typeof o[selTour.value] === 'undefined') {
            o[selTour.value] = {}
        } 

        if (typeof o[selTour.value][drTypes.value[selDr.value]] === 'undefined') {
            o[selTour.value][drTypes.value[selDr.value]] = {}
        } 

        if (selTour.value != 'deposit') {
            o[selTour.value][drTypes.value[selDr.value]][selCategory.value] = data
        } else {
            o[selTour.value][drTypes.value[selDr.value]] = data
        }

        localData.value = o
        list.value = data.item
        userRanking.value = Array.isArray(data.user_ranking) ? null : data.user_ranking
        leaderboardTitle.value = data.title
    }
    requesting.value = false;
    loaded.value = true;
    startRankTimer()
};

watch(() => userStore.loggedIn, (v) => {
    localData.value = {}
})

let lowerRankTick = ref(0);

let rankTimer = null;
const startRankTimer = () => {
    if (rankTimer) {
        clearInterval(rankTimer);
        rankTimer = null;
    }

    rankTimer = setInterval(() => {
        lowerRankTick.value++;
        if (lowerRankTick.value >= list.value.length - 3) {
            lowerRankTick.value = 0;
        }
    }, 3000);
};
onBeforeMount(() => {
    clearInterval(rankTimer);
    rankTimer = null;
});

watch([selTour, selCategory, selDr], () => {
    loadRank()
});
const loadRank = () => {
    if (
        menuStore.ready &&
        dashboardStore.ready &&
        selTour.value
        ) {
        if (selTour.value == 'deposit' || (selTour.value != 'deposit' && selCategory.value)) {
            lowerRankTick.value = 0;
            nextTick(()=>{
                loadRankList();
            }) 
        }
    }
}
onMounted(() => {
    loadRank()
})
</script>

<style scoped>
.inner_shadow {
    box-shadow: 0px -5px 9px 0px rgba(255, 255, 255, 0.5) inset;
    -webkit-box-shadow: 0px -5px 9px 0px rgba(255, 255, 255, 0.5) inset;
    -moz-box-shadow: 0px -5px 9px 0px rgba(255, 255, 255, 0.5) inset;
}

.ranking_box {
    width: 100%;
    background: rgb(43, 41, 44);
    background: linear-gradient(180deg, rgba(30,30,30,1) 0%, rgba(36,36,36,1) 100%);
}

.fade-move,
.fade-enter-active,
.fade-leave-active {
    transition: all 0.5s;
}

.fade-enter-from {
    opacity: 0;
    transform: translateY(30px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-30px);
}

.fade-leave-active {
    width: 100%;
    position: absolute;
}

:deep(.leaderboard-table .head .tr) {
    color: #fff;
    background: rgb(0,0,0);
    background: linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(74,74,74,1) 100%);
}

:deep(.leaderboard-table .head .th) {
    padding: 0.475rem;
    font-weight: 900;
    /* font-size: 0.875rem; */
    white-space: nowrap;
    text-align:center;
}

:deep(.leaderboard-table .body .td) {
    color: #fff;
    padding: 6px;
    display: grid;
    align-items: center;
}

:deep(.leaderboard-table .body .td:first-child) {
    color: #FFCD57;
}

:deep(.leaderboard-table .body .tr) {
    background: rgb(30,30,30);
    background: linear-gradient(180deg, rgba(30,30,30,1) 0%, rgba(36,36,36,1) 100%);
}

:deep(.leaderboard-table .body .tr.rank-1) {
    background: rgb(221,170,0);
    background: linear-gradient(270deg, rgba(221,170,0,1) 0%, rgba(221,127,0,1) 100%);
}

:deep(.leaderboard-table .body .tr.rank-2) {
    background: rgb(163,163,163);
    background: linear-gradient(270deg, rgba(163,163,163,1) 0%, rgba(60,72,82,1) 100%);
}

:deep(.leaderboard-table .body .tr.rank-3) {
    background: rgb(170,114,73);
    background: linear-gradient(270deg, rgba(170,114,73,1) 0%, rgba(80,54,24,1) 100%);
}
</style>
