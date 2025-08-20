<template>
    <div>
        <!-- MY HISTORY MODAL  START-->
        <Modal :show="showHistoryModal" @close="handleModalClose" :max-width="900"
            containerClass="history-modal relative">
            <button type="button"
                class="absolute right-[10px] top-[15px] text-black bg-white w-[30px] sm:w-[45px] h-[30px] sm:h-[45px] rounded-[50%] text-[18px] sm:text-[30px] font-[900] cursor-pointer"
                @click="handleModalClose">&times;</button>
            <div class="py-2 px-2 sm:px-8  h-full w-full">
                <h2 class="text-black text-center md:pb-2 text-lg sm:text-2xl lg:text-3xl font-[900] leading-tigh history-modal-header">
                    <span v-if="!props.username">{{$t('my_history') }}</span>
                    <span v-else>{{ $t('tipster_overview') }}</span>
                </h2>
                <div v-if="!props.username"
                    class="mt-6 px-2 sm:px-6 py-1 md:py-2 rounded-lg flex gap-2 sm:gap-4 items-center justify-between history-modal-header-tab">
                    <div class="text-[12px] sm:text-sm md:text-base text-white flex gap-4 items-center justify-center">
                        <div class="pr-1 sm:pr-2">
                            <p>{{ $t('my_ranking') }} :</p>
                            <p>{{ userData.rank_no || '-' }}</p>
                        </div>
                        <div class="h-9 w-[2px] bg-white"></div>
                        <div>
                            <p>{{ $t('win_loss_points') }}:</p>
                            <p>{{ userData.total_score || '-' }}</p>
                        </div>
                    </div>
                    <div>
                        <button type="button" @click="handleGoToPrediction"
                            class="text-[12px] sm:text-sm md:text-base font-semibold footballText rounded-2xl bg-[var(--primary)] px-[4px] sm:px-6 py-1">{{
                            $t('predict_now') }}</button>
                    </div>
                </div>
                <div class="my-4 flex gap-2 justify-start items-center">
                    <div class="text-black text-sm font-semibold history-modal-recent">{{ $t('recent_form') }}</div>
                    <div class="h-4 w-[2px] bg-black"></div>
                    <button v-if="activeTabs.length" type="button" class="flex gap-1 items-center"
                        @click="activeTabs = []">
                        <svg class="text-black" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 21 21">
                            <g fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="round"
                                stroke-linejoin="round">
                                <path d="M14.5 3.5c2.414 1.377 4 4.022 4 7a8 8 0 1 1-8-8" />
                                <path d="M14.5 7.5v-4h4" />
                            </g>
                        </svg>
                        <span class="text-black text-sm font-semibold history-modal-recent">{{ $t('reset_view') }}</span>
                    </button>
                </div>
                <div class="my-6">
                    <div class="flex gap-2 sm:gap-6 items-center justify-between w-full m-auto text-center">
                        <div v-for="(item, index) in winDrawArryOptions" :key="index"
                            @click="handleActiveTabs(item.data)"
                            class="py-1 px-4 sm:px-8 full text-base leading-5 rounded-[10px] cursor-pointer flex-grow history-modal-tabs"
                            :class="activeTabs.includes(item.data) ? 'text-primary active border-[2px] border-primary' : 'non-active'">
                            <div class="font-black text-sm sm:text-[16px]">{{ item.text }}</div>
                            <div class="text-sm sm:text-[16px]">{{ item.value }}</div>
                        </div>
                    </div>
                </div>
                <div class="overflow-x-scroll light-scrollbar-h min-h-[360px] md:h-[420px]">
                    <table class="min-w-full bg-white table-fixed">
                        <thead class="bg-[var(--primary)] text-black histor-modal-table-header">
                            <tr class="gird grid-cols-5">
                                <th class="text-center min-w-[150px]">{{ $t('match') }}</th>
                                <th class="text-center min-w-[150px]">{{ $t('bet_time') }}</th>
                                <th class="text-center min-w-[125px]">{{ $t('bet') }}</th>
                                <th class="text-center min-w-[100px]">{{ $t('win_loss_points') }}</th>
                                <th class="text-center min-w-[100px]">{{ $t('status') }}</th>
                            </tr>
                        </thead>
                        <tbody v-show="!loading" class="overflow-y-auto">
                            <tr v-for="(row, index) in item" :key="index" class="text-black h-16 md:h-20"
                                :class="{ 'even-index-content': index % 2 === 0, 'bg-white': index % 2 !== 0 }">
                                <td class="p-2">
                                    <p class="league-name-text text-xs md:text-sm">{{ row.league_name }}</p>
                                    <div class="text-xs md:text-sm">{{ row.localteam_name }} vs {{ row.visitorteam_name
                                        }}</div>
                                    <p class="text-xs md:text-sm font-bold" v-if="row.predict_status">[FT {{ row.localteam_score }} : {{
                                        row.visitorteam_score }}]
                                    </p>
                                </td>
                                <td class="text-center text-xs md:text-sm p-2">{{ row.display_date || '-' }}</td>
                                <td class="text-center p-2">
                                    <p class="text-xs md:text-sm">{{ row.bet || '-' }}</p>
                                    <p class="text-xs md:text-sm">({{ $t('handicap') }} {{ row.hdp || '-' }})</p>
                                </td>
                                <td class="text-center p-2">{{ row.score || '-' }}</td>
                                <td class="text-center p-2">
                                    <div v-if="row.predict_status"
                                        class="text-xs md:text-sm px-1 py-2 inline-block min-w-[40px] text-white rounded-md"
                                        :class="{ 'bg-[--status-green]' : row.predict_status === 'W' || row.predict_status === 'HW', 'bg-[--status-red]' : row.predict_status === 'L' || row.predict_status === 'HL', 'bg-[--status-blue]' : row.predict_status === 'D'}">

                                        {{ row.predict_status || '-' }}</div>
                                    <div v-else class="flex justify-center items-center gap-2">
                                        <div v-if="showHistoryModal" class="flex flex-col justify-center items-center">
                                            <span class="text-black text-sm font-bold text-end">{{ $t('kick_off_in') }}</span>
                                            <div class="row-time-left-text rounded-md text-white text-sm py-1 px-2">{{ row.timeLeft }}</div>
                                        </div>
                                        <div v-if="showHistoryModal">
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="!loading && !item.length">
                                <td colspan="5" class="text-black text-center font-extrabold py-3 h-20 history-modal-table--norecord">{{ $t('no_record') }}</td>
                            </tr>
                        </tbody>
                        <tbody v-if="loading">
                            <tr v-for="i in 2" class="h-16 md:h-20">
                                <td colspan="100">
                                    <div class="skeleton w-full h-12"></div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div v-if="item?.length"
                        class="text-center flex justify-end items-center history-modal-pagination py-2 px-5 h-14">
                        <button type="button" :disabled="paginationData.current == 1"
                            @click="handleGoToPage('previous')"
                            class="px-2 text-black rounded-md bg-white font-extrabold cursor-pointer">&lt;</button>
                        <span class="px-2 py-2 text-black">
                            <span class="px-2">Page</span>
                            <span class="font-extrabold bg-white px-2 py-1 rounded-md cursor-pointer">{{
                                paginationData.current
                                }}</span> /
                            <span class="px-1">{{ paginationData.last }}</span>
                        </span>
                        <button type="button" @click="handleGoToPage('next')"
                            :disabled="paginationData.current == paginationData.last"
                            class="px-2 text-black rounded-md bg-white font-extrabold cursor-pointer">&gt;</button>
                    </div>
                </div>

            </div>
        </Modal>
        <!-- MY HISTORY MODAL END -->
        <!-- LOGIN MODAL -->
        <Modal :show="showLoginModal" containerClass="!p-0 !overflow-visible md:!rounded-[12px]" clickClose
            @close="handleModalClose">
            <div
                class="md:block bg-primary md:rounded-tl-[12px] md:rounded-tr-[12px] flex justify-between items-center py-2 px-3 prediction-header">
                <div class="footballText text-[20px] font-black text-center">{{ $t('acknowledge') }}</div>
                <button @click="handleModalClose" type="button"
                    class="md:absolute right-[-15px] top-[-15px] text-black bg-white w-[30px] sm:w-[45px] h-[30px] sm:h-[45px] rounded-[50%] text-[18px] sm:text-[30px] font-[900] cursor-pointer">&times;</button>
            </div>
            <div
                class="sm:py-[50px] py-7 px-3 sm:px-[50px] text-lg text-center md:rounded-bl-[12px] md:rounded-br-[12px] history-acknowledge-modal">
                <div class="mb-5"><span class="text-black text-sm lg:text-[18px] font-black history-acknowledge-modal-text">{{ $t('login_to_join_predict_events')
                        }}</span></div>
                <div class="flex justify-around items-center gap-5">
                    <div @click="handleAuthRedirectionButton('join_now')"
                        class="w-1/2 flex justify-center items-center h-[40px] footballText bg-primary text-sm lg:text-base leading-4 font-black rounded-3xl text-center cursor-pointer">
                        {{ $t('join_now') }}</div>
                    <div @click="handleAuthRedirectionButton('login')"
                        class="w-1/2 flex justify-center items-center h-[40px] bg-transparent border-[2px] border-primary text-sm  lg:text-base leading-4 font-black rounded-3xl text-center cursor-pointer history-acknowledge-modal-login">
                        {{ $t('login') }}</div>
                </div>
            </div>
        </Modal>
    </div>
</template>
<script setup>
const props = defineProps({
    showHistory: Boolean,
    showLoginModal: Boolean,
    userDataValue: Object,
    username: String
})
const showHistoryModal = ref(false)
const { $api, $toast, $toLocaleTime } = useNuxtApp()
const { t } = useI18n();
const mainStore = useMainStore();
const userStore = useUserStore();
const showLogin = ref(false)
const activeTabs = ref([])
const winDrawArryOptions = ref([
    {
        text: t('win'),
        name:"win",
        value: '0 (0%)',
        data: 'W'
    },
    {
        text: t('draw'),
        name:"draw",
        value: '0 (0%)',
        data: 'D'
    },
    {
        text: t('lose'),
        name:"lose",
        value: '0 (0%)',
        data: 'L'
    }
])
let PrevPageData = {}
// FUNCTION FOR HANDLE CLOSING MODAL
const emit = defineEmits(['close', 'activeTab'])
const handleModalClose = () => {
    showLogin.value = false 
    showHistoryModal.value = false
    PrevPageData = {}
    emit('close')
}

// FUNCTION FOR HANDLE REDIRECTION TO AUTH PAGE IN THE CASE OF LOGIN MODAL
const handleAuthRedirectionButton = (modalType) => {
    showLogin.value = false;
    if (modalType === 'login') {
        mainStore.loginModal = true;
    } else if (modalType === 'join_now') {
        mainStore.regModal = true;
    }
    emit('close');
};

// FUNCTION FOR HANDLE ACTIVE TABS INSIDE MY HISTORY MODAL
const handleActiveTabs = (item)=>{
    if (activeTabs.value.includes(item)){
        activeTabs.value = activeTabs.value.filter((data) => data !== item)
    }
    else{
        activeTabs.value = [...activeTabs.value, item]
    }
}
watch(()=>[activeTabs.value],()=>{
    getHistoryData()
})

// FUNCTION FOR REDIRECTION TO PREDICTION TAB
const handleGoToPrediction = ()=>{
    showHistoryModal.value = false
    showLogin.value = false
    emit('activeTab', 'Prediction')
    emit('close');
}

const item = ref([])
const summary = ref({})
const paginationData = ref({})
const loading = ref(false)
let countDownTimer = null
const getHistoryData = async (page=1) => {
    // Storing previously fetched date inside PrevPageData variable
    let res = {}
    let key = activeTabs.value.sort().join('-')
    if (PrevPageData[key] && PrevPageData[key][page]){
        res = PrevPageData[key][page]
    }
    else{
        if (countDownTimer) {
            clearInterval(countDownTimer)
            countDownTimer = null
        }
        loading.value = true
        let params = { page: page || "", predict_status: activeTabs.value.join(',') }
        props.username ? params = { ...params, history_username: props.username } : params = {...params, uid: userStore.data.uid }
        params.skipSpamCheck = true
        res = await $api('predictor/get-user-predict-history', params)
        loading.value = false
        
    }
    if(!res.status){
        return $toast(res.status, res.msg)
    }
    else{
        if (!PrevPageData[key]) {
            PrevPageData[key] = {}
        }
        PrevPageData[key][page] = res
    }
    countDownTimer = setInterval(updateRowTime, 1000)
    item.value = res?.data?.item
    updateRowTime()
    summary.value = res?.data?.summary
    paginationData.value = res.data.pagination
    winDrawArryOptions.value = winDrawArryOptions.value.map((option)=>{
        if (res?.data?.summary[option.name]){
            option.value = res?.data?.summary[option.name]
            return option
        }
    })
}

const userData = ref({})

// WATCH TO HANDLE SHOWHISTORY MODAL
watch(() => props.showHistory, (newVal) => {
    showHistoryModal.value = newVal
    if(newVal) {
        getHistoryData();
        if(props.userDataValue) {
            userData.value = props.userDataValue;
        }
    } 
})

// PAGINATION LOGIC
const handleGoToPage = (pageToGo)=>{
    let page = pageToGo == 'next' ? paginationData.value.next : paginationData.value.current - 1
    getHistoryData(page)
}

const updateRowTime = () => {
    item.value.forEach(m => {
        const differenceInSeconds = ($toLocaleTime(m.ori_date_time, parseFloat(m.timezone)).getTime() - Date.now()) / 1000;
        const day = Math.floor(differenceInSeconds / (3600 * 24)); 
        let hour = Math.floor(differenceInSeconds % (3600 * 24) / 3600).toString().padStart(2, 0); 
        let minute = Math.floor(differenceInSeconds % 3600 / 60).toString().padStart(2, 0);
        let seconds = Math.floor(differenceInSeconds % 60).toString().padStart(2, 0);

        m.timeLeft =`${day}D ${hour}: ${minute}: ${seconds}`;
    })
}

onBeforeUnmount(() => {
    clearInterval(countDownTimer)
    countDownTimer = null
})
</script>
<style scoped>
th,
td {
    border-bottom: 1px solid #ddd;
}
</style>