<template>
    <div v-if="isMobile" class="app_download_banner_box" :class="mainStore.appBannerDisplay ? '' : '!hidden'">
        <div class="flex items-center">
            <div class="app_download_banner_logo"></div>
            <div class="ml-2">
                <div v-if="config.public.MERCHANT == 'dee99'" class="app_download_banner_name">{{config.public.TITLE}} บริการรวดเร็วทันใจ ตลอด24ชม.</div>
                <div v-else class="app_download_banner_name">{{config.public.TITLE}}</div>
                <div class="flex items-center mt-1">
                    <img class="w-[15px]" src="/img/icons/star.png" alt="star">
                    <img class="w-[15px]" src="/img/icons/star.png" alt="star">
                    <img class="w-[15px]" src="/img/icons/star.png" alt="star">
                    <img class="w-[15px]" src="/img/icons/star.png" alt="star">
                    <img class="w-[15px]" src="/img/icons/star.png" alt="star">
                </div>
            </div>
        </div>
        <div class="flex items-center">
            <NuxtLink class="app_download_banner_btn" :to="localePath('/app')">{{ $t('download')}}</NuxtLink>
            <button @click="closeAppDownload" type="button" class="app_download_banner_close">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                </svg>
            </button>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig();
const mainStore = useMainStore()
const route = useRoute();
const localePath = useLocalePath();
const userStore = useUserStore()
const { locale, locales } = useI18n()

onMounted(() => {
    if (route.query.app || window.localStorage.getItem('isAPP')) {
        window.localStorage.setItem("isAPP", true);
        mainStore.appBannerDisplay = false;
        return;
    }
    var getStorageTime = window.localStorage.getItem('appBanner');
    var getCurrentTime = new Date().getTime();
    if (getStorageTime) {
        if (getCurrentTime > getStorageTime) {
            mainStore.appBannerDisplay = true;
        } else {
            mainStore.appBannerDisplay = false;
        }
    } else {
        mainStore.appBannerDisplay = true;
    }
})
const closeAppDownload = (e) => {
    mainStore.appBannerDisplay = false;
    var getCurrentTime = new Date().getTime() + 30000;
    window.localStorage.setItem("appBanner", getCurrentTime);
}
</script>