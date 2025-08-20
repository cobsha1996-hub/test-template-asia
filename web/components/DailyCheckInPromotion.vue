<template>
    <div>
        <div v-if="props.missionSettings">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4" :class="isMobile ? 'px-[15px]' : ''">
                <div>
                    <div class="sign_in_task_promotion_detail">
                        <div class="sign_in_task_promotion_header">
                            <div class="sign_in_task_promotion_item w-[50%]">
                                <div :class="{ 'text-xs': isMobile }">{{
                                    props.missionSettings.user_total_mission_claimed_count }}</div>
                                <div :class="{ 'text-xs': isMobile }" class="md:text-xs xl:text-base">{{ $t('last_sign_in') }}</div>
                            </div>
                            <div>
                                <div class="sign_in_task_separator"></div>
                            </div>
                            <div class="sign_in_task_promotion_item w-[50%]">
                                <div :class="{ 'text-xs': isMobile }">{{
                                    props.missionSettings.user_total_mission_claimed_amount }}</div>
                                <div :class="{ 'text-xs': isMobile }" class="md:text-xs xl:text-base">{{ $t('sign_in_total_bonus') }}</div>
                            </div>
                        </div>
                        <div class="sign_in_task_promotion_info flex-col "
                            :class="isMobile ? 'flex flex-col gap-5 self-start' : 'flex gap-4'">
                            <div class="flex items-center gap-2" :class="{ 'text-xs': isMobile }">
                                <div class="flex items-center">
                                    <Icon iconClass="icon-daily-check-in-promo text-[40px]" />
                                </div>
                                <div class="flex gap-5">
                                    <div class="flex flex-col gap-2">
                                        <div class="font-bold">{{ $t('daily_check_in_promotion') }}</div>
                                        <div class="flex items-center">
                                            <div class="sign_in_today_text">
                                                <span v-if="!props.missionSettings.pending_bonus_release && !isTodayClaimed">{{ $t('not_checked_in_today') }}</span>
                                                <span v-if="!props.missionSettings.pending_bonus_release && isTodayClaimed">{{ $t('checked_in_today') }}</span>
                                                <span v-if="props.missionSettings.pending_bonus_release">{{ $t('pending_bonus_released') }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div v-if="dashboardStore.ready && props.missionSettings.current_day_mission_deposit_amt" class="flex gap-2 items-center">
                                    <div class=" flex items-center justify-center">
                                        <ProgressCircle 
                                            id="ctaDeposit"
                                            :percentage=percentageDeposit
                                            circleClass="w-[80px] h-[80px] md:w-[100px] md:h-[100px]" 
                                            percentClass="text-[15px] md:text-[15px] text-[--progress-text-color]"
                                            symbolsClass="-ml-[2px]"
                                        />
                                    </div>
                                    <div class="w-full relative">
                                        <div class="flex items-center justify-between">
                                            <div class="text-sm md:text-base">
                                                <div>{{t('deposit')}}</div>
                                                <div>{{ `${$fn(props.missionSettings.current_day_mission_deposit_amt - props.missionSettings.deposit_remaining_amt)}/` }} <span class="font-bold">{{ `${$fn(props.missionSettings.current_day_mission_deposit_amt)} ${dashboardStore?.data?.currency}` }}</span></div>
                                            </div>
                                            <NuxtLink v-if="percentageDeposit < 100" class="btn text-xs uppercase primary w-[90px] text-center" :to="localePath('/deposit')">{{ $t('deposit') }}</NuxtLink>
                                        </div>
                                        <div class="rounded-full bg-vip-progressbar relative w-full h-[8px] mt-1">
                                            <div :style="`width: ${percentageDeposit}%`"
                                                class="absolute rounded-full h-full left-0 top-0 bg-primary bg-primary-grad">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="dashboardStore.ready && props.missionSettings.current_day_mission_turnover_amt" class="flex gap-2 items-center mt-3">
                                    <div class=" flex items-center justify-center">
                                        <ProgressCircle 
                                            id="ctaTurnover"
                                            :percentage=percentageTurnover 
                                            circleClass="w-[80px] h-[80px] md:w-[100px] md:h-[100px]" 
                                            percentClass="text-[15px] md:text-[15px] text-[--progress-text-color]"
                                            symbolsClass="-ml-[2px]"
                                        />
                                    </div>
                                    <div class="w-full relative">
                                        <div class="flex items-center justify-between">
                                            <div class="text-sm md:text-base">
                                                <div>{{t('turnover')}}</div>
                                                <div>{{ `${$fn(props.missionSettings.current_day_mission_turnover_amt - props.missionSettings.turnover_remaining_amt)}/` }} <span class="font-bold">{{ `${$fn(props.missionSettings.current_day_mission_turnover_amt)} ${dashboardStore?.data?.currency}` }}</span></div>
                                            </div>
                                            <NuxtLink v-if="percentageTurnover < 100" class="btn text-xs uppercase primary w-[90px] text-center" :to="localePath('/')">{{ $t('play_now') }}</NuxtLink>
                                        </div>
                                        <div class="rounded-full bg-vip-progressbar relative w-full h-[8px] mt-1">
                                            <div :style="`width: ${percentageTurnover}%`"
                                                class="absolute rounded-full h-full left-0 top-0 bg-primary bg-primary-grad">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="clain_container" class="daily_check_in_promotion sm:grid-cols-2 xl:grid-cols-3 light-scrollbar">
                        <div :id="`clain_box_${d.day}`" v-for="d in props.missionSettings.mission_settings" class="daily_check_in_promotion_box flex flex-col justify-between items-between" >
                            <div class="flex-1 ">
                                <div v-if="!isMobile" class="promotion_day_info relative" :class="d.can_claim == 0  ? 'grayscale' : ''">
                                    <div :class="d.claim ? 'text-primary' : 'sign_in_turnover_deposit_text'">
                                        <span v-if="d.can_claim != '0'">
                                            {{ $t('today') }}
                                        </span>
                                        <span v-else>
                                            {{ $t('day') }} {{ d.day }}
                                        </span>
                                    </div>
                                    <div class="text-xs font-bold"> {{ dashboardStore?.data?.currency }} {{ d?.bonus }}</div>
                                </div>
                                <div v-if="isMobile" class="promotion_day_info_mobile " :class="d.can_claim == 0  ? 'grayscale' : ''">
                                    <div class="text-xs" :class="d.claim ? 'text-primary' : 'sign_in_turnover_deposit_text'">
                                        <span v-if="d.can_claim != '0'">
                                            {{ $t('today') }}
                                        </span>
                                        <span v-else>
                                            {{ $t('day') }} {{ d.day }}
                                        </span>
                                    </div>
                                </div>
                                <div v-if="!d.collected" class="flex justify-center"
                                    :class="[!isMobile ? 'mt-4' : 'my-2',d.can_claim == 0  ? 'grayscale' : '']">
                                    <img src="~/assets/img/icons/check-in-coin.svg" width="28">
                                </div>
                                <div v-else class="flex justify-center" :class="!isMobile ? 'mt-4' : 'my-2'">
                                    <img src="~/assets/img/icons/check-in-successful.svg" width="28">
                                </div>
                                <div v-if="!isMobile" class="mt-2 text-center">
                                    <div class="relative">
                                        <button v-if="d.collected != 0" class="btn btn-claimed !min-w-[120px]" :disabled="true">
                                            {{ $t('claimed') }}
                                        </button>
                                        <button v-else-if="props.missionSettings.is_claim_in_progress == 1 && d.can_claim == 1" class="btn text-xs !min-w-[120px] uppercase claim-disabled" :disabled="true">
                                            {{ $t('in_progress') }}
                                        </button>
                                        <button v-else class="btn text-xs !min-w-[120px] uppercase" @click="claim(d)"
                                            :class="d.can_claim != '0' ? 'primary' : 'claim-disabled'"
                                            :disabled="buttonLoading[d.day] || d.can_claim == '0'">{{ d.collected ? $t('claimed') : $t('claim') }}</button>
                                        <div
                                            class="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] ">
                                            <Spinner v-if="buttonLoading[d.day]" />
                                        </div>
                                    </div>
                                </div>
                                <div v-if="isMobile" class="font-bold text-primary text-center text-[10px] promotion_day_info_currency" :class="d.can_claim == 0  ? 'grayscale' : ''">
                                    {{ $t('bonus') }}: {{ dashboardStore?.data?.currency }} {{ d?.bonus }}
                                </div>
                            </div>
                            <div class="flex-1 flex flex-col justify-center">
                                <div v-if="isMobile" class="mt-2">
                                    <div class="relative">
                                        <button v-if="d.collected != 0" class="btn btn-claimed" :disabled="true">
                                            {{ $t('claimed') }}
                                        </button>
                                        <button v-else-if="props.missionSettings.is_claim_in_progress == 1 && d.can_claim == 1" class="btn text-xs uppercase claim-disabled" :disabled="true">
                                            {{ $t('in_progress') }}
                                        </button>
                                        <button v-else class="btn text-xs uppercase"
                                        :class="d.can_claim != '0' ? 'primary' : 'claim-disabled'"
                                        :disabled="buttonLoading[d.day] || d.can_claim == '0'" @click="claim(d)">{{ d.collected ? $t('claimed') : $t('claim') }}</button>
                                        <div class="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] ">
                                            <Spinner v-if="buttonLoading[d.day]" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="daily_check_in_promotion_box_hidden"  v-for="d in 3"></div>
                    </div>
                </div>
                <div v-if="!isMobile">
                    <div class="mb-3">{{ $t('effective_time_of_the_task') }}: <span class="effective-time-value-text">{{
                        props.missionSettings.mission_effective_time_of_task }}</span></div>
                    <div class="mb-3">
                        <div class="font-bold mb-1">{{ props.missionSettings?.mission_names[locale]?.title }}</div>
                        <div class="mission_content">{{ props.missionSettings?.mission_names[locale]?.name }}</div>
                    </div>
                    <div class="mb-3">
                        <div class="font-bold mb-1">{{ props.missionSettings?.mission_contents[locale]?.title }}</div>
                        <div class="mission_content">{{ props.missionSettings?.mission_contents[locale]?.name }}</div>
                        <div class="html-content-wrapper" v-html="props.missionSettings.mission_contents[locale].content"></div>
                    </div>
                </div>
            </div>
            <div v-if="isMobile" class="p-[15px] text-xs">
                <div class="mb-3">{{ $t('effective_time_of_the_task') }}: <span class="effective-time-value-text">{{
                    props.missionSettings.mission_effective_time_of_task }}</span></div>
                <div class="mb-3">
                    <div class="font-bold mb-1">{{ props.missionSettings?.mission_names[locale]?.title }}</div>
                    <div class="mission_content">{{ props.missionSettings?.mission_names[locale]?.name }}</div>
                </div>
                <div class="text-xs mb-3">
                    <div class="font-bold mb-1">{{ props.missionSettings?.mission_contents[locale]?.title }}</div>
                    <div class="mission_content">{{ props.missionSettings?.mission_contents[locale]?.name }}</div>
                    <div class="overflow-auto">
                        <div class="html-content-wrapper" v-html="props.missionSettings.mission_contents[locale].content"></div>
                    </div>
                </div>
            </div>
        </div>
        <div v-else>
            <Spinner />
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { t, locale } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()


const props = defineProps({
    missionSettings: {
        type: [Array, Object],
        required: true
    },
    loading: {
        type: Boolean,
        required: true
    }
})

const emit = defineEmits(['claim'])
const loading = ref(false)
const buttonLoading = ref({})
const claim = (d) => {
    buttonLoading.value[d.day] = true
    emit('claim', d)
}

const isTodayClaimed = computed(() => {
    if (props.missionSettings.mission_settings[props.missionSettings.current_mission_day - 1].collected != 0) {
        return true;
    }
    return false;
})

watch(() => props.loading, (newVal) => {
    if(newVal == false) {
        buttonLoading.value = {}
    }
    nextTick(()=> {
        scrollToDayClaim()
    })
}, { immediate: true })

const percentageDeposit = computed(() => {
    if (props.missionSettings.current_day_mission_deposit_amt) {    
        let percentage =  (props.missionSettings.current_day_mission_deposit_amt - props.missionSettings.deposit_remaining_amt) /  props.missionSettings.current_day_mission_deposit_amt * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})
const percentageTurnover = computed(() => {
    if (props.missionSettings.current_day_mission_turnover_amt) {    
        let percentage =  (props.missionSettings.current_day_mission_turnover_amt - props.missionSettings.turnover_remaining_amt) /  props.missionSettings.current_day_mission_turnover_amt * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})
const scrollToDayClaim = () => {
    const scrollBox = document.getElementById('clain_container');
    const dayBox = document.getElementById(`clain_box_${props.missionSettings.current_mission_day}`);

    if (scrollBox && dayBox) {
        let itemsPerRow = 3;
        let rowMoves = Math.floor((props.missionSettings.current_mission_day - 1) / itemsPerRow);
        scrollBox.scrollTo({
            top:  (rowMoves * (dayBox.offsetHeight + 10)) - 10 ,
            behavior: 'smooth'
        });
    }
};
</script>


<style scoped>
.btn.btn-claimed {
    background: #265c2d;
    color: #3BB54A;
    font-size: 0.75rem;
    text-transform: uppercase;
}

.daily_check_in_promotion {
    height: 350px;
    overflow: auto;
    position: relative;
}
 .daily_check_in_promotion_box,  .daily_check_in_promotion_box_hidden {
    height: 150px;
}
 .daily_check_in_promotion_box_hidden {
    background: transparent;
}

.grayscale .sign_in_turnover_deposit_text {
 filter: brightness(0.5);
}

.grayscale .promotion_day_info_currency {
    filter: grayscale(0.5);
}
</style>
