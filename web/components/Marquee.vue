<template>
    <div class="overflow-hidden w-full" ref="marqueeBox">
        <div class="text-sm whitespace-nowrap flex" :class="`${ready ? '' : 'opacity-0'} ${getColor ? '' : 'marquee-announce-text'}`" :style="`${getColor ? `color: ${getColor}` : ''}`" ref="marqueeContent">
            <slot />
        </div>
    </div>
</template>

<script setup>
const ready = ref(false)
const marqueeBox = ref()
let marqueeBoxWidth = 0
const marqueeContent = ref()
let marqueeContentWidth = 0
let marqueeContentMarginLeft = 0
let moveTimer = null

const calculateWidthValues = () => {
    if (marqueeBox.value) {
        marqueeBoxWidth = Math.ceil(marqueeBox.value.clientWidth)
        for (let i = 0; i < marqueeContent.value.children.length; i++) {
            marqueeContentWidth += marqueeContent.value.children[i].offsetWidth
        }
        marqueeContentMarginLeft = marqueeBoxWidth
        marqueeContent.value.style.marginLeft = `${marqueeContentMarginLeft}px`
        ready.value = true
    }
}

const restart = () => {
    calculateWidthValues()
    if (marqueeContentWidth == 0) {
        clearInterval(moveTimer)
        return
    }
    if (moveTimer) {
        clearInterval(moveTimer)
    }
    moveTimer = setInterval(() => {
        marqueeContentMarginLeft -= 1
        marqueeContent.value.style.marginLeft  = `${marqueeContentMarginLeft}px`
        if ((marqueeContentMarginLeft * -1) >= marqueeContentWidth) {
            marqueeContentMarginLeft = marqueeBoxWidth
        }
    }, getSpeed.value)
}

const dashboardStore = useDashboardStore();
const getSpeed = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.style && dashboardStore.data.style[0] && dashboardStore.data.style[0].speed) {
        if (dashboardStore.data.style[0].speed == 'fast') {
            return 10
        } else if (dashboardStore.data.style[0].speed == 'slow') {
            return 40
        } else {
            return 25
        }
    }
    return 25
})

const getColor = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.style && dashboardStore.data.style[0] && dashboardStore.data.style[0].color) {
        return dashboardStore.data.style[0].color
    }
    return ""
})

defineExpose({
    restart
})

onMounted(() => {
    setTimeout(() => {
        restart()
        window.addEventListener('resize', resizeHandler)
    }, 500) // need to wait for page transition to finish
})

const resizeHandler = () => {
    if (marqueeBox.value) {
        marqueeBoxWidth = Math.ceil(marqueeBox.value.clientWidth)
    }
}

onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandler)
    clearInterval(moveTimer)
    moveTimer = null
})
</script>