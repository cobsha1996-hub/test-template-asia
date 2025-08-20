<template>
    <div>
        <div class="sm:flex justify-center items-center min-h-[6rem] bg-black">
            <div
                class="sm:flex md:flex-row items-center gap-3 md:gap-8 py-5 sm:py-3 px-4 md:border-4 md:text-base predictor-user-info-container rounded-2xl">
                <div class="flex flex-col md:flex mr-2">
                    <div
                        class="w-20 flex flex-row items-center justify-center gap-2 md:w-32 h-7 text-white ranking-number-container text-sm font-extrabold rounded-md">
                        <span class="text-[10px] md:text-base">{{ $t('ranking') }}</span>
                        <span>{{ userData.rank_no || '-' }}</span>
                    </div>
                </div>
                <div class="flex justify-between items-center md:flex-row gap-4 md:gap-8 pt-3 sm:pt-0">
                    <div v-if="!userStore.loggedIn" class="text-white text-xl font-black">-</div>
                    <div v-else class="text-white text-xs md:text-sm font-black">{{ userStore.data.username }}</div>
                    <div class="text-[10px] text-white md:text-sm border-l pl-4">
                        <div>{{ $t('w/l_points') }}</div>
                        <div class="font-extrabold text-[15px] leading-4">{{ userData.total_score || '-' }}</div>
                    </div>
                    <button @click="checkUserLoggedIn"
                        class="flex justify-center items-center sm:min-w-[110px] px-3 py-1 sm:min-h-[35px] my-history-btn lg:text-sm text-xs leading-3 text-center font-black rounded-[30px] cursor-pointer">{{
                        $t('my_history') }}</button>
                </div>
            </div>
        </div>
        <div
            class="bg-banner bg-cover bg-[80%_0] md:bg-right bg-no-repeat w-full py-5 sm:py-9 pl-5 sm:pl-10 sm:min-h-[200px] md:grid items-center">
            <h2 class="text-[18px] sm:text-[32px] font-[900] leading-8 current-prize-pool-header">{{ $t('current_prize_pool') }}</h2>
            <h3 v-if="prizePoolData.currency && prizePoolData.prize"
                class="text-[28px] sm:text-[50px] font-[900] text-primary">{{ `${prizePoolData.currency}
                ${$fn(prizePoolData.prize)}` }}</h3>
            <p v-if="prizePoolData.prize_last_update" class="text-[12px] sm:text-[16px] last-updated-on-text">{{ `
                ${$t('last_updated_on')}: ${prizePoolData.prize_last_update}` }}</p>
        </div>
        <div class="py-2 bg-black md:py-5 px-4 text-center">
            <h1 class="text-[1.3rem] md:text-[35px] sm:pb-3 sm:font-extrabold text-white leading-8">{{
                $t('top_tipster_leaderboard') }}
            </h1>
            <p class="md:text-[17px] text-[0.75rem] text-white italic">{{ $t('all_prize_amounts_shown_are_in',
                { currency: $getCurrency()}) }} {{ }}
            </p>
        </div>
        <div
            class="bg-gray-700 sm:py-4 py-2 px-2 sm:px-6 md:px-8 lg:px-10 flex gap-1 flex-wrap justify-between items-center prediction-body-header">
            <div class="text-white font-extrabold text-xs md:text-sm lg:text-base xl:text-xl">
                <div v-if="leaderboardTableData.length">{{ $t('ends_in') }} {{ timeRemaining }}</div>
                <p v-else>{{ $t('prediction_has_ended') }}</p>
            </div>
            <div class="flex gap-2 items-center">
                <span class="text-white font-bold text-xs sm:text-base md:text-lg">{{
                    $t('winner_list_by_month')}}:</span>
                <PredictorMonthCalender @update-month-year="updateMonth" clickClose />
            </div>
        </div>
        <PredictorLeaderboardTable :data="leaderboardTableData[paginationData.current] || []" :paginationData="paginationData" :loading="loading" @getusername="handleName" @paginate="getLeaderboardData" />
        <PredictorHistoryModal :userDataValue="userData" :showHistory="showHistory && props.isActive"
            :showLoginModal="showLoginModal" :username="usernameData" @activeTab="handleTab" @close="() => {
                showLoginModal = false
                showHistory = false
                
            }" />
        <!-- INVALID EVENT MODAL START-->
        <Modal :show="false" @close="showModal = false" containerClass="!p-0 !bg-[white] !leading-6 !rounded-xl"
            clickClose :maxWidth="450">
            <div class="w-full bg-[var(--primary)] flex justify-center text-black leading-6 p-2 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"
                    class="text-2xl mt-[3px] mr-1">
                    <path fill="currentColor"
                        d="m8.4 17l3.6-3.6l3.6 3.6l1.4-1.4l-3.6-3.6L17 8.4L15.6 7L12 10.6L8.4 7L7 8.4l3.6 3.6L7 15.6zm3.6 5q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8" />
                </svg>
                <span class="uppercase font-black text-xl">{{ $t('fail') }}</span>
            </div>
            <div class="bg-white bg-image h-[150px] p-8 ">
                <div class="">
                    <span class="text-black">{{ $t('invalid_event') }}</span>
                </div>
                <div class="w-full flex justify-center">
                    <button type="button" @click="showModal = false"
                        class="bg-[var(--primary)] flex justify-center mt-5 text-black p-2 rounded-lg w-[140px] mr-3 font-medium">{{
                        $t('confirm') }}</button>
                </div>
            </div>
        </Modal>
        <!-- INVALID EVENT MODAL END-->
    </div>
</template>
<script setup>
const openCalender = ref(false)
const yearObject = ref({})
const timeRemaining = ref("")
const userStore = useUserStore()
const showLoginModal = ref(false);
const showHistory = ref(false);
let intervalId;
const { $api, $fn, $getCurrency, $toast } = useNuxtApp()

const emit = defineEmits(['activeTab', 'userPrizeData'])

const props = defineProps({
    isActive: {
        type: Boolean,
        default: false
    }
})
// FUNCTION FOR REDIRECT TO PREDECTION COMPONENT
const handleTab = (data) => {
    emit('activeTab', data)
}

// Function for showing how much time left
function getTimeRemainingInMonth() {
    if (!prizePoolData.value.last_date) {
        timeRemaining.value = ' - '
    }
    const now = new Date();
    const lastMonth = new Date(`${prizePoolData.value.last_date}${prizePoolData.value.timezone}`);
    const diff = lastMonth - now;
    if (!diff) {
        timeRemaining.value = ' - '
        return
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    const seconds = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
    const formattedTime = `${days}d ${hours}:${minutes}:${seconds}`;
    timeRemaining.value = formattedTime;
}
onMounted(() => {
    getTimeRemainingInMonth();
    intervalId = setInterval(() => {
        getTimeRemainingInMonth();
    }, 1000)
});

onBeforeUnmount(() => {
    clearInterval(intervalId);
})

const updateMonth = (yearObj) => {
    yearObject.value = yearObj
    openCalender.value = false
}

// FUNCTION TO SHOW MY HISTORY BASED ON USER LOGGEDIN
const checkUserLoggedIn = () => {
    usernameData.value = ""
    if (userStore.loggedIn) {
        showHistory.value = true;
    }
    else {
        showLoginModal.value = true;
    }
}

// FUNCTION FOR GETTING THE LEADERBOARD TABLE DATA
const leaderboardTableData = ref([])
const prizePoolData = ref({})
const userData = ref({})
const loading = ref(false)
const usernameData = ref("")
const paginationData = ref({
    pageCount: 0,
    current: 1
})
const getLeaderboardData = async (page = 1, clearCache) => {
    if (clearCache) {
        leaderboardTableData.value = []
    }
    if (leaderboardTableData.value[page]) {
        paginationData.value.current = page
        return
    }
    loading.value = true
    const params = userStore?.data?.uid ? { uid: userStore?.data?.uid } : {}
    params.skipSpamCheck = true
    params.rows = 10
    params.page = page
    const res = await $api('predictor/get-leaderboard-data', { ...params, year: yearObject.value.year, month: yearObject.value.month })
    loading.value = false
    if(!res.status){
        $toast(false, res.msg)
        return
    }
    paginationData.value = res.data.pagination
    leaderboardTableData.value[page] = res?.data?.match
    prizePoolData.value = res?.data?.prize_pool
    userData.value = res?.data?.user
    emit("userPrizeData", {userData: userData.value, prizeData: prizePoolData.value})
}
const handleName = (data)=>{
    usernameData.value = data
    showHistory.value = true
}

onMounted(()=>{
    getLeaderboardData()
})
// LEADERBOARD DATA API CALLING ON CHANGING MONTH
watch(()=>[yearObject.value, userStore.loggedIn],()=>{
    getLeaderboardData(1, true)
})
</script>

<style scoped>
.bg-banner {
    background-image: url('/img/prize-pool-banner.jpg?v=1');
}
</style>