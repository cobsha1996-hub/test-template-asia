<template>
    <div class="h-full">
        <div v-if="promoStore.loaded" class="container relative">
            <div class="relative">
                <div v-if="promotionCategory.length > 0" class="flex items-center overflow-auto gap-2 md:gap-4 mt-[10px]" :class="{'none-scrollbar': isMobile}">
                    <button @click="selectedTab({name: 'all'})" type="button" class="promotion_tab_btn !text-xs md:!text-base" :class="selected.name == 'all' ? 'active' : ''">
                        <i class="mr-2 icon-all"></i>
                        {{ $t('all_promotion') }}
                    </button>
                    <template v-for="p in promotionCategory" :key="p.name">
                        <button v-if="p.promotion.length > 0" @click="selectedTab(p)" type="button" class="promotion_tab_btn !text-xs md:!text-base" :class="selected.name == p.name ? 'active' : ''">
                            <i v-if="p.icon" class="mr-2" :class="`${p.icon}`"></i>
                            {{ p.name }}
                        </button>
                    </template>
                    
                </div>
            </div>
        </div>
        <div v-else>
            <div class="container relative">
                <div class="flex items-center overflow-auto">
                    <div class="skeleton h-[44px] w-full"></div>
                </div>
            </div>
        </div>
        <div class="container">
            <div class="mt-4 md:mt-5 mb-6 md:mb-6 grid sm:grid-cols-2 gap-4 md:gap-[42px] items-start">
                <template v-if="promoStore.loaded">
                    <button v-for="p in promotionList" :key="p.id" type="button" class="rounded-xl overflow-hidden" :class="`${['joybaji9'].includes(config.public.MERCHANT) ? '!cursor-default': ''}`" @click="(e) => !['joybaji9'].includes(config.public.MERCHANT) && openPromo(p)">
                        <div class="promotions_img_box placeholder">
                            <div class="promotions_img_box_aspect_ratio"></div>
                            <img class="promotions_img" :src="`${p.small_image_path}`">
                        </div>
                        <div class="promotion-box bg-content px-2 py-2 md:px-4 md:py-3">
                            <div>
                                <div class="text-xs md:text-lg text-left promotion-title">{{p.title}}</div>
                                <div v-if="p.show_remaining_time == '1'" class="mt-1 md:mt-2 text-left text-[8px] md:text-sm h-full">
                                    <span class="promotion-remain-text">{{ $t('remaining_time') }}:</span>&nbsp;<span>{{ p.time_remaining }}</span>
                                </div>
                            </div>
                        </div>
                        <div v-if="['joybaji9'].includes(config.public.MERCHANT)" class="bg-content flex justify-start pt-2 px-4 pb-3 items-end gap-2">
                            <button v-if="!userStore.loggedIn" type="button" @click="triggerLogin" class="topbar_btn_2 mr-2 md:mr-[10px] flex items-center deposit_display_big">{{ $t('join_now') }}</button>
                            <button v-if="userStore.loggedIn && p.non_eligible_type == 'deposit'" type="button" @click="goDeposit(p)" class="topbar_btn_2 mr-2 md:mr-[10px] flex items-center deposit_display_big">{{ $t('deposit') }}</button>
                            <button type="button" @click="openPromo(p)" class="topbar_btn_2 mr-2 md:mr-[10px] flex items-center deposit_display_big !border-[#36363B] !bg-[#36363B]">{{ $t('more_info') }}</button>
                        </div>
                    </button>
                </template>
                <template v-else>
                    <button v-for="i in 9" :key="i" type="button" class="rounded-[10px] overflow-hidden m-[10px]">
                        <div class="promotions_img_box placeholder">
                            <div class="promotions_img_box_aspect_ratio skeleton"></div>
                        </div>
                        <div class="skeleton w-full h-[30px] mt-1 rounded-lg"></div>
                    </button>
                </template>
            </div>
        </div>
        <div v-if="promoStore.loaded && promotionCategory.length == 0" class="mt-6 md:mt-10">
            <div class="text-center mb-5 text-[#fff] text-xl p-3">{{$t("no_promotions")}}</div>
        </div>

        <Modal :show="showDetailModal" @close="navigateTo(localePath('/promotions'))" clickClose :maxWidth="1000" containerClass="rounded-none md:!rounded-[10px] h-full md:!p-10">
            <NuxtPage @close="navigateTo(localePath('/promotions'))" :data="openedPromoDetails" @apply="applyHandler" :applying="applying" />
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
definePageMeta({
    layout: 'reward',
    hideTopBarMenu: true
})


const { isMobile } = useDevice();
const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/'))
    }
    else {
        router.back()
    }
}

const selected = ref({
    name: 'all'
})
const selectedTab = (item) => {
    selected.value = item
};

const openedPromoDetails = ref(null)
const openPromo = (promoDetails) => {
    openedPromoDetails.value = promoDetails;
    nextTick(() => {
        navigateTo(localePath(`/promotions/${promoDetails.id}`));
    })
}

const applying = ref(false)
const mainStore = useMainStore()
const userStore = useUserStore()
const { $api, $toast } = useNuxtApp()

const triggerLogin = inject('triggerLogin')
const applyHandler = async (data) => {
    if (userStore.loggedIn) {
        if (applying.value) return
        applying.value = true
        const res = await $api('promotion/apply-promotion', {
            promotion_id: data.promotion_id
        })
        applying.value = false
        $toast(res.status, res.msg)
        if(!res.status) return
        promoStore.getList(true);
        navigateTo(localePath(`/promotions`));
    } else {
        navigateTo(localePath(`/promotions`));
        nextTick(() => {
            openedPromoDetails.value = null;
            triggerLogin()
        })
    }
}

const goDeposit = (p) => {
    mainStore.promoId = p.promotion_id;
    navigateTo(localePath(`/deposit`));
}

const promoStore = usePromotionStore()
const promotionList = computed(() => {
    if (promoStore.data) {
        if (promoStore.data.promotion) {
            if (selected.value.name == 'all') {
                return promoStore.data.promotion
            } else {
                let list = selected.value.promotion.map(i => {
                    return promoStore.data.promotion.find(o => o.id == i)
                })
                return list
            }
        }
    }
    return []
})

const promotionCategory = computed(() => {
    if (promoStore.data) {
        return promoStore.data.category
    }
    return []
})

const showDetailModal = computed(() => {
    if (route.matched.length && promotionList.value.length) {
        var findPromotionID = promotionList.value.find(obj => obj.id == route.params.id);
        if (findPromotionID) {
            openedPromoDetails.value = findPromotionID;
            return route.matched.length > 1;
        } else {
            return false;
        }
    }
    return false;
})

watch(() => promoStore.loaded, (isTrue) => {
    if (isTrue && route.matched.length && promotionList.value.length) {
        var findPromotionID = promotionList.value.find(obj => obj.id == route.params.id);
        if (!findPromotionID) {
            navigateTo(localePath(`/promotions`));
        }
    }
})

const {locale} = useI18n()


const getLanguage = computed(() => {
    if (locale.value) {
        return locale.value
    }
    return ""
})

watch(() => getLanguage, () => {
    promoStore.getList(true)
})

watch(() => userStore.loggedIn, () => {
    promoStore.getList(true)
})

onMounted(() => {
    promoStore.getList(true)
})
</script>

<style scoped>
.promotions_bg {
    background-image: url("~/assets/img/promotions/promotions_bg.png");
    background-size: contain;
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
}

.promotions_img_box .promotions_img_box_aspect_ratio {
    width: 100%;
    padding-top: calc(100% / 2.8);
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
