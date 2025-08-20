<template>
    <div class="predictor-prediction-container">
        <!-- Prediction Header -->
        <div class="bg-black predictor-prediction-header-container">
            <div
                class="prediction-header-container lg:grid lg:grid-cols-2 gap-x-7 xl:max-w-[85%] 2xl:max-w-[80%] mx-auto py-6 lg:py-7 px-5 xl:px-0">
                <div
                    class="md:py-5 md:px-6 md:border-[4px] md:border-[rgba(228,229,230,.5)] rounded-[15px] mb-5 lg:mb-0">
                    <div
                        class="flex flex-row items-center justify-center lg:w-[130px] lg:h-[30px] w-[80px] h-[25px] ranking-number-container text-sm font-black rounded-[5px]">
                        <span class="hidden">👑</span>
                        <span class="text-xs lg:text-sm">{{ $t('ranking') }}</span>
                        <span class="py-0 px-[5px]">{{ userData.rank_no || '-' }}</span>
                    </div>
                    <div class="flex flex-wrap gap-y-2 justify-between items-center mt-2">
                        <div v-if="!userStore.loggedIn" class="username-text text-xl font-black">-</div>
                        <div v-else class="username-text font-black">{{ userStore.data.username }}</div>
                        <div class="flex justify-end gap-x-3">
                            <div @click="checkUserLoggedIn"
                                class="prediction-my-history-button flex justify-center items-center sm:min-w-[110px] px-3 py-1 sm:min-h-[35px] lg:text-sm text-xs leading-3 text-center font-black rounded-[30px] cursor-pointer">
                                {{ $t('my-history') }}
                            </div>
                            <div @click="shareModal = true"
                                class="flex items-center justify-center sm:min-w-[110px] px-3 py-1 sm:min-h-[35px] share-btn-container lg:text-sm text-xs font-black rounded-[30px] text-center cursor-pointer">
                                {{ $t('share') }}
                                <svg class="ml-1" xmlns="http://www.w3.org/2000/svg" width="1.13em" height="1em"
                                    viewBox="0 0 576 512">
                                    <path fill="currentColor"
                                        d="M568.482 177.448L424.479 313.433C409.3 327.768 384 317.14 384 295.985v-71.963c-144.575.97-205.566 35.113-164.775 171.353c4.483 14.973-12.846 26.567-25.006 17.33C155.252 383.105 120 326.488 120 269.339c0-143.937 117.599-172.5 264-173.312V24.012c0-21.174 25.317-31.768 40.479-17.448l144.003 135.988c10.02 9.463 10.028 25.425 0 34.896M384 379.128V448H64V128h50.916a11.99 11.99 0 0 0 8.648-3.693c14.953-15.568 32.237-27.89 51.014-37.676C185.708 80.83 181.584 64 169.033 64H48C21.49 64 0 85.49 0 112v352c0 26.51 21.49 48 48 48h352c26.51 0 48-21.49 48-48v-88.806c0-8.288-8.197-14.066-16.011-11.302a71.83 71.83 0 0 1-34.189 3.377c-7.27-1.046-13.8 4.514-13.8 11.859" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div
                        class="lg:mt-[18px] mt-4 lg:py-[10px] px-3 py-[10px] prediction-point-container sm:leading-4 text-xs rounded-[10px] text-center flex justify-around w-full">
                        <div class="point-container px-2">
                            <div class="text-xs lg:text-sm">{{ $t('w/l_points') }}</div>
                            <div class="text-sm lg:text-base font-black">
                                <span>{{ userData.total_score || '-' }}</span>
                            </div>
                        </div>
                        <div class="border-r-[2px] line-border"></div>
                        <div class="point-container px-2">
                            <div class="flex items-center justify-center">
                                <span class="text-xs lg:text-sm">{{ $t('prizes') }}( {{ currency }} ):</span>
                            </div>
                            <div class="user-prize-text font-black text-base">{{ $fn(userData.prize, 2) || '-' }}</div>
                        </div>
                    </div>
                </div>
                <div v-if="banners.length > 0">
                    <Swiper :modules="[Navigation, Pagination, Autoplay]" :slides-per-view="1"
                        :autoplay="{ delay: 3000, disableOnInteraction: false }" :grabCursor="true"
                        :pagination="{ clickable: true }" :navigation="true" class="mySwiper prediction"
                        @slideChange="onSlideChange">
                        <SwiperSlide v-for="i in banners" :key="i">
                            <div class="relative">
                                <img :src="i.url" alt="image" class="rounded-[10px] w-full">
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </div>
        <div class="flex justify-between py-3 px-3 duration-container w-full text-sm text-center lg:hidden">
            <span class="text-xs md:text-sm">{{ $t('duration') }} {{ getMonthDuration }}</span>
            <span class="text-xs md:text-sm">{{ $t('ends_in') }} {{ timeRemaining }}</span>
        </div>
        <!-- Prediction Container-->
        <div class="md:py-[30px] py-[20px] px-[15px] md:px-[150px] prediction-container" v-if="getMatchData.length <= 0">
            <div class="flex gap-5 mt-3 justify-center items-center">
                <div class=" w-[100px] h-[50px] animate-pulse bg-slate-300 rounded-md" v-for="item in 4">
                </div>
            </div>
            <div class="flex justify-center items-center gap-5 mt-3">
                <div class=" w-[200px] h-[100px] lg:w-[500px] md:w-[250px] md:h-[150px] lg:h-[300px] animate-pulse bg-slate-300 rounded-md"
                    v-for="item in 2">
                </div>
            </div>
        </div>
        <div class="md:py-[30px] py-[20px] px-[15px] md:px-[150px] prediction-container" v-else>
            <div
                class="flex items-center sm:justify-center gap-x-4 w-full xl:w-[70%] m-auto text-center overflow-x-scroll md:overflow-hidden">
                <button v-for="(match, date) in getMatchData" :key="date" @click="selectedDate = date"
                    :class="{ active: selectedDate == date }"
                    class="lg:py-[10px] py-2 px-0 w-[20%] day-date-btn 2xl:w-[15%] min-w-[25%] sm:min-w-[15%] text-sm leading-4 lg:text-base lg:leading-5 rounded-[10px] cursor-pointer">
                    <div class="font-black text-xs lg:text-base">{{ getDayName(date) }}</div>
                    <div class="text-xs lg:text-base">{{ getDates(date) }} {{ getDateMonth(date) }}</div>
                </button>
            </div>

            <div>
                <div class="grid lg:grid-cols-2 gap-5 mt-[30px] refresh-match-container" ref="refreshMatch" v-if="selectedDate">
                    <div v-for="(match, index) in getMatchData[selectedDate]" :key="index" class="w-full sm:pb-5"
                        :class="kickOffMatchCard[match.id] || hasExpired(match.ori_date_time, match.timezone) ? 'hidden' : ''">
                        <div class="flex flex-col">
                            <div class="match-container flex justify-between rounded-tl-xl rounded-tr-xl">
                                <div class="match-date-league-name-text p-3 text-xs lg:text-base">{{ match.display_date }} | {{
                                    match.league_name
                                    }}
                                </div>
                                <div
                                    class="flex justify-center items-center p-3 gap-2 match-number-container px-3 rounded-tr-xl h-full text-xs lg:text-base">
                                    <span>{{ $t('match') }}: {{ match.num_match }}/{{ getTotalMatch }}</span>
                                    <div @click="generateHandicapTableValues(match.localteam_hdp)">
                                        <svg class="ml-1 cursor-pointer" xmlns="http://www.w3.org/2000/svg"
                                            width="1.5em" height="1.5em" viewBox="0 0 36 36">
                                            <path fill="currentColor"
                                                d="M18 6a12 12 0 1 0 12 12A12 12 0 0 0 18 6m-2 5.15a2 2 0 1 1 2 2a2 2 0 0 1-2.1-2ZM23 24a1 1 0 0 1-1 1h-7a1 1 0 1 1 0-2h2v-6h-1a1 1 0 0 1 0-2h4v8h2a1 1 0 0 1 1 1"
                                                class="clr-i-solid clr-i-solid-path-1" />
                                            <path fill="none" d="M0 0h36v36H0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div class="px-5 flex justify-between items-center show-kick-off-container"
                                :class="showKickOff[match.id] ? 'active pointer-events-none' : 'non-active'">
                                <div class="flex flex-col w-2/5 justify-center items-center gap-1 cursor-pointer"
                                    @click="selectTeam(match.localteam_name, match.id)">
                                    <span class="uppercase text-xs lg:text-base font-black text-center">{{
                                        match.localteam_name }}</span>
                                    <div class="w-[60px] lg:w-[90px] h-[60px] lg:h-[90px] rounded-full flex items-center justify-center"
                                        :class="selectedTeam == match.localteam_name && selectedIndex == match.id || match.selected_team == 'localteam' ? 'bg-primary' : 'bg-white'">
                                        <img class="w-[50px] lg:w-[70px] h-[50px] lg:h-[70px] rounded-full"
                                            :src="`https://common-public.s3.ap-southeast-1.amazonaws.com/predictor-country-flag/${match.localteam_name.toLowerCase().replace(/ /g, '-')}.png`"
                                            alt="team logo" />

                                    </div>
                                    <div class="flex flex-col justify-center items-center">
                                        <span class="text-sm lg:text-base font-semibold">{{ $t('handicap') }}</span>
                                        <span class="text-base lg:text-lg font-black">{{ match.localteam_hdp }}</span>
                                        <span class="text-sm lg:text-base font-semibold">{{ $t('total_bet') }} <span
                                            :class="match.localteam_percent > match.visitorteam_percent ? 'text-green-600' : 'text-red-600'">{{ match.localteam_percent
                                                }}%</span></span>
                                    </div>
                                </div>
                                <span class=" w-1/5 flex justify-center items-center text-4xl font-black">VS</span>
                                <div class=" w-2/5 flex flex-col justify-center items-center py-3 gap-2 cursor-pointer"
                                    @click="selectTeam(match.visitorteam_name, match.id)">
                                    <span class="uppercase text-xs lg:text-base font-black text-center">{{
                                        match.visitorteam_name }}</span>
                                    <div class="w-[60px] lg:w-[90px] h-[60px] lg:h-[90px] rounded-full flex items-center justify-center"
                                        :class="selectedTeam == match.visitorteam_name && selectedIndex == match.id || match.selected_team == 'visitorteam' ? 'bg-primary' : 'bg-white'">
                                        <img class="w-[50px] lg:w-[70px] h-[50px] lg:h-[70px] rounded-full"
                                            :src="`https://common-public.s3.ap-southeast-1.amazonaws.com/predictor-country-flag/${match.visitorteam_name.toLowerCase().replace(/ /g, '-')}.png`"
                                            alt="team logo" />


                                    </div>
                                    <div class="flex flex-col justify-center items-center">
                                        <span class="text-sm lg:text-base font-semibold">{{ $t('handicap') }}</span>
                                        <span class="text-base lg:text-lg font-black">{{ match.visitorteam_hdp }}</span>
                                        <span class="text-sm lg:text-base font-semibold">{{ $t('total_bet') }} <span
                                            :class="match.localteam_percent > match.visitorteam_percent ? 'text-red-600' : 'text-green-600'">{{ match.visitorteam_percent
                                                }}%</span></span>
                                    </div>
                                </div>
                            </div>
                            <div class="flex justify-end items-center rounded-bl-xl rounded-br-xl p-3 kick-off-time-container">
                                <div class="relative">
                                    <div v-if="!loading[match.id]">
                                        <div v-if="showKickOff[match.id]"
                                            class="flex justify-center items-center gap-2">
                                            <span class="text-white text-sm font-bold">{{ $t('kick_off_in') }}</span>
                                            <button class="kick-off-time-btn rounded-lg py-1 px-4 text-white text-sm">
                                                {{ getKickOffTimeRemaining(match?.ori_date_time, match.timezone,
                                                    match?.id) }}
                                            </button>
                                        </div>
                                        <button type="button" v-if="!showKickOff[match.id]"
                                            @click="handleSubmit(match?.id, selectedTeam == match.localteam_name ? 'localteam' : 'visitorteam')"
                                            :disabled="isButtonDisabled?.id != match?.id"
                                            class="w-[100px] h-[30px] text-sm font-black rounded-2xl cursor-pointer bg-primary kick-off-submit-btn"
                                            :class="isButtonDisabled?.id != match?.id ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'">{{
                                                $t('submit') }}
                                        </button>
                                    </div>
                                    <div v-else class=" flex justify-center items-center w-[100px] h-[30px]">
                                        <Spinner />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="getMatchData[selectedDate]?.length <= 0"
                    class="flex justify-center items-center lg:pt-10 pt-5">
                    <img class="m-auto pb-5 w-[500px]"
                        src="https://uywe88soa.cloudcdnetw.com/w8v1/images/sport-prediction-v2/MY/english/no-record.png" />
                </div>
            </div>
        </div>

        <!-- OPEN SHARE MODAL-->
        <Modal :show="shareModal" containerClass="!p-0 !overflow-visible md:!rounded-[12px]" clickClose
            @close="shareModal = false">
            <ClientOnly>
                <div
                    class="md:block bg-primary md:rounded-tl-[12px] md:rounded-tr-[12px] flex justify-between items-center py-2 px-3">
                    <div class="footballText text-[20px] font-black text-center">{{ $t('share') }}</div>
                    <button @click="shareModal = false" type="button"
                        class="md:absolute right-[-15px] top-[-15px] text-black bg-white w-[30px] sm:w-[45px] h-[30px] sm:h-[45px] rounded-[50%] text-[18px] sm:text-[30px] font-[900] cursor-pointer">&times;</button>
                </div>
                <div
                    class="sm:py-[30px] py-5 px-3 sm:px-[30px] text-lg text-center md:rounded-bl-[12px] md:rounded-br-[12px] prediction-modal-body">
                    <ShareButtonList :shareLink="referralLink" />
                    <div class="flex my-5">
                        <div
                            class="text-black w-[75%] h-[40px] p-[5px] text-xs lg:text-sm font-normal border flex justify-center items-center px-5 prediction-share-link-tab">
                            <span class="whitespace-nowrap overflow-hidden text-ellipsis">{{ pathName }}</span>
                        </div>
                        <div @click="copyTextToClipboard(pathName);"
                            class="flex justify-center items-center w-[25%] h-[40px] footballText bg-primary lg:text-base text-xs cursor-pointer font-black">
                            {{ $t('copy_link') }}
                        </div>
                    </div>
                </div>
            </ClientOnly>
        </Modal>

        <!-- OPEN RESULT MODAL-->
        <Modal :show="showResultModal" containerClass="!p-0 !overflow-visible md:!rounded-[12px]" clickClose
            @close="showResultModal = false">
            <ClientOnly>
                <div
                    class="md:block bg-primary md:rounded-tl-[12px] md:rounded-tr-[12px] flex justify-between items-center py-2 px-3">
                    <div class="footballText text-[20px] font-black text-center">{{ $t('w/l_scenario') }}</div>
                    <button @click="showResultModal = false" type="button"
                        class="md:absolute right-[-15px] top-[-15px] text-black bg-white w-[30px] sm:w-[45px] h-[30px] sm:h-[45px] rounded-[50%] text-[18px] sm:text-[30px] font-[900] cursor-pointer">&times;</button>
                </div>
                <div
                    class="lg:py-[30px] py-5 px-5 lg:px-[50px] result-modal-table text-lg text-center md:rounded-bl-[12px] md:rounded-br-[12px]">
                    <div v-for="(content, index) in tableContents" :key="index"
                        :class="['w-full h-auto text-white px-4', content.bgColor]">
                        <table class="w-full">
                            <thead class="table-row">
                                <th class="py-3 px-1 text-sm lg:text-base font-semibold w-1/4">{{ $t('bet') }}</th>
                                <th class="py-3 px-1 text-sm lg:text-base font-semibold w-1/4">{{ $t('hdp') }}</th>
                                <th class="py-3 px-1 text-sm lg:text-base font-semibold w-1/4">{{ $t('result') }}</th>
                                <th class="py-3 px-1 text-sm lg:text-base font-semibold w-1/4">{{ $t('outcome') }}</th>
                            </thead>
                            <tbody class="lg:px-3 px-2">
                                <tr v-for="item in content.data" :key="item"
                                    class="tbody-row lg:text-base text-sm font-semibold mx-2">
                                    <td v-for="(data, index) in item" :key="index"
                                        class="py-1 lg:py-2 lg:px-3 px-1 mb-3 w-1/4">
                                        <span
                                            :class="index === 3 && (data?.indexOf('Win') > -1) ? 'text-primary' : 'text-white'">{{
                                                data }}</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <button type="button"
                        class="footballText bg-primary w-full py-2 rounded-[30px] sm:text-[18px] font-[900] lg:mt-5 mt-3"
                        @click="showResultModal = false">{{ $t('close') }}</button>
                </div>
            </ClientOnly>
        </Modal>

        <PredictorHistoryModal :showHistory="showHistory && props.isActive" :userDataValue="userData"
            :showLoginModal="showLoginModal && props.isActive" @close="() => {
                showLoginModal = false;
                showHistory = false
            }" />
    </div>
</template>
<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from 'swiper';
const props = defineProps({
    isActive: {
        type: Boolean,
        default: false
    },
    userData: {
        type: Object,
    },
    prizeData: {
        type: Object
    }
})
const { t } = useI18n();
const pathName = ref()
const userStore = useUserStore()
const { $toast, $api, $fds, $getCurrency, $fn, $toLocaleTime } = useNuxtApp();
const loading = reactive({});
const shareModal = ref(false);
const showLoginModal = ref(false);
const showHistory = ref(false);
const selectedTeam = ref(null);
const selectedDate = ref('')
const showResultModal = ref(false);
const refreshMatch = ref(1)
const banners = [
    { id: 1, url: "https://common-public.s3.ap-southeast-1.amazonaws.com/predictor-banner/predictor-banner-1.jpg" },
    { id: 2, url: "https://common-public.s3.ap-southeast-1.amazonaws.com/predictor-banner/predictor-banner-2.jpg" }
];

const referralDomain = ref()
const { locale } = useI18n()
const currency = $getCurrency()

const sliderActiveIndex = ref(0)
const onSlideChange = (e) => {
    sliderActiveIndex.value = e.activeIndex
}

// FUNCTION FOR GET WEEK NaME
const getDayName = (date) => {
    const daysOfWeek = [t('week_0_short'), t('week_1_short'), t('week_2_short'), t('week_3_short'), t('week_4_short'), t('week_5_short'), t('week_6_short')];
    const inputDate = new Date(date);
    const today = new Date();
    return inputDate.toDateString() === today.toDateString() ? 'Today' : daysOfWeek[inputDate.getDay()];
}

// FUNCTION FOR GET DaTES
const getDates = (date) => {
    const inputDate = new Date(date);
    const day = inputDate.getDate();
    return day
}

// FUNCTION FOR GET MONTH NaME
const getDateMonth = (date) => {
    const monthsOfYear = [t('month_0_short'), t('month_1_short'), t('month_2_short'), t('month_3_short'), t('month_4_short'), t('month_5_short'), t('month_6_short'), t('month_7_short'), t('month_8_short'), t('month_9_short'), t('month_10_short'), t('month_11_short')];
    const inputDate = new Date(date);
    const month = monthsOfYear[inputDate.getMonth()];
    return month;
}

// COMPUTED FOR SHARE 
const referralLink = computed(() => {
    return `${referralDomain.value}${userStore.data?.member_id}`
})

const selectedIndex = ref();
// COMPUTED TO CHECKED SUBMIT BUTTON DISABLED
const isButtonDisabled = computed(() => (getMatchData.value[selectedDate.value] || []).find((e) => {
    return e.id == selectedIndex.value
}));

const hasExpired = (eventTime, match_timezone) => {
    const now = new Date();
    const target = $toLocaleTime(eventTime, match_timezone)
    const diff = target - now;
    if (diff <= 0) {
        return true
    }
    return false
}

const selectTeam = (team, id) => {
    selectedIndex.value = id;
    selectedTeam.value = team;
}

// FUNCTION TO SHOW MY HISTORY BASED ON USER LOGGEDIN
const checkUserLoggedIn = async () => {
    if (userStore.loggedIn) {
        showHistory.value = true;
    }
    else {
        showLoginModal.value = true;
    }
}


// FUNCTION FOR COPY TEXT ON ANYTHING
const copyTextToClipboard = (text) => {
    navigator.clipboard.writeText(text)
        .then(() => {
            $toast(true, 'Text copied to clipboard successfully');
        })
        .catch(err => {
            $toast(false, err);
        });
};

// FUNCTION FOR GET MONTH LENGTH
const getMonthDuration = ref('-');
function getMonthStartEndDates() {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return { startOfMonth, endOfMonth };
}
onMounted(() => {
    // SHOWING LOGGED IN MODAL BASED ON USER LOGGEDIN
    setTimeout(() => {
        showLoginModal.value = !userStore.loggedIn ? true : false;
    }, 500)

    // ONMOUNTED FOR SHARE
    referralDomain.value = `${window.location.origin}/${locale.value}/?ref=`

    // ONMOUNTED FOR DATE
    const { startOfMonth, endOfMonth } = getMonthStartEndDates();
    getMonthDuration.value = `${startOfMonth.getDate()} ${startOfMonth.toLocaleString('default', { month: 'long' })} - ${endOfMonth.getDate()} ${endOfMonth.toLocaleString('default', { month: 'long' })} ${endOfMonth.getFullYear()}`
});

// FUNCTION FOR HANDLE SUBMIT
let intervalId;
const showKickOff = reactive({})
const handleSubmit = async (match_id, teamSelected) => {
    if (!userStore.loggedIn) {
        showLoginModal.value = true
        return
    } else {
        const params = {
            uid: userStore?.data?.uid,
            match_id: match_id,
            selected_team: teamSelected
        }
        loading[match_id] = true;
        const res = await $api('predictor/add-predict-user', params);
        if (res.status) {
            $toast(true, res.msg)
            loading[match_id] = false;
            getMatchList(true);
        } else {
            $toast(false, res.msg)
            loading[match_id] = false;
        }
    }
}

// FUNCTION FOR GET ENDS OF MONTH 
const timeRemaining = ref("")
function getTimeRemainingInMonth() {
    if (!props?.prizeData?.last_date) {
        timeRemaining.value = ' - '
    }
    const now = new Date();
    const lastMonth = new Date(`${props.prizeData.last_date}${props.prizeData.timezone}`);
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

// FUNCTION FOR GET KICK OF TIME REMAINING
const kickOffMatchCard = reactive({});
const getKickOffTimeRemaining = (targetDate, match_timezone, match_id) => {
    const now = new Date();
    const target = $toLocaleTime(targetDate, match_timezone)
    const diff = target - now;

    if (diff <= 0) return kickOffMatchCard[match_id] = true;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    const seconds = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
    const formattedTime = `${days}d ${hours}: ${minutes}: ${seconds}`;
    return formattedTime;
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

// GET MATCH LIST
const getMatchData = ref([]);
const getTotalMatch = ref('');
const getMatchList = async (currentPage) => {
    const params = userStore?.data?.uid ? { uid: userStore?.data?.uid } : {}
    const res = await $api('predictor/get-match-list', params);
    getMatchData.value = res?.data?.match;
    getTotalMatch.value = res?.data?.total_match;
    if (!currentPage) {
        selectedDate.value = $fds(new Date())
    }

    for (const [key, value] of Object.entries(getMatchData.value)) {
        value.forEach(e => {
            const match_id = e.id;
            if (e.flag == 1) {
                showKickOff[match_id] = true;
            }
        });
    }
}

onMounted(() => {
    getMatchList();
    pathName.value = window.location.href
});


// FUNCTION FOR WIN/LOSS RESULTS MODAL
const tableAContent = ref([])
const tableBContent = ref([])

const generateHandicapTableValues = (handicap_amount) => {
    showResultModal.value = true;
    const positiveFirst = handicap_amount.indexOf("+") >= 0 ? true : false;
    handicap_amount = handicap_amount.replace("+", "").replace("-", "");
    let tableAArray = []
    let tableBArray = []
    const handicap_amount_round = Math.round(handicap_amount);
    const checking_handicap_amount = handicap_amount; // + 0.25;
    let team_a_init_value = handicap_amount_round + 1;
    let team_b_init_value = 0;
    let count = 0;

    while (team_a_init_value >= 0) {
        if (count == 0) {
            tableAArray.push([`${positiveFirst ? "Team B" : "Team A"}`, `-${handicap_amount}`, `${team_a_init_value} - ${team_b_init_value}`, 'Win'])
            tableBArray.push([`${positiveFirst ? "Team A" : "Team B"}`, `+${handicap_amount}`, `${team_a_init_value} - ${team_b_init_value}`, 'Lose'])
        } else if (count == 1) {
            if (checking_handicap_amount % 0.5 != 0) {
                if ((checking_handicap_amount + 0.25) % 1 == 0) { //0.75
                    tableAArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Half Win'])
                    tableBArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Half Lose'])
                } else { //0.25
                    tableAArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Half Lose'])
                    tableBArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Half Win'])
                }
            }
            else if (checking_handicap_amount % 1 == 0.5) {
                tableAArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Win'])
                tableBArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Lose'])
            } else {
                tableAArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Draw'])
                tableBArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Draw'])
            }
        } else {
            tableAArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Lose'])
            tableBArray.push(['', '', `${team_a_init_value} - ${team_b_init_value}`, 'Win'])
        }
        if (team_a_init_value == 1 && team_b_init_value == 0) {
            team_a_init_value--;
        } else if (team_b_init_value == 1) {
            team_a_init_value--;
        } else {
            team_b_init_value++;
        }
        count++;
    }
    if (positiveFirst) {
        tableAContent.value = tableBArray
        tableBContent.value = tableAArray
    }
    else {
        tableAContent.value = tableAArray
        tableBContent.value = tableBArray
    }
}

// Computed property to update tableContents
const tableContents = computed(() => [
    {
        bgColor: 'bg-[#3c3c3c]',
        data: tableAContent.value
    },
    {
        bgColor: 'bg-[#646464]',
        data: tableBContent.value
    }
]);
</script>
<style scoped>
.point-container {
    width: calc(100% / 3)
}

.active {
    color: var(--primary);
    background-color: #000;
    border: 2px solid var(--primary)
}

.tbody-row {
    border-bottom: 1px solid #fff;
}

.tbody-row:last-child {
    border: none;
}

@media (max-width: 768px) {
    .point-container {
        width: calc(100% / 2)
    }
}

/* prediction slider */
.prediction :deep(.swiper-pagination-bullets) {
    top: unset !important;
    bottom: 10px !important;
}

.prediction :deep(.swiper-pagination-bullet-active) {
    background-color: var(--primary-light);
}

@media (max-width: 991px) {
    .prediction :deep(.swiper-pagination-bullet) {
        width: 10px !important;
        height: 10px !important;
        margin: 0px 5px !important;
    }
    .prediction :deep(.swiper-pagination-bullets) {
        top: unset !important;
        bottom: -5px !important;
    }
}
</style>