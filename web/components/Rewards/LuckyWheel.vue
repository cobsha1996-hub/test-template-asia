<template>
	<div class="lucky-spin-container" ref="luckySpinContainerRef">
        <div class="lucky_spin_container overflow-hidden">
            <div class="wheel_wrapper relative mx-auto max-w-[350px] sm:max-w-[475px]">
                <div class="wheel_wrapper_aspect_ratio"></div>
                <div class="wheel_wrapper_box">
                    <div class="wheel_wrapper_box_aspect_ratio"></div>
                    <div class="wheel_frame" :key="wheelRefreshKey">
                        <div v-if="luckyWheelPrizeList.length > 0" class="wheel_container" ref="wheelContainer">
                            <div v-for="(l, index) in luckyWheelPrizeList" :key="l.id" class="lucky_spin_box" :style="calculatePie(luckyWheelPrizeList.length, index)">
                                <div class="lucky_spin_box_triangle" :style="calculateTriangle(luckyWheelPrizeList.length)">
                                    <img draggable="false" v-if="l.wheel_display == '1' && l.wheel_image_path" class="lucky_prize_img" :src="l.wheel_image_path" alt="lucky_prize">
                                    <div class="wheel_product" :class="l.wheel_display == '1' && l.wheel_image_path ? 'isImage' : ''">{{l.prize}}</div>
                                    <div class="wheel_num">{{l.sequence}}</div>
                                </div>
                            </div>
                            <div v-for="(l, index) in luckyWheelPrizeList" :key="l.id" class="lucky_spin_divider" :style="calculateDevider(luckyWheelPrizeList.length, index)">
                                <div class="divider_box"></div>
                            </div>
                        </div>
                        <div v-else class="wheel_container_load">
                            <div v-for="(l, index) in 6" :key="l.id" class="lucky_spin_box" :style="calculatePie(6, index)">
                                <div class="lucky_spin_box_triangle">
                                    <div class="wheel_product skeleton h-[21px]"></div>
                                    <div class="wheel_num">{{l}}</div>
                                </div>
                            </div>
                            <div v-for="(l, index) in 6" :key="l.id" class="lucky_spin_divider" :style="calculateDevider(6, index)">
                                <div class="divider_box"></div>
                            </div>
                        </div>
                        <div class="w-full relative">
                            <img draggable="false" v-if="showFrame" src="~/assets/img/rewards/lucky-wheel/wheel-frame-1.png" />
                            <img draggable="false" v-if="!showFrame" src="~/assets/img/rewards/lucky-wheel/wheel-frame-2.png" />
                        </div>
                    </div>
                    <div class="coin_effect">
                        <div class="aspect_ratio_box"></div>
                        <img draggable="false" class="coin_1" src="~/assets/img/lucky/coin_1.png">
                        <img draggable="false" class="coin_2" src="~/assets/img/lucky/coin_2.png">
                        <img draggable="false" class="coin_3" src="~/assets/img/lucky/coin_3.png">
                        <img draggable="false" class="coin_4" src="~/assets/img/lucky/coin_4.png">
                        <img draggable="false" class="coin_5" src="~/assets/img/lucky/coin_5.png">
                        <img draggable="false" class="coin_6" src="~/assets/img/lucky/coin_6.png">
                    </div>
                    <div class="animation_effect w-full">
                        <img draggable="false" class="anime diamond w-[50px] sm:w-[70px] absolute left-0 sm:left-6 top-[70px]" src="~/assets/img/rewards/lucky-wheel/diamond.png">
                        <img draggable="false" class="anime coin1 w-[40px] sm:w-[50px] absolute left-8 sm:left-12 bottom-0 sm:bottom-5" src="~/assets/img/rewards/lucky-wheel/coin.png">
                        <img draggable="false" class="anime coin2 w-[30px] sm:w-[40px] absolute right-0 sm:-right-3 top-[36%]" src="~/assets/img/rewards/lucky-wheel/coin2.png">
                        <img draggable="false" class="anime gold w-[80px] sm:w-[110px] absolute -right-2 bottom-0" src="~/assets/img/rewards/lucky-wheel/gold.png">
                    </div>
                    <div class="wheel_count_frame">
                        <img draggable="false" src="~/assets/img/rewards/lucky-wheel/wheel_count_frame.png">
                        <div class="text">{{luckyWheelSpinCount}}<span class="pl-0.5">{{ $t("spins") }}</span></div>
                    </div>
                    <div class="start_button">
                        <button v-if="luckyWheelSpinCount > 1 && !rotating" type="button" @click="startGame" :disabled="rotating">
                            <img draggable="false" class="start_button_icon star" src="~/assets/img/rewards/lucky-wheel/start_button.png" />
                        </button>
                        <img draggable="false" v-else class="start_button_icon" src="~/assets/img/rewards/lucky-wheel/start_button_inactive.png">
                    </div>
                </div>
            </div>
            <button @click="startGame" :disabled="rotating" type="button" class="max-w-[275px] sm:max-w-[350px] overflow-hidden flex mx-auto relative">
                <img draggable="false" v-if="!rotating" src="~/assets/img/rewards/lucky-wheel/spin_now_open.png" />
                <img draggable="false" v-else src="~/assets/img/rewards/lucky-wheel/spin_now_close.png" />
                <div class="spin-now-text text-[25px] sm:text-3xl font-black absolute left-1/2 -translate-x-1/2 w-full uppercase" :class="!rotating ? 'top-2.5 sm:top-[18px]' : 'top-3.5 sm:top-6'">{{ $t('spin_now') }}</div>
            </button>
        </div>
        <div v-if="winner_list.length > 0" class="winner_box_card">
            <div class="winner_box layer-1 rounded-2xl">
                <div class="layer-2 rounded-2xl">
                    <div class="layer-3 p-2 sm:p-3 rounded-2xl">
                        <div class="winner_box_list overflow-hidden relative">
                            <div class="ranking_container" :class="{'below': winner_list_loop.length < 9}" ref="rankingcontainer">
                                <div v-for="(w, index) in winner_list_loop" :key="index" class="ranking_box py-1.5 px-4">
                                    <div class="winner-box-username-text">{{w.username}}</div>
                                    <div class="winner-box-prize-text text-right">{{w.prize}}&nbsp;{{w.prize_type == 'activity_point' ? $t('lucky_spin_points') : w.prize_type == 'actual_prize' ? '' : w.prize_type}}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="luckyWheelPrizeList.length > 0" class="lucky_wheel_List_card pt-5">
            <button type="button" @click="handleLuckyWheelList('prizeList')" class="lucky_wheel_List w-full py-2 text-center relative rounded-xl">
                <div class="flex gap-1.5  items-center justify-center">
                    <img draggable="false" class="w-[25px]" src="~/assets/img/rewards/lucky-wheel/coin.png" />
                    <div class="sm:text-lg mt-0.5">{{ $t('prize_list') }}</div>
                </div>
                <i class="arrow-down-icon icon-down absolute right-4 top-3.5 transform" :class="{ 'rotate-180' : luckyWheelList == 'prizeList' }"></i>
            </button>
            <div ref="prizeListRef" v-show="luckyWheelList === 'prizeList' || prizeListClass === 'closing'" :class="['lucky_wheel_List rounded-xl p-2 overflow-hidden transition-all duration-300 lucky-list', prizeListClass]">
                <div v-for="l in luckyWheelPrizeList" :key="l.id" class="relative flex items-center w-full overflow-hidden h-[45px] sm:h-[60px] px-[12px] mb-2 sm:mb-3 last:mb-0">
                    <img draggable="false" class="frame aspect-[8]" src="~/assets/img/rewards/lucky-wheel/frame.png" alt="lucky_frame">
                    <div class="w-[30px] sm:w-[40px] relative flex items-center justify-center font-black lucky-prize-container text-xl mr-3">
                        <img draggable="false" class="rank_icon" :src="`${config.public.STATIC_ROOT}img/lucky/rank_${l.sequence < 4 ? l.sequence : 4}.png`">
                        <div class="relative">{{l.sequence}}</div>
                    </div>
                    <img draggable="false" v-if="l.image_path" class="w-[30px] sm:w-[40px] mr-3 relative" :src="l.image_path">
                    <div class="font-medium text-sm sm:text-base lucky-prize-prize-text relative">{{l.prize}}</div>
                </div>
            </div>
        </div>
        <div v-if="termsAndConditions" class="lucky_wheel_List_card pt-5">
            <button type="button" @click="handleLuckyWheelList('termsAndConditions')" class="lucky_wheel_List w-full py-2 text-center relative rounded-xl">
                <div class="flex gap-3 items-center justify-center">
                    <img draggable="false" class="w-[25px]" src="~/assets/img/rewards/lucky-wheel/terms-conditions.png" />
                    <div class="sm:text-lg mt-0.5">{{ $t('terms_conditions') }}</div>
                </div>
                <i class="arrow-down-icon icon-down absolute right-4 top-3.5 transform" :class="{ 'rotate-180' : luckyWheelList == 'termsAndConditions' }"></i>
            </button>
            <div ref="termsAndConditionsRef" v-show="luckyWheelList === 'termsAndConditions' || termsClass === 'closing'" :class="['lucky_wheel_List rounded-xl p-2 overflow-hidden transition-all duration-300 lucky-list', termsClass]">
                <div class="html-content-wrapper" v-html="termsAndConditions"></div>
            </div>
        </div>
        <FullScreenOverlay :show="statusPop" :maxWidth="300">
            <div class="status_box" :class="`status_${status_type}`">
                <div v-if="status_type !== 6" class="status_label">
                    <img v-if="status_type == 5" src="~/assets/img/lucky/status_label_dark.png">
                    <img v-else src="~/assets/img/lucky/status_label.png">

                    <div class="text">
                        <span v-if="FRTicket8022 && (status_type == 5 || status_type == 0)">{{$t("apologize")}}</span>
                        <span v-else-if="status_type == 5 || status_type == 0">{{$t("sorry")}}</span>
                        <span v-else>{{$t("congratulations")}}</span>
                    </div>
                </div>
                <div class="status_face_box">
                    <img class="status_face" :src="`${config.public.STATIC_ROOT}img/lucky/status_face_${status_type}.png`">
                </div>
                <div v-if="status_type == 0" class="uppercase font-black text-base status-light-text text-center">{{wheel_msg}}</div>
                <div v-if="status_type > 0 && status_type < 5" class="text-xs status-white-text text-center">{{$t("you_have_won")}}</div>
                <div v-if="status_type == 1" class="uppercase font-black text-base status-light-text text-center">iPhone 14 pro max</div>
                <div v-if="status_type == 2" class="uppercase font-black text-base status-light-text text-center">10 Activity Points</div>
                <div v-if="status_type == 3" class="uppercase font-black text-base status-light-text text-center">10 Points</div>
                <div v-if="status_type == 4" class="uppercase font-black text-base status-light-text text-center">{{wheel_msg}}</div>
                <div v-if="status_type == 5" class="uppercase font-black text-base status-light-text text-center">{{wheel_msg}}</div>
                <div v-if="status_type == 6" >
                    <div class="font-black text-base status-white-text text-center">
                        {{wheel_msg}}
                    </div>
                    <div class="font-black text-base status-white-text text-center my-3">
                        {{wheel_msg2}}
                    </div>
                </div>
                <div v-if="status_type == 6">
                    <div>
                        <NuxtLink :to="localePath('/deposit')" @click="ctaToastStore.handleClose()" type="button" class="flex">
                            <div class="status_button">
                                <img class="absolute !w-[20px] -right-1 -top-2" src="~/assets/img/lucky/luckyspin_deposit.png" />
                                <img src="~/assets/img/lucky/status_button.png" />
                                <div class="text">{{$t("deposit")}}</div>
                            </div>
                        </NuxtLink>
                    </div>
                    <button @click="statusPop = false" type="button" class="status_button -top-2">
                        <div class="text">{{$t("close")}}</div>
                    </button>
                </div>
                <button v-else @click="statusPop = false" type="button" class="status_button">
                    <img src="~/assets/img/lucky/status_button.png">
                    <div class="text">{{$t("okay")}}</div>
                </button>
            </div>
        </FullScreenOverlay>
	</div>
</template>

<script setup>
    import { getText } from 'assets/js/cache';
    const { locale } = useI18n();
    const config = useRuntimeConfig();
    const localePath = useLocalePath()
    const userStore = useUserStore()
    const mainStore = useMainStore()
    const {$api, $toast} = useNuxtApp();

    const emit = defineEmits(['spinning'])

    let spinAudio;
    onMounted(() => {
        spinAudio = new Audio('/sounds/lucky-spin-sound.mp3')
        spinAudio.load()
    })

    const luckyWheelList = ref(null)
    const prizeListRef = ref(null)
    const termsAndConditionsRef = ref(null)
    const prizeListClass = ref('')
    const termsClass = ref('')

    const handleLuckyWheelList = async (val) => {
        const isClosing = luckyWheelList.value === val
        if (isClosing) {
            if (val === 'prizeList') {
                prizeListClass.value = 'closing'
            } else {
                termsClass.value = 'closing'
            }
            setTimeout(() => {
                luckyWheelList.value = null
                prizeListClass.value = ''
                termsClass.value = ''
            }, 500)
            return
        }

        luckyWheelList.value = val

        await nextTick()

        const el = val === 'prizeList' ? prizeListRef.value : termsAndConditionsRef.value
        const height = el?.scrollHeight || 0
        el?.style.setProperty('--max-height', `${height}px`)
        setTimeout(() => {
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 500);

        if (val === 'prizeList') {
            prizeListClass.value = 'opening'
            termsClass.value = ''
        } else {
            termsClass.value = 'opening'
            prizeListClass.value = ''
        }
    }

    const luckyWheelPrizeList = ref([]);
    const wheel_data = ref(null);
    const winner_list = ref([]);
    const winner_list_loop = ref([]);
    const luckyWheelSpinCount = ref(0);
    const luckyWheelSpinPoints = ref(0);
    const event_id = ref("");
    const winner_list_display_count = ref(3);
    const FRTicket8022 = !['production'].includes(config.public.ENV) && ['changwin9'].includes(config.public.MERCHANT)
    const getLuckyWheel = async () => {
        const res = await $api('lucky-wheel/get-lucky-wheel', {});
        if (!res.status) {
            $toast(false, res.msg)
            return
        }
        luckyWheelPrizeList.value = res.data.prize;
        if (res.data.prize.length > 0) {
            event_id.value = res.data.prize[0].event_id;
        }
        wheel_data.value = res.data;
        if (res.data.ticket) {
            luckyWheelSpinCount.value = res.data.ticket;
            luckyWheelSpinPoints.value = res.data.activity_point;
        }
        
        if (res.data.winning_list.length > 0) {
            winner_list.value = res.data.winning_list; 
            winner_list_loop.value = [];
            winner_loop_count.value = 1;

            if (winner_list.value.length > winner_list_display_count.value) {
                rebuildRankList();
            } else {
                winner_list_loop.value = winner_list.value;
            }
        }

    }

    const winner_loop_count = ref(1);
    const rankingcontainer = ref();
    const timeoutFunction = ref(null);
    const timeoutRebuildArray = ref(null);
    const rebuildRankList = (e) => {
        if (winner_loop_count.value == 1) {
            if (winner_list.value.length <= winner_list_display_count.value) {
                return;
            }
            winner_list_loop.value.push(winner_list.value[winner_list.value.length - 1]);
            for (var i = 0; i < winner_list.value.length; i++) {
                if (i < (winner_list_display_count.value + 1)) {
                    winner_list_loop.value.push(winner_list.value[i]);
                }
            }
            winner_loop_count.value++;
        } else {
            var rebuildArray = [];
            for (var i = 0; i < winner_list.value.length; i++) {
                if (i >= (winner_loop_count.value - 2) && i <= (winner_loop_count.value + (winner_list_display_count.value - 1))) {
                    rebuildArray.push(winner_list.value[i]);
                }
            }
            if (winner_loop_count.value + (winner_list_display_count.value - 1) >= winner_list.value.length) {
                var minusCount = (winner_loop_count.value + winner_list_display_count.value) - winner_list.value.length;
                for (var i = 0; i < minusCount; i++) {
                    rebuildArray.push(winner_list.value[i]);
                }
            }
            rankingcontainer.value.classList.add('move');
            timeoutRebuildArray.value = setTimeout(() => {
                winner_list_loop.value = [];
                winner_list_loop.value = rebuildArray;
                rankingcontainer.value.classList.remove('move');
                if (winner_loop_count.value > winner_list.value.length) {
                    winner_loop_count.value = 2;
                } else {
                    winner_loop_count.value++;
                }
            }, 1000);
        }
        timeoutFunction.value = setTimeout(() => {
            rebuildRankList();
        }, 2000);
    }

    const bannerLoaded = ref(false);
    const banners = ref([]);
    const getLuckyWheelBanner = async () => {
        bannerLoaded.value = false;
        const res = await $api('lucky-wheel/get-lucky-wheel-banner', {});
        if (!res.status) {
            $toast(false, res.msg)
            return
        }
        bannerLoaded.value = true;
        banners.value = res.data;
        if (res.data.length > 0) {
            winner_list_display_count.value = 7;
        }
        winner_loop_count.value = 1;
    }

    onMounted(() => {
        getLuckyWheelBanner();
        getLuckyWheel();
    })

    onBeforeUnmount(() => {
        clearTimeout(timeoutFunction.value);
        clearTimeout(timeoutRebuildArray.value);
    })

    watch(() => userStore.loggedIn, (isTrue) => {
        if(isTrue) {
            getLuckyWheelBanner();
            getLuckyWheel();
        }
    })

    const calculatePie = (e, index) => {
        return {
            transform: `translate(-50%, -50%) rotate(${(360 / e) * index}deg)`,
            width: `calc(${(360 / e)}% - 25px)`
        }
    }

    const calculateTriangle = (e) => {
        if (e < 3) {
            return {
                'clip-path': `unset`,
            }
        } else {
            return {
                'clip-path': `polygon(50% 100%, 100% ${((360/e)+ 6)/10}%, 100% 0, 0 0, 0 ${((360/e)+ 6)/10}%)`,
            }
        }
    }

    const calculateDevider = (e, index) => {
        return {
            transform: `translate(-50%, -50%) rotate(${(360 / e) * index + ((360/e) / 2)}deg)`,
        }
    }

    const statusPop = ref(false);
    const status_type = ref(1);
    const wheel_msg = ref("");
    const wheel_msg2 = ref("");


    const ctaToastStore = useCtaToastStore();
    const wheelContainer = ref();
    const rotating = ref(false);
    const wheelRefreshKey = ref(1);
    const luckySpinContainerRef = ref(null);
    const startGame = async (e) => {
        if(userStore.loggedIn) {
            if (!rotating.value) {
                if(luckyWheelSpinCount.value > 1) {
                    luckySpinContainerRef.value.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    })
                    spinAudio.currentTime = 0
                    spinAudio.play()
                }
                rotating.value = true;
                emit('spinning', true)
                const res = await $api('lucky-wheel/play-lucky-wheel', {
                    currency: userStore.data.currency,
                    member_group: userStore.data.member_group,
                    username: userStore.data.username,
                    id: event_id.value,
                });
                if (!res.status) {
                    if (res.data && res.data.label) {
                        if(res.data.modal_type == 'Per Transaction'){
                            ctaToastStore.showToast(res.data.label, res.data.value_deposit, res.data.value_transaction)
                        }else if(res.data.modal_type == 'Insufficient Ticket'){
                            wheel_msg.value = res.data.label;
                            wheel_msg2.value = res.data.value;
                            status_type.value = 6;
                            statusPop.value = true;
                            rotating.value = false;
                        }else {
                            ctaToastStore.showToast(res.data.label, res.data.type, res.data.value)
                        }
                        rotating.value = false;
                        return
                    } 

                    wheel_msg.value = res.msg;
                    status_type.value = 5;
                    statusPop.value = true;
                    rotating.value = false;
                    return
                }
                if (res.data.draw_point) {
                    luckyWheelSpinPoints.value = luckyWheelSpinPoints.value - Number(res.data.draw_point);
                }
                luckyWheelSpinCount.value--;
                var prize = res.data.sequence;
                var eachItemDeg = 360 / luckyWheelPrizeList.value.length;
                var selectedPrize = ((prize - 1)*eachItemDeg);
                wheelContainer.value.style.transform = `translate(-50%, -50%) rotate(${3600 - selectedPrize}deg)`;

                setTimeout(() => {
                    wheelRefreshKey.value++
                    rotating.value = false;
                    emit('spinning', false)
                    wheel_msg.value = res.data.prize;
                    if (res.data.win_lose == 'lose') {
                        status_type.value = 0;
                    } else {
                        status_type.value = 4;
                    }
                    statusPop.value = true;

                    clearTimeout(timeoutFunction.value);
                    clearTimeout(timeoutRebuildArray.value);
                    winner_list.value = [];
                    getLuckyWheel();
                }, 6000);
            }
        }
        else {
            mainStore.loginModal = true
        }
    }

    const termsAndConditions = ref('')
    onMounted(async () => {
        try {
            const res = await getText(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'development' ? 'staging' : config.public.ENV}/${locale.value}/lucky_wheel_tnc.html`, `lucky_wheel_tnc_${locale.value}`);
            if (res.status) {
                termsAndConditions.value = res.data
            }
        }
        catch(err) {
            console.log(err)
        }
    })

    const showFrame = ref(true)
    let intervalId = null

    onMounted(() => {
        intervalId = setInterval(() => {
            showFrame.value = !showFrame.value
        }, 500)
    })

    onBeforeUnmount(() => {
        clearInterval(intervalId)
    })
</script>

<style scoped>
.lucky-spin-container {
	overflow: auto;
    display: flex;
    flex-direction: column;
}

.spin-now-text {
    text-shadow: 0px 3px 3px #964B0780;
}

.arrow-down-icon {
    transition: transform 1s ease;
}

.lucky-list {
  max-height: 0;
  transition: max-height 0.5s ease;
}

.lucky-list.opening {
  max-height: var(--max-height);
}

.lucky-list.closing {
  max-height: 0 !important;
}

.animation_effect .diamond {
    animation: diamond 3s ease-in-out infinite;
}

@keyframes diamond {
    0% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-10px);
    }

    100% {
        transform: translateY(0);
    }
}

.animation_effect .coin1 {
    animation: coin-1 3s ease-in-out infinite;
}

@keyframes coin-1 {
    0% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-20px);
    }

    100% {
        transform: translateY(0);
    }
}

.animation_effect .coin2 {
    animation: coin-2 3s ease-in-out infinite;
}

@keyframes coin-2 {
    0% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-20px);
    }

    100% {
        transform: translateY(0);
    }
}

.start_button_icon.star {
    animation: star 1s infinite ease-in-out 
}

@keyframes star {
  from { transform: scale(0.9); }
  to { transform: scale(1.1); }
}

.frame {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.rank_icon {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.wheel_wrapper .wheel_wrapper_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.wheel_wrapper_box {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.wheel_frame {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    overflow: hidden;
}

.wheel_container {
    width: 85%;
    height: 85%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    background: rgb(255,255,255);
    background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,212,0,1) 100%);
    border-radius: 100%;
    overflow: hidden;
    transition: all 5s;
    transition-timing-function: cubic-bezier(.13,.85,.4,1);
}

.wheel_container_load {
    width: 85%;
    height: 85%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    background: rgb(255,255,255);
    background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,212,0,1) 100%);
    border-radius: 100%;
    overflow: hidden;
}

.wheel_product {
    font-weight: 700;
    font-size: 70%;
    width: 50%;
    text-align: center;
    position: absolute;
    color: #FFF4C6;
    top: 25%;
    left: 50%;
    transform: translateX(-50%);
}

.wheel_product.isImage {
    top: 41%;
}

.wheel_num {
    font-weight: 900;
    font-size: 35px;
    color: #fff;
    text-shadow: -2px -2px 0 #9A6621, 2px -2px 0 #9A6621, -2px 2px 0 #9A6621, 2px 2px 0 #9A6621;
    position: absolute;
    bottom: 8%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 35px;
}
.img-spin-word {
    width: 26px;
    margin-bottom: 4rem;
}

.coin_effect {
    width: 100%;
    position: relative;
}

.coin_effect .aspect_ratio_box {
    width: 100%;
    padding-top: 100%;
}

.coin_1 {
    position: absolute;
    animation: coin1 4s infinite ease-in-out;
    width: 10%;
    top: 5%;
    left: 10%;
}

@keyframes coin1 {
    0% {
        width: 0%;
        top: 30%;
        left: 35%;
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    80% {
        opacity: 0;
    }
    100% {
        width: 10%;
        top: 5%;
        left: 10%;
        opacity: 0;
    }
}

.coin_2 {
    position: absolute;
    animation: coin2 3s infinite ease-in-out;
    width: 15%;
    top: 26%;
    left: 0%;
}

@keyframes coin2 {
    0% {
        width: 0%;
        top: 40%;
        left: 30%;
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    80% {
        opacity: 0;
    }
    100% {
        width: 15%;
        top: 26%;
        left: 0%;
        opacity: 0;
    }
}

.coin_3 {
    position: absolute;
    animation: coin3 5s infinite linear;
    width: 35%;
    top: 60%;
    left: 5%;
}

@keyframes coin3 {
    0% {
        width: 0%;
        top: 65%;
        left: 40%;
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    80% {
        opacity: 0;
    }
    100% {
        width: 35%;
        top: 60%;
        left: 5%;
        opacity: 0;
    }
}

.coin_4 {
    position: absolute;
    animation: coin4 3s infinite linear;
    width: 20%;
    top: 15%;
    right: 0%;
}

@keyframes coin4 {
    0% {
        width: 0%;
        top: 40%;
        right: 35%;
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    80% {
        opacity: 0;
    }
    100% {
        width: 20%;
        top: 15%;
        right: 0%;
        opacity: 0;
    }
}

.coin_5 {
    position: absolute;
    animation: coin5 4s infinite linear;
    width: 15%;
    top: 50%;
    right: 0%;
}

@keyframes coin5 {
    0% {
        width: 0%;
        top: 50%;
        right: 35%;
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    80% {
        opacity: 0;
    }
    100% {
        width: 15%;
        top: 50%;
        right: 0%;
        opacity: 0;
    }
}

.coin_6 {
    position: absolute;
    animation: coin6 3s infinite linear;
    width: 15%;
    top: 75%;
    right: 15%;
}

@keyframes coin6 {
    0% {
        width: 0%;
        top: 60%;
        right: 40%;
        opacity: 0;
    }
    60% {
        opacity: 1;
    }
    80% {
        opacity: 0;
    }
    100% {
        width: 15%;
        top: 75%;
        right: 15%;
        opacity: 0;
    }
}

.wheel_count_frame {
    width: 25%;
    position: absolute;
    top: 5%;
    right: 0%;
}

.wheel_count_frame img {
    width: 100%;
}

.wheel_count_frame .text {
    font-weight: 700;
    font-style: italic;
    font-size: 20px;
    color: #FF3B15;
    text-shadow: 0px 0px 5px #F3C519;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    text-align: center;
    white-space: nowrap;
}

.wheel_count_frame .text span {
    font-size: 11px;
}

.start_button {
    width: 15%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.start_button_icon {
    width: 100%;
    height: 100%;
    position: relative;
}

.winner_box.layer-1 {
    background: linear-gradient(180deg, #F0AF0C, #AA5500);
    border: 1px solid #FFB700;
}

.winner_box .layer-2 {
    border-width: 5px;
    border-color: #ffefad;
    border-style: dotted;
    color: #ffefe6;
}

.winner_box .layer-3 {
    background: linear-gradient(180deg, #373123, #251F15);
}

.winner_box_list {
    height: 108px;
}

.ranking_container {
    width: 100%;
    position: absolute;
    left: 0;
    bottom: -36px;
    transform: translateY(0);
}

.ranking_container.below {
    bottom: unset;
    top: 0;
}

.ranking_container.move {
    transition: all 0.5s;
    transform: translateY(-36px);
}

.ranking_box {
    width: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
}

.ranking_box:nth-child(odd) {
    background-color: #382204;
}

.ranking_box:nth-child(even) {
    background-color: #443313;
}

.lucky_wheel_List {
    background: linear-gradient(180deg, #373123, #251F15);
    border: 1px solid #C7B587;
}

.lucky_wheel_List .icon-down::before {
    color: #FAFAFA;
}

.status_box {
    border: 1px solid #F781D9;
    background-color: #1F022F;
    border-radius: 10px;
    padding: 15px;
    position: relative;
}

.status_box.status_5 {
    border: 1px solid #F4F4F4;
    background-color: #000000;

}

.status_label {
    width: 100%;
    top: -30px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
}

.status_label img {
    width: 100%;
}

.status_label .text {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    font-weight: 700;
    color: #fff;
    font-size: 14px;
    text-shadow: 0px 0px 10px #F781D9;
}

.status_face_box {
    width: 200px;
    height: 150px;
    overflow: hidden;
    margin: 0 auto;
    position: relative;
}

.status_face {
    width: 200px;
    max-height: unset;
    max-width: unset;
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.status_button {
    position: relative;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 10px;
}
.status_button img {
    width: 70px;
}

.status_button .text {
    font-weight: 700;
    font-size: 9px;
    color: #fff;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
}

.lucky_spin_box {
    padding-top: 100%;
    position: absolute;
    background-color: transparent;
    overflow: hidden;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.lucky_spin_box_triangle {
    clip-path: polygon(50% 100%, 100% 9%, 100% 0, 0 0, 0 9%);
    width: 100%;
    height: 50%;
    position: absolute;
    top: 0%;
    left: 50%;
    transform: translateX(-50%);
    background-color: #fff;
}

.lucky_spin_box:nth-child(odd) .lucky_spin_box_triangle {
    background: linear-gradient(180deg, #411C4B, #7328A5);

}
.lucky_spin_box:nth-child(even) .lucky_spin_box_triangle {
    background: linear-gradient(180deg, #522B84, #B53CF5);
}

.lucky_spin_divider {
    width: 5px;
    height: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    overflow: hidden
}

.divider_box {
    width: 100%;
    height: 50%;
    background: #EBAB2E;
    background: linear-gradient(0deg, #F0BE5C, #FFFF00, #EBAB42, #FFFFFF, #EBAB2E);
    position: absolute;
    top: 0;
    left: 0;
}

.lucky_prize_img {
    width: 25%;
    position: absolute;
    top: 30px;
    left: 50%;
    transform: translateX(-50%);
}

@media (max-width: 1400px) {
    .wheel_num {
        margin-bottom: 25px;
    }
}

@media (max-width: 850px) {
    .wheel_wrapper_box {
        margin-top: 0;
    }
    .product-name {
        width: 70px;
        font-size: 10px;
    }
    .wheel_num {
        font-size: 40px;
        text-shadow: -1px -1px 0 #9A6621, 1px -1px 0 #9A6621, -1px 1px 0 #9A6621, 1px 1px 0 #9A6621;
    }
    .wheel_wrapper {
        width: 100%;
    }
    .wheel_wrapper .wheel_wrapper_aspect_ratio {
        width: 100%;
        padding-top: 100%;
    }
    .wheel_wrapper_box {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100%;
        transform: translate(-50%, -50%);
    }
    .wheel_wrapper_box .wheel_wrapper_box_aspect_ratio {
        width: 100%;
        padding-top: 100%;
    }
    .coin_effect {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
    }
}

@media (max-width: 639px) {
    .wheel_wrapper {
        overflow: unset;
    }
    .wheel_product {
        font-size: 2vw;
    }
    .wheel_num {
        font-size: 5vw;
        margin-bottom: 20%;
    }
    .wheel_count_frame {
        width: 30%;
        top: 10px;
        right: 10px;
    }
    .wheel_count_frame .text {
        font-size: 14px;
    }
    .wheel_num {
        margin-bottom: 20px;
    }
}

@media (max-width: 450px) {
    .winner_box_list {
        height: 90px;
    }
    .ranking_box {
        font-size: 12px;
    }
    .ranking_container {
        bottom: -30px;
    }
    .ranking_container.move {
        transform: translateY(-30px);
    }
    .lucky_prize_img {
        width: 20%;
        top: 20px;
    }
    .wheel_product.isImage {
        top: 50px;
    }
}
</style>