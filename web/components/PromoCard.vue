<template>
    <!-- <div v-if="config.public.ENV != 'production' && ['jw8','champ191','uea8'].includes(config.public.MERCHANT) && locale.split('-')[1] == 'my'" class="promo-card relative cursor-pointer h-[120px]" @click="handleSelect">
        <img v-if="data.eligible_status == 'in-progress'" class="h-full" :src="$pub('/img/promo_center/in-progress.png')">
        <img v-if="data.eligible_status == 'eligible'" class="h-full" :src="$pub('/img/promo_center/eligible.png')">
        <img v-if="data.eligible_status == 'non-eligible'" class="h-full" :src="$pub('/img/promo_center/not-eligible.png')">
        <div v-if="data.eligible_status == 'non-eligible'" class="absolute top-0 w-full h-full bg-black bg-opacity-50 z-10"></div>
        <div class="absolute top-0 w-full h-2/3 flex flex-col justify-center pt-3">
            <div class="promo-card-title flex justify-center items-center w-full font-semibold text-[13px] text-center text-white px-3">{{ data.title }}</div>
            <div v-for="p in progDisplay" :key="p" class="flex justify-center text-[#FFE200] text-[7px] font-regular mt-2">
                <span>{{ $fn(p.current_reach,2,true) }}</span>&sol;<span>{{ $fn(p.target_amount,2,true) }}</span>&nbsp;{{ $t(`${data.target_type}`) }}
            </div>
        </div>
    </div> -->
    <div v-if="Champ191Prod" class="promo-center-container gap-4 md:gap-5 mt-5 text-[12px] md:text-sm relative">
        <div v-if="data.eligible_status == 'in-progress'" class="promo-center flex flex-col gap-3 justify-center items-center p-4 sm:p-[14px] text-center rounded-md group">
            <div class="flex items-center justify-between gap-10 w-full">
                <div>
                    <div class="text-start font-normal text-[10px] sm:text-sm">{{ $t('promotion_name') }}</div>
                    <div class="text-start text-xs sm:text-lg font-semibold">{{ data.title }}</div>
                </div>
                <div>
                    <button @click="handleSelect" type="button" class="text-[10px] md:text-xs px-6 py-2.5 rounded-full shadow-lg btn-info">{{ $t('info') }}</button>
                </div>
            </div>
            <div class="w-full text-start">
                <div class="font-normal  text-[10px] sm:text-sm">{{ $t('status') }}</div>
                <div class="text-xs sm:text-lg in-progress-text">{{ $t('in_progress') }}</div>
            </div>
            <div class="w-full">
                <div class="border w-full sm:w-[75%]"></div>
            </div>
            <div class="w-full text-start">
                <div class="font-normal text-xs sm:text-sm">{{ $t('turnover_progress') }}:</div>
                <div v-if="data.eligible_status != 'non-eligible'" class="w-[50%] sm:w-[75%] font-normal">
                    <div class="flex justify-start items-center" :class="{'mt-4' : type == 'eligible'}">
                        <div>
                            <div v-for="p in progDisplay" :key="p" class="text-primary-dark text-sm font-regular">
                                <div v-if="p.name == 'turnover'">
                                    <span>{{ $fn(p.current_reach,2) }}</span>&sol;<span>{{ $fn(p.target_amount,2) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="progDisplay.length" class="relative rounded-full eligible-m-progress h-2 md:h-3 overflow-hidden mt-2">
                        <div class="absolute left-0 top-0 h-full bg-main rounded-full" :style="`width: ${percent}%`"></div>
                    </div>
                </div>
            </div>
            <div class="w-full text-start">
                <div class="font-normal text-start text-xs sm:text-sm">{{ $t('promotion_release_bonus') }}:</div>
                <span class="text-[var(--primary)] bonus-amount">{{ data.bonus_amount }}</span>
            </div>
            
            <div class="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4">
                <img class="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] flex items-center justify-center" src="~/assets/img/promo-center-card.png" alt="icon-promotion">
            </div>
        </div>
        <div v-else class="promo-card bg-content-light px-[10px] md:px-4 pt-2 pb-3 w-full shadow rounded-[5px] relative">
            <div class="flex flex-col justify-between h-full">
            <div>
                <div class="promo_card_left md:flex items-center justify-between gap-3">
                    <div class="font-normal text-[10px] md:text-sm truncate grow">{{ data.title }}</div>
                </div>
                <div class="absolute top-0 right-[10px] md:right-4">
                    <div v-if="data.eligible_status == 'eligible'" class="flex items-center justify-center p-[6px] md:p-2 rounded-b-md eligible-svg-container">
                        <svg class="w-3 h-3 md:w-5 md:h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                        </svg>
                    </div>
                    <div v-if="data.eligible_status == 'non-eligible'" class="flex items-center justify-center p-[6px] md:p-2 rounded-b-md non-eligible-svg-container">
                        <svg class="w-3 h-3 md:w-5 md:h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                        </svg>
                    </div>
                </div>
                <div class="text-[10px] md:text-sm mt-4 font-bold break-words whitespace-pre-wrap">{{ data.description }}</div>
                <div v-if="data.eligible_status != 'non-eligible'" class="font-normal mt-2">
                    <div v-if="progDisplay.length" class="relative rounded-full eligible-m-progress h-2 md:h-3 overflow-hidden">
                        <div class="absolute left-0 top-0 h-full bg-main rounded-full" :style="`width: ${percent}%`"></div>
                    </div>
                    <div class="flex justify-between items-center" :class="{'mt-4' : type == 'eligible'}">
                        <div>
                            <div v-for="p in progDisplay" :key="p" class="text-primary-dark text-[10px] md:text-sm pt-1 font-regular"><span>{{ $fn(p.current_reach,2) }}</span>&sol;<span>{{ $fn(p.target_amount,2) }}</span><span class="text-text-base">&ensp;{{ $t(`${data.target_type}`) }}</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex items-center justify-between gap-2 mt-3">
                <button @click="handleSelect" type="button" class="text-[10px] md:text-xs px-4 py-1 rounded-full shadow-lg btn-info">{{ $t('info') }}</button>
                <button v-if="data.eligible_status == 'eligible'" @click="applyPromotionHandler(props.data)" :disabled="applyPromotionHandling" type="button" class="promo-card-claim-btn text-[10px] grow md:grow-0 md:text-sm py-1 px-2 rounded-full shadow-lg merchant_text_color">{{ $t('claim_now') }}</button>
                <Tooltip v-if="data.eligible_status == 'non-eligible'" direction="topleft">{{ data.non_eligible_msg }}</Tooltip>
            </div>
        </div>
        </div>       
    </div>
    <div v-else class="promo-card bg-content-light px-[10px] md:px-4 pt-2 pb-3 w-full shadow rounded-[5px] relative">
        <div class="flex flex-col justify-between h-full">
            <div>
                <div class="promo_card_left md:flex items-center justify-between gap-3">
                    <div class="font-normal text-[10px] md:text-sm truncate grow">{{ data.title }}</div>
                </div>
                <div class="absolute top-0 right-[10px] md:right-4">
                    <div v-if="data.eligible_status == 'in-progress'" class="flex items-center justify-center p-[6px] md:p-2 bg-[#0093FF] in-progress-svg-container rounded-b-md">
                        <svg class="w-3 h-3 md:w-5 md:h-5" xmlns="http://www.w3.org/2000/svg" width="13.44" height="16" viewBox="0 0 13.44 16"><g fill="#fff"><path data-name="Path 12116" d="m11.605 4.761.966-.958-.95-.943-1.033 1.025a6.712 6.712 0 0 0-3.2-1.186V1.333h1.344V0H4.7v1.333h1.344V2.7a6.712 6.712 0 0 0-3.2 1.186L1.819 2.861l-.95.943.966.958a6.624 6.624 0 0 0 .179 9.332 6.761 6.761 0 0 0 9.413 0 6.624 6.624 0 0 0 .179-9.332Zm-4.885 9.9a5.331 5.331 0 1 1 5.38-5.332 5.354 5.354 0 0 1-5.38 5.331Z"/><path data-name="Path 12117" d="M6.72 5.132v4.147H2.765A3.96 3.96 0 1 0 6.72 5.132Z"/></g></svg>
                    </div>
                    <div v-if="data.eligible_status == 'eligible'" class="flex items-center justify-center p-[6px] md:p-2 eligible-svg-container rounded-b-md">
                        <svg class="w-3 h-3 md:w-5 md:h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                        </svg>
                    </div>
                    <div v-if="data.eligible_status == 'non-eligible'" class="flex items-center justify-center p-[6px] md:p-2 non-eligible-svg-container rounded-b-md">
                        <svg class="w-3 h-3 md:w-5 md:h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                        </svg>
                    </div>
                </div>
                <div class="text-[10px] md:text-sm mt-4 font-bold">{{ data.description }}</div>
                <div v-if="data?.applicable_time_hour && data?.applicable_time_minute && config.public.ENV !='production'" class="text-[10px] md:text-sm mt-4 font-bold">{{$t('applicable_time')}} : {{data.applicable_time_hour}} {{ $t('hours') }} {{data.applicable_time_minute}} {{ $t('minutes') }}</div>
                <div v-if="data.eligible_status != 'non-eligible'" class="font-normal mt-2">
                    <div v-if="progDisplay.length" class="relative rounded-full eligible-m-progress h-2 md:h-3 overflow-hidden">
                        <div class="absolute left-0 top-0 h-full bg-main rounded-full" :style="`width: ${percent}%`"></div>
                    </div>
                    <div class="flex justify-between items-center" :class="{'mt-4' : type == 'eligible'}">
                        <div>
                            <div v-for="p in progDisplay" :key="p" class="text-primary-dark text-[10px] md:text-sm pt-1 font-regular"><span>{{ $fn(p.current_reach,2) }}</span>&sol;<span>{{ $fn(p.target_amount,2) }}</span><span class="text-text-base">&ensp;{{ $t(`${data.target_type}`) }}</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex items-center justify-between gap-2 mt-3">
                <button @click="handleSelect" type="button" class="text-[10px] md:text-xs px-4 py-1 rounded-full shadow-lg btn-info">{{ $t('info') }}</button>
                <!-- @click="FRTicket7670 ? (applyPromotionHandler(props.data)) : (userStore.loggedIn ? applyPromotionHandler(props.data) : mainStore.loginModal = true)" -->
                <button v-if="data.eligible_status == 'eligible'" @click="applyPromotionHandler(props.data)" :disabled="applyPromotionHandling" type="button" class="promo-card-claim-btn text-[10px] grow md:grow-0 md:text-sm py-1 px-2 rounded-full shadow-lg merchant_text_color">{{ $t('claim_now') }}</button>
                <Tooltip v-if="data.eligible_status == 'non-eligible'" direction="topleft">{{ data.non_eligible_msg }}</Tooltip>
            </div>
        </div>
    </div>
</template>

<script setup>
    const config = useRuntimeConfig()
    const userStore = useUserStore()
    const mainStore = useMainStore()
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

    const Champ191Prod = computed(() => {
        if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldebet888','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
            return true 
        }
        return false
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
        position: relative;
        top: unset;
        right: unset;
        transform: unset;
    }
    :deep(.tooltip_position svg) {
        width: 20px;
    }

    .promo_card_left {
        width: calc(100% - 35px);
    }

    .promo-center-container {
    	gap: 10px;
    }

    .promo-center {
    	background: #FA741D0D;
        border: 1px solid var(--primary);
    }

    .promo-card {
        min-width: 165px;
    }
</style>