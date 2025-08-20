<template>
     <div class="promo_center_content_card">
        <div v-if="data.eligible_status == 'in-progress'" class="promo_center_content_card_icon in_progress">
            <svg class="promo_center_content_card_icon_size" xmlns="http://www.w3.org/2000/svg" width="13.44" height="16" viewBox="0 0 13.44 16">
                <g fill="#fff"><path data-name="Path 12116" d="m11.605 4.761.966-.958-.95-.943-1.033 1.025a6.712 6.712 0 0 0-3.2-1.186V1.333h1.344V0H4.7v1.333h1.344V2.7a6.712 6.712 0 0 0-3.2 1.186L1.819 2.861l-.95.943.966.958a6.624 6.624 0 0 0 .179 9.332 6.761 6.761 0 0 0 9.413 0 6.624 6.624 0 0 0 .179-9.332Zm-4.885 9.9a5.331 5.331 0 1 1 5.38-5.332 5.354 5.354 0 0 1-5.38 5.331Z"/>
                    <path data-name="Path 12117" d="M6.72 5.132v4.147H2.765A3.96 3.96 0 1 0 6.72 5.132Z"/>
                </g>
            </svg>
        </div>
        <div v-if="data.eligible_status == 'eligible'" class="promo_center_content_card_icon eligible">
            <svg class="promo_center_content_card_icon_size" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
            </svg>
        </div>
        <div v-if="data.eligible_status == 'non-eligible'" class="promo_center_content_card_icon not_eligible">
            <svg class="promo_center_content_card_icon_size" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
            </svg>
        </div>
        <div class="promo_center_content_card_title">
            {{ data.title }}
            <div v-if="data.eligible_status != 'non-eligible' && progDisplay.length" class="promo_center_content_card_progress">
                <div v-for="p in progDisplay" :key="p">
                    <span class="promo_center_content_card_progress_number">{{ $fn(p.current_reach,2) }}</span>&sol;<span>{{ $fn(p.target_amount,2) }}</span><span>&ensp;{{ $t(p.name) }}</span>
                </div>
            </div>
        </div>
        <button v-if="data.eligible_status == 'eligible'" @click="applyPromotionHandler(props.data)" :disabled="applyPromotionHandling" type="button" class="promo-card-claim-btn promo_center_content_card_claim_btn">{{$t("claim")}}</button>
        <button v-if="data.eligible_status == 'non-eligible'" type="button" class="promo_center_content_card_claim_btn cursor-not-allowed">{{$t("claim")}}</button>
        <div class="promo_center_content_card_logo_box">
            <div class="promo_center_content_card_logo"></div>
        </div>
        <div v-if="data.eligible_status == 'non-eligible'" class="promo_center_content_card_black_cover"></div>
    </div>

</template>

<script setup>
    const config = useRuntimeConfig()
    const {locale} = useI18n()
    const {isMobile} = useDevice()
    const emit = defineEmits(['select', 'apply'])
    const props = defineProps({
        type: String,
        data: Object
    })
    const applyPromotionHandler = inject('applyPromotionHandler')
    const applyPromotionHandling = inject('applyPromotionHandling')
    const handleSelect = () => {
        emit('select')
    }

    const progDisplay = computed(() => {
        if (props.data.progress && Array.isArray(props.data.progress)) { 
            return props.data.progress.map(i => ({
                ...i,
                current_reach: parseFloat(i.current_reach),
                target_amount: parseFloat(i.target_amount)
            }))
        }
        return []
    })

    const percent = computed(() => {
        if (props.data.progress && Array.isArray(props.data.progress)) {
            let totalCurrent = 0
            let totalTarget = 0
            props.data.progress.forEach((e) => {
                totalCurrent += parseFloat(e.current_reach)
                totalTarget += parseFloat(e.target_amount)
            })

            return (totalCurrent / totalTarget) * 100
        }
        return 0
    })
</script>

<style scoped>
    .promo-card-claim-btn {
        background: var(--primary);
    }

    .promo-card-claim-btn:disabled {
        opacity: 0.6;
    }

    .promo-card-title {
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        display: -webkit-box;
        overflow: hidden;
        word-break: break-word;
        line-height: 1.05rem;
    }

    :deep(.tooltip_position) {
        position: static;
        right: 5px;
        bottom: 0px;
    }
    :deep(.tooltip_position svg) {
        width: 20px;
    }

    .promo_card_left {
        width: calc(100% - 35px);
    }
</style>