<template>
    <div class="grid xl:max-w-[75%]">
        <div v-if="!hidePresets" class="order-2 grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
            <div class="col-span-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('transaction_date') }}</div>
            <div class="col-span-1 md:col-span-9">
                <div v-if="!isMobile" class="grow grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:max-w-[506px] text-xs xl:text-sm">
                    <button v-for="p in presetTransactionDates" class="p-3 rounded selection-common" :class="selectedTransactionDate == p.value ? 'active' : ''"
                        @click="selectedTransactionDate = p.value"
                    >{{ p.text }}</button>
                </div>
                <Select select-class="mobile-big" v-else v-model="selectedTransactionDate" :options="presetTransactionDates" />
            </div>
        </div>
        <slot></slot>
    
        <div class="order-4 grid grid-cols-2 md:grid-cols-11 gap-y-3 gap-x-4 md:gap-x-5 text-sm">
            <div class="col-span-1 order-1 md:col-span-2 self-center text-xs md:text-sm">{{ $t('start_date') }}</div>
            <div class="col-span-1 order-3 md:order-2 md:col-span-3 lg:col-span-3">
                <DatePicker v-model="localStartDate" :disabled="disabled" :disabled-dates="filterDisabledStartDates" />
            </div>
            <div class="col-span-1 order-2 md:order-3 md:col-span-1 self-center md:justify-self-center text-xs md:text-sm">
                <span class="hidden md:block">{{ $t('date_to') }}</span>
                <span class="block md:hidden">{{ $t('end_date') }}</span>
            </div>
            <div class="col-span-1 order-4 md:order-4 md:col-span-3 lg:col-span-3">
                <DatePicker v-model="localEndDate" :disabled-dates="filterDisabledEndDates" :disabled="disabled" />
            </div>
            <div class="col-span-2 order-5 xl:col-span-2 xl:justify-self-auto">
                <div v-if="maxOneMonth" class="md:hidden text-xs hint-text-color">*&ensp;{{ $t('search_hints') }}</div>
                <button @click="filter" :disabled="searchable" class="btn !block mt-2 text-sm mx-auto min-w-[170px] w-full !py-4 uppercase bg-main md:mt-0 md:h-full md:!py-3 md:min-w-[100px] xl:w-full shining slow merchant_text_color statement_btn search">{{ $t('search') }}</button>
            </div>
        </div>
    </div>
</template>

<script setup>
const {t} = useI18n()
const {$fds} = useNuxtApp()
const {isMobile} = useDevice()
const config = useRuntimeConfig()
const localePath = useLocalePath();

const props = defineProps({
    maxOneMonth: Boolean,
    maxOneMonthDate: Boolean,
    hidePresets: Boolean,
    disabled: Boolean,
    searchable: Boolean,
    transactionDate: {
        type: String,
        default: 'in_a_week'
    }
})

const emit = defineEmits(['change', 'filter'])
const localEndDate = ref('')
const localStartDate = ref('')

watchEffect(() => {
    if (localStartDate.value > localEndDate.value) {
        localEndDate.value = localStartDate.value
    }
    emit('change', {
        startDate: $fds(localStartDate.value),
        endDate: $fds(localEndDate.value)
    })
}, {
    flush: 'post'
})

const filter = () => {
    emit('filter', {
        startDate: $fds(localStartDate.value),
        endDate: $fds(localEndDate.value)
    })
}


const filterDisabledStartDates = (dateEntry) => {
    if (props.maxOneMonthDate) {
        var today = new Date();
        var getOneMonthAgo = new Date(new Date().setDate(today.getDate() - 31));
        return (dateEntry.key < getOneMonthAgo.getTime()) || (dateEntry.key > today.getTime())
    } else {
        return false;
    }
}


const filterDisabledEndDates = (dateEntry) => {
    if (!localStartDate.value) {
        return false
    }
    if (props.maxOneMonthDate) {
        var today = new Date();
        return (dateEntry.key < localStartDate.value.getTime()) || (dateEntry.key > today.getTime())
    } else {
        return dateEntry.key < localStartDate.value.getTime()
    }
}

const presetTransactionDates = [{
    text: t('today'),
    value: 'today'
}, {
    text: t('in_3_days'),
    value: 'in_3_days'
}, {
    text: t('in_a_week'),
    value: 'in_a_week'
}, {
    text: t('in_a_month'),
    value: 'in_a_month'
}]

const selectedTransactionDate = ref(props.transactionDate)

const setPresetDates = () => {
    let today = new Date()
    today.setHours(0, 0, 0, 0)
    localEndDate.value = today
    if (selectedTransactionDate.value == 'today') {
        localStartDate.value = today
    }
    else if (selectedTransactionDate.value == 'in_3_days') {
        const threeDaysAgo = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2)
        localStartDate.value = threeDaysAgo
    }
    else if (selectedTransactionDate.value == 'in_a_week') {
        const thisWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay())
        localStartDate.value = thisWeek
    }
    else if (selectedTransactionDate.value == 'in_a_month') {
        const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1)
        localStartDate.value = thisMonth
    }
}

watch(selectedTransactionDate, () => {
    setPresetDates()
})

// set default start date and end date
const route = useRoute()
onBeforeMount(() => {
    if (route.query.startDate && route.query.endDate) {
        localStartDate.value = new Date(route.query.startDate)
        localEndDate.value = new Date(route.query.endDate)
        return
    }
    setPresetDates()
})


</script>