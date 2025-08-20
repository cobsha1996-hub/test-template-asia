<template>
    <div class="h-full">
        <PromotionMain />
        <Modal :show="showDetailModal" @close="navigateTo(localePath('/promotions'), {replace:true})" clickClose :maxWidth="1000" containerClass="rounded-none md:!rounded-[10px] h-full !px-0">
            <NuxtPage @close="navigateTo(localePath('/promotions'), {replace:true})" :data="openedPromoDetails" @apply="applyHandler" :applying="applying" />
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
definePageMeta({
    layout: "noheader",
    middleware: ['restrict-page']
});

const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();
const onBack = () => {
    // if (!window.history.state.back) {
        router.replace(localePath('/'))
    // }
}
provide('onBack', onBack)

const selected = ref({
    name: 'all'
})
provide('selected', selected)

const selectedTab = (item) => {
    selected.value = item
};
provide('selectedTab', selectedTab)

const openedPromoDetails = ref(null)
const openPromo = (promoDetails) => {
    openedPromoDetails.value = promoDetails;
    nextTick(() => {
        navigateTo(localePath(`/promotions/${promoDetails.id}`));
    })
}
provide('openPromo', openPromo)

const applying = ref(false)
provide('applying', applying)
const applyingId = ref(null)
provide('applyingId', applyingId)
const mainStore = useMainStore()
const userStore = useUserStore()
const { $api, $toast } = useNuxtApp()
const applyHandler = async (data) => {
    if (userStore.loggedIn) {
        if (applying.value) return
        applying.value = true
        applyingId.value = data.id;
        const res = await $api('promotion/apply-promotion', {
            promotion_id: data.promotion_id
        })
        applying.value = false
        applyingId.value = null
        $toast(res.status, res.msg)
        if(!res.status) return
        promoStore.getList(true);
        navigateTo(localePath(`/promotions`), {replace:true});
    } else {
        navigateTo(localePath(`/promotions`), {replace:true});
        nextTick(() => {
            mainStore.loginModal = true;
        })
    }
}

const promoStore = usePromotionStore()
provide('promoStore', promoStore)
const promotionList = computed(() => {
    if (promoStore.data && promoStore.data.promotion) {
        if (selected.value.name == 'all') {
            return promoStore.data.promotion
        } else {
            let list = selected.value.promotion.map(i => {
                return promoStore.data.promotion.find(o => o.id == i)
            })
            return list
        }
    }
    return []
})
provide('promotionList', promotionList)

const promotionCategory = computed(() => {
    if (promoStore.data && promoStore.data.category) {
        for (let i = 0; i < promoStore.data.category.length; i++) {
            promoStore.data.category[i].display = promoStore.data.category[i].promotion.length > 0;
        }
        return promoStore.data.category
    }
    return []
})
provide('promotionCategory', promotionCategory)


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
            navigateTo(localePath(`/promotions`), {replace:true});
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



const scrollContainer = ref();
provide('scrollContainer', scrollContainer)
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
    scrollContainer.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(scrollContainer, (el) => {
    if (el) {
        scrollContainer.value.addEventListener('mousedown', mouseDownHandler);
    }
})
</script>