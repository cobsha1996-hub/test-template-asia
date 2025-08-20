<template>
    <div class="relative">
        <div v-if="!loaded">
            <div v-for="i in 3" class="skeleton w-full h-4 mt-2"></div>
        </div>
        <div v-else-if="modelValue.length == 0">
            <div class="vtext text-center pt-3">{{ $t('no_record') }}</div>
        </div>
        <TransitionGroup v-else name="fade">
            <div v-for="r in tickRows" :key="r" class="mt-2 flex items-center text-[7px] sm:text-xs md:text-sm md:min-h-[27.83px]">
                <div class="vtext font-bold w-1/3">{{ r.date }}</div>
                <div class="vtext font-bold text-center w-1/3">{{ r.username }}</div>
                <div class="vtext text-right font-bold w-1/3">{{ $fn(r.bonus_amount, 2) }}</div>
            </div>
        </TransitionGroup>
    </div>
</template>

<script setup>
    const props = defineProps({
        showTop: Number, //show top {n}
        rows: {
            type: Number,
            default: 10
        },
        modelValue: Array,
        loaded: Boolean
    })

    //filter how many rows need to show
    const processedRows = computed(() => {
        if (props.showTop) {
            return props.modelValue.slice(0, props.showTop)
        }
        return props.modelValue
    })

    const localRows = ref([])
    watch(() => processedRows.value, (v) => {
        localRows.value = v
    }, {
        immediate: true
    })

    const tickRows = computed(() => {
        return localRows.value.slice(0, props.rows)
    })

    let timer = null
    onMounted(() => {
        timer = setInterval(() => {
            //remove first items and push agaivn
            if (localRows.value.length > props.rows) {
                let r = localRows.value.splice(0, 1)[0]
                localRows.value.push(r)
            }
        }, 3000)
    })

    onBeforeUnmount(() => {
        clearInterval(timer)
    })
</script>

<style scoped>
/* 1. declare transition */
.fade-move,
.fade-enter-active,
.fade-leave-active {
    transition: all 0.5s
}

/* 2. declare enter from and leave to state */
.fade-enter-from {
    opacity: 0;
    transform: translateY(30px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-30px);
}

/* 3. ensure leaving items are taken out of layout flow so that moving
      animations can be calculated correctly. */
.fade-leave-active {
    width: 100%;
    position: absolute;
}
</style>