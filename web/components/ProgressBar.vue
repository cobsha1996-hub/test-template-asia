<template>
    <div>
        <div v-if="label" class="text-[10px] md:text-xs">{{ $t(label)  }}</div>
        <!-- <div class="text-[10px] md:text-xs text-right">{{ ratio >= 1 ? $t('completed') : `${value} / ${max}` }}</div> -->
        <div class="w-full mt-2">
            <div class="input-progress-bar">
                <div class="input-progress" :class="{ 'dot' : isDot  }" :style="progressWidth"></div>
                <div v-if="barLabel" class="input-label">{{ barLabel }}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    max: {
        type: Number,
        default: 100,
    },
    value: Number,
    label: String,
    isDot: Boolean,
    barLabel: String,
})

const ratio = computed(() => {
    return props.value
})

const progressWidth = computed(() => {
    if(Number.isNaN(ratio.value)){
        return {width: `0%`}
    }
    return {
        width: `${ratio.value}%`
    }
})
</script>

<style scoped>
    .input-progress-bar {
        position: relative;
        border-radius: 30px;
    }

    .input-progress {
        width: 100%;
        height: 100%;
        transition: all 0.2s;
        border-radius: 4rem;
        position: relative;
        border-radius: 30px;
    }
    
    .input-progress.dot::before {
        content: '';
        border-radius: 50%;
        position: absolute;
        right: 0px;
        transform: translateX(50%);
    }
</style>