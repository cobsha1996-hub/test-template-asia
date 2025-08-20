<template>
    <div class="h-full">
        <div v-if="!isMobile" class="promotions_bg" :class="`${locales.find(e => e.code == locale)?.currency}`">
            <MarqueeAnnounce></MarqueeAnnounce>
            <div v-if="promoStore.loaded" class="container relative">
                <div class="relative">
                    <div v-if="promotionCategory.length > 0" class="flex items-center overflow-auto mt-16 none-scrollbar" ref="scrollContainer">
                        <button @click="selectedTab({name: 'all'})" type="button" class="promotion_tab_btn" :class="selected.name == 'all' ? 'active' : ''">
                            <Icon iconClass="icon-promo-all mr-2"></Icon>
                            {{ $t('all_promotion') }}
                        </button>
                        <button v-show="p.display" @click="selectedTab(p)" v-for="p in promotionCategory" :key="p.name" type="button" class="promotion_tab_btn" :class="selected.name == p.name ? 'active' : ''">
                            <Icon v-if="p.icon" :iconClass="`${p.icon} mr-2`"></Icon>
                            {{ p.name }}
                        </button>
                    </div>
                    <div v-if="promotionList.length > 0" class="mt-10 grid grid-cols-2 md:grid-cols-3 -mx-[10px] items-start">
                        <button v-for="p in promotionList" :key="p.id" type="button" class="rounded-[10px] overflow-hidden m-[10px]" @click="openPromo(p)">
                            <div class="promotions_img_box placeholder">
                                <div class="promotions_img_box_aspect_ratio"></div>
                                <img class="promotions_img" :src="`${p.small_image_path}`">
                            </div>
                            <div v-if="!['nbpay9'].includes(config.public.MERCHANT)" class="text-xs md:text-base text-left px-2 mt-1 promotion-title">{{p.title}}</div>
                        </button>
                    </div>
                    <div v-else class="text-center my-[20px] mt-1 promotion-title text-xl p-3">{{$t("no_promotions")}}</div>
                </div>
            </div>
            <div v-else class="container relative">
                <div class="relative">
                    <div class="flex items-center overflow-auto mt-16">
                        <div class="skeleton h-[44px] w-full"></div>
                    </div>
                    <div class="mt-10 grid grid-cols-2 md:grid-cols-3 -mx-[10px] items-start">
                        <button v-for="i in 9" :key="i" type="button" class="rounded-[10px] overflow-hidden m-[10px]">
                            <div class="promotions_img_box placeholder">
                                <div class="promotions_img_box_aspect_ratio skeleton"></div>
                            </div>
                            <div class="skeleton w-full h-[30px] mt-1 rounded-lg"></div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="isMobile" class="mobile-promotion-container">
            <div ref="promotionHeader" class="w-full sticky top-0 left-0 z-50 h-[55px] uppercase  flex items-center justify-center mobile-promotion-header">
                <button @click="onBack" class="header_back_btn quick-nav-back-btn ">
                    <Icon iconClass="icon-back" v-if="[1].includes(config.public?.TMPL_TYPE)"></Icon>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                        <path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                    </svg>
                </button>
                {{$t("promotions")}}
            </div>
            <div class="p-4 flex flex-col overflow-auto relative" :style="`height: calc(var(--window-height) - ${mainStore.menuNavHeight}px - ${promotionHeaderHeight}px)`">
                <div v-if="promoStore.loaded">
                    <div v-if="promotionCategory.length > 0" class="flex items-center overflow-x-auto pb-[10px] min-h-[50px] relative">
                        <button @click="selectedTab({name: 'all'})" type="button" class="info_btn flex items-center gap-2" :class="selected.name == 'all' ? 'active' : ''">
                            <Icon iconClass="icon-promo-all"></Icon>
                            {{ $t('all_promotion') }}
                        </button>
                        <button v-show="p.display" @click="selectedTab(p)" v-for="p in promotionCategory" :key="p.name" type="button" class="info_btn flex items-center gap-2" :class="selected.name == p.name ? 'active' : ''">
                            <Icon v-if="p.icon" :class="`${p.icon}`"></Icon>
                            {{ p.name }}
                        </button>
                    </div>
                    <div class="relative mt-[20px]">
                        <div v-if="promotionList.length > 0" class="grid grid-cols-1">
                            <button v-for="p in promotionList" :key="p.id" type="button" class="rounded-[10px] overflow-hidden my-[10px]" @click="openPromo(p)">
                                <div class="promotions_img_box placeholder">
                                    <div class="promotions_img_box_aspect_ratio"></div>
                                    <img class="promotions_img" :src="`${p.small_image_path}`">
                                </div>
                                <div v-if="!['nbpay9'].includes(config.public.MERCHANT)" class="text-sm md:text-base text-left px-2 mobile-promotion-title mt-2">{{p.title}}</div>
                            </button>
                        </div>
                        <div v-else class="text-center my-[20px] mobile-promotion-title mt-2 text-xl p-3">{{$t("no_promotions")}}</div>
                    </div>
                </div>
                <div v-else>
                    <div class="flex items-center overflow-x-auto pb-[10px] min-h-[50px]">
                        <div class="w-full h-full skeleton"></div>
                    </div>
                    <div class="relative mt-[20px]">
                        <div class="grid grid-cols-1">
                            <button v-for="i in 5" :key="5" type="button" class="rounded-[10px] overflow-hidden m-[10px]">
                                <div class="promotions_img_box placeholder">
                                    <div class="promotions_img_box_aspect_ratio skeleton"></div>
                                </div>
                                <div class="skeleton mt-1 w-full h-[20px] rounded-md"></div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice();
const { locale, locales } = useI18n()
const mainStore = useMainStore()
const dashboardStore = useDashboardStore()

/* provided by /pages/promotions.vue */
const onBack = inject('onBack')
const promoStore = inject('promoStore')
const promotionList = inject('promotionList')
const promotionCategory = inject('promotionCategory')
const selected = inject('selected')
const selectedTab = inject('selectedTab')
const openPromo = inject('openPromo')
const scrollContainer = inject('scrollContainer')


const promotionHeader = ref();
const promotionHeaderHeight = ref(0);
const getPromotionHeader = computed(() => {
    if (promotionHeader.value) {
        return true;
    }
    return false;
})

watch(() => getPromotionHeader.value, (isTrue) => {
    if (isTrue) {
        promotionHeaderHeight.value = promotionHeader.value.clientHeight;
    }
})

onMounted(() => {
    document.body.classList.add('isPromotions');
})

onBeforeUnmount(() => {
    document.body.classList.remove('isPromotions');
})
</script>

<style scoped>
.promotions_bg {
    background-image: url("~/assets/img/promotions/promotions_bg.png");
    background-size: 100%;
    background-repeat: no-repeat;
    background-position: top;
    background-color: #0B0C11;
    padding-bottom: 100px;
    height: 100%;
    position: relative;
}

.promo_table {
    border-radius: 10px;
    overflow: hidden;
}

.promo_table thead {
    background-color: #E0D5FF;
}
.promo_table th {
    text-align: center;
    font-weight: 700;
    font-size: 16px;
    color: #000;
    padding: 5px 20px;
    white-space: nowrap;
}

.promo_table td {
    text-align: center;
    font-weight: 700;
    font-size: 16px;
    color: #777777;
    padding: 5px 20px;
    white-space: nowrap;
}

.promo_table tbody tr:nth-child(odd) {
    background-color: #ededed;
}
.promo_table tbody tr:nth-child(even) {
    background-color: #fff;
}

.apply_btn {
    font-weight: 700;
    font-size: 16px;
    color: #fff;
    text-transform: uppercase;
    background: rgb(109,84,186);
    background: linear-gradient(0deg, rgba(109,84,186,1) 0%, rgba(142,123,203,1) 100%);
    padding: 10px 30px;
    border-radius: 5px;
}

.info_btn:last-child {
    margin-right: 0px;
}

.promotions_img_box {
    position: relative;
    overflow: hidden;
    border-radius: 10px;
}

.promotions_img {
    position: absolute;
    width: 100%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

@media (max-width: 767px) {
    .promo_table {
        width: 100%;
    }

    .promo_table th {
        font-size: 14px;
        padding: 5px 10px;
    }

    .promo_table td {
        font-size: 14px;
        padding: 5px 10px;
    }

    .apply_btn {
        font-weight: 400;
        font-size: 14px;
        color: #fff;
        padding: 5px 20px;
    }
}
</style>