<template>
    <div>
        <div class="calendar-head flex items-center justify-between py-2 px-4 rounded-t-md">
            <div v-if="disableNav"></div>
            <button v-else class="ms-nav prev" @click="navMonth(-1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="7" viewBox="0 0 8.651 15.251">
                    <path d="M1.82,13.5h13.2a1.024,1.024,0,0,1,.723,1.749l-6.6,6.6a1.028,1.028,0,0,1-1.452,0l-6.6-6.6A1.024,1.024,0,0,1,1.82,13.5Z" transform="translate(22.151 -0.794) rotate(90)" fill="currentColor"/>
                </svg>
            </button>
            <!-- <button v-else class="ms-nav prev" @click="navMonth(-1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" viewBox="0 0 20.342 11.915">
                    <path d="M19.837.5a1.7,1.7,0,0,0-2.4,0L10.124,7.807,2.813.5A1.7,1.7,0,0,0,.41,2.9l8.521,8.521a1.7,1.7,0,0,0,2.4,0L19.854,2.9A1.7,1.7,0,0,0,19.837.5Z" fill="#fff"/>
                </svg>
            </button> -->
            <div class="text-center font-bold calendar-header">
                <div>{{year}}/{{ month + 1 }}</div>
                <div class="text-xs">{{$t('total_check_in')}}: {{missionData.calender.checkin_day}}</div>
            </div>
            <div v-if="disableNav"></div>
            <button v-else class="ms-nav next" @click="navMonth(1)" :class="{disabled: isNextDisabled}">
                <svg xmlns="http://www.w3.org/2000/svg" width="7" viewBox="0 0 8.651 15.251">
                    <path d="M1.82,13.5h13.2a1.024,1.024,0,0,1,.723,1.749l-6.6,6.6a1.028,1.028,0,0,1-1.452,0l-6.6-6.6A1.024,1.024,0,0,1,1.82,13.5Z" transform="translate(-13.5 16.045) rotate(-90)" fill="currentColor"/>
                </svg>
            </button>
        </div>
        <div v-if="missionBtn" class="calendar-menu bg-[var(--ms-diary-bg)] px-4 py-[10px] block md:hidden">
            <button @click="goMissionPage" type="button" class="btn_mission_calendar_1">
                <img class="w-[32px] h-[32px] absolute left-[15px] top-0" src="~/assets/img/icons/quick_calender.png">
                {{$t("to_mission_dairy")}}
            </button>
            <button @click="mainStore.missionDailyModal = false" v-if="homeBtn" type="button" class="w-full h-[32px] mt-[8px] !text-[14px] relative dairy_btn_2">
                {{$t("home")}}
            </button>
        </div>
        <div class="calendar-content text-black border rounded-b-md">
            <div class="flex">
                <div class="ms-head-cell">SU</div>
                <div class="ms-head-cell">MO</div>
                <div class="ms-head-cell">TU</div>
                <div class="ms-head-cell">WE</div>
                <div class="ms-head-cell">TH</div>
                <div class="ms-head-cell">FR</div>
                <div class="ms-head-cell">SA</div>
            </div>
            <div class="light-scrollbar flex flex-wrap overflow-auto">
                <div v-for="(d) in days" :key="d.key" class="ms-body-cell">
                    <div v-if="d.isCurrentMonth">
                        <div class="text-[10px]">
                            {{d.month + 1}}/{{ d.date }}
                        </div>
                        <div class="ms-day" >
                            <div class="ms-day-box" :class="d.checked">
                                <Lottie v-if="d.checked == 'gold'"  :width="35" class="calenderDiamond" file="diamond.json"/>
                                <!-- <div class="ms-day-box-content"></div> -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- <div class="px-4 bg-info text-black">
            <hr>
            <div class="flex items-center gap-8 py-4">
                <div class="flex items-center">
                    <img src="~/assets/img/icons/cake.png" class="w-4 me-2">
                    <span class="text-xs font-bold">Your birthday</span>
                </div>
                <div class="flex items-center">
                    <img src="~/assets/img/icons/star.png" class="w-4 me-2">
                    <span class="text-xs font-bold">Holiday</span>
                </div>
            </div>
        </div> -->
       <!--  <div v-if="diaryBtn" class="relative w-full">
            <div class="w-11/12 bg-[#DBDBDB] rounded-b-md mx-auto h-4"></div>
            <div class="w-10/12 bg-[#C3C3C3] rounded-b-md mx-auto h-4"></div>
            <button class="btn bg-main text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8/12 !rounded-lg">MISSION DIARY</button>
        </div> -->
    </div>
</template>

<script setup>
const props = defineProps({
    disableNav: Boolean,
    diaryBtn: Boolean,
    missionBtn: Boolean,
    homeBtn: Boolean,
    missionData: Object,
})
const mainStore = useMainStore()
const month = ref(5)
const year = ref(2023)

const days = ref([])
const generateCalendar = () => {
    const currentMonth = new Date(year.value, month.value, 1) // note: in js, month starts with 0
    const prevMonth = new Date(year.value, month.value, 0) // setting date to 0 means setting to last day of previous month
    const nextMonth = new Date(year.value, month.value + 1, 1)

    const prevMonthRange = {
        year: prevMonth.getFullYear(),
        month: prevMonth.getMonth(),
        startDate: prevMonth.getDate() - currentMonth.getDay() + 1, // first week of current month includes few days from previous month
        endDate: prevMonth.getDate()
    }

    const currentMonthRange = {
        year: year.value,
        month: month.value,
        startDate: 1,
        endDate: new Date(year.value, month.value + 1, 0).getDate(),
    }

    const nextMonthRange = {
        year: nextMonth.getFullYear(),
        month: nextMonth.getMonth(),
        startDate: 1,
        // endDate: 6 - new Date(year.value, month + 1, 0).getDay() // last week of current month includes few day from next month
        endDate: 42 - (prevMonthRange.endDate - prevMonthRange.startDate + 1) - (currentMonthRange.endDate - currentMonthRange.startDate + 1)
    }

    let calendarDays = []

    // prevMonthRange
    for (let date = prevMonthRange.startDate; date <= prevMonthRange.endDate; date++) {
        calendarDays.push({
            date: date,
            month: prevMonthRange.month,
            year: prevMonthRange.year,
            isCurrentMonth: 0,
            key: new Date(prevMonthRange.year, prevMonthRange.month, date).getTime(),
        })
    }

    // currentMonthRange
    let loopCount = 0
    let isToday = false
    let alreadySet = false
    for (let date = currentMonthRange.startDate; date <= currentMonthRange.endDate; date++) {
        if (!props.missionData.calender.data[loopCount] && !alreadySet) {
            isToday = true
        }

        calendarDays.push({
            date: date,
            month: currentMonthRange.month,
            year: currentMonthRange.year,
            isCurrentMonth: 1,
            key: new Date(currentMonthRange.year, currentMonthRange.month, date).getTime(),
            checked: 
                props.missionData.calender.data[loopCount] ? 
                (props.missionData.calender.data[loopCount].checked ? 'green' : '') :
                alreadySet ? 'gray' : 'gold',
        })

        if (isToday) {
            alreadySet = true
        }

        loopCount++
    }

    // nextMonthRange
    for (let date = nextMonthRange.startDate; date <= nextMonthRange.endDate; date++) {
        calendarDays.push({
            date: date,
            month: nextMonthRange.month,
            year: nextMonthRange.year,
            isCurrentMonth: 0,
            key: new Date(nextMonthRange.year, nextMonthRange.month, date).getTime(),
        })
    }
    days.value = calendarDays
}
defineExpose({generateCalendar});
onMounted(() => {
    const now = new Date()
    month.value = now.getMonth()
    year.value = now.getFullYear()
    generateCalendar()
})

const emit = defineEmits(['anotherMonth', 'page'])

const navMonth = (increment) => {
    let newCalendarMonth = new Date(year.value, month.value + increment, 1)
    month.value = newCalendarMonth.getMonth()
    year.value = newCalendarMonth.getFullYear()
    emit('anotherMonth', {year: year.value, month: month.value});
    // generateCalendar()  
}

const isNextDisabled = computed(() => {
    const thisMonth = new Date()
    return (year.value == thisMonth.getFullYear() && month.value >= thisMonth.getMonth()) || year.value > thisMonth.getFullYear()
})

const goMissionPage = (e) => {
    mainStore.missionDailyModal = false;
    emit('page');
}

</script>
<style scoped>
.calendar-head {
    background: var(--mission-calendar-header);
    color: var(--ms-diary-text-head-color);
}

.calendar-content {
    background-color: var(--ms-diary-bg);
    color: var(--ms-diary-text-color);
    border-color: var(--ms-diary-border-color);
}

.ms-nav {
    position: relative;
    background: transparent;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.ms-head-cell {
    width: calc(100% / 7);
    font-size: 0.875rem;
    text-align: center;
    padding: 0.75rem;
}

.ms-body-cell {
    padding: 0.75em 0;
    cursor: pointer;
    border-collapse: collapse;
    width: calc(100% / 7);
    text-align: center;
    font-size: 0.75em;
}

.ms-day {
    width: 70%;
    margin: auto;
    max-width: 48px;
    margin-top: 3px;
}

.ms-day-box {
    position: relative;
    padding-top: 100%;
    margin: auto;
    border: 1px solid var(--ms-diary-box-border-color);
    border-radius: 6px;
    background-color: var(--ms-diary-box-bg);
}

.ms-day-box.green {
    background-color: var(--ms-diary-box-green-bg);
    border-color: var(--ms-diary-box-green-border-color);
}

.ms-day-box.gold {
    background-color: var(--ms-diary-box-gold-bg);
    border-color: var(--ms-diary-box-gold-border-color);
}

.ms-day-box.dot::before {
    content: "";
    background: #FFBA00;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    position: absolute;
    top: -4px;
    right: 0px;
}

.ms-day-box::after {
    content: "";
    background-image: url('~/assets/img/icons/calendar-x.svg');
    width: 18px;
    height: 18px;
    position: absolute;
    background-size: contain;
    background-repeat: no-repeat;
    transform: translate(-50%, -50%);
    top: 50%;
    left: 50%;
}

.ms-day-box.gray::after {
    background-image: url('~/assets/img/icons/diamond-gray.png');
    top: calc(50% + 2px);
}

.ms-day-box.green::after {
    background-image: url('~/assets/img/icons/calendar-check.svg');
    width: 16px;
    top: calc(50% + 2px);
}

.ms-day-box.gold::after {
    background-image: unset;
}

.ms-day-box-content {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.calenderDiamond {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
    z-index: 1;
}
</style>