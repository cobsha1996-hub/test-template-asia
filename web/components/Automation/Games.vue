<template>
    <div v-if="gamesStore[type].ready" class="p-2">
        <div class="my-3">{{$t('games')}}</div>
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-2">
            <div class="p-3 border border-line rounded-md flex flex-col justify-between w-full" v-for="g in gamesList" :key="g.id">
                <div>{{ g.game_name }}</div>
                <button @click="playGame(g)" type="button" :id="`${type}_${provider}_${g.game_id}_${g.game_name}_play`" class="mt-3 text-xs bg-playnow-btn text-text-base py-[5px] w-full rounded-[50px]">{{$t("play_now")}}</button>
            </div>
        </div>
    </div>
</template>

<script setup>
const gamesStore = useGamesStore();
const dashboardStore = useDashboardStore();
const mainStore = useMainStore();
const userStore = useUserStore();
const emit = defineEmits(['triggerLogin'])

const props = defineProps({
    type: String,
    provider: String
})

const playGame = (g) => {
    if (!userStore.loggedIn) {
        emit('triggerLogin')
        return
    }
    var game = {
        provider_name: g.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: g.provider_id,
        game_id: g.game_id,
        maintenance: null
    }

    mainStore.isAutomation = true
    mainStore.automationRoute = '/auto-game'
    localStorage.setItem('local-automation', JSON.stringify({
        is_automation: true,
        route: '/auto-game',
    }))

    gamesStore.playGame(game)
}

const gamesList = computed(() => {
    if (!gamesStore[props.type].ready) return []
    return gamesStore[props.type].list[props.provider] || []
})

onMounted(() => {
    mainStore.isAutomation = true;
    mainStore.automationRoute = '/auto-game';

    nextTick(() => {
        gamesStore.getGames('sport')
    })
})

onDeactivated(() => {
    mainStore.isAutomation = false;
    mainStore.automationRoute = '';
})
</script>