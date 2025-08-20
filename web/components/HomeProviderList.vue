<template>
	<div>
        <div v-if="providerList.length > 0" class="flex justify-between items-center gap-4">
            <div class="home-section-title">
                <div class="text">{{$t("our_providers")}}</div>
                <div class="flex items-center">
                    <button class="game_slider g-prev" @click="gameCarousel.prev">
                        <Icon iconClass="icon-angle-back"></Icon>
                    </button>
                    <button class="game_slider g-next" @click="gameCarousel.next">
                        <Icon iconClass="icon-angle-next"></Icon>
                    </button>
                </div>
            </div>
            <!-- <div class="flex gap-2">
                <NuxtLink :to="localePath('/providers')" class="btn_more">{{$t("see_all")}}</NuxtLink>
            </div> -->
        </div>
        <div v-else-if="!providerList.ready" class="skeleton h-6"></div>
        <div class="game_slider mt-2 mb-2 provider_slider">
            <Carousel v-if="providerList.length > 0" ref="gameCarousel" :gap="10">
                <div v-for="slide in providerList" :key="slide.name" class="flex-shrink-0 game-slide !pt-0">
                    <!-- <NuxtLink :to="localePath(`/providers/${slide.name}`)" class="provider_box">
                        <img class="default" :src="getProviderLogoWhite(slide.name)" :alt="slide.name" draggable="false" loading="lazy">
                        <img class="active" :src="getProviderLogo(slide.name)" :alt="slide.name" draggable="false" loading="lazy">
                    </NuxtLink> -->
                    <div v-for="p in slide" :key="p" class="provider_box">
                        <img class="default" :src="getProviderLogoWhite(p)" :alt="p" draggable="false" loading="lazy">
                        <img class="active" :src="getProviderLogo(p)" :alt="p" draggable="false" loading="lazy">
                    </div>
                </div>
            </Carousel>
        </div>
	</div>
</template>

<script setup>
const { isMobile } = useDevice();
const localePath = useLocalePath()
const config = useRuntimeConfig();
const providerStore = useProviderStore();
const { $pub } = useNuxtApp();

const gameCarousel = ref()


const getProviderLogoWhite = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_long_white/${(p.toUpperCase())}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider-dropdown/${(p.toUpperCase())}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const providerList = computed(() => {
    if (!providerStore.ready) {
        return []
    }
	var payload = providerStore.data;
	var buildProviderArray = [];
	Object.keys(payload).forEach(category => {
		if (category != 'sport') {
            payload[category].forEach(provider => {
                const arrayExists = buildProviderArray.find(obj => obj.name == provider.providerName);
                if (!arrayExists) {
                    buildProviderArray.push({
                        name: provider.providerName,
                    });
                }
            })
        }
	})
    return buildProviderArray
})

const scrollContainer = ref();
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    scrollContainer.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: scrollContainer.value.scrollLeft,
        top: scrollContainer.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    scrollContainer.value.scrollTop = pos.value.top - dy;
    scrollContainer.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    scrollContainer.value.style.removeProperty('scrollBehavior');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(scrollContainer, (el) => {
    if (el) {
        scrollContainer.value.addEventListener('mousedown', mouseDownHandler);
    }
})

</script>

<style scoped>
/* .g-next, .g-prev {
    background: #413E3B;
    color: #FFFFFF;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
} */
</style>