<template>
    <div class="h-full">
        <div class="container" :class="{'!px-2': isMobile}">
            <div class="mt-10 pb-10">
                <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                </div>
                <div v-else>
                    <div v-if="promotions.length > 0 && promotions.every(p => p.promotion.length === 0)">
                        <p class="text-center py-4">{{ $t('no_record') }}</p>
                    </div>
                    <template v-for="p in promotions" :key="p.id">
                        <div v-if="p.promotion.length > 0" class="mb-7 font-semibold max-w-[90%] ml-auto mr-auto">
                            <div class="text-sm md:text-lg promo_center_label pb-3 md:pb-4">{{p.name}}</div>
                            <div class="gap-4 md:gap-8 grid md:grid-cols-2">
                                <PromoCardWithBanner v-for="p2 in p.promotion" :data="p2" :key="p2.promotion_id" @select="openPromo(p2)" @apply="applyHandler(p2)" :length="p.promotion.length" />
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>
        <Modal :show="showDetailModal" @close="navigateTo(localePath('/promo-center'), {replace:true})" clickClose :maxWidth="1000" containerClass="rounded-none md:!rounded-[10px] h-full !p-0 md:!p-4">
            <NuxtPage @close="navigateTo(localePath('/promo-center'), {replace:true})" :data="openedPromoDetails" @apply="applyHandler" :applying="applying" />
        </Modal>
        <Modal :show="mainStore.promoNotEligibleModal" @close="mainStore.promoNotEligibleModal = false" clickClose wrapperClass="!items-center">
            <div>
                <div class="flex justify-end">
                    <button @click="closePromoNotEligibleModal"><img src="~/assets/img/icons/close.svg" alt="close" width="18"></button>
                </div>
                <img class="promo_not_eligible_icon" :src="$pub(`/img/icons/promo_not_eligible_icon.png`)" :alt="`promo_not_eligible_icon`">
                <div class="promo_center_error_msg_box">
                    <div class="promo_center_error_msg_label">
                        <svg class="promo_center_error_msg_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path id="Path_95283" data-name="Path 95283" d="M13.083,12.833H11.417V6.583h1.667m0,10H11.417V14.917h1.667M12.25,2a9.628,9.628,0,0,0-10,10,9.871,9.871,0,0,0,10,10,10.43,10.43,0,0,0,10-10A10.133,10.133,0,0,0,12.25,2Z" transform="translate(-2.25 -2)"/>
                        </svg>
                        <div>{{$t("not_eligible")}}:</div>
                    </div>
                    <div v-if="mainStore.promoNotEligibleMsg.length > 0" class="promo_center_error_msg_content">
                        <ul>
                            <li v-for="e in mainStore.promoNotEligibleMsg" v-html="e"></li>
                        </ul>
                    </div>
                </div>
                <div class="flex items-center justify-center mt-[20px] mb-[10px]">
                    <button @click="closePromoNotEligibleModal" type="button" class="promo_not_eligible_btn">{{$t("okay")}}</button>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const { $pub } = useNuxtApp();
const mainStore = useMainStore();
const config = useRuntimeConfig();
const localePath = useLocalePath();
const dashboardStore = useDashboardStore();
const { isMobile } = useDevice();
const {$api,$toast} = useNuxtApp();
const userStore = useUserStore();
const route = useRoute();

const promotions = ref([]);
const loading = ref(true);
const getPromo = async () => {
    var payload = {};
    if (userStore.loggedIn) {
        payload = {
            currency: userStore.data.currency,
            member_group: userStore.data.member_group,
            username: userStore.data.username
        }
    } else {
        payload = {
            currency: dashboardStore.data.currency
        }
    }

    loading.value = true;
    const res = await $api('promotion/get-promotion-center-list', payload)
    loading.value = false;
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    promotions.value = res.data.category
}

const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        return dashboardStore.data.currency
    }
    return "";
})

watch(() => getDashboardCurrency.value, (currency) => {
    if (currency) {
        getPromo()
    }
}, {
    immediate: true
})

watch(() => userStore.loggedIn, () => {
    if (getDashboardCurrency.value) {
        getPromo()
    }
})

const openedPromoDetails = ref()
const applying = ref(false)

//apply promo
const applyHandler = async(data) => {
    if (applying.value) return
    applying.value = true
    const res = await $api('promotion/apply-promotion', {
        promotion_id: data.promotion_id
    })
    $toast(res.status, res.msg)
    if (!res.status) {
        applying.value = false
        return
    }
    await getPromo(true)
    applying.value = false
    navigateTo(localePath(`/promo-center`), {replace:true});
}

provide('applyPromotionHandler', applyHandler)
provide('applyPromotionHandling', applying)

const showDetailModal = computed(() => {
    if (route.matched.length && promotions.value.length) {
        var findPromotionID = "";
        for (let i = 0; i < promotions.value.length; i++) {
            var getPromotionID = promotions.value[i].promotion.find(obj => obj.id == route.params.id);
            if (getPromotionID) {
                findPromotionID = getPromotionID;
            }
        }
        if (findPromotionID) {
            openedPromoDetails.value = findPromotionID;
            return route.matched.length > 1;
        } else {
            return false;
        }
    }
    return false;
})

watch(() => promotions.value, () => {
    if (route.matched.length && promotions.value.length) {
        var findPromotionID = "";
        for (let i = 0; i < promotions.value.length; i++) {
            var getPromotionID = promotions.value[i].promotion.find(obj => obj.id == route.params.id);
            if (getPromotionID) {
                findPromotionID = getPromotionID;
            }
        }
        if (!findPromotionID) {
            navigateTo(localePath(`/promo-center`), {replace:true});
        }
    }
})

//prompt modal 
const openPromo = (promoDetails) => {
    openedPromoDetails.value = promoDetails;
    nextTick(() => {
        navigateTo(localePath(`/promo-center/${promoDetails.id}`));
    })
}

const closePromoNotEligibleModal = () => {
    mainStore.promoNotEligibleModal = false;
    mainStore.promoNotEligibleMsg = [];
}
</script>
