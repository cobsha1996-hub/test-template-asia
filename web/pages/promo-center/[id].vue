<template>
    <div v-if="data" class="flex flex-col overflow-hidden">
        <div class="hidden md:flex justify-end pb-3 flex-shrink-0">
            <button type="button" @click="closeHandler">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button>
        </div>
        <div class="md:hidden flex-shrink-0">
            <div class="relative h-[15vw] md:h-[55px] uppercase flex items-center justify-center">
                <span class="text-[5vw] md:text-[16px]">{{$t("promotion_detail")}}</span>
                <button type="button" @click="closeHandler" class="header_back_btn promotion-detail">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[5vw] md:w-[14px]">
                        <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="flex-grow flex flex-col overflow-auto md:block light-scrollbar px-4 md:px-0">
            <div v-if="data.image_path" class="promotion_banner_img_box" :class="`${dashboardStore.data && dashboardStore.data.currency ? dashboardStore.data.currency : ''} ${config.public.ENV != 'production' ? 'staging' : ''}`">
                <img :src="data.image_path" alt="promotion_banner_img">
            </div>
            <div class="flex-grow overflow-auto" :class="{ 'pt-4': data.image_path, 'mt-2': !data.image_path }">
                <div class="overflow-y-auto h-full">
                    <div class="promotion_apply_time_container">
                        <div v-if="userStore.loggedIn" class="promotion_apply_btn_container">
                            <template v-if="data.eligible_status == 'eligible' && !loading">
                                <button v-if="!applying" type="button" class="btn shining btn_action_promotion" @click="apply">{{$t("claim_now")}}</button>
                                <Spinner v-else />
                            </template>
                            <template v-if="data.eligible_status == 'non-eligible' && data.non_eligible_type_deposit == 'deposit'">
                                <NuxtLink :to="localePath('/deposit')" class="btn shining btn_action_promotion" v-track="'deposit_btn_25'">
                                    <div class="text">{{$t("deposit_now")}}</div>
                                </NuxtLink>
                            </template>
                            <template v-if="data.eligible_status == 'non-eligible' && data.non_eligible_type_deposit == ''">
                                <button @click="noEligibleMsg" type="button" class="btn btn_action_promotion">{{$t("claim_now")}}</button>
                            </template>
                            <template v-if="data.eligible_status == 'in-progress'">
                                <button type="button" class="btn btn_action_promotion in_progress">{{$t("in_progress")}}</button>
                            </template>
                        </div>
                        <div v-else class="promotion_apply_btn_container">
                            <button @click="mainStore.loginModal = true" type="button" class="btn shining btn_action_promotion">{{$t("claim_now")}}</button>
                        </div>

                        <div v-if="data.show_remaining_time == '1' && data.remaining" class="promotion_remain_time_container">
                            <div>
                                <div class="promotion_remain_time_label">{{$t('remaining_time')}}</div>
                                <div class="promotion_remain_time_box">
                                    <div class="promotion_remain_time_day">
                                        <div class="promotion_remain_time_box">{{getDay}}</div>
                                        <div class="promotion_remain_time_text">{{$t("day")}}</div>
                                    </div>
                                    <div class="promotion_remain_time_hour">
                                        <div class="promotion_remain_time_box">{{getHour}}</div>
                                        <div class="promotion_remain_time_text">{{$t("hr")}}</div>
                                    </div>
                                    <div class="promotion_remain_time_dot">
                                        <div class="promotion_remain_time_box">:</div>
                                    </div>
                                    <div class="promotion_remain_time_min">
                                        <div class="promotion_remain_time_box">{{getMin}}</div>
                                        <div class="promotion_remain_time_text">{{$t("min")}}</div>
                                    </div>
                                    <div class="promotion_remain_time_dot">
                                        <div class="promotion_remain_time_box">:</div>
                                    </div>
                                    <div class="promotion_remain_time_sec">
                                        <div class="promotion_remain_time_box">{{getSec}}</div>
                                        <div class="promotion_remain_time_text">{{$t("sec")}}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-5 md:mt-5 font-bold text-[5vw] md:text-xl">{{data.title}}</div>
                    <div class="mt-[10px] md:mt-1 font-bold text-[4vw] md:text-sm text-text-light">{{ data.description }}</div>
                    <div class="mt-5 text-[4vw] md:text-sm promotion-content" ref="promotionContent" v-html="data.content"></div>
                    <div v-if="eligiblePlatforms.length > 0">
                        <div class="mt-5 font-bold text-[4vw] md:text-sm mb-2">{{ $t('eligible_platform') }}:</div>
                        <div class="flex flex-wrap items-stretch border border-primary rounded-[10px] platform-div">
                            <div v-for="provider in eligiblePlatforms" class="promotion_modal_provider_box flex items-center justify-center">
                                <img class="promotion_modal_provider_logo" :src="`${config.public.COMMON_BUCKET}game/provider${config.public.PROMO_PROVIDER_LOGO}/${provider}.png`">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const mainStore = useMainStore();
const { $api, $getCurrency, $toast, $fn } = useNuxtApp()
const config = useRuntimeConfig()
const props = defineProps({
    data: Object,
    applying: Boolean
})
const emit = defineEmits(['close', 'apply'])
const dashboardStore = useDashboardStore()
const userStore = useUserStore()

const is_non_eligible_msg = ref(false);

const closeHandler = () => {
    is_non_eligible_msg.value = false;
    error_msg.value = [];
    error_eligible_msg.value = "";
    showApplyNow.value = false;
    showDepositNow.value = false;
    emit('close')
}

const apply = () => {
    emit('apply', props.data)
}

const showApplyNow = ref(false)
const showDepositNow = ref(false)
const loading = ref(false);

const eligiblePlatforms = computed(() => {
    if (!Array.isArray(props.data?.providerlist)) return []
    return props.data.providerlist.map(p => p.name.split('-')[0].toUpperCase())
})


let countDownTimer = null

const getDay = ref("");
const getHour = ref("");
const getMin = ref("");
const getSec = ref("")

const getCountDown = () => {
    if (props.data && props.data.remaining && props.data.show_remaining_time == '1') {
        var getDate = new Date(props.data.remaining);
        var getToday = new Date();
        
        var seconds = Math.floor((getDate - (getToday))/1000);
        var minutes = Math.floor(seconds/60);
        var hours = Math.floor(minutes/60);
        var days = Math.floor(hours/24);

        hours = hours-(days*24);
        minutes = minutes-(days*24*60)-(hours*60);
        seconds = seconds-(days*24*60*60)-(hours*60*60)-(minutes*60);

        if (days < 10) {
            getDay.value = "0"+days;
        } else {
            getDay.value = days;
        }

        if (hours < 10) {
            getHour.value = "0"+hours;
        } else {
            getHour.value = hours;
        }

        if (minutes < 10) {
            getMin.value = "0"+minutes;
        } else {
            getMin.value = minutes;
        }

        if (seconds < 10) {
            getSec.value = "0"+$fn(seconds, 0);
        } else {
            getSec.value = $fn(seconds, 0);
        }

        countDownTimer = setTimeout(() => {
            getCountDown();
        }, 1000)
    }
}

const promotionContent = ref();
const error_msg = ref([]);
const error_eligible_msg = ref("");
// watch(() => props.show, (isShown) => {
//     if (isShown) {
//         if (promotionContent.value && promotionContent.value.querySelectorAll("table").length > 0) {
//             for (let i = 0; i < promotionContent.value.querySelectorAll("table").length; i++) {
//                 if (promotionContent.value.querySelectorAll("table")[i].border) {
//                     promotionContent.value.querySelectorAll("table")[i].style.borderWidth = `${promotionContent.value.querySelectorAll("table")[i].border}px`;
//                 }
//             }
//         }
//         getCountDown();
//         error_msg.value = props.data.non_eligible_msg_all
//     } else {
//         clearInterval(countDownTimer)
//         countDownTimer = null
//     }
// })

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
    if (promotionContent.value && promotionContent.value.querySelectorAll("table").length > 0) {
        for (let i = 0; i < promotionContent.value.querySelectorAll("table").length; i++) {
            if (promotionContent.value.querySelectorAll("table")[i].border) {
                promotionContent.value.querySelectorAll("table")[i].style.borderWidth = `${promotionContent.value.querySelectorAll("table")[i].border}px`;
            }
        }
    }

    const table = document.querySelectorAll('table');
    table.forEach((el) => {
        if (el && el.parentElement) {
            el.parentElement.style.width = '100%';
            el.parentElement.style.overflowX = 'auto';
        }
    })
    getCountDown();
    error_msg.value = props.data.non_eligible_msg_all
}

onMounted(() => {
    mainStore.noScrollCount++;
    restyleTable()
})

onBeforeUnmount(() => {
    mainStore.noScrollCount--;
    clearInterval(contentDetectTimer)
    contentDetectTimer = null
    clearInterval(countDownTimer)
    countDownTimer = null
})

const noEligibleMsg = () => {
    mainStore.promoNotEligibleMsg = props.data.non_eligible_msg_all;
    mainStore.promoNotEligibleModal = true;
}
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
	@apply text-xs md:text-sm mb-2 leading-[unset] !bg-transparent;
}

@media (max-width: 767px) {
    .promotion-content :deep(p), .promotion-content :deep(li) {
        @apply text-[4vw] md:text-sm mb-2 leading-[unset] !bg-transparent;
    }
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