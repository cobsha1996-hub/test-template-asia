<template>
    <div class="relative w-full" :class="`${containerClass}`" ref="container">
        <div v-if="!imageLoaded && showLogo" class="game_placeholder"></div>
        <img :class="imageLoaded ? imageClass : `${imageClass} opacity-0`" :src="imgPath" :alt="alt" @load="imageLoaded = true">
    </div>
</template>

<script setup>
const props = defineProps({
    containerClass: String,
    imgPath: String,
    alt: String,
    imageClass: String,
})

const container = ref()
const imageLoaded = ref(false)
const showLogo = ref(false)

let timer = null
onMounted(() => {
    timer = setTimeout(() => {
        showLogo.value = true
    }, 200);
})
onBeforeUnmount(() => {
    clearTimeout(timer)
})
</script>