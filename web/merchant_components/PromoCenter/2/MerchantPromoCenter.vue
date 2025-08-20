<template>
    <div>    
        <MobileQuickNav v-if="isMobile" :title="Champ191Prod ? $t('bonus_jayabaji') : $t('promo_center')" @back="backHandler"></MobileQuickNav>
        <div v-else class="text-lg font-bold uppercase">{{ Champ191Prod ? $t('bonus_jayabaji') : $t('promo_center')}}</div>
        <div :class="{'px-4': isMobile}">
            <!-- <div class="flex justify-between items-center mt-5">
                <div class="text-sm">{{ $t('promotion_release_bonus') }}: <span class="text-primary">15 minutes</span></div>
            </div> -->
            <div class="flex flex-col 2xl:flex-row justify-between">
                <div v-if="Champ191Prod"></div>
                <div v-else class="order-2 md:order-1 grid grid-cols-1 md:grid-cols-11 gap-2 text-sm">
                    <div class="col-span-1 md:col-span-2 lg:col-span-1 2xl:col-span-2 self-center text-xs md:text-sm">{{ $t('status') }}</div>
                    <div class="col-span-1 md:col-span-9 lg:col-span-10 2xl:col-span-9">
                        <div v-if="!isMobile" class="grow grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:max-w-[506px] text-xs xl:text-sm">
                            <button v-for="s in statuses" :key="s.value" class="p-3 rounded selection-common" :class="status == s.value ? 'active' : ''"
                                @click="status = s.value"
                            >{{ s.text }}</button>
                        </div>
                        <Select select-class="mobile-big" v-else v-model="status" :options="statuses" />
                    </div>
                </div>

                <div v-if="Champ191Prod"></div>
                <div v-else class="order-1 md:order-2 flex items-stretch justify-start gap-2 md:gap-3 mb-5 md:mb-0 md:mt-5 2xl:mt-0">
                    <div class="promo-center-legend-item border rounded-[5px] px-2 md:px-3 py-2 flex items-center gap-1 md:gap-3 text-[10px] md:text-sm">
                        <div class="flex items-center justify-center p-1 promo-center-legend-item-icon1 rounded-md">
                            <svg class="w-3 h-3 md:w-4 md:h-4" xmlns="http://www.w3.org/2000/svg" width="13.44" height="16" viewBox="0 0 13.44 16"><g fill="#fff"><path data-name="Path 12116" d="m11.605 4.761.966-.958-.95-.943-1.033 1.025a6.712 6.712 0 0 0-3.2-1.186V1.333h1.344V0H4.7v1.333h1.344V2.7a6.712 6.712 0 0 0-3.2 1.186L1.819 2.861l-.95.943.966.958a6.624 6.624 0 0 0 .179 9.332 6.761 6.761 0 0 0 9.413 0 6.624 6.624 0 0 0 .179-9.332Zm-4.885 9.9a5.331 5.331 0 1 1 5.38-5.332 5.354 5.354 0 0 1-5.38 5.331Z"/><path data-name="Path 12117" d="M6.72 5.132v4.147H2.765A3.96 3.96 0 1 0 6.72 5.132Z"/></g></svg>
                        </div>
                        <span class="">{{ $t('in_progress') }}</span>
                    </div>
                    <div class="promo-center-legend-item border rounded-[5px] px-2 md:px-3 py-2 flex items-center gap-1 md:gap-3 text-[10px] md:text-sm">
                        <div class="flex items-center justify-center p-1 promo-center-legend-item-icon2 rounded-md">
                            <svg class="w-3 h-3 md:w-4 md:h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </div>
                        <span class="">{{ $t('eligible_to_join') }}</span>
                    </div>
                    <div class="promo-center-legend-item border rounded-[5px] px-2 md:px-3 py-2 flex items-center gap-1 md:gap-3 text-[10px] md:text-sm">
                        <div class="flex items-center justify-center p-1 promo-center-legend-item-icon3 rounded-md">
                            <svg class="w-3 h-3 md:w-4 md:h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </div>
                        <span class="">{{ $t('not_eligible_to_join') }}</span>
                    </div>
                </div>
                
                <!-- <div class="grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                    <div class="col-span-1 md:col-span-2 self-center text-xs md:text-base">{{ $t('category') }}</div>
                    <div class="col-span-1 md:col-span-9">
                        <div class="md:max-w-[250px]">
                            <Select search select-class="mobile-big" v-model="payload.category" :options="categories" />
                        </div>
                    </div> 
                </div>
                <div class="grid grid-cols-1 md:grid-cols-11 gap-2 text-sm mb-6">
                    <div class="col-span-1 md:col-span-2 self-center text-xs md:text-base">{{ $t('type') }}</div>
                    <div class="col-span-1 md:col-span-9">
                        <div class="md:max-w-[250px]">
                            <Select search select-class="mobile-big" v-model="payload.type" :options="compileList(types)" />
                        </div>
                    </div> 
                </div> -->
            </div>

            <div v-if="config.public.MERCHANT == 'dis88' && config.public.ENV != 'production'" class="mt-10 pb-10">
                <div v-if="['', 'in_progress'].indexOf(status) > -1" class="promo_center_content">
                    <div class="promo_center_content_title">
                        <div class="promo_center_content_logo_box">
                            <div class="promo_center_content_logo"></div>
                        </div>
                        <div class="promo_center_content_text">{{ $t('in_progress') }}&ensp;&#40;{{in_progress?.length || 0}}&#41;</div>
                        <img class="promo_center_content_icon" :src="$pub(`/img/promo_center/in_progress.png`)" alt="in_progress">
                    </div>
                    <div v-if="in_progress.length" class="promo_center_card_box">
                        <PromoCardDis88 v-for="p in in_progress" :data="p" :key="p.promotion_id" @select="openPromo(p, 'in_progress')" type="in_progress" />
                    </div>
                    <div v-else class="promo_center_no_record">{{ $t('no_record') }}</div>
                </div>
                <div v-if="['', 'eligible'].indexOf(status) > -1" class="promo_center_content">
                    <div class="promo_center_content_title">
                        <div class="promo_center_content_logo_box">
                            <div class="promo_center_content_logo"></div>
                        </div>
                        <div class="promo_center_content_text">{{ $t('eligible_to_join') }}&ensp;&#40;{{eligible?.length || 0}}&#41;</div>
                        <img class="promo_center_content_icon" :src="$pub(`/img/promo_center/eligible_join.png`)" alt="eligible_join">
                    </div>
                    <div v-if="eligible.length" class="promo_center_card_box">
                        <PromoCardDis88 v-for="p in eligible" :data="p" :key="p.promotion_id" @select="openPromo(p, 'eligible')" type="eligible" />
                    </div>
                    <div v-else class="promo_center_no_record">{{ $t('no_record') }}</div>
                </div>
                <div v-if="['', 'not_eligible'].indexOf(status) > -1" class="promo_center_content">
                    <div class="promo_center_content_title">
                        <div class="promo_center_content_logo_box">
                            <div class="promo_center_content_logo"></div>
                        </div>
                        <div class="promo_center_content_text">{{ $t('not_eligible_to_join') }}&ensp;&#40;{{not_eligible?.length || 0}}&#41;</div>
                        <img class="promo_center_content_icon" :src="$pub(`/img/promo_center/not_eligible.png`)" alt="not_eligible">
                    </div>
                    <div v-if="not_eligible.length" class="promo_center_card_box">
                        <PromoCardDis88 v-for="p in not_eligible" :data="p" :key="p.promotion_id" @select="openPromo(p, 'not_eligible')" type="not_eligible" />
                    </div>
                    <div v-else class="promo_center_no_record">{{ $t('no_record') }}</div>
                </div>
            </div>
                
            <div v-else class="mt-5 pb-5">
                <div v-if="!promoStore.myloaded" class="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                    <div class="skeleton h-28"></div>
                </div>
                <div v-else>
                    <div v-if="['', 'in_progress'].indexOf(status) > -1" class="mb-5 font-semibold">
                        <div v-if="Champ191Prod"></div>
                        <div v-else  class="text-sm text-text-dark pb-5">{{ $t('in_progress') }}&ensp;&#40;{{in_progress?.length || 0}}&#41;</div>
                        <div v-if="Champ191Prod && in_progress.length" class="gap-3 md:gap-5">
                            <PromoCard v-for="p in in_progress" :data="p" :key="p.promotion_id" @select="openPromo(p, 'in_progress')" type="in_progress" />
                        </div>
                        <div v-else-if="Champ191Prod && in_progress.length === 0" class="promo-center-container gap-4 md:gap-5 mt-5 text-[12px] md:text-sm relative">
                            <div class="promo-center flex flex-col gap-3 justify-center items-center p-4 sm:p-[14px] text-center rounded-md group">
                                <div class="flex items-center justify-between gap-10 w-full">
                                    <div>
                                        <div class="text-start font-normal text-[10px] sm:text-sm">{{ $t('promotion_name') }}</div>
                                        <div class="text-start text-xs sm:text-lg font-semibold">-</div>
                                    </div>
                                    <div>
                                        <button type="button" class="cursor-not-allowed text-[10px] md:text-xs px-6 py-2.5 rounded-full shadow-lg btn-info">{{ $t('info') }}</button>
                                    </div>
                                </div>
                                <div class="w-full text-start">
                                    <div class="font-normal  text-[10px] sm:text-sm">{{ $t('status') }}</div>
                                    <div class="status-value-text text-xs sm:text-lg">-</div>
                                </div>
                                <div class="w-full">
                                    <div class="border w-full sm:w-[75%]"></div>
                                </div>
                                <div class="w-full text-start">
                                <div class="font-normal text-xs sm:text-sm">{{ $t('turnover_progress') }}:</div>
                                <div class="w-[50%] sm:w-[75%] font-normal">
                                    <div class="flex justify-start items-center">
                                        <div>
                                            <div class="text-primary-dark text-sm font-regular">
                                                <div>
                                                    <span>0.00</span>&sol;<span>0.00</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="relative rounded-full eligible-m-progress h-2 md:h-3 overflow-hidden mt-2">
                                        <div class="absolute left-0 top-0 h-full bg-main rounded-full" :style="`width: 0%`"></div>
                                    </div>
                                </div>
                            </div>
                                <div class="promotion-release-bonus w-full text-start">
                                    <div class="font-normal text-start text-xs sm:text-sm">{{ $t('promotion_release_bonus') }}:</div>
                                    <span class="text-[var(--primary)]">0.00</span>
                                </div>

                                <div class="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4">
                                    <img class="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] flex items-center justify-center" src="~/assets/img/promo-center-card.png" alt="icon-promotion">
                                </div>
                            </div>
                        </div>
                        <div v-else-if="in_progress.length" class="gap-3 md:gap-5 grid grid-cols-2 md:grid-cols-3">
                            <PromoCard v-for="p in in_progress" :data="p" :key="p.promotion_id" @select="openPromo(p, 'in_progress')" type="in_progress" />
                        </div>
                        <div v-else class="text-sm text-center mb-10">{{ $t('no_record') }}</div>
                    </div>
                    <div v-if="['', 'eligible'].indexOf(status) > -1" class="mb-5 font-semibold">
                        <div class="text-sm text-text-dark pb-5">{{ $t('eligible_to_join') }}&ensp;&#40;{{eligible?.length || 0}}&#41;</div>
                        <div v-if="eligible.length" class="gap-3 md:gap-5 grid grid-cols-2 md:grid-cols-3">
                            <PromoCard v-for="p in eligible" :data="p" :key="p.promotion_id" @select="openPromo(p, 'eligible')" type="eligible" />
                        </div>
                        <div v-else class="text-sm text-center mb-10">{{ $t('no_record') }}</div>
                    </div>
                    <div v-if="['', 'not_eligible'].indexOf(status) > -1" class="mb-5 font-semibold">
                        <div class="text-sm text-text-dark pb-5">{{ config.public.MERCHANT == '66thb' ? $t('all_promotions') : $t('not_eligible_to_join') }}&ensp;&#40;{{not_eligible?.length || 0}}&#41;</div>

                        <div v-if="not_eligible.length" class="gap-3 md:gap-5 grid grid-cols-2 md:grid-cols-3">
                            <PromoCard v-for="p in not_eligible" :data="p" :key="p.promotion_id" @select="openPromo(p, 'not_eligible')" type="not_eligible" />
                        </div>
                        <div v-else class="text-sm text-center mb-10">{{ $t('no_record') }}</div>
                    </div>
                </div>
            </div>
        </div>
        <PromotionModal :show="showPromoModal" @close="showPromoModal=false" :data="openedPromoDetails" @apply="applyHandler" :applying="applying"></PromotionModal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { isMobile } = useDevice()
const { t } = useI18n()
const {$api,$toast} = useNuxtApp()
const dashboardStore = useDashboardStore();
const router = useRouter()
const localePath = useLocalePath()
const page = ref('main')

const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const statuses = [
    {text: t('all'), value:''},
    {text: t('in_progress'), value:'in_progress'},
    {text: t('eligible'), value:'eligible'},
    {text: t('not_eligible'), value:'not_eligible'}
]
const status = ref('')

const userStore = useUserStore()
const promoStore = usePromotionStore()
const promotions = computed(() => {
    if (promoStore.myloaded) {
        return promoStore.mypromo?.promotion || []
    }
    return []
})

const getPromo = async (force = false) => {
    promoStore.getMyPromo(force,
    userStore.loggedIn ? {
        currency: userStore.data.currency,
        member_group: userStore.data.member_group,
        username: userStore.data.username
    } : 
    {
        currency: dashboardStore.data.currency
    }

)
}

const showPromoModal = ref(false)
const openedPromoDetails = ref()
const applying = ref(false)

//apply promo
const applyHandler = async(data) => {
    if (applying.value) return
    applying.value = true

    let res
    if (config.public.MERCHANT == 'jolibet' && data.crm == '1') {
        res = await $api('promotion/apply-promotion-crm', {
            promotion_id: data.promotion_id
        })
    }else {
        res = await $api('promotion/apply-promotion', {
            promotion_id: data.promotion_id
        })
    }
    
    $toast(res.status, res.msg)
    if (!res.status) {
        applying.value = false
        return
    }
    await getPromo(true)
    showPromoModal.value = false
    applying.value = false
}

provide('applyPromotionHandler', applyHandler)
provide('applyPromotionHandling', applying)

//prompt modal 
const openPromo = (promoDetails, type) => {
    openedPromoDetails.value = {
        ...promoDetails,
        type
    }
    showPromoModal.value = true
}

//filter status
const in_progress = computed(() => {
    return promotions.value.filter(i => i.eligible_status == 'in-progress')
})

const not_eligible = computed(() => {
    return promotions.value.filter(i => i.eligible_status == 'non-eligible')
})

const eligible = computed(() => {
    return promotions.value.filter(i => i.eligible_status == 'eligible')
})

const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        return dashboardStore.data.currency
    }
    return "";
})
// onMounted(() => {
//     getPromo()
// })

const {locale} = useI18n()
watch(()=>getDashboardCurrency.value,()=>{
    if(getDashboardCurrency.value){
        getPromo(true)
    }
},{
    immediate:true
})
watch(() => locale.value, () => {
    // getPromo(true)
    if(getDashboardCurrency.value){
        getPromo(true)
    }
})

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})
</script>

<style scoped>

.promo-center {
	background: #FA741D0D;
    border: 1px solid var(--primary);
}

</style>
