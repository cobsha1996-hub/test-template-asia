<template>
    <div v-if="isMobile">
        <div class="landscape_box h-screen" :class="isLandscape ? 'block' : 'hidden'">
            <div class="landscape_container">
                <img class="landscape_img" alt="landscape_check" src="/img/icons/landscape_check.png" />
                <div class="text-white text-sm">{{$t("landscape_check_desc")}}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { screenHeight, screenWidth } = useScreenHeight();
const { isMobile } = useDevice();
const route = useRoute();
const localePath = useLocalePath()

const isLandscape = computed(() => {
    if (!isMobile) return false;
    if (route.path.includes(localePath('/play'))) { 
        return false;
    } else {
        if (screenWidth.value - 140 > screenHeight.value) return true; // phone's keyboard will squeeze height, so need to -140. -140 is just a rough estimation
    }
    return false;
})
</script>

<style scoped>
.landscape_box {
    width: 100%;
    background-color: #000;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2000;
}

.landscape_container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
}

.landscape_img {
    width: 30%;
    margin: 0 auto;
}
</style>