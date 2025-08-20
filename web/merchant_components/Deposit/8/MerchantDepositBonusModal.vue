<template>
    <Modal :show="show" @close="closeHandler" clickClose :maxWidth="1000" containerClass="rounded-none md:!rounded-[10px] h-full md:!p-10">
        <div v-if="data" class="flex flex-col overflow-hidden promotion_modal_max_height">
            <div class="hidden md:flex justify-end pb-3 flex-shrink-0 absolute top-0 right-0 pe-5 pt-5">
                <button type="button" @click="closeHandler">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>
            <div class="-mt-4 -mx-4 md:hidden px-4 flex-shrink-0">
                <div class="relative h-[55px] uppercase flex items-center justify-center">
                    <span>{{$t("bonus_detail")}}</span>
                    <button type="button" @click="closeHandler" class="header_back_btn">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                            <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                        </svg>
                    </button>
                </div>
            </div>

            <div class="flex-grow flex flex-col overflow-auto md:block light-scrollbar">
                <div class="flex-grow overflow-auto">
                    <div class="overflow-y-auto h-full">
                        <!-- <div v-if="data.image_path" class="promotion_banner_img_box">
                            <img v-if="show" :src="data.image_path" alt="promotion_banner_img">
                        </div> -->
                        <div class="mt-0 font-bold text-sm md:text-xl">{{data.title}}</div>
                        <div class="bonus-detail-modal flex flex-col gap-1 p-3 border rounded-md w-full md:w-1/2 mt-4 text-xs md:text-base">
                            <div class="font-semibold mb-1">{{ $t('bonus_details') }}</div>
                            <div class="bonus-detail-line-modal flex justify-between">
                                <label>{{ $t('status') }}</label>
                                <span :class="data.eligible_status == 'eligible' ? 'text-[var(--status-green)]' : 'text-[var(--status-red)]'">{{ data.eligible_status == 'eligible' ? $t('available') : $t('unavailable') }}</span>
                            </div>
                            <div class="bonus-detail-line-modal flex justify-between">
                                <label>{{ $t('amount') }}</label>
                                <span>
                                    <!-- {{ 
                                        data.reward_type == 'Fixed Amount' ? `+${$fn(data.bonus_amount)}`
                                        : data.reward_type == 'Bonus Rate' ?  `+${Number(data.bonus_rate)*100}%` 
                                        : data.reward_type == 'Random Amount' ? `${$fn(data.min_bonus)} - ${$fn(data.max_bonus)}` : ''
                                    }} -->
                                    {{ `${$fn(minDepositCum, 2, true)}` }}
                                </span>
                            </div>
                            <div class="bonus-detail-line-modal flex justify-between">
                                <label>{{ $t('time_to_wager') }}</label>
                                <span>-</span>
                            </div>
                            <div class="bonus-detail-line-modal flex justify-between">
                                <label>{{ $t('wagering_requirement') }}</label>
                                <span>{{ data.target_multiplier ? `x${data.target_multiplier}` : '-' }}</span>
                            </div>
                        </div>
                        <div class="mt-2 md:mt-1 text-xs md:text-base" v-if="data.show_remaining_time == '1'"><span class="font-bold remaining_time_text_color">{{$t('remaining_time')}}:</span>&nbsp;<span>{{ data.time_remaining }}</span></div>
                        <div class="mt-[10px] md:mt-1 font-bold text-xs md:text-sm text-text-light">{{ data.description }}</div>
                        <div class="mt-5 text-xs md:text-sm promotion-content" ref="promotionContent" v-html="data.content"></div>
                        <div v-if="eligiblePlatforms.length > 0">
                            <div class="mt-5 font-bold text-xs md:text-sm mb-2">{{ $t('eligible_platform') }}:</div>
                            <div class="flex flex-wrap items-stretch border border-primary rounded-[10px]">
                                <div v-for="provider in eligiblePlatforms" class="w-[28px] md:w-[36px] h-[28px] md:h-[36px] flex items-center justify-center">
                                    <img class="w-[20px] md:w-[28px]" :src="`${config.public.COMMON_BUCKET}game/provider${config.public.PROMO_PROVIDER_LOGO}/${provider}.png`">
                                </div>
                            </div>
                        </div>
                        <div class="mt-5 text-center md:pb-4" v-if="(!userStore.loggedIn && data.allow_apply == 1) || (userStore.loggedIn && data.allow_apply == 1 && data.eligible_status == 'eligible')">
                            <button type="button" class="btn shining btn_apply_promotion" @click="bonusContinue">{{$t("continue")}}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    show: Boolean,
    data: Object,
})

const emit = defineEmits(['close'])
const userStore = useUserStore()
const closeHandler = () => {
    emit('close')
}

const bonusContinueHandler = inject('bonusContinueHandler');

const bonusContinue = () => {
    closeHandler()
    bonusContinueHandler()
}

const eligiblePlatforms = computed(() => {
    if (!Array.isArray(props.data?.providerlist)) return []
    return props.data.providerlist.map(p => p.name.split('-')[0].toUpperCase())
})


const promotionContent = ref();

watch(() => props.show, (isShown) => {
    if (isShown) {
        if (promotionContent.value?.querySelectorAll("table").length > 0) {
            for (let i = 0; i < promotionContent.value.querySelectorAll("table").length; i++) {
                if (promotionContent.value.querySelectorAll("table")[i].border) {
                    promotionContent.value.querySelectorAll("table")[i].style.borderWidth = `${promotionContent.value.querySelectorAll("table")[i].border}px`
                }
            }
        }
    }
})

const minDepositCum = inject('minDepositCum');
</script>

<style scoped>
.promotion_modal_max_height {
        min-height: 400px;
        max-height: 100%;
}

@media (max-width: 767px) {
    .promotion_modal_max_height {
        max-height: 100%;
    }
}

.promotion-content :deep(h1) {
	@apply text-xl md:text-2xl mb-4;
}

.promotion-content :deep(h2) {
	@apply mt-4 md:mt-6 md:text-lg mb-2;
}

.promotion-content :deep(h3) {
	@apply mt-3 md:mt-4 mb-2
}

.promotion-content :deep(p), .promotion-content :deep(li) {
	@apply text-xs md:text-sm mb-2;
}

.promotion-content :deep(ol), .promotion-content :deep(ul) {
	padding-left: 1.5rem;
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

<style>
.bonus-detail-modal {
    background: #FAFAFA;
    border-color: #5B5A5E;
}

.bonus-detail-line-modal label {
    color: #5B5A5E;
}
</style>