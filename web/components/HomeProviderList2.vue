<template>
	<div>
        <div class="home-section-title mb-[10px]">
            <div class="icon"><img :src="$pub('/img/icons/our_providers.svg')" alt="our_providers"></div>
            <div class="text">{{ $t("our_providers")}}</div>
        </div>
        <div class="home_provider_category_list none-scrollbar" ref="scrollContainer">
            <button v-for="p in getProviderList" :key="p.type" type="button" class="home_provider_btn" :class="selectedProvider == p.type ? 'active': ''" @click="selectProviderFunction(p)">
                <div class="icon">
                    <img :src="$pub(`/img/icons_png/icon-${p.type}.png`)" :alt="`icon-${p.type}`">    
                </div>
                <div class="text">
                    {{ $t(`category_${p.type}`) }}
            </div>
            </button>
        </div>
        <div v-if="providerLogoList.length > 0" class="home_provider_logo_list none-scrollbar" ref="scrollContainerLogo">
            <button v-for="p in providerLogoList" :key="p.providerName" type="button" class="home_provider_logo_btn" @click="goPageFunction(p)">
                <div class="game_provider_box">
                    <div class="game_provider_logo">
                        <img class="provider_logo" draggable="false" :src="getProviderLogo(p.providerName)" :alt="`provider_${p.providerName}`" />
                        <img class="provider_logo_hover" draggable="false" :src="getProviderLogoHover(p.providerName)" :alt="`provider_${p.providerName}`" />
                    </div>
                </div>
            </button>
        </div>
	</div>
</template>

<script setup>
const { isMobile } = useDevice();
const localePath = useLocalePath()
const config = useRuntimeConfig();
const providerStore = useProviderStore();
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const { t, locale } = useI18n();
const { $pub } = useNuxtApp();

const getProviderList = computed(() => {
    if (!providerStore.ready || !menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return []
    }

    var buildArray = [];
    if (menuStore.data.game_category[locale.value]) {
        Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
            if (providerStore.data[m.type]) {
                buildArray.push(
                    {
                        type: m.type,
                        data: providerStore.data[m.type]
                    }
                )
            }
        })
    }

    return buildArray
})

const selectedProvider = ref("");
const providerLogoList = ref([]);
onMounted(() => {
    if (getProviderList.value.length > 0) {
        selectedProvider.value = getProviderList.value[0].type;
        providerLogoList.value = getProviderList.value[0].data;
    }
})
watch(() => getProviderList.value, () => {
    if (getProviderList.value.length > 0) {
        selectedProvider.value = getProviderList.value[0].type;
        providerLogoList.value = getProviderList.value[0].data;
    }
})

const selectProviderFunction = (e) => {
    selectedProvider.value = e.type;
    providerLogoList.value = e.data;
}

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_long_white/${p.toUpperCase()}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const getProviderLogoHover = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider-dropdown/${p.toUpperCase()}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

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

const scrollContainerLogo = ref();
const pos2 = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler2 = (e) => {
    scrollContainerLogo.value.style.userSelect = 'none';
    pos2.value = {
        // The current scroll
        left: scrollContainerLogo.value.scrollLeft,
        top: scrollContainerLogo.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler2);
    document.addEventListener('mouseup', mouseUpHandler2);
}
const mouseMoveHandler2 = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos2.value.x;
    const dy = e.clientY - pos2.value.y;

    // Scroll the element
    scrollContainerLogo.value.scrollTop = pos2.value.top - dy;
    scrollContainerLogo.value.scrollLeft = pos2.value.left - dx;
};
const mouseUpHandler2 = (e) => {
    scrollContainerLogo.value.style.removeProperty('scrollBehavior');
    document.removeEventListener('mousemove', mouseMoveHandler2);
    document.removeEventListener('mouseup', mouseUpHandler2);
};
watch(scrollContainerLogo, (el) => {
    if (el) {
        scrollContainerLogo.value.addEventListener('mousedown', mouseDownHandler2);
    }
})

const router = useRouter()
const goPageFunction = (e) => {
    router.push(localePath(`/${e.category}/${e.providerName}`));
}
</script>

<style scoped>
.g-next, .g-prev {
    background: #413E3B;
    color: #FFFFFF;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>