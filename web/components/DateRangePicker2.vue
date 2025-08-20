<template>
    <div :class="containerClass">
        <ClientOnly>
            <div class="flex gap-2 right cursor-pointer items-center" @click="toggle" ref="select"
                :class="{open: open}">
                <div class="mobile-big  right input-light-content" :class="{ disabled: disabled }">
                    <div v-if="displayDate" class="text-sm">{{displayDate}}</div>
                    <div v-else>&nbsp;</div>
                </div>
                <div class="o-icon right !right-6" :class="`${ disabled ? 'disabled' : '' }`">
                    <!-- <svg class="w-[17px] md:w-[20px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 27.429">
                        <path id="calendar-regular" d="M8.143,3.429h7.714V1.286a1.286,1.286,0,1,1,2.571,0V3.429h2.143A3.43,3.43,0,0,1,24,6.857V24a3.432,3.432,0,0,1-3.429,3.429H3.429A3.43,3.43,0,0,1,0,24V6.857A3.428,3.428,0,0,1,3.429,3.429H5.571V1.286a1.286,1.286,0,0,1,2.571,0ZM2.571,24a.858.858,0,0,0,.857.857H20.571A.86.86,0,0,0,21.429,24V10.286H2.571Z" fill="#2a2a2a"/>
                    </svg> -->
                    <svg class="h-[22px]" xmlns="http://www.w3.org/2000/svg" width="20" height="20"><path fill="#FFFFFF" d="M12 17.414 3.293 8.707l1.414-1.414L12 14.586l7.293-7.293 1.414 1.414L12 17.414z"/></svg>
                </div>
            </div>
            <OptionsWrapper :open="open" :el="select" :width="252" @close="open=false" :wrapperClass="dropdownClass">
                <div v-if="isMobile && label" class="o-dp-label-container">{{label}}</div>
                <div class="o-dp-options-container content-scrollbar">
                    <div class="o-dp-body">
                        <div class="flex items-center justify-center px-4 py-2 relative border-b border-b-line">
                            <div class="text-[13px] font-bold">
                                <button class="date_range_picker_text_color" :class="{'active': selectingType == 'from'}" @click="selectingType = 'from'">{{ startDateDisplay }}</button>
                                <span class="mx-2">-</span>
                                <button class="date_range_picker_text_color" :class="{'active': selectingType == 'to'}" @click="selectingType = 'to'">{{ endDateDisplay }}</button>
                            </div>
                            <button v-if="isMobile" class="date_range_picker_clear" @click="clearValues">{{$t('clear')}}</button>
                        </div>
                        <div class="o-dp-page">
                            <div class="flex justify-between items-center py-2 px-[10px] op-date-header">
                                <button class="px-3" @click="navigateMonth(-1)">
                                    <svg class="w-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </svg>
                                </button>
                                <div class="font-bold uppercase"><span>{{$t(`month_${renderedMonth}_short`)}}</span><span class="ml-3">{{renderedYear}}</span></div>
                                <button class="px-3" @click="navigateMonth(1)">
                                    <svg class="w-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(180)">
                                        <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </svg>
                                </button>
                            </div>
                            <div class="o-dp-slide-container px-2" style="height: 252px" @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd">
                                <template v-if="isMobile">
                                    <div class="o-dp-slide text-center" v-for="(s, i) in slides" :key="(i)" :style="slidePosition(i)">
                                        <DateRangePickerCalendar :year="renderedYear" :month="renderedMonth + s.monthChange" v-model="localModelValue" :selectingType="selectingType" @close="handleClose" />
                                    </div>
                                </template>
                                <DateRangePickerCalendar v-else :year="renderedYear" :month="renderedMonth" v-model="localModelValue" :selectingType="selectingType" @close="handleClose" />
                            </div>
                            <div class="md:hidden flex justify-center items-center h-full btn-margin">
                                <button @click="open=false" class="bg-primary merchant_text_color rounded-md p-2 w-1/2 h-[45px] date-picker-okey-btn">{{ $t('okay') }}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </OptionsWrapper>
        </ClientOnly>
    </div>
</template>

<script setup>
const route = useRoute()
const localePath = useLocalePath();
const props = defineProps({
    modelValue: [Object],
    label: String,
    default: Boolean,
    containerClass: String,
    dropdownClass: String,
    disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'confirm'])
const localModelValue = ref({
    from: null,
    to: null
})

onMounted(() => {
    if (typeof props.modelValue == 'object' && props.modelValue.from && props.modelValue.to) {
        localModelValue.value.from = props.modelValue.from
        localModelValue.value.to = props.modelValue.to
        renderedMonth.value = props.modelValue.to.getMonth()
        renderedYear.value = props.modelValue.to.getFullYear()
    }
    else if (props.default) {
        let today = new Date()
        today.setHours(0, 0, 0, 0)
        let seven_days_ago = new Date()
        seven_days_ago.setHours(-144, 0, 0, 0)
        localModelValue.value.from = route.path == localePath('/agent-bonus') ? today : seven_days_ago
        localModelValue.value.to = today
        renderedMonth.value = today.getMonth()
        renderedYear.value = today.getFullYear()
        
    }
})

const startDateValue = computed(() => {
    return localModelValue.value.from
})

const endDateValue = computed(() => {
    return localModelValue.value.to
})

watch(startDateValue, (newStartDate) => {
    if (!newStartDate || !localModelValue.value.to) {
        return
    }
    if (localModelValue.value.to.getTime() < newStartDate.getTime()) {
        localModelValue.value.to = newStartDate
    }
    nextTick(() => {
        emit('update:modelValue', localModelValue.value)
    })
})

watch(endDateValue, (newEndDate) => {
    if (!newEndDate || !localModelValue.value.from) {
        return
    }
    if (localModelValue.value.from.getTime() > newEndDate.getTime()) {
        localModelValue.value.from = newEndDate
    }
    nextTick(() => {
        emit('update:modelValue', localModelValue.value)
    })
})


const selectingType = ref('from')

const clearValues = () => {
    let today = new Date()
    today.setHours(0, 0, 0, 0)
    localModelValue.value.to = today
    localModelValue.value.from = today
    selectingType.value = 'from'
}

const handleClose = () => {
    if (selectingType.value == 'from') {
        selectingType.value = 'to'
        return
    }
    selectingType.value = 'from'
    if (window.innerWidth >= 768) {
        open.value = false
    }
}

const renderedMonth = ref(0)
const renderedYear = ref(2023)

const navigateMonth = (monthChange) => {
    let newMonth = renderedMonth.value + monthChange
    let newCalendarDate = new Date(renderedYear.value, newMonth)
    renderedMonth.value = newCalendarDate.getMonth()
    renderedYear.value = newCalendarDate.getFullYear()
}

const {t} = useI18n()
const startDateDisplay = computed(() => {
    let startDateText = t('start_date')
    if (localModelValue.value.from) {
        let date = localModelValue.value.from
        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()

        if (day < 10) day = `0${day}`
        if (month < 10) month = `0${month}`

        startDateText = `${day}/${month}/${year}`
    }
    return startDateText
})

const endDateDisplay = computed(() => {
    let endDateText = t('end_date')
    if (localModelValue.value.to) {
        let date = localModelValue.value.to
        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()

        if (day < 10) day = `0${day}`
        if (month < 10) month = `0${month}`

        endDateText = `${day}/${month}/${year}`
    }
    return endDateText
})

const displayDate = computed(() => {
    if (!localModelValue.value.to && !localModelValue.value.from) {
        return '-'
    }

    return `${startDateDisplay.value} - ${endDateDisplay.value}`
})

const select = ref()
const open = ref(false)
const isMobile = ref(false)
const toggle = (e) => {
    if (props.disabled) return
    open.value = !open.value
    if (open.value) {
        isMobile.value = window.innerWidth < 768
    }
}
watch(open, (v) => {
    if (!v) { // when dropdown is closed
        selectingType.value = 'from'
        nextTick(() => {
            if (props.modelValue?.to) {
                renderedMonth.value = props.modelValue.to.getMonth()
                renderedYear.value = props.modelValue.to.getFullYear()
            }
            emit('confirm')
        })
    }
})

/* sliding calendars on mobile */
// total only 3 slides, each containing a calendar
// the current calendar will be in the middle slide
// when sliding, move to the corresponding calendar via css transform: translate
// after finish sliding, move back to middle slide with no transition and change the its rendered month based on sliding direction
// this creates an endless slides illusion
const slides = ref([
   {
    monthChange: -1,
   }, {
    monthChange: 0
   }, {
    monthChange: 1
   }
])

let currentSlideIndex = ref(1)
let originalSlideIndex = 1
let sliding = false
let startX = 0
let slideDistance = 175
const slidePosition = (index) => {
    const diff = index - currentSlideIndex.value;
    // skewY
  /*   let skew = Math.abs(diff) * this.settings.maxDegree;
    if (skew > this.settings.maxDegree) skew = this.settings.maxDegree;
    // else if (skew < -this.settings.maxDegree) skew = -this.settings.maxDegree */
    // translateX
    let tX = -50 + diff * (100);
    // scale
    /* let scale = (1 - Math.abs(diff)) * this.settings.maxScale;
    if (scale > this.settings.maxScale) scale = this.settings.maxScale;
    else if (scale < 1) scale = 1; */
    let nextI = Math.round(currentSlideIndex.value);
    return {
        left: `50%`,
        top: "50%",
        transform: `translate(${tX}%, -50%)`,
        transition: sliding ? "none" : disableSlide ? "all 0.3s" : "none",
        zIndex: nextI >= index ? 2 : 1,
        opacity: nextI == index ? 1 : 0.2,
    };
}

let disableSlide = false
const handleTouchStart = (e) => {
    if (sliding || disableSlide) return
    // slideDistance = window.innerWidth / 2
    sliding = true
    disableSlide = true
    startX = e.touches[0].clientX
    originalSlideIndex = currentSlideIndex.value
}

const handleTouchMove = (e) => {
    if (!sliding) return;
    window.getSelection().removeAllRanges();
    let xPos = e.touches[0].clientX;
    let dist = startX - xPos;
    if (dist > slideDistance) dist = slideDistance
    else if (dist < -slideDistance) dist = -slideDistance
    let newSlide = originalSlideIndex + dist / slideDistance
    if (newSlide < 0) newSlide = 0
    else if (newSlide > slides.value.length - 1) newSlide = slides.value.length - 1
    currentSlideIndex.value = newSlide
}

const handleTouchEnd = (e) => {
    sliding = false;
    currentSlideIndex.value = Math.round(currentSlideIndex.value);
    const change = currentSlideIndex.value - originalSlideIndex
    setTimeout(() => {
        disableSlide = false
        currentSlideIndex.value = 1
        if (change != 0) {
            navigateMonth(change)
        }
    }, 310)
}
</script>

<style scoped>
.o-dp-label-container {
    /* display: flex;
    align-items: center;
    justify-content: space-between; */
    padding: 0.625rem 1rem;
}
.o-dp-body {
    border-radius: var(--o-border-radius);
}

.o-dp-page {
    animation: grow 0.15s;
}

.o-dp-date-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.op-dp-date-btn {
    background-color: transparent;
    border: 1px solid transparent;
    outline: none;
    cursor: pointer;
    padding: 0.375em 0.75em;
    font-size: 0.875em;
    min-width: 70px;
    font-weight: 600;
    color: var(--o-primary);
}

.op-dp-nav-group {
    display: none;
}

@media screen and (min-width:768px) {
    .op-dp-nav-group {
        display: flex;
    } 
}

.op-dp-nav-btn {
    background-color: transparent;
    border: 1px solid transparent;
    outline: none;
    cursor: pointer;
    padding: 0.375em 0.75em;
}

.isDesktop .op-dp-date-btn:hover ,.isDesktop .op-dp-nav-btn:hover {
    color: var(--o-primary)
}

.o-dp-month, .o-dp-year {
    display: flex;
    flex-wrap: wrap;
    align-items: stretch;
    height: 250px;
}

.o-dp-year {
    overflow: auto;
}

.o-dp-month-cell, .o-dp-year-cell {
    background-color: transparent;
    border: none;
    width: calc(100% / 3);
    font-size: 0.875em;
    padding: 0.375em;
    height: calc(100% / 4);
}

.isDesktop .o-dp-month-cell:hover,.isDesktop  .o-dp-year-cell:hover {
    color: var(--o-primary);
}

.o-dp-month-cell.selected, .o-dp-year-cell.selected { 
    color: var(--o-date-selected-text);
    background-color: var(--o-date-selected-bg);
}

@keyframes grow {
    0% {
        opacity: 0;
        transform: scale(0.8);

    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}

.o-dp-slide-container {
    overflow: hidden;
    position: relative;
}

.o-dp-slide {
    position: absolute;
    width: 100%;
    padding: 0px 10px;
}
</style>