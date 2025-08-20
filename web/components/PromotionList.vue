<template>
    <div>
        <div class="flex justify-between">
            <div class="text-lg font-bold">{{ $t('promotions') }}</div>
            <NuxtLink class="btn_promotion" :to="['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT) ? localePath('/promo-center') : localePath('/promotions')">{{ $t('show_all') }}</NuxtLink>
        </div>
        <div v-if="!promotionStore.loaded" class="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-2 mt-4 gap-4 mx-auto max-w-[360px] sm:max-w-none">
            <div class="rounded skeleton promotion-entry-height"></div>
            <div class="rounded skeleton promotion-entry-height"></div>
            <div class="rounded skeleton promotion-entry-height"></div>
            <div class="rounded skeleton promotion-entry-height"></div>
            <div class="rounded skeleton promotion-entry-height"></div>
        </div>
        <div v-else>
            <div v-if="promotionStore?.data?.promotion && promotionStore.data.promotion.length > 0" class="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-2 mt-4 gap-4 mx-auto max-w-[360px] sm:max-w-none">
                <div v-for="p in promotionStore.data.promotion" :key="p.id" class="promotion-entry-height bg-center bg-cover bg-no-repeat cursor-pointer" :style="{backgroundImage: `url(${p.small_image_path}?v=100)`}" @click="openPromo(p)"></div>
            </div>
        </div>
        <PromotionModal :show="showPromoModal" @close="showPromoModal=false" :data="openedPromoDetails" @apply="applyHandler" :applying="applying"></PromotionModal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const promotionStore = usePromotionStore()
const userStore = useUserStore()

onMounted(() => {
    promotionStore.getList(userStore.data.currency)
})

const {locale} = useI18n()
watch(() => locale.value, () => {
    promotionStore.getList(userStore.data.currency, true)
})

const openedPromoDetails = ref(null)
const openPromo = (promoDetails) => {
    openedPromoDetails.value = promoDetails
    nextTick(() => {
        showPromoModal.value = true
    })
}

const showPromoModal = ref(false)
const applying = ref(false)
const { $api, $toast } = useNuxtApp()
const applyHandler = async (data) => {
    if (applying.value) return
    applying.value = true
    const res = await $api('promotion/apply-promotion', {
        promotion_id: data.id
    })
    applying.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    $toast(true, res.msg)
    showPromoModal.value = false
    promotionStore.loaded = false
    promotionStore.getList(userStore.data.currency)
}
</script>