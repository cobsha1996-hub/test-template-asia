<template>
    <div>
        <div :class="{'opacity-60': data.action_status == 0}" class="mission-row bg-content-light rounded-md p-4 relative overflow-hidden">
            <div class="flex gap-2">
                <div v-if="data.code == 'validdirectref'">
                    <img v-if="[1].includes(config.public?.TMPL_TYPE) || (['gcwin99','ime88','papua','siam66','uea8','wawin8'].includes(config.public.MERCHANT) && config.public.ENV != 'production') || (['aw8','dis88','finbet8','jaya11','jolibet','jw8','khalti88','nex8v2','siam345','siam369'].includes(config.public.MERCHANT))" class="w-[35px] md:w-[40px]" src="~/assets/img/icons/invite-friends.png" />
                    <img v-else class="w-[35px] md:w-[40px]" src="~/assets/img/icons/rewards-badge.png" />
                </div>
                <div class="grow">
                    <div class="z-[2] relative">
                        <div class="flex justify-between items-start">
                            <div class="">
                                <div class="text-sm md:text-base font-bold">{{ data.diarydisplay }}</div>
                                <div class="text-text-light text-[11px] md:text-xs my-1" v-html="data.target"></div>
                            </div>
                            <div class="mt-[2px]">
                                <button v-if="data.action_status == 1" class="btn alternative h-[35px] text-sm md:text-[16px] font-bold uppercase !rounded-lg claim min-w-[100px] md:min-w-[120px]"  @click="claim(toRaw(data))">{{ $t('claim') }}</button>
                                <button v-else-if="data.action_status == 2" class="btn alternative h-[35px] text-sm md:text-[16px] font-bold uppercase !rounded-lg cursor-default grayout min-w-[100px] md:min-w-[120px]"  disabled>{{ $t('claimed') }}</button>
                                <button v-else-if="data.action_status == 0" class="btn alternative h-[35px] text-sm md:text-[16px] font-bold uppercase !rounded-lg cursor-default grayout min-w-[100px] md:min-w-[120px]" >{{ $t('missed') }}</button>
                            </div>
                        </div>
                        <div class="text-[11px] md:text-xs mission_desc_text self-center mb-2">
                            <span><Icon :iconClass="`${[1].includes(config.public?.TMPL_TYPE) ?'icon-amount':'icon-verify-bank'}`"></Icon>&ensp;{{ data.reward_title }}&nbsp;</span>
                            <span class="font-bold"> {{ data.reward }}</span>
                        </div>
                        <div v-if="data.code == 'dailydepositvturnover' || data.code == 'accumulativedepositvturnover'">
                            <div v-if="Object.getPrototypeOf(data.mission_progress_deposit).isPrototypeOf(Object)" >
                                <div v-for="(value, key) in data.mission_progress_deposit" :key="key">
                                    <div class="flex justify-between items-center">
                                        <div class="flex items-center gap-2">
                                            <ProgressCircle 
                                                :percentage="progressPercent(Number(value[0]), Number(value[1]))"
                                                circleClass="w-[70px] h-[70px] md:w-[90px] md:h-[90px]" 
                                                percentClass="!text-[10px] md:!text-xs text-[--progress-text-color]"
                                                symbolsClass="!text-[10px] md:!text-xs -ml-[2px]"
                                            />
                                            <div class="text-xs text-right mb-1">{{$t("deposit")}}</div>
                                        </div>
                                        <div class="flex flex-col items-end">
                                            <div ref="depositBtnRef" class="">
                                                <NuxtLink :to="localePath('/deposit')" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('deposit') }}</NuxtLink>
                                            </div>
                                            <MissionProgressBar class="min-w-[120px]" :label="key" :max="Number(value[1])" :value="Number(value[0])" :valueType="data.amount_type"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-else class="progress_margin_top">
                                <div class="flex justify-between items-center">
                                    <div class="flex items-center gap-2">
                                        <ProgressCircle 
                                            :percentage="progressPercent(Number(data.mission_progress_deposit[0]), Number(data.mission_progress_deposit[1]))"
                                            circleClass="w-[70px] h-[70px] md:w-[90px] md:h-[90px]" 
                                            percentClass="!text-[10px] md:!text-xs text-[--progress-text-color]"
                                            symbolsClass="!text-[10px] md:!text-xs -ml-[2px]"
                                        />
                                        <div class="text-xs text-right mb-1">{{$t("deposit")}}</div>
                                    </div>
                                    <div class="flex flex-col items-end">
                                        <div ref="depositBtnRef" class="">
                                            <NuxtLink :to="localePath('/deposit')" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('deposit') }}</NuxtLink>
                                        </div>
                                        <MissionProgressBar class="min-w-[120px]" :label="key" :max="Number(data.mission_progress_deposit[1])" :value="Number(data.mission_progress_deposit[0])" :valueType="data.amount_type"/>
                                    </div>
                                </div>
                            </div>
                            
                            <div v-if="Object.getPrototypeOf(data.mission_progress_turnover).isPrototypeOf(Object)" class="flex flex-col items-end">
                                <div v-for="(value, key) in data.mission_progress_turnover" :key="key">
                                    <div class="flex justify-between items-center">
                                        <div class="flex items-center gap-2">
                                            <ProgressCircle 
                                                :percentage="progressPercent(Number(value[0]), Number(value[1]))"
                                                circleClass="w-[70px] h-[70px] md:w-[90px] md:h-[90px]" 
                                                percentClass="!text-[10px] md:!text-xs text-[--progress-text-color]"
                                                symbolsClass="!text-[10px] md:!text-xs -ml-[2px]"
                                            />
                                            <div class="text-xs text-right mb-1">{{$t("turnover")}}</div>
                                        </div>
                                        <div class="flex flex-col items-end">
                                            <div ref="playBtnRef" class="">
                                                <NuxtLink :to="localePath(`/${data.redirect}`)" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('play_now') }}</NuxtLink>
                                            </div>
                                            <MissionProgressBar class="min-w-[120px]" :label="key" :max="Number(value[1])" :value="Number(value[0])" :valueType="data.amount_type"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-else class="progress_margin_top">
                                <div class="flex justify-between items-center">
                                    <div class="flex items-center gap-2">
                                        <ProgressCircle 
                                            :percentage="progressPercent(Number(data.mission_progress_turnover[0]), Number(data.mission_progress_turnover[1]))"
                                            circleClass="w-[70px] h-[70px] md:w-[90px] md:h-[90px]" 
                                            percentClass="!text-[10px] md:!text-xs text-[--progress-text-color]"
                                            symbolsClass="!text-[10px] md:!text-xs -ml-[2px]"
                                        />
                                        <div class="text-xs text-right mb-1">{{$t("turnover")}}</div>
                                    </div>
                                    <div class="flex flex-col items-end">
                                        <div ref="playBtnRef" class="">
                                            <NuxtLink :to="localePath(`/${data.redirect}`)" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('play_now') }}</NuxtLink>
                                        </div>
                                        <MissionProgressBar class="min-w-[120px]" :label="key" :max="Number(data.mission_progress_turnover[1])" :value="Number(data.mission_progress_turnover[0])" :valueType="data.amount_type"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-else >
                            <!-- maybe is old code, have check with BE said all data.mission_progress are array  -->
                            <div v-if="Object.getPrototypeOf(data.mission_progress).isPrototypeOf(Object)" class="flex justify-between items-center">
                                <div v-if="data.code != 'dailylogin'">
                                        <div class="flex items-center gap-2">
                                            <ProgressCircle 
                                            v-for="(value, key) in data.mission_progress"
                                            :percentage="progressPercent(Number(value[0]), Number(value[1]))"
                                            circleClass="w-[70px] h-[70px] md:w-[90px] md:h-[90px]" 
                                            percentClass="!text-[10px] md:!text-xs text-[--progress-text-color]"
                                            symbolsClass="!text-[10px] md:!text-xs -ml-[2px]"
                                            />
                                            <div v-if="data.action_status == 3" class="text-xs text-right mb-1">{{$t("deposit")}}</div>
                                            <div v-else-if="data.action_status == 4" class="text-xs text-right mb-1">{{$t("turnover")}}</div>
                                        </div>
                                    <div class="flex flex-col items-end">
                                        <div>
                                            <NuxtLink v-if="data.action_status == 3" :to="localePath('/deposit')" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('deposit') }}</NuxtLink>
                                            <NuxtLink v-else-if="data.action_status == 4" :to="localePath(`/${data.redirect}`)" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('play_now') }}</NuxtLink>
                                        </div>

                                        <MissionProgressBar class="min-w-[120px]" v-for="(value, key) in data.mission_progress" :key="key" :label="key" :max="Number(value[1])" :value="Number(value[0])" :valueType="data.amount_type"/>
                                    </div>
                                </div>
                            </div>
                            <div v-else >
                                <div v-if="data.code != 'dailylogin'" class="flex justify-between items-center">
                                    <div class="flex items-center gap-2">
                                        <ProgressCircle 
                                            v-if="Number(data.mission_progress[1]) > 0"
                                            :percentage="progressPercent(Number(data.mission_progress[0]), Number(data.mission_progress[1]))"
                                            circleClass="w-[70px] h-[70px] md:w-[90px] md:h-[90px]" 
                                            percentClass="!text-[10px] md:!text-xs text-[--progress-text-color]"
                                            symbolsClass="!text-[10px] md:!text-xs -ml-[2px]"
                                        />
                                    </div>
                                    <div class="flex flex-col items-end">
                                        <div>
                                            <NuxtLink v-if="data.action_status == 3" :to="localePath('/deposit')" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('deposit') }}</NuxtLink>
                                            <NuxtLink v-else-if="data.action_status == 4" :to="localePath(`/${data.redirect}`)" class="mission-diary-redirect-btn btn alternative text-xs md:text-base uppercase !rounded-lg font-bold text-center !px-3">{{ $t('play_now') }}</NuxtLink>
                                        </div>
                                        <MissionProgressBar class="min-w-[120px]" v-if="Number(data.mission_progress[1]) > 0" :max="Number(data.mission_progress[1])" :value="Number(data.mission_progress[0])" :valueType="data.amount_type"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <template v-if="data.action_status == 2">
                <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-claimed absolute text-[110px] -bottom-9 -right-5 z-[2]"></Icon>
                <img v-else :src="$pub('/img/stickers/claimed.png')" :class="['jit99','magar33'].includes(config.public.MERCHANT)?'hidden':'block'" class="absolute min-w-[100px] md:min-w-[130px] -bottom-9 -right-5 z-[2]" />
            </template>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()

const props = defineProps({
    data: Object
})
const emit = defineEmits(['claim','playBtnSize'])
const claim = (d) => {
    emit('claim', d)
}

const progressPercent = ((value, max) => {
    if(value){
        return value / max * 100
    }
    return 0
})

const playBtnRef = ref()
const playBtnSize = ref(0);
const depositBtnRef = ref(0)
const getPlayBtnRef = computed(() => {
  return playBtnRef.value ? true : false;
});

watch(() => getPlayBtnRef.value, (isTrue) => {
    if (isTrue) {
        observerHandler();
    }
})

let resizeObserver = null
const observerHandler = (e) => {
    if (playBtnRef.value) {
        playBtnSize.value = playBtnRef.value.clientWidth;
        resizeObserver = new ResizeObserver((el) => {
            playBtnSize.value = el[0].target.clientWidth;
        });
        resizeObserver.observe(playBtnRef.value);
    }
}

onBeforeUnmount(() => {
    if (resizeObserver) {
        resizeObserver.disconnect();
    }
});

watch(playBtnSize, (newWidth) => {
    emit('playBtnSize', newWidth);
});

</script>

<style scoped>
.progress_margin_top {
    margin-top: 10px;
}
.progress_margin_top:first-child {
    margin-top: 0px;
}

.grayout {
    filter: brightness(0.8) grayscale(1);
}
</style>