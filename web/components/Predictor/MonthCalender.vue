<template>
    <div class="relative">
        <ClientOnly>
            <div>
                <button ref="select" class="text-white font-extrabold text-lg flex gap-1 items-center" type="button"
                    @click="openCalender = true">
                    <span class="text-white font-extrabold text-xs sm:text-base md:text-lg">{{ yearObject.month &&
                        yearObject.year ?
                        `${$t(yearObject.month)} ${yearObject.year}` : $t('current') }}
                    </span>
                    <span>
                        &#9660;
                    </span>
                </button>
            </div>
            <OptionsWrapper :open="openCalender" :el="select" :width="250" wrapperClass="!bg-white"
                @close="openCalender = false">
                <div class="inline-block text-center  p-4 rounded-md  text-black min-w-[250px] bg-white">
                    <div class="flex justify-center items-center mb-4">
                        <button @click="prevYear" class="text-lg font-extrabold ">&#9668;</button>
                        <span class="mx-4">{{ currentYear }}</span>
                        <button @click="nextYear" class="text-lg font-extrabold">&#9658;</button>
                    </div>
                    <div class="grid grid-cols-4 gap-2">
                        <div v-for="(month, index) in months" :key="index"
                            :class="['py-2 cursor-pointer', index == selectedMonth ? 'text-black border-black border-[1px] rounded px-2 font-extrabold' : '']"
                            @click="selectMonth(index)">
                            {{ $t(month) }}
                        </div>
                    </div>
                </div>
            </OptionsWrapper>
        </ClientOnly>
    </div>
</template>
<script setup>
const select = ref()
const emits = defineEmits(['update-month-year'])
const currentYear = ref(new Date().getFullYear())
const selectedMonth = ref(new Date().getMonth())
const openCalender = ref(false)
const months = [
    'month_0_short', 'month_1_short', 'month_2_short', 'month_3_short', 'month_4_short', 'month_5_short',
    'month_6_short', 'month_7_short', 'month_8_short', 'month_9_short', 'month_10_short', 'month_11_short',
]
const prevYear = () => {
    currentYear.value--
}
const nextYear = () => {
    currentYear.value++
}
const yearObject = ref({})
const selectMonth = (index) => {
    selectedMonth.value = index
    yearObject.value = { month: months[index], year: currentYear.value }
    emits('update-month-year', { month: index + 1, year: currentYear.value })
    openCalender.value = false
}
</script>
<style scoped>
.date-picker {
    display: inline-block;
    text-align: center;
    border: 1px solid #ccc;
    padding: 10px;
    border-radius: 5px;
}

.year-selector {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 10px;
}

.year-selector button {
    background: none;
    border: none;
    font-size: 16px;
    cursor: pointer;
    margin: 0 10px;
}

.month-selector {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 5px;
}

.month-selector div {
    padding: 5px 0;
    cursor: pointer;
}

.selected {
    background-color: #000;
    color: #fff;
    border-radius: 3px;
}
</style>