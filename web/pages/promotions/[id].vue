<template>
    <div v-if="data" class="flex flex-col overflow-hidden promotion_modal_max_height">
        <div class="hidden md:flex justify-end pb-3 pr-4 flex-shrink-0">
            <button v-if="['won66npr'].includes(config.public.MERCHANT)" type="button" class="absolute btn-size-32" @click="closeHandler">
                <svg  class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                    <path
                        d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                        transform="translate(-4 -4)" />
                </svg>
            </button>
            <button v-else type="button" @click="closeHandler" class="btn-size-32">
                <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-close"></i>
                <img v-else src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4">
            </button>
            <!-- <button type="button" @click="closeHandler">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button> -->
        </div>
        <div class="-mt-4 -mx-4 mb-2 md:hidden px-4 flex-shrink-0 relative promotion-detail-head">
            <div class="relative h-[55px] uppercase flex items-center justify-center">
                <span>{{$t("promotion_detail")}}</span>
                <button type="button" @click="closeHandler" class="header_back_btn promotion-detail">
                    <Icon class="icon-back" v-if="[1].includes(config.public?.TMPL_TYPE)"></Icon>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                        <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="flex-grow flex flex-col overflow-auto md:block light-scrollbar px-4" :class="`${showApplyNow || showDepositNow ? 'pb-2' : ''}`">
            <div v-if="data.image_path" class="promotion_banner_img_box" :class="`${dashboardStore.data && dashboardStore.data.currency ? dashboardStore.data.currency : ''} ${config.public.ENV != 'production' ? 'staging' : ''}`">
                <img :src="data.image_path" alt="promotion_banner_img">
            </div>
            <div class="" :class="{ 'pt-4': data.image_path, '-mt-4': !data.image_path }">
                <div class="overflow-y-auto h-full promotion-modal-text">
                    <div class="mt-0 md:mt-5 font-bold text-sm md:text-xl">{{data.title}}</div>
                    <div class="mt-2 md:mt-1 text-xs md:text-base" v-if="data.show_remaining_time == '1'"><span class="font-bold promo-modal-remain-time-label">{{$t('remaining_time')}}:</span>&nbsp;<span>{{ data.time_remaining }}</span></div>
                    <div class="mt-[10px] md:mt-1 font-bold text-xs md:text-sm text-text-light">{{ data.description }}</div>
                    <div class="mt-5 text-xs md:text-sm promotion-content" ref="promotionContent" v-html="data.content"></div>
                    <div class="eligible-platform" v-if="eligiblePlatforms.length > 0">
                        <div class="text mt-5 font-bold text-xs md:text-sm mb-2">{{ $t('eligible_platform') }}:</div>
                        <div class="flex flex-wrap items-stretch border border-primary rounded-[10px] platform-div">
                            <div v-for="provider in eligiblePlatforms" class="w-[28px] md:w-[36px] h-[28px] md:h-[36px] flex items-center justify-center">
                                <img class="w-[20px] md:w-[28px]" :src="`${config.public.COMMON_BUCKET}game/provider${config.public.PROMO_PROVIDER_LOGO}/${provider}.png`">
                            </div>
                        </div>
                    </div>

                    <div v-if="showApplyNow || showDepositNow" class="mt-5 text-center md:pb-4 stick-promo-apply">
                        <template v-if="showApplyNow">
                            <button v-if="!applying" type="button" class="btn shining btn_apply_promotion" @click="apply">{{ $t(['changwin9'].includes(config.public.MERCHANT) ? "apply_now_changwin9" : "apply_now") }}</button>
                            <Spinner v-else />
                        </template>
                        <template v-else-if="showDepositNow">
                            <NuxtLink :to="localePath('/deposit')" class="btn shining btn_apply_promotion" v-track="'deposit_btn_24'">
                                <div class="text">{{$t("deposit_now")}}</div>
                            </NuxtLink>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.stick-promo-apply{
    position: fixed;
    bottom: 0;
    width: 100%;
    left: 0;
    right: 0;
    padding: 10px;
}
</style>

<script setup>
const mainStore = useMainStore();
const config = useRuntimeConfig();
const { $api, $getCurrency } = useNuxtApp()
const props = defineProps({
    show: Boolean,
    data: Object,
    applying: Boolean
})
const emit = defineEmits(['close', 'apply'])
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const closeHandler = () => {
    emit('close')
}

const apply = () => {
    emit('apply', props.data)
}

const showApplyNow = ref(false)
const showDepositNow = ref(false)
const getAllowedBtn = async () => {
    if (userStore.loggedIn && props.data?.promotion_id != 0 && props.data?.allow_apply == 1) {
        const res = await $api('promotion/promotion-verification', {
            promotion_id: props.data.promotion_id,
            page: "promotion"
        })
    
        if (res.data?.show_deposit == 0) {
            showApplyNow.value = true
        } else if (res.data?.show_deposit == 1) {
            showDepositNow.value = true
        }
    }
}

const eligiblePlatforms = computed(() => {
    if (!Array.isArray(props.data?.provider_logo)) return []
    return props.data.provider_logo.map((item)=>item.toUpperCase())
})

const promotionContent = ref();
let contentDetectTimer = null
const restyleTable = () => {
    if (!promotionContent.value) {
        if (!contentDetectTimer) {
            contentDetectTimer = setInterval(() => {
                restyleTable()
            }, 500)
        }
        return
    }
    clearInterval(contentDetectTimer)
    contentDetectTimer = null
    const contentTables = promotionContent.value.querySelectorAll("table")
    for (let i = 0; i < contentTables.length; i++) {
        if (contentTables[i].border) {
            contentTables[i].style.borderWidth = `${contentTables[i].border}px`;
        }
        let tableWrapper = document.createElement('div')
        tableWrapper.classList.add('table-wrapper')
        const tableParent = contentTables[i].parentNode
        tableParent.insertBefore(tableWrapper, contentTables[i])
        tableWrapper.appendChild(contentTables[i])
    }
    
    const table = document.querySelectorAll('table');
    table.forEach((el) => {
        if (el && el.parentElement) {
            el.parentElement.style.width = '100%';
            el.parentElement.style.overflowX = 'auto';
        }
    })
}

watch(() => props.data, (hasData) => {
    if (hasData) {
        getAllowedBtn()
    }
})

const afterLogInCanApply = ref(false)
const checkAllowApply = async () => {
    if (!userStore.loggedIn || !props.data) {
        return
    }
    if (parseInt(props.data.promotion_id) < 1) {
        return
    }
    const res = await $api('promotion/get-promotion-content-list', {
        promotion_id: props.data.promotion_id,
        currency: $getCurrency()
    })

    if (res.status && res.data?.promotion?.[0] && res.data?.promotion?.[0].promotion_id == props.data.promotion_id) {
        if (res.data?.promotion?.[0].allow_apply == 1 && res.data?.promotion?.[0].eligible_status == 'eligible') {
            afterLogInCanApply.value = true
        }
        else {
            afterLogInCanApply.value = false
        }
    }
}

onMounted(() => {
    mainStore.noScrollCount++;
    restyleTable()
    getAllowedBtn()
})

onBeforeUnmount(() => {
    mainStore.noScrollCount--;
    clearInterval(contentDetectTimer)
    contentDetectTimer = null
})
</script>

<style scoped>
.promotion_modal_max_height {
    max-height: calc(var(--window-height) - 76px);
}

@media (max-width: 767px) {
    .promotion_modal_max_height {
        max-height: calc(var(--window-height) - 40px);
    }
}

.promotion-content :deep(h1) {
	@apply text-xl md:text-2xl mb-4 !bg-transparent;
}

.promotion-content :deep(h2) {
	@apply mt-4 md:mt-6 md:text-lg mb-2 !bg-transparent;
}

.promotion-content :deep(h3) {
	@apply mt-3 md:mt-4 mb-2 !bg-transparent;
}

.promotion-content :deep(p), .promotion-content :deep(li) {
	@apply text-xs md:text-sm mb-2 !bg-transparent;
}

.promotion-content :deep(ol), .promotion-content :deep(ul) {
	padding-left: 1.5rem;
    background-color: transparent !important;
}

.promotion-content :deep(ul) {
    list-style: disc;
}
.promotion-content :deep(ol) {
    list-style: decimal;
}

.promotion-content :deep(ol li), .promotion-content :deep(ul li) {
	padding-left: 0.5rem;
}

* .promotion-content :deep(table)  {
    border-width: 0;
    border-style: solid;
    border-color: inherit;
}

* .promotion-content :deep(tbody),
* .promotion-content :deep(tr),
* .promotion-content :deep(td) {
    border-width: 1px;
    border-style: solid;
    border-color: inherit;
}
</style>