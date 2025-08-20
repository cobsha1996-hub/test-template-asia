<template>
    <div class="flex items-center flex-wrap gap-2 justify-between  ">
        <slot></slot>
        <!-- <div class="flex items-center gap-2">
            <div class="filter_box">
                <DatePicker containerClass="filter_box" v-model="localStartDate" dropdownClass="!min-h-0" />
            </div>
            <div class="filter_box">
                <DatePicker containerClass="filter_box" v-model="localEndDate" dropdownClass="!min-h-0" :disabled-dates="filterDisabledEndDates" />
            </div>
        </div> -->
        <div v-if="!hidePresets" class="filter_box">
            <DateRangePicker2 v-model="dateRange" @confirm="handleConfirm" default dropdownClass="!min-h-0 !pb-0" :disabled="disabled" />
        </div>
        
    </div>
</template>

<script setup>
const {$fds} = useNuxtApp()

const props = defineProps({
    disabled: Boolean,
    hidePresets: Boolean
})

const emit = defineEmits(['change', 'filter'])
const dateRange = ref({
    from: null,
    to: null
})

// onMounted(() => {
//     nextTick(() => {
//         emit('change', {
//             startDate: $fds(dateRange.value.from),
//             endDate: $fds(dateRange.value.to)
//         })
//     })
// })

watchEffect(() => {
    emit('change', {
        startDate: $fds(dateRange.value.from),
        endDate: $fds(dateRange.value.to)
    })
}, {
    flush: 'post'
})

const handleConfirm = () => {
    // emit filter to call api?
    emit('filter', {
        startDate: $fds(dateRange.value.from),
        endDate: $fds(dateRange.value.to)
    })
}


// set default start date and end date
const route = useRoute()
onBeforeMount(() => {
    if (route.query.startDate && route.query.endDate) {
        dateRange.value.to = new Date(route.query.startDate)
        dateRange.value.from = new Date(route.query.endDate)
        return
    }
})


</script>