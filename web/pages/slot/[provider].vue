<template>
	<div class="h-full">
		<div v-if="!isMobile" class="bg-page-game pb-5 h-full">
            <div class="relative">
                <div class="top-0 left-0 w-full" :class="{'absolute': bannerStore.ready && banners.length > 0}">
                    <MarqueeAnnounce></MarqueeAnnounce>
                </div>
                <div v-if="!bannerStore.ready" class="skeleton w-full">
                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                </div>
                <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                    <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}">
                        <template #default={card}>
                            <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                            </div>
                        </template>
                    </CardSlider>
                </div>
            </div>
			<div class="container">
				<GameContainer type="slot"></GameContainer>   
			</div>
		</div>
		<MerchantGameContainerMobile v-if="isMobile" type="slot"></MerchantGameContainerMobile>
	</div>
</template>

<script setup>
const { isMobile } = useDevice();
definePageMeta({
	layout: "game",
    middleware: ['uppercase', 'category'],
    currencySensitive: true
});

const route = useRoute()
const config = useRuntimeConfig()
const {locale} = useI18n()

// pesobets & peso88 custom meta
if ((config.public.MERCHANT == "pesobet" || config.public.MERCHANT == "peso88") && route.params.provider == 'JILI' && locale.value == 'en-ph') {
    const meta = {
        pesobet: {
            title: "Play Official JILI Slot Game in Philippines | Win Big Now",
            description: "Experience the excitement of playing the official JILI slot game Philippines at PesoBet Casino. Win big and enjoy thrilling gameplay. Join now!",
        },
        peso88: {
            title: "Win Big And Play Jili Slot Games in the Philippines | Peso88",
            description: "Peso88 casino is a great place to play JILI slot games. Thousands of Jili slot machines are available on this gambling platform. Play Now!",
        },
    }
    const jiliEnglishTitle = meta[config.public.MERCHANT].title;
    const jiliEnglishDescription = meta[config.public.MERCHANT].description;

    useHead({
        meta: [
            {
                name: 'title',
                content: jiliEnglishTitle
            }, {
                name: 'description',
                content: jiliEnglishDescription
            }, {
                name: 'og:title',
                content: jiliEnglishTitle
            }, {
                name: 'og:description',
                content: jiliEnglishDescription
            }
        ],
        title: jiliEnglishTitle,
        description: jiliEnglishDescription
    })
}

const dashboardStore = useDashboardStore();
const gamesStore = useGamesStore()
const providerStore = useProviderStore()
const userStore = useUserStore()

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
		gamesStore.getGames('slot')
        readyWatcher()
    }
}, {
    flush: 'post'
})

watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('slot')
})

const slide = ref(0);
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.slot) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].slot.length; i++) {
            if (bannerStore.data[locale.value].slot[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].slot[i]);
            }
        }
    }
    return bannerList;
})
const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
}
</script>