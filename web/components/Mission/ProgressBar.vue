<template>
    <div class="text-right">
        <div v-if="label" class="text-[10px] md:text-xs">{{ $t(label)  }}</div>
        <div class="w-full">
            <!-- <div class="m-progress-bar" :class="{green: ratio >= 1}"> -->
            <div class="m-progress-bar">
                <div class="m-progress" :style="progressWidth"></div>
            </div>
        </div>
        <div v-if="ratio >= 1" class="text-[10px] md:text-xs mt-1">{{ $t('completed') }}</div>
        <div v-else class="text-[10px] md:text-xs mt-1">{{ `${value}/` }}<span class="font-bold">{{ `${max} ${ valueType }` }}</span></div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()

const props = defineProps({
    max: Number,
    value: Number,
    valueType: String,
    label: String
})

const ratio = computed(() => {
    return props.value / props.max
})

const progressWidth = computed(() => {

    return {
        transform: `scaleX(${ratio.value})`
    }
})
</script>