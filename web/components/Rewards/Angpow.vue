<template>
	<div class="angpow-container">
        <template v-if="!mainStore.rewardsAngpowModal">
            <div class="angpow-sunset max-w-[330px] sm:max-w-[442px] mx-auto relative mb-5 sm:mb-8">
                <img draggable="false" class="sunset-image" src="~/assets/img/rewards/angpow/sunburst.png">
                <div class="max-w-[175px] sm:max-w-[275px] absolute bottom-3 left-1/2 -translate-x-1/2">
                    <img draggable="false" class="angpow-image" src="~/assets/img/rewards/angpow/angpow.png">
                </div>
            </div>
            <div v-if="mainStore.angpau_isFixed && mainStore.angpau_isStarted" class="angpow-timer flex flex-col justify-center">
                <div class="timer-title-view relative flex items-center justify-center mb-3">
                    <div class="timer-title relative text-sm font-medium">
                        {{ $t('angpow_ends_in') }}
                    </div>
                </div>
                <div class="timer-count rounded-full flex text-2xl min-w-[275px] py-1.5 max-w-max mx-auto font-bold gap-4 justify-center">
                    <div>{{days >= 0 ? days : '00'}}</div>
                    <div>:</div>
                    <div>{{hours >= 0 ? hours : '00'}}</div>
                    <div>:</div>
                    <div>{{minutes >= 0 ? minutes : '00'}}</div>
                    <div>:</div>
                    <div>{{seconds >= 0 ? seconds : '00'}}</div>
                </div>
                <div class="timer-text flex gap-12 justify-center pt-2">
                    <div class="text-xs font-bold">{{$t("day")}}</div>
                    <div class="text-xs font-bold">{{$t("hr")}}</div>
                    <div class="text-xs font-bold">{{$t("min")}}</div>
                    <div class="text-xs font-bold">{{$t("sec")}}</div>
                </div>
            </div>
			<button @click="tryYourLuck" v-if="!mainStore.angpau_isFixed || mainStore.angpau_isStarted" type="button" class="max-w-[275px] sm:max-w-[350px] flex mx-auto relative">
                <img draggable="false" src="~/assets/img/rewards/angpow/try-your-luck.png" />
                <div class="try-your-luck-text text-[25px] sm:text-3xl font-black absolute left-1/2 top-2.5 sm:top-[18px] -translate-x-1/2 w-full uppercase">{{ $t('try_your_luck') }}</div>
            </button>
			<button v-if="mainStore.angpau_isFixed && !mainStore.angpau_isStarted" type="button" class="max-w-[275px] sm:max-w-[350px] flex mx-auto relative cursor-default">
                <img draggable="false" src="~/assets/img/rewards/angpow/remind-me-in.png" />
				<div class="absolute left-1/2 top-3.5 sm:top-4 -translate-x-1/2 w-full">
					<div class="try-your-luck-text text-[14px] sm:text-[16px] leading-3 sm:leading-4 font-black uppercase">{{ $t('remind_me_in') }}</div>
					<div class="remind-me-in-timer rounded-full flex text-2xl sm:text-3xl font-black justify-center">
						<div v-if="days >= 0">{{days >= 0 ? days : '00'}}</div>
						<div>:</div>
						<div>{{hours >= 0 ? hours : '00'}}</div>
						<div>:</div>
						<div>{{minutes >= 0 ? minutes : '00'}}</div>
						<div>:</div>
						<div>{{seconds >= 0 ? seconds : '00'}}</div>
					</div>
				</div>
            </button>
            <div v-if="rank_list.length > 0" class="winner_box_card mt-3 sm:mt-6">
                <div class="winner_box layer-1 rounded-2xl">
                    <div class="layer-2 rounded-2xl">
                        <div class="layer-3 p-2 sm:p-3 rounded-2xl">
                            <div class="winner_box_list overflow-hidden relative">
                                <div class="ranking_container" :class="{'below': rank_list_loop.length < 9}" ref="rankingcontainer">
                                    <div v-for="(r, index) in rank_list_loop" :key="index" class="ranking_box py-1.5 px-4">
                                        <div class="winner-box-username-text">{{r.username}}</div>
										<div v-if="r.bonus_code == 'activitypoint'" class="winner-box-prize-text text-right">{{$fn(r.amount)}} {{$t("points")}}</div>
                                        <div v-else class="winner-box-prize-text text-right">{{$fn(r.amount)}} {{r.currency}}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </template>
        <template v-else>
            <div v-if="startGrap" @click="grapAngpow" class="angpow-rain-layout relative py-5 cursor-pointer">
				<div class="max-w-[200px] mx-auto absolute left-1/2 -translate-x-1/2 top-14">
					<img draggable="false" class="mx-auto mb-10" src="~/assets/img/rewards/angpow/countdown.png" />
					<img draggable="false" class="6" src="~/assets/img/rewards/angpow/angpow.png">
				</div>
            	<div class="grap-text w-full font-bold italic text-center fixed left-1/2 -translate-x-1/2 bottom-5">{{ $t('tab_anywhere_to_grab') }}</div>
			</div>
			<div v-else @click="claimAngpowHandle" class="angpow-rain-layout relative py-5 cursor-pointer">
				<div v-html="$t('end_in_number_sec', { number: grapSeconds })" class="seconds-text pt-16 w-full text-[21px] font-bold italic text-center" />
            	<div class="grap-text w-full font-bold italic text-center fixed left-1/2 -translate-x-1/2 bottom-5">{{ $t('tab_anywhere_to_grab') }}</div>
			 </div>
        </template>
        <FullScreenOverlay :show="claimAngPow">
            <div class="angpow-congratulations">
				<div class="relative text-center">
					<img class="" src="~/assets/img/rewards/angpow/congratulations.png">
					<div class="congratulations-text sm:text-xl font-bold absolute left-1/2 top-[22.5%] sm:top-8 -translate-x-1/2 w-full uppercase">{{ $t('congratulations') }}</div>
				</div>
                <div class="relative -mt-4">
                    <img class="max-w-[225px] sm:max-w-[300px] mx-auto" src="~/assets/img/rewards/angpow/angpow-collect.png">
                    <div class="absolute top-8 sm:top-10 left-1/2 -translate-x-1/2 text-center">
                        <div class="received-text text-sm sm:text-base">{{$t("you_have_received")}}</div>
                        <div class="font-bold claimed-text claimed-currency text-base sm:text-xl mt-2 sm:mt-3">{{ claimDesc }}</div>
                        <div class="font-black claimed-text claimed-amount-text text-2xl sm:text-[40px] sm:mt-2.5">{{ claimAmount }}</div>
                    </div>	
                    <div class="flex justify-center pt-5">
                        <button @click="closeAngpowRainModal(); claimAngPow = false" type="button" class="grid place-content-center border-2 w-6 sm:w-[30px] h-6 sm:h-[30px] rounded-full"><i class="icon-close grid text-[10px] sm:text-sm"></i></button>		
                    </div>	
                </div>
            </div>
        </FullScreenOverlay>
		<StatusModal :show="angpowStatusModal" @close="angpowStatusModal=false" :success="angpowStatus" :cta="$t('okay')">
			<div class="text-center">{{angpow_error}}</div>
		</StatusModal>
	</div>
</template>

<script setup>
import angpowCoinRain from '~/assets/js/angpowCoinRain';
const { t } = useI18n();
const config = useRuntimeConfig();
const localePath = useLocalePath()
const userStore = useUserStore()
const mainStore = useMainStore();
const dashboardStore = useDashboardStore();
const router = useRouter()
const ctaToastStore = useCtaToastStore();
const {$fn} = useNuxtApp()

onBeforeUnmount(() => {
    angpowCoinRain.destroy()
})

const claimAngPow = ref(false);
const rank_list = ref([]);
const rank_list_loop = ref([]);
const rank_loop_count = ref(2);
const rankingcontainer = ref();
const timeoutFunction = ref(null);
const timeoutRebuildArray = ref(null);

const loadRankList = (e) => {
	if (rank_list.value.length > 8) {
		if (window.innerWidth > 767) {
			if (rank_list.value.length % 2 != 0) {
				rank_list.value.push({});
			}
		}
        rebuildRankList();
    } else {
		rank_list_loop.value = rank_list.value;
    }
}

const rebuildRankList = (e) => {
	if (window.innerWidth < 768) {
		if (rank_loop_count.value == 1) {
			rank_list_loop.value.push(rank_list.value[rank_list.value.length - 1]);
			for (var i = 0; i < rank_list.value.length; i++) {
				if (i < 9) {
					rank_list_loop.value.push(rank_list.value[i]);
				}
			}
			rank_loop_count.value++;
		} else {
			var rebuildArray = [];
			for (var i = 0; i < rank_list.value.length; i++) {
				if (i >= (rank_loop_count.value - 2) && i <= (rank_loop_count.value + 7)) {
					rebuildArray.push(rank_list.value[i]);
				}
			}
			if (rank_loop_count.value + 7 >= rank_list.value.length) {
				var minusCount = (rank_loop_count.value + 8) - rank_list.value.length;
				for (var i = 0; i < minusCount; i++) {
					rebuildArray.push(rank_list.value[i]);
				}
			}
			if (rankingcontainer.value) {
				rankingcontainer.value.classList.add('move');
			}
			timeoutRebuildArray.value = setTimeout(() => {
				rank_list_loop.value = [];
				rank_list_loop.value = rebuildArray;
				if (rankingcontainer.value) {
					rankingcontainer.value.classList.remove('move');
				}
				if (rank_loop_count.value > rank_list.value.length) {
					rank_loop_count.value = 2;
				} else {
					rank_loop_count.value++;
				}
			}, 1000);
		}
	} else {
		if (rank_loop_count.value == 2) {
			rank_list_loop.value.push(rank_list.value[rank_list.value.length - 2]);
			rank_list_loop.value.push(rank_list.value[rank_list.value.length - 1]);
			for (var i = 0; i < rank_list.value.length; i++) {
				if (i < 10) {
					rank_list_loop.value.push(rank_list.value[i]);
				}
			}
			rank_loop_count.value = rank_loop_count.value + 2;
		} else {
			var rebuildArray = [];
			for (var i = 0; i < rank_list.value.length; i++) {
				if (rank_loop_count.value == 4) {
					if (i <= 11) {
						rebuildArray.push(rank_list.value[i]);
					}
				} else {
					if (i >= (rank_loop_count.value - 4) && i <= (rank_loop_count.value + 7)) {
						rebuildArray.push(rank_list.value[i]);
					}
				}
				
			}
			if (rank_loop_count.value + 7 >= rank_list.value.length) {
				var minusCount = (rank_loop_count.value + 8) - rank_list.value.length;
				for (var i = 0; i < minusCount; i++) {
					rebuildArray.push(rank_list.value[i]);
				}
			}
			if (rankingcontainer.value) {
				rankingcontainer.value.classList.add('move');
			}
			timeoutRebuildArray.value = setTimeout(() => {
				rank_list_loop.value = [];
				rank_list_loop.value = rebuildArray;
				if (rankingcontainer.value) {
					rankingcontainer.value.classList.remove('move');
				}
				if (rank_loop_count.value > rank_list.value.length) {
					rank_loop_count.value = 4;
				} else {
					rank_loop_count.value = rank_loop_count.value + 2;
				}
			}, 1000);
		}
	}

	timeoutFunction.value = setTimeout(() => {
		rebuildRankList();
	}, 2000);
}

const resizeHandler = () => {
	if (rankingcontainer.value) {
		rankingcontainer.value.classList.remove('move');
	}
	if (window.innerWidth < 768) {
		rank_loop_count.value = 1;
	} else {
		rank_loop_count.value = 2;
	}
}

const angpowData = ref(null);
const countDownFunction = ref(null);
const endDate = ref('');
const {$api, $toast} = useNuxtApp()
const getAngpowData = async () => {
    const res = await $api('angpow/get-angpow-display', {
		currency: defaultCurrency.value
	});
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
	angpowData.value = res.data;
	if(res.data.time_type == 'fix_time'){
		mainStore.angpau_isFixed = true;
		await mainStore.initAngpau(res.data.exlcude_day, res.data.fixed_start_end_time);

		var splitDateTime = mainStore.angpau_countdown.split(" ");
		var splitDate = splitDateTime[0].split("-");
		mainStore.angpau_countdown = `${splitDate[2]}-${splitDate[1]}-${splitDate[0]}T${splitDateTime[1]}`;

		dateCountdown(mainStore.angpau_countdown);
	}
	else {
		mainStore.angpau_isFixed = false;
		if (res.data.end_date) {
			if(res?.is_v3) {
				endDate.value = res.data.end_date
			}
			else {
				var splitDateTime = res.data.end_date.split(" ");
				var splitDate = splitDateTime[0].split("-");
				endDate.value = `${splitDate[2]}-${splitDate[1]}-${splitDate[0]}T${splitDateTime[1]}`;
			}
		}
		dateCountdown(endDate.value);
	}
	if (res.data.winner_list.length > 0) {
		rank_list.value = res.data.winner_list;
		var countNum = 1;
		for (let i = 0; i < rank_list.value.length; i++) {
			rank_list.value[i].number = countNum;
			countNum++
		}
		loadRankList();
	}
}

const days = ref("--");
const hours = ref("--");
const minutes = ref("--");
const seconds = ref("--");
const dateCountdown = (e) => {
	var total = Date.parse(e) - Date.parse(new Date());
	var secondsCalculation = Math.floor((total / 1000) % 60);
	var minutesCalculation = Math.floor((total / 1000 / 60) % 60);
	var hoursCalculation = Math.floor((total / (1000 * 60 * 60)) % 24);
	var daysCalculation = Math.floor(total / (1000 * 60 * 60 * 24));
	
	days.value = daysCalculation < 10 ? `0${daysCalculation}` : daysCalculation;
	hours.value = hoursCalculation < 10 ? `0${hoursCalculation}` : hoursCalculation;
	minutes.value = minutesCalculation < 10 ? `0${minutesCalculation}` : minutesCalculation;
	seconds.value = secondsCalculation < 10 ? `0${secondsCalculation}` : secondsCalculation;
	timeoutFunction.value = setTimeout(() => {
		dateCountdown(e);
	}, 1000);
}

const angpowStatusModal = ref(false);
const angpowStatus = ref(false);
const angpow_error = ref("");
const loading = ref(false);

const claimAngpowHandle = async (e) => {
	if (!loading.value && angpowData.value && angpowData.value.angpow_id) {
		loading.value = true;
		const res = await $api('angpow/get-angpow-detail', {
			id: angpowData.value.angpow_id
		});
		if (res.data && res.data.display_type && res.data.display_type == 1) {
			claimAngpowReward();
		} 
		else if (res.data && res.data.display_type && res.data.display_type == 99) {
			loading.value = false;
			angpowStatus.value = true;
			angpowStatusModal.value = true;
			angpow_error.value = res.msg;
			return
		} else {
			loading.value = false;
		}
	}
}
const claimDesc = ref("");
const claimAmount = ref("");

let angpowClaimAudio;
onMounted(() => {
	angpowClaimAudio = new Audio('/sounds/angpow-sound.mp3')
	angpowClaimAudio.load()
})

const claimAngpowReward = async(e) => {
	const res = await $api('angpow/angpow-claim', {
		id: angpowData.value.angpow_id
	});
	if (!res.status) {
		loading.value = false;
		$toast(res.status, res.msg)
		return
	}
	if(res.data.bonus_type == '2'){
		claimDesc.value = t("activity_points");
		claimAmount.value = res.data.bonus_amount;
	} else{
		claimDesc.value = res.data.currency;
		claimAmount.value = parseFloat(res.data.bonus_amount).toFixed(2);
	}
	loading.value = false;
	angpowClaimAudio.currentTime = 0
	angpowClaimAudio.play()
	claimAngPow.value = true;
}

onMounted( () => {
	window.addEventListener("resize", resizeHandler);
    rank_list_loop.value = [];
	if (window.innerWidth < 768) {
		rank_loop_count.value = 1;
	} else {
		rank_loop_count.value = 2;
	}
})

onBeforeUnmount(() => {
	window.removeEventListener("resize", resizeHandler);
	if (rankingcontainer.value) {
		rankingcontainer.value.classList.remove('move');
	}
    clearTimeout(timeoutFunction.value);
    clearTimeout(timeoutRebuildArray.value);
    clearTimeout(countDownFunction.value);
})

const tryYourLuck = async (e) => {
	if (userStore.loggedIn) {
		if (angpowData.value && angpowData.value.angpow_id) {
			const res = await $api('angpow/get-angpow-detail', {
				id: angpowData.value.angpow_id
			});
			if (!res.status) {
				if (res.data && res.data.label) {
					nextTick(()=> {
						ctaToastStore.showToast(res.data.label, res.data.type, res.data.value)
					})
					return
				} 
				angpowStatus.value = false;
				angpowStatusModal.value = true;
				angpow_error.value = res.msg;
				return
			}
			else {
				mainStore.rewardsAngpowModal = true;
			}
		}
	} else {
		mainStore.loginModal = true;
	}
}

const defaultCurrency = ref("");
const startGrap = ref(false)

watch(()=> mainStore.rewardsAngpowModal, ()=> {
	startGrap.value = true
	setTimeout(() => {
		if(mainStore.rewardsAngpowModal && startGrap.value) {
			startGrap.value = false
			startAngpowRain()
		}
	}, 5000);
});	

const grapAngpow = () => {
	startGrap.value = false
	startAngpowRain()
}

const startAngpowRain = () => {
	nextTick(() => {
		if(window?.angpowCoinRain != true) {
			angpowCoinRain.init({
				count: 10,
				angPowImageURL: [`${config.public.STATIC_ROOT}img/icons/quick_angpow.png`, `${config.public.STATIC_ROOT}img/icons/coin.png`],
				onClick() {
					claimAngpowHandle();
				}
			});
		}
	})
}

const grapSeconds = ref(30)
let intervalId = null

watch(startGrap, (newVal) => {
  if (newVal === false) {
    grapSeconds.value = 30

    intervalId = setInterval(() => {
      if (grapSeconds.value > 0) {
        grapSeconds.value--
      } else {
		closeAngpowRainModal()
        clearInterval(intervalId)
        intervalId = null
      }
    }, 1000)
  }
})

const closeAngpowRainModal = () => {
	angpowCoinRain.destroy()
	mainStore.rewardsAngpowModal = false	
}

watch(()=> !mainStore.rewardsAngpowModal, (notShow)=> {
	if(notShow) {
		angpowCoinRain.destroy()
	}
});	

onBeforeUnmount(() => {
  	if (intervalId) clearInterval(intervalId)
	if(!ctaToastStore.show) {
		mainStore.rewardsAngpowModal = false
	}
})

const stopWatching = watchEffect(() => {
	if(dashboardStore.data?.angpow) {
		if (dashboardStore.data.angpow.left_icon == "1" || dashboardStore.data.angpow.top_icon == "1") {
			defaultCurrency.value = dashboardStore.data.currency;
			nextTick(() => {
				getAngpowData();
			})
		} else {
			router.replace(localePath('/'))
		}
		stopWatching()
	}
}, {
    flush: 'post'
})
</script>

<style scoped>
.angpow-rain-layout {
	height: var(--window-height);
}

.congratulations-text {
	text-shadow: 0px 3px 4px #F4F413D3;
}

.grap-text, .seconds-text {
    color: #FFFACC;
}

.seconds-text {
    word-spacing: 3px;
}

.try-your-luck-text {
	color: #FFFCF2;
	text-shadow: 0px 3px 3px #964B0780;
}

.sunset-image {
  animation: sunset 15s linear infinite;
}

@keyframes sunset {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.angpow-image {
  animation: zoomShake 2s linear infinite;
}

@keyframes zoomShake {
  0% {
    transform: scale(1);
  }
  12.5% {
    transform: scale(1.2);
  }
  25% {
    transform: scale(1);
  }
  37.5% {
    transform: scale(1.2);
  }
  50% {
    transform: scale(1);
  }
  55% {
    transform: rotate(3deg);
  }
  60% {
    transform: rotate(-3deg);
  }
  65% {
    transform: rotate(3deg);
  }
  70% {
    transform: rotate(-3deg);
  }
  75% {
    transform: rotate(1deg);
  }
  80% {
    transform: rotate(-1deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

.timer-title-view::before,
.timer-title-view::after {
  content: '';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 1px;
  width: 17.5%;
  background: linear-gradient(to right, #FFDC9F00, #FFDC9F);
}

.timer-title-view::before {
  left: 19%;
}

.timer-title-view::after {
  right: 19%;
  background: linear-gradient(to left, #FFDC9F00, #FFDC9F);
}

.timer-title::before, .timer-title::after {
    content: '';
    width: 12px;
    height: 12px;
    position: absolute;
    top: 3px;
    background: url("~/assets/img/rewards/angpow/flower.png") no-repeat;
    background-size: 12px;
}

.timer-title::before {
    left: -20px;
}

.timer-title::after {
    right: -20px;
}

.angpow-timer .timer-count {
    background: #FCECDE;
    border: 1px solid #E5BB93;
    color: #D4200D;
}

.angpow-timer .timer-title, .angpow-timer .timer-text {
    color: #FFFACC;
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

.angpow-congratulations .received-text {
    color: #93001F;
}

.angpow-congratulations .claimed-text {
    color: #D4200D;
}

.angpow-congratulations button {
    border-color: #fff;
}

.angpow-congratulations .icon-close::before {
    color: #fff;
}

@media (max-width: 475px) {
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
}

@media (max-width: 375px) {
    .timer-title-view::before {
        left: 15%;
    }

    .timer-title-view::after {
        right: 15%;
    }
}
</style>