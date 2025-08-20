<template>
    <div class="preloader">
        <img :src="$pub(`/img/logo.png`)" alt="icon-vip">
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore();
</script>

<style scoped>
.preloader{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0, .8);
    position: fixed;
    z-index: 1000;
    top: 0;
    left: 0;
    right:0;
    visibility: hidden;
    opacity: 0;
    transition: all 0.3s;
}

.preloader.show{
    visibility: visible;
    opacity: 1;
}

.preloader img{
    max-width: 300px;
    width: 60%;
}
</style>