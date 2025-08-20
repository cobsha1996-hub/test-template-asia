<template>
    <FullScreenOverlay :show="mainStore.missionDailyModal && !isAutomationPage && !mainStore.isAutomation" styleClasses="z-index: 1001" @close="closeModal" :maxWidth="600">
        <div class="relative">
            <button type="button" class="mission_daily_close_btn" @click="closeModal">
                <img src="~/assets/img/icons/close.svg" alt="close" />
            </button>
            <div v-if="missionData" class="relative p-4 md:px-0 overflow-auto" style="max-height: var(--window-height)">
                <div v-show="step == 1" class="flex w-full md:w-[600px] justify-between">
                    <div class="daily_left">
                        <img class="daily_left_icon" src="~/assets/img/icons/quick_calender.png">
                        <div class="w-full">
                            <button @click="goMissionPage" type="button" class="dairy_btn_1">{{$t("to_mission_dairy")}}</button>
                            <button @click="closeModal" type="button" class="dairy_btn_2 mt-[10px]">{{$t("home")}}</button>
                        </div>
                    </div>
                    <div class="daily_right">
                        <MissionCalendar missionBtn :homeBtn="!haventCheck" :missionData="missionData" @anotherMonth="anotherMonth" @page="goMissionPage" ref="missionCalendar" :key="refreshKey" />
                        <div v-if="mainStore.missionDailyModal && haventCheck" @click="userCheckIn" class="daily_bg">
                            <Lottie class="center-absolute-item" file="reward-light.json" :width="300" />
                            <Lottie class="finger_json" file="finger.json" />
                            <Lottie class="gift_box_json" file="happy-gift-box.json" />
                        </div>
                        <div v-if="loadingCalendar" class="w-full h-full absolute top-0 left-0 bg-[rgba(0,0,0,0.5)] flex items-center justify-center">
                            <Spinner></Spinner>
                        </div>
                    </div>
                </div>
                <div v-show="step == 2" class="relative w-full md:w-[400px]">
                    <div class="check_in_success_text">
                        <div class="font-bold">{{ $t('check_in_successful') }}</div>
                        <div class="-mt-4">
                            <div class="relative mx-auto" style="width:310px;height:310px">
                                <div class="absolute z-[2] w-full top-1/2 -translate-y-1/2">
                                    <Lottie v-if="step == 2" file="reward-light.json" :width="310" />
                                </div>
                                <div class="absolute z-[2] w-full top-1/2 -translate-y-1/2">
                                    <Lottie v-if="step == 2" file="gold-coins.json" :width="310" />
                                </div>
                                <img src="~/assets/img/stickers/gift.png" width="160" class="absolute z-[2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            </div>
                        </div>
                        <div class="-mt-6">
                            <div class="text-sm">{{ $t('you_have_won') }}</div>
                            <div class="mt-3 check_in_text font-bold"><span class="text-3xl">{{checkInReward}}</span></div>
                        </div>
                        <div class="mt-4">
                            <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="step = 1">{{ $t('okay') }}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </FullScreenOverlay>
</template>

<script setup>
const {$api, $toast} = useNuxtApp()
const {$fds} = useNuxtApp()
const userStore = useUserStore();
const mainStore = useMainStore();
const dashboardStore = useDashboardStore();
const route = useRoute();
const localePath = useLocalePath()
const menuStore = useMenuStore();
const { t, locale, locales } = useI18n()
const { isMobile } = useDevice();

const closeModal = () => {
    window.localStorage.setItem("isClosedCalendarPopUp", true);
    mainStore.missionDailyModal = false
}

const refreshKey = ref(1);
const step = ref(1);

const missionData = ref(null);
const haventCheck = ref(false);
const getDiaryMission = async(e) => {
    var getMonth = "1";
    if ((new Date().getMonth() + 1) < 10) {
        getMonth = "0"+(new Date().getMonth() + 1)
    } else {
        getMonth = (new Date().getMonth() + 1)
    }

    const res = await $api('diary/get-user-diary-mission', {
        month: getMonth,
        year: new Date().getFullYear(),
    })
    if (!res.status) {
        $toast(false, res.msg);
        return
    }
    missionData.value = res.data;
    haventCheck.value = !res.data.calender.today_check;
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.diary && dashboardStore.data.diary.popupsetting && dashboardStore.data.diary.popupsetting == '1') {
        if (!window.localStorage.getItem("isClosedCalendarPopUp") && !isAutomationPage.value) {
            mainStore.missionDailyModal = true;
        }
    }
    refreshKey.value++
}

const setupDiaryMission = async(e) => {
    const res = await $api('diary/setup-diary-mission', {
        currency: userStore.data.currency,
        member_group: userStore.data.member_group,
        username: userStore.data.username,
    })
    if (!res.status) {
        return
    }
    return res
}

const getCompleteMissionData = computed(() => {
    if (typeof window != "undefined" && userStore.loggedIn && dashboardStore.ready && dashboardStore.data.diary) {
        return true
    }
    return false;
})

watch(() => getCompleteMissionData.value, async (isTrue) => {
    if (isTrue) {
        await setupDiaryMission()
        getDiaryMission();
    }
}, {
    immediate: true
});

watch(() => userStore.loggedIn, (isTrue) => {
    if (!isTrue && typeof window != "undefined") {
        window.localStorage.removeItem("isClosedCalendarPopUp");
    }
}, {
    immediate: true
})

const missionCalendar = ref();
const loadingCalendar = ref(false);
const anotherMonth = async(e) => {
    if (loadingCalendar.value) {
        return;
    }
    loadingCalendar.value = true;
    var getMonth = "1";
    if ((e.month+1) < 10) {
        getMonth = "0"+(e.month+1)
    } else {
        getMonth = (e.month+1)
    }
    const res = await $api('diary/get-user-diary-mission', {
        month: getMonth,
        year: e.year,
    })
    loadingCalendar.value = false;
    if (!res.status) {
        $toast(false, res.msg);
        return
    }
    missionData.value = res.data;
    if ((e.month+1) == (new Date().getMonth() + 1)) {
        haventCheck.value = !res.data.calender.today_check;
    }
    nextTick(() => {
        missionCalendar.value.generateCalendar();
    })
}

const checkInReward = ref("");
const userCheckIn = async(e) => {
    const res = await $api('diary/user-check-in', {
        date: $fds(new Date())
    })
    if (!res.status) {
        $toast(false, res.msg);
        return
    }
    checkInReward.value = res.data.reward;
    missionData.value.calender.today_check = true;
    haventCheck.value = false;
    step.value = 2;
    await setupDiaryMission()
    getDiaryMission();
}

const router = useRouter()
const goMissionPage = (e) => {
    mainStore.regModal = false;
    closeModal();
    router.push(localePath('/mission-diary'));
}

// FPT - 1284
const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

</script>

<style scoped>
.daily_left {
    width: 190px;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: center;
    position: relative;
    padding: 20px 10px;
    background-color: var(--ms-diary-bg);
    border-radius: 5px;
    overflow: hidden;
}
.daily_left_icon {
    width: 100px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.daily_bg {
    width: calc(100% + 10px);
    height: calc(100% + 10px);
    background-color: rgba(0, 0, 0, 0.6);
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    cursor: pointer;
    z-index: 1;
}

.finger_json {
    position: absolute;
    width: 100px;
    left: 50%;
    transform: translateX(-50%);
    bottom: 35%;
    z-index: 2;
}

.gift_box_json {
    position: absolute;
    width: 150px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
}

.mission_daily_close_btn {
    width: 40px;
    height: 40px;
    position: absolute;
    top: 0;
    right: -15px;
    z-index: 2;
    padding: 10px;
    border-radius: 100%;
}

@media (max-width: 767px) {
    .daily_left {
        display: none;
    }

    .mission_daily_close_btn {
        top: 10px;
        right: 10px;
        width: 30px;
        height: 30px;
        padding: 8px;
    }
}
</style>