<template>
	<div v-if="allowAccess" class="angpow-container">
		<div class="w-full flex items-center h-auto md:h-[90px] angpow-header px-0 md:px-5" :class="isMobile ? 'sticky top-[0px] z-50' : 'relative z-10'">
			<div class="container header_container">
				<div v-if="Champ191Prod && isMobile" class="w-full sticky top-0 left-0 z-50 min-h-[55px] uppercase text-lg flex items-center justify-center angpow-topbar-container" :class="{ 'mobile': isMobile }">
        		    <button @click="goBack()" class="header_back_btn btn-size-32">
        		        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
        		            <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
        		        </svg>
        		    </button>
					{{$t("angpow")}}
        		</div>
				
				<MobileQuickNav v-else-if="[1].includes(config.public?.TMPL_TYPE) && isMobile" :title="''" @back="backHandler" class="!py-0">
					<template #logo >
						<div class="flex items-center justify-center logo-wrapper h-[50px]" :class="{ 'mobile': isMobile }">
							<NuxtLink :to="localePath('/')" class="header_logo relative">
								<div class="angpow_logo_img"></div>
							</NuxtLink>
						</div>
					</template>
				</MobileQuickNav>

				<div v-else class="flex items-center justify-center logo-wrapper h-[50px]" :class="{ 'mobile': isMobile }">
					<NuxtLink :to="localePath('/')" class="header_logo relative">
						<div class="angpow_logo_img"></div>
                	</NuxtLink>
				</div>
				<div v-if="!userStore.loggedIn" class="angpow-nav-bar flex relative items-center justify-between md:justify-center h-[40px] md:h-auto">
					<NuxtLink :to="localePath('/')" class="angpow-header-text text-xs md:text-lg w-1/4 md:w-auto text-center">{{$t("home")}}</NuxtLink>
					<div class="hidden md:block w-[1px] h-[20px] md:h-[30px] mx-[10px] md:mx-[20px] angpow-header-pipe"></div>
					<button @click="mainStore.loginModal = true" type="button" class="angpow-header-text text-xs md:text-lg w-1/4 md:w-auto text-center">{{$t("deposit")}}</button>
					<div class="hidden md:block w-[1px] h-[20px] md:h-[30px] mx-[10px] md:mx-[20px] angpow-header-pipe"></div>
					<button @click="mainStore.regModal = true" type="button" v-track="'reg_btn_8'" class="angpow-header-text text-xs md:text-lg w-1/4 md:w-auto text-center">{{$t("register")}}</button>
					<button @click="mainStore.loginModal = true" type="button" class="angpow-header-btn !hidden md:!flex">
						{{$t("record")}}
					</button>
					<button @click="mainStore.loginModal = true" type="button" class="angpow-header-btn mobile block md:hidden">
						{{$t("record")}}
					</button>
				</div>
				<div v-if="userStore.loggedIn" class="angpow-nav-bar flex relative items-center justify-between md:justify-center h-[40px] md:h-auto" :class="userStore.loggedIn ? 'loggedIn' : ''">
					<NuxtLink :to="localePath('/')" class="angpow-header-text text-xs md:text-lg w-1/3 md:w-auto text-center">{{$t("home")}}</NuxtLink>
					<div class="hidden md:block w-[1px] h-[20px] md:h-[30px] mx-[10px] md:mx-[20px] angpow-header-pipe"></div>
					<NuxtLink :to="localePath('/deposit')" class="angpow-header-text text-xs md:text-lg w-1/3 md:w-auto text-center" v-track="'deposit_btn_22'">{{$t("deposit")}}</NuxtLink>
					<NuxtLink :to="localePath('/statement/deposit')" class="angpow-header-btn !hidden md:!flex">
						{{$t("record")}}
					</NuxtLink>
					<NuxtLink :to="localePath('/statement/deposit')" class="angpow-header-btn mobile block md:hidden">
						{{$t("record")}}
					</NuxtLink>
				</div>
			</div>
		</div>
		<div class="container mobile_no_padding">
			<div class="angpow_container">
				<div class="relative">
					<img class="angpow_top" src="~/assets/img/angpow/angpow_top.png">
					<div class="angpow_timer_box" :class="!mainStore.angpau_isFixed ? 'no_timer' :''">
						<div class="text_1" v-if="!mainStore.angpau_isFixed">{{$t("come_and_try_your_luck")}}</div>
						<div class="text_1" v-else-if="mainStore.angpau_isStarted">{{$t("angpow_ends_in")}}</div>
						<div class="text_1" v-else>{{$t("angpow_starts_in")}}</div>
						<div v-if="mainStore.angpau_isFixed" class="mt-[5px] md:mt-[10px] p-[10px] md:p-[20px] border-[1px] rounded-[10px] font-black text-base md:text-[30px] text-center flex items-center justify-center angpow-timer-container">
							<div class="relative">
								{{days >= 0 ? days : 0}}
								<div class="timer_text">{{$t("day")}}</div>
							</div>
							<div class="mx-[5px]">:</div>
							<div class="relative">
								{{hours >= 0 ? hours : 0}}
								<div class="timer_text">{{$t("hr")}}</div>
							</div>
							<div class="mx-[5px]">:</div>
							<div class="relative">
								{{minutes >= 0 ? minutes : 0}}
								<div class="timer_text">{{$t("min")}}</div>
							</div>
							<div class="mx-[5px]">:</div>
							<div class="relative">
								{{seconds >= 0 ? seconds : 0}}
								<div class="timer_text">{{$t("sec")}}</div>
							</div>
						</div>
					</div>
				</div>
				<button v-if="!mainStore.angpau_isFixed || mainStore.angpau_isStarted" @click="claimAngpowHandle" class="get_it_button" type="button">{{$t("get_it_now")}}</button>
				<div class="mx-[15px] md:mx-[100px] xl:mx-[250px] pb-[50px] md:pb-0">
					<div v-if="rank_list.length > 0" class="relative flex items-center mt-[30px] justify-center">
						<div class="angpow_title_line"></div>
						<div class="angpow_title_box">
							<div class="angpow_title_square mr-3"></div>
							<div class="angpow_title">{{$t("list_of_winners")}}</div>
							<div class="angpow_title_square ml-3"></div>
						</div>
					</div>
					
					<div v-if="rank_list.length > 0" class="getRedBag__wrap">
						<div class="getRedBag__box">
							<div class="getRedBag__box__list">
								<div class="getRedBag__box__list__box">
									<div class="overflow-hidden h-[400px] md:h-[200px] relative red">
										<div class="ranking_container grid grid-cols-1 md:grid-cols-2 px-[15px]" ref="rankingcontainer" :class="rank_list_loop.length < 9 ? '!bottom-[unset]' : ''">
											<div v-for="(i, index) in rank_list_loop" :key="index" class="flex items-center h-[50px]" :class="rank_list_loop.length < 6 ? 'below' : ''">
												<div class="w-[30px] h-[20px] flex items-center justify-center text-sm rounded-[50px] mr-2 angpow-ranking-number-text" v-if="i.number">{{i.number}}</div>
												<div v-if="i.bonus_code" class="angpow_ranking_font_size">
													<div v-if="i.bonus_code == 'activitypoint'" class="font-black">{{i.username}} {{$t("received")}} {{$fn(i.amount)}} {{$t("points")}}</div>
													<div v-else class="font-black">{{i.username}} {{$t("received")}} {{$fn(i.amount)}} {{i.currency}}</div>
													<div class="font-bold">{{$UTCdateFormat(i.completed_at)}}</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div class="getRedBag__box__ULT"></div>
							<div class="getRedBag__box__URT"></div>
							<div class="getRedBag__box__DLT"></div>
							<div class="getRedBag__box__DRT"></div>
						</div>
						<div class="getRedBag__wrap__ULT"></div>
						<div class="getRedBag__wrap__URT"></div>
						<div class="getRedBag__wrap__DLT"></div>
						<div class="getRedBag__wrap__DRT"></div>
					</div>



					<div class="relative flex items-center mt-[30px] justify-center">
						<div class="angpow_title_line"></div>
						<div class="angpow_title_box">
							<div class="angpow_title_square mr-3"></div>
							<div class="angpow_title">{{$t("terms_and_conditions")}}</div>
							<div class="angpow_title_square ml-3"></div>
						</div>
					</div>
					<div v-html="text" class="html-content-wrapper pt-[20px] angpow-html-content-wrapper"></div>
					<div v-if="userStore.loggedIn" class="relative mt-[100px] mb-[100px]">
						<div class="relative flex items-center mt-[30px] justify-center">
							<div class="angpow_title_line"></div>
							<div class="angpow_title_box">
								<div class="angpow_title_square mr-3"></div>
								<div class="angpow_title">{{$t("reward_history")}}</div>
								<div class="angpow_title_square ml-3"></div>
							</div>
						</div>
						<div class="w-[100px] angpow-reward-month-list-container">
							<Select :options="rewardMonthList" v-model="reward_month" selectClass="!rounded-none" @change="filterMonth"/>
						</div>
						<div class="mx-auto overflow-auto red light-scrollbar mt-[20px] relative">
							<table class="angpow_table">
								<thead>
									<tr>
										<th>{{$t("date")}}</th>
										<th>{{$t("reward")}}</th>
									</tr>
								</thead>
								<tbody v-if="rewardList.length > 0">
									<tr v-for="(r, index) in rewardList" :key="index">
										<td>{{r.created_at}}</td>
										<td>{{getRewardAmount(r) }}</td>
									</tr>
								</tbody>
								<tbody v-else>
									<tr>
										<td colspan="100" class="text-center">{{ $t('no_record') }}</td>
									</tr>
								</tbody>
							</table>
							<div v-if="!loadedReward" class="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.4)] flex items-center justify-center"><Spinner></Spinner></div>
						</div>
					</div>

					<div class="hidden md:flex items-center justify-end">
						<img @click="claimAngpowHandle" class="h-[80px] md:h-[140px] cursor-pointer" src="~/assets/img/angpow/angpow_img.png">
					</div>
				</div>
				<div class="hidden md:block text-sm md:text-base text-center py-[5px] mt-0 md:mt-[-30px] angpow-footer-copyright-container">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
			</div>
		</div>

		<FullScreenOverlay :show="claimAngPow">
			<div v-show="claimStep == 1">
				<div class="relative">
					<img class="w-[300px] md:w-[500px]" src="~/assets/img/angpow/claim_1.png">
					<div class="gratz_text">{{$t("congratulations")}}</div>
				</div>
				<div class="relative">
					<img class="w-[200px] md:w-[320px] mx-auto" src="~/assets/img/angpow/claim_2.png">
					<div class="claim_content">
						<div class="font-bold received-text text-xs md:text-lg">{{$t("you_have_received")}}</div>
						<div class="font-bold claimed-desc-text text-md md:text-lg mt-[5px] md:mt-[20px]">{{claimDesc}}</div>
						<div class="font-black claimed-amount-text text-xl md:text-[40px] mt-[5px] md:mt-[10px]">{{claimAmount}}</div>
					</div>
					<button @click="claimStep = 2" type="button" class="claim_button">{{$t("okay")}}</button>
				</div>
			</div>
			<div class="relative" v-show="claimStep == 2">
				<div class="relative w-[300px] mx-auto">
					<Lottie v-if="claimStep == 2" class="!w-[250px] md:!w-[300px]" file="chest.json" />
				</div>
				<div class="redeem_text">{{$t("redeem_successful")}}</div>
				<div class="flex justify-center items-center mt-[10px] md:mt-[30px]">
					<button @click="claimAngPow = false; claimStep = 1" type="button" class="okay_button">{{$t("okay")}}</button>
				</div>
			</div>
        </FullScreenOverlay>

		<StatusModal :show="angpowStatusModal" @close="angpowStatusModal=false" :success="angpowStatus" :cta="$t('okay')">
			<div class="text-center">{{angpow_error}}</div>
		</StatusModal>
	</div>
</template>

<script setup>
import angpowRain from '~/assets/js/angpowRain';
import { getText } from '~/assets/js/cache';
const { t, locale, locales } = useI18n();
const config = useRuntimeConfig();
const localePath = useLocalePath()
const userStore = useUserStore()
const mainStore = useMainStore();
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const router = useRouter()
const ctaToastStore = useCtaToastStore();

const { isMobile } = useDevice()
const {$fn, $UTCdateFormat} = useNuxtApp()
onBeforeUnmount(() => {
    angpowRain.destroy()
})

definePageMeta({
    layout: 'empty'
})

const goBack = () => {
    if (window.history.state.back) {
        router.replace(window.history.state.back)
        return
    } else {
        router.replace(localePath('/'))
    }
}

const claimAngPow = ref(false);
const claimStep = ref(1);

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
	if (userStore.loggedIn) {
		await getAngpowRewardHistory();
	}
	
}
const loadedReward = ref(false);
const rewardList = ref([]);
const rewardMonthList = ref([
	{
		text: t('all'),
		value: ''
	},
	{
		text: t('month_0_short'),
		value: 'Jan'
	},
	{
		text: t('month_1_short'),
		value: 'Feb'
	},
	{
		text: t('month_2_short'),
		value: 'Mar'
	},
	{
		text: t('month_3_short'),
		value: 'Apr'
	},
	{
		text: t('month_4_short'),
		value: 'May'
	},
	{
		text: t('month_5_short'),
		value: 'June'
	},
	{
		text: t('month_6_short'),
		value: 'Jul'
	},
	{
		text: t('month_7_short'),
		value: 'Aug'
	},
	{
		text: t('month_8_short'),
		value: 'Sep'
	},
	{
		text: t('month_9_short'),
		value: 'Oct'
	},
	{
		text: t('month_10_short'),
		value: 'Nov'
	},
	{
		text: t('month_11_short'),
		value: 'Dec'
	}
])
const reward_month = ref('');
const getAngpowRewardHistory = async (e) => {
	loadedReward.value = false;
	const res = await $api('angpow/angpow-reward-history', {
		id: angpowData.value.angpow_id,
		month: reward_month.value
	});
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
	if(res.is_v3){
		rewardList.value = res.data;
	}
	else{
		rewardList.value = res.data.item; 
	}
	loadedReward.value = true;
}

const filterMonth = (e) => {
	getAngpowRewardHistory();
}

watch(() => userStore.loggedIn, (isTrue) => {
	if(isTrue && angpowData.value) {
		getAngpowRewardHistory();
    }
})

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
	if (userStore.loggedIn) {
		if (!loading.value && angpowData.value && angpowData.value.angpow_id) {
			loading.value = true;
			const res = await $api('angpow/get-angpow-detail', {
				id: angpowData.value.angpow_id
			});
			if (!res.status) {
				loading.value = false;
				if (res.data && res.data.label) {
					ctaToastStore.showToast(res.data.label, res.data.type, res.data.value)
					return
				} 
				angpowStatus.value = false;
				angpowStatusModal.value = true;
				angpow_error.value = res.msg;
				return
			}
			if (res.data && res.data.display_type && res.data.display_type == 1) {
				claimAngpowReward();
			} else if (res.data && res.data.display_type && res.data.display_type == 99) {
				loading.value = false;
				angpowStatus.value = true;
				angpowStatusModal.value = true;
				angpow_error.value = res.msg;
				return
			} else {
				loading.value = false;
			}
		}
		
	} else {
		mainStore.loginModal = true;
	}
}
const claimDesc = ref("");
const claimAmount = ref("");
 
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
	claimAngPow.value = true;
}

const getRewardAmount = (r) => {
	if (r.bonus_type == '1' || r.bonus_type == '3') {
		return `${r.amount} ${r.currency}`
	} else {
		return `${$fn(r.amount,0,true)} ${t('points')}`
	}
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

const text = ref('')
onMounted(async () => {
	try {
		const res = await getText(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'development' ? 'staging' : config.public.ENV}/${locale.value}/angpow_tnc.html`, `angpow_tnc_${locale.value}`);
		if (res.status) {
			text.value = res.data
		}
	}
	catch(err) {
		console.log(err)
	}
})

const allowAccess = ref(false);
const defaultCurrency = ref("");

const stopWatching = watchEffect(() => {
	if(dashboardStore.data?.angpow) {
		if (dashboardStore.data.angpow.left_icon == "1" || dashboardStore.data.angpow.top_icon == "1" ) {
			defaultCurrency.value = dashboardStore.data.currency;
			allowAccess.value = true;
			nextTick(() => {
				angpowRain.init({
					count: 10,
					angPowImageURL: `${config.public.STATIC_ROOT}img/icons/quick_angpow.png`,
					onClick() {
						claimAngpowHandle();
					}
				});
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

const redeemBannerHeight = ref(0);
let getRedeemBanner = null;

const initBannerCheck = () => {
    if (getRedeemBanner) { // already added event, skip
        return
    }
    getRedeemBanner = document.querySelector(".redeemBanner");
    if (!getRedeemBanner) { // element not found, skip
        return
    }
    window.addEventListener('resize', resizeHandlerRedeemBanner);
    resizeHandlerRedeemBanner();
}

const resizeHandlerRedeemBanner = () => {
    if (getRedeemBanner) {
        redeemBannerHeight.value = getRedeemBanner.clientHeight;
    } else {
        redeemBannerHeight.value = 0;
    }
}

onMounted(() => {
    if (mainStore.showRedeemBanner) {
        setTimeout(() => {
            initBannerCheck()
        }, 300)
    }
})


watch(() => mainStore.showRedeemBanner, (isTrue) => {
    if (isTrue) {
        nextTick(() => {
			setTimeout(() => {
				initBannerCheck()
			}, 300)
        })
    }
    else {
        window.removeEventListener('resize', resizeHandlerRedeemBanner);
        resizeHandlerRedeemBanner();
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandlerRedeemBanner);
})

const Champ191Prod = computed(() => {
    if(['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    } 
	else if(!['production'].includes(config.public.ENV) && !['jj8'].includes(config.public.MERCHANT) ){
        return true
    } 
    return false
})

const backHandler = () => {
    if (config.public?.IS_LITE_MODE) {
        router.replace(localePath('/'))
    } else {
        if (!window.history.state.back) {
            router.replace(localePath('/'))
        } else {
            router.back()
        }
    }
}
</script>

<style scoped>
.angpow-container {
	background: #750F0F;
	height: var(--window-height);
	overflow: auto;
}

.header_logo {
    width: 150px;
}

.header_container {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
}

.angpow_container {
	max-width: 1400px;
	margin: 0 auto;
	box-shadow: 0px 0px 21px 0px rgba(0,0,0,0.75);
	-webkit-box-shadow: 0px 0px 21px 0px rgba(0,0,0,0.75);
	-moz-box-shadow: 0px 0px 21px 0px rgba(0,0,0,0.75);
	position: relative;
	overflow: hidden;
}
.angpow_top {
	width: 1400px;
	max-width: 1400px;
	left: 50%;
	transform: translateX(-50%);
	position: relative;
}
.angpow_timer_box {
	width: 350px;
	position: absolute;
	left: 50%;
	transform: translateX(-50%);
	bottom: 55px;
}

.angpow_timer_box.no_timer{
	bottom: 100px;
}

.timer_text {
	font-weight: 400;
	font-size: 20px;
	color: #781C1C;
	position: absolute;
	bottom: -60px;
	left: 50%;
	transform: translateX(-50%);
	white-space: nowrap;
}

.angpow_title_line {
	width: 50%;
	height: 2px;
	background: rgb(117,14,14);
	background: linear-gradient(86deg, rgba(117,14,14,1) 0%, rgba(249,223,199,1) 30%, rgba(249,223,199,1) 70%, rgba(117,14,14,1) 100%);
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
}

.angpow_title_box {
	background-color: #750E0E;
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
}
.angpow_title_square {
	width: 10px;
	height: 10px;
	position: relative;
	transform: rotate(45deg);
	background-color: #F9DFC7;
}
.angpow_title {
	font-weight: 400;
	font-size: 25px;
	line-height: 25px;
	color: #F9DFC7;
}

/* angpow box css */
.getRedBag__wrap {
    background-color: #c8333a;
    border-radius: 15px;
    position: relative;
	background-image: linear-gradient(180deg,#fd6161,#8f1919);
    box-shadow: 0 4px 17px 12px rgba(53,7,7,.22);
    padding: 13px;
	margin-top: 30px;
}

.getRedBag__wrap:before {
    background-image: linear-gradient(180deg,#a92c2d,#a02a2c);
    border-radius: 14px;
    content: "";
    height: calc(100% - 2px);
    left: 1px;
    position: absolute;
    top: 1px;
    width: calc(100% - 2px);
}
.getRedBag__wrap__ULT {
    border-bottom-right-radius: 20px;
    box-shadow: 1px 2px 1px rgba(255,255,255,.5);
}




.getRedBag__box__DLT, 
.getRedBag__box__DRT, 
.getRedBag__box__ULT, 
.getRedBag__box__URT, 
.getRedBag__wrap__DLT, 
.getRedBag__wrap__DRT, 
.getRedBag__wrap__ULT, 
.getRedBag__wrap__URT {
    height: 22px;
    position: absolute;
    width: 22px;
}

.getRedBag__wrap__URT {
    border-bottom-left-radius: 20px;
    box-shadow: -1px 2px 1px rgba(255,255,255,.5);
}
.getRedBag__wrap__ULT, 
.getRedBag__wrap__URT {
    background-color: #a92c2d;
    top: 13px;
}
.getRedBag__wrap__DLT,
.getRedBag__wrap__DRT {
    background-color: #a02a2c;
    bottom: 13px;
}
.getRedBag__wrap__DLT, 
.getRedBag__wrap__ULT {
    left: 13px;
}


.getRedBag__wrap__DRT, 
.getRedBag__wrap__URT {
    right: 13px;
}





.getRedBag__wrap__DLT {
    border-top-right-radius: 20px;
}

.getRedBag__wrap__DRT {
    border-top-left-radius: 20px;
}
.getRedBag__box {
    background-image: linear-gradient(270deg,#e5bb92,#fbe3cc 51%,#e5bb92);
    box-shadow: inset 0 2px 1px rgba(255,255,255,.5);
    position: relative;
	padding: 11px;
}

.getRedBag__box__list {
    background-image: linear-gradient(180deg,#781c1c,#320d0d);
    padding: 25px 1px;
    position: relative;
}
.getRedBag__box__list:before {
    background-image: linear-gradient(270deg,#e5bb92,#efcdac 8%,#fbe3cc 51%,#edc9a7 91%,#e5bb92);
    content: "";
    height: calc(100% - 2px);
    left: 1px;
    position: absolute;
    top: 1px;
    width: calc(100% - 2px);
}

.getRedBag__box__list__box {
    overflow: hidden;
}

.getRedBag__box__ULT {
    border-bottom-right-radius: 20px;
    border-color: transparent #781c1c #781c1c transparent;
    border-width: 0 1px 1px 0;
}
.getRedBag__box__URT {
    border-bottom-left-radius: 20px;
    border-color: transparent transparent #781c1c #781c1c;
    border-width: 0 0 1px 1px;
}
.getRedBag__box__DLT {
    border-color: #320d0d #320d0d transparent transparent;
    border-top-right-radius: 20px;
    border-width: 1px 1px 0 0;
}

.getRedBag__box__DRT {
    border-color: #320d0d transparent transparent #320d0d;
    border-top-left-radius: 20px;
    border-width: 1px 0 0 1px;
}

.getRedBag__wrap__DLT,
.getRedBag__wrap__ULT {
    left: 13px;
}

.getRedBag__box__DLT,
.getRedBag__box__ULT {
    left: 11px;
}

.getRedBag__box__ULT,
.getRedBag__box__URT {
    top: 11px;
}

.getRedBag__box__DRT, 
.getRedBag__box__URT {
    right: 11px;
}

.getRedBag__box__DLT,
.getRedBag__box__DRT {
    bottom: 11px;
}

.getRedBag__box__DLT, 
.getRedBag__box__DRT, 
.getRedBag__box__ULT, 
.getRedBag__box__URT {
    background-color: #e5bb92;
    border-style: solid;
    box-sizing: border-box;
}


.getRedBag__box__DLT, 
.getRedBag__box__DRT, 
.getRedBag__box__ULT, 
.getRedBag__box__URT, 
.getRedBag__wrap__DLT, 
.getRedBag__wrap__DRT, 
.getRedBag__wrap__ULT, 
.getRedBag__wrap__URT {
    height: 22px;
    position: absolute;
    width: 22px;
}

.angpow_table {
	width: 100%;
	background-color: #fff;
}

.angpow_table th {
	font-weight: 700;
	font-size: 16px;
	color: #fff;
	background-color: #CC0000;
	padding: 10px;
	border: 3px solid #111111;
	text-align: center;
	white-space: nowrap;
}
.angpow_table td {
	font-weight: 400;
	font-size: 16px;
	color: #111111;
	padding: 10px;
	border: 3px solid #111111;
	text-align: center;
	white-space: nowrap;
}

.bg_img_1 {
	width: 180px;
	position: absolute;
	left: -250px;
	top: 20px;
}

.bg_img_2 {
	width: 200px;
	position: absolute;
	left: -250px;
	top: 400px;
}

.bg_img_3 {
	width: 230px;
	position: absolute;
	right: -250px;
	top: 300px;
}

@media (max-width: 1280px) {
	.bg_img_1 {
		width: 80px;
		left: -100px;
	}
}

.gratz_text {
	position: absolute;
	top: 30px;
	left: 50%;
	transform: translateX(-50%);
	font-weight: 700;
	color: #fff;
	font-size: 20px;
	text-shadow: 0px 0px 10px #F4F413;
	text-transform: uppercase;
}

.claim_content {
	width: 170px;
	text-align: center;
	position: absolute;
	left: 50%;
	top: 50px;
	transform: translateX(-50%);
}
.claim_button {
	font-weight: 900;
	font-size: 20px;
	color: #fff;
	text-transform: uppercase;
	padding: 5px 20px;
	border-radius: 50px;
	border: 2px solid #F3B48B;
	background: rgb(255,50,40);
	background: linear-gradient(0deg, rgba(255,50,40,1) 0%, rgba(254,177,87,1) 100%);
	position: absolute;
	left: 50%;
	transform: translateX(-50%);
	bottom: 80px;
}

.close_claim {
	width: 30px;
	height: 30px;
	cursor: pointer;
	margin: 0 auto;
}
.close_claim path {
	fill: #fff;
}

.redeem_text {
	font-weight: 700;
	color: #fff;
	font-size: 35px;
	text-shadow: 0px 0px 10px #F4F413;
	text-align: center;
	margin-top: -50px;
}

.okay_button {
	font-weight: 900;
	font-size: 20px;
	color: #fff;
	text-transform: uppercase;
	padding: 5px 20px;
	border-radius: 50px;
	border: 2px solid #F3B48B;
	background: rgb(255,50,40);
	background: linear-gradient(0deg, rgba(255,50,40,1) 0%, rgba(254,177,87,1) 100%);
}

.text_1 {
	font-weight: 900;
	font-size: 25px;
	text-align: center;
	color: #781C1C;
}

.loggedIn .angpow-header-btn {
	width: 33.333333%;
}

.get_it_button {
	display: none;
}

.ranking_container {
    width: 100%;
    position: absolute;
    left: 0;
    bottom: -50px;
    transform: translateY(0);
}

.ranking_container.below {
    bottom: unset;
    top: 0;
}

.ranking_container.move {
    transition: all 0.5s;
    transform: translateY(-50px);
}

.angpow_ranking_font_size {
	font-size: 14px;
}

@media (max-width: 767px) {
	.header_logo {
		width: 100px;
		margin: 0 auto;
	}
	.header_container {
		display: block;
		padding: 0px;
	}

	.angpow_container {
		/* margin-top: 90px; */
		box-shadow: unset;
	}

	.mobile_no_padding {
        padding: 0px!important;
    }

	.get_it_button {
		display: block;
		margin: 20px auto;
		width: 230px;
		text-align: center;
		font-weight: 900;
		font-size: 18px;
		color: #FFC733;
		background: rgb(26,26,26);
		background: linear-gradient(0deg, rgba(26,26,26,1) 0%, rgba(112,112,112,1) 100%);
		padding: 6px 0px;
		border-radius: 50px;
	}

	.angpow_top {
		width: 700px;
		max-width: 700px;
	}

	.angpow_timer_box {
		width: 150px;
		bottom: unset;
		top: 225px;
	}

	.angpow_timer_box.no_timer{
		top: 250px;
	}

	.text_1 {
		font-size: 12px;
	}
	.timer_text {
		font-size: 12px;
		bottom: -32px;
	}
	.angpow_title_line {
		width: 100%;
	}
	.angpow_title {
		font-size: 16px;
	}

	.angpow_table th {
		font-size: 12px;
		padding: 5px;
		border: 1px solid #111111;
	}
	.angpow_table td {
		font-size: 12px;
		padding: 5px;
		border: 1px solid #111111;
	}

	.gratz_text {
		font-size: 15px;
		top: 17px;
	}
	.claim_content {
		width: 100px;
		top: 30px;
	}

	.claim_button {
		font-size: 14px;
		bottom: 50px;
	}
	.close_claim {
		width: 25px;
		height: 25px;
	}

	.redeem_text {
		font-size: 25px;
	}
	.okay_button {
		font-size: 14px;
	}
}

@media (max-width: 350px) {
    .header_logo {
        width: 70px;
    }
	.angpow_ranking_font_size {
		font-size: 10px;
	}
}
</style>