<template>
    <div class="w-full flex overflow-x-auto none-scrollbar" :class="{'scroll-smooth': navigating}" :style="gapStyle" ref="container" @mousedown="startDrag" @mouseleave="cancelDrag" @mouseup="cancelDrag" @mousemove="drag">
        <slot></slot>
    </div>
</template>

<script setup>
const props = defineProps({
    gap: {
        type: Number,
        default: 8
    }
})

const gapStyle = computed(() => {
    return {
        gap: `${props.gap}px`
    }
})

const container = ref()
let isDown = false;
let startX;
let scrollLeft;

const startDrag = (e) => {
    isDown = true;
    startX = e.pageX - container.value.offsetLeft;
    scrollLeft = container.value.scrollLeft;
}

const drag = (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - container.value.offsetLeft;
    const walk = (x - startX) * 3; //scroll-fast
    container.value.scrollLeft = scrollLeft - walk;
}

const cancelDrag = (e) => {
    isDown = false;
}

const wait = (miliseconds) => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve()
        }, miliseconds)
    })
}

const navigating = ref(false)
const prev = async () => {
    if (navigating.value) return
    const items = container.value.children
    const canScroll = container.value.scrollWidth > container.value.clientWidth
    if (!items.length < 0 || !canScroll) {
        return
    }
    navigating.value = true
    await wait(30)
    const itemWidth = items[0].clientWidth + props.gap
    if (container.value.scrollLeft >= 0) {
        container.value.scrollLeft -= itemWidth
    }
    await wait(350)
    navigating.value = false
}

const next = async () => {
    if (navigating.value) return
    const items = container.value.children
    const canScroll = container.value.scrollWidth > container.value.clientWidth
    if (!items.length < 0 || !canScroll) {
        return
    }
    navigating.value = true
    await wait(30)
    const itemWidth = items[0].clientWidth + props.gap
    if (container.value.scrollLeft < container.value.scrollWidth) {
        container.value.scrollLeft += itemWidth
    }
    await wait(350)
    navigating.value = false
}

defineExpose({prev, next})
</script>