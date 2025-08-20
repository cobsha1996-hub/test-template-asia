<template>
	<div v-if="mainStore.getBannerJsonStatus != '3'" class="mt-[10px]">
        <div class="container relative hidden md:block">
            <div v-if="mainStore.getBannerJsonStatus == '1'" class="skeleton w-full">
                <div style="width: 100%; padding-top: calc(100% / 3.9);"></div>
            </div>
            <div v-if="!bannerStore.ready && mainStore.getBannerJsonStatus == '2'" class="skeleton w-full">
                <div style="width: 100%; padding-top: calc(100% / 3.9);"></div>
            </div>
            <div v-if="bannerStore.ready && mainStore.getBannerJsonStatus == '2' && banners.length > 0" class="home_banner" :key="bannerRefreshKey">
                <Carousel :autoplay="3000" :items-to-show="1.8" :wrap-around="true">
                    <Slide v-for="b in banners" :key="b.id">
                        <div @click="goBannerURL(b.link)" class="banner_image_box" :class="b.link ? 'cursor-pointer' : ''">
                            <img :key="b.id" :src="b.desktop_img" :alt="`banner_${b.id}`" />
                        </div>
                    </Slide>
                    <template #addons>
                        <Pagination v-if="banners.length > 1" />
                        <Navigation />
                    </template>
                </Carousel>
            </div>
        </div>
        <div class="relative block md:hidden">
            <div v-if="mainStore.getBannerJsonStatus == '1'" class="skeleton w-full">
                <div style="width: 100%; padding-top: calc(100% / 3.9);"></div>
            </div>
            <div v-if="!bannerStore.ready && mainStore.getBannerJsonStatus == '2'" class="skeleton w-full">
                <div style="width: 100%; padding-top: calc(100% / 3.9);"></div>
            </div>
            <div v-if="bannerStore.ready && mainStore.getBannerJsonStatus == '2' && banners.length > 0" class="home_banner">
                <Carousel :autoplay="3000" :items-to-show="1.1" :wrap-around="true">
                    <Slide v-for="b in banners" :key="b.id">
                        <div @click="goBannerURL(b.link)" class="banner_image_box mobile" :class="b.link ? 'cursor-pointer' : ''">
                            <img :key="b.id" :src="b.mobile_img" :alt="`banner_${b.id}`" />
                        </div>
                    </Slide>
                    <template #addons>
                        <Pagination v-if="banners.length > 1" />
                    </template>
                </Carousel>
            </div>
        </div>
	</div>
</template>

<script setup>
import { Carousel, Navigation, Slide, Pagination } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'


const mainStore = useMainStore()
const route = useRoute();
const localePath = useLocalePath()
const { isMobile } = useDevice();
const slide = ref(0);
const {locale} = useI18n()
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.home) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].home.length; i++) {
            if (bannerStore.data[locale.value].home[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].home[i]);
            }
        }
    }
    return bannerList;
})
const goBannerURL = (e) => {
    if (typeof e == 'string') {
        if (e.indexOf('http') > -1) {
            window.open(e, '_blank');
        } else {
            window.open(`//${e}`, '_blank');
        }
    }
}

const bannerRefreshKey = ref(0);
watch(() => mainStore.sidebar, () => {
    bannerRefreshKey.value++
})
</script>