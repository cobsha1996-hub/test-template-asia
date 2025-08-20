<template>
  <div>
    <div class="flex flex-col xl:flex-col-reverse gap-4 lg:gap-5">
      <div class="reward-released-so-far"
        v-if="
            (!refSummary || 
            (refSummary && (invitation_bonus.bonus > 0 || achievement_reward.reward > 0 || commission_release.release > 0))) 
            && displayRefSummary
        "
      >
        <div class="text-2xl lg:text-lg text-center lg:text-left font-bold">
          {{ config.public.MERCHANT == 'nex8v2' ?  $t("reward_released_so_far_2") : $t("reward_released_so_far") }}
        </div>
        <div class="mt-4 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          <div
            v-if="!refSummary || (refSummary && invitation_bonus.bonus > 0)"
            class="bg-invite-info reward_text p-3 md:px-4 md:py-3 flex gap-3 rounded-md items-center"
          >
            <div class="w-[80px] flex items-center justify-center">
              <img
                src="~/assets/img/referral/invitation-bonus.png"
                class="w-[60px]"
              />
            </div>
            <div>
              <div class="text-sm font-black">
                {{
                  config.public.MERCHANT == "8mbets" ||
                  config.public.MERCHANT == "dee99" ||
                  config.public.MERCHANT == "pikaclub" ||
                  config.public.MERCHANT == "cambo8" ||
                  config.public.MERCHANT == "66thb" ||
                  config.public.MERCHANT == "ng111" ||
                  config.public.MERCHANT == "jaya11" ||
                  config.public.MERCHANT == "mmyg77" ||
                  config.public.MERCHANT == "peso88" ||
                  config.public.MERCHANT == "goat77"
                    ? $t("referral_bonus")
                    : config.public.MERCHANT == 'nex8v2' ? $t("invitation_rewards_2") : $t("invitation_rewards")
                }}
              </div>
              <template v-if="!refSummary">
                <div class="skeleton h-5 mt-1"></div>
                <div class="skeleton h-3 mt-2"></div>
              </template>
              <template v-else>
                <div class="text-xl font-black referral-info-amount">
                  {{ currency }} {{ $fn(invitation_bonus.bonus, 2) }}
                </div>
                <div class="text-xs">
                  {{
                    $t("people_count", {
                      count: $fn(invitation_bonus.players, 2, true),
                    })
                  }}
                </div>
              </template>
            </div>
          </div>
          <div
            v-if="!refSummary || (refSummary && achievement_reward.reward > 0)"
            class="bg-invite-info reward_text p-3 md:px-4 md:py-3 flex gap-3 rounded-md items-center"
          >
            <div class="w-[80px] flex items-center justify-center">
              <img
                src="~/assets/img/referral/achievement-reward.png"
                class="w-[60px]"
              />
            </div>
            <div>
              <div class="text-sm font-black">
                {{ $t("achievement_rewards") }}
              </div>
              <template v-if="!refSummary">
                <div class="skeleton h-5 mt-1"></div>
                <div class="skeleton h-3 mt-2"></div>
              </template>
              <template v-else>
                <div class="text-xl font-black referral-info-amount">
                  {{ currency }} {{ $fn(achievement_reward.reward, 2) }}
                </div>
                <div class="text-xs">
                  {{
                    $t("people_count", {
                      count: $fn(achievement_reward.players, 2, true),
                    })
                  }}
                </div>
              </template>
            </div>
          </div>
          <div
            v-if="!refSummary || (refSummary && commission_release.release > 0)"
            class="bg-invite-info reward_text p-3 md:px-4 md:py-3 flex gap-3 rounded-md items-center"
          >
            <div class="w-[80px] flex items-center justify-center">
              <img
                src="~/assets/img/referral/deposit-rebates.png"
                class="w-[60px]"
              />
            </div>
            <div>
              <div class="text-sm font-black">
                {{
                  config.public.MERCHANT == "8mbets" ||
                  config.public.MERCHANT == "dee99" ||
                  config.public.MERCHANT == "pikaclub" ||
                  config.public.MERCHANT == "cambo8" ||
                  config.public.MERCHANT == "66thb" ||
                  config.public.MERCHANT == "ng111" ||
                  config.public.MERCHANT == "jaya11" ||
                  config.public.MERCHANT == "mmyg77" ||
                  config.public.MERCHANT == "peso88" ||
                  config.public.MERCHANT == "goat77"
                    ? $t("referral_commission")
                    : config.public.MERCHANT == 'nex8v2' ? $t("betting_rebate_2") : $t("betting_rebate")
                }}
              </div>
              <template v-if="!refSummary">
                <div class="skeleton h-5 mt-1"></div>
                <div class="skeleton h-3 mt-2"></div>
              </template>
              <template v-else>
                <div class="text-xl font-black referral-info-amount">
                  {{ currency }} {{ $fn(commission_release.release, 2) }}
                </div>
                <div class="text-xs">
                  {{
                    $t("people_count", {
                      count: $fn(commission_release.players, 2, true),
                    })
                  }}
                </div>
              </template>
            </div>
          </div>
          <!-- <div class="bg-invite-info p-3 md:px-4 md:py-3 flex gap-3 rounded-md items-center">
                        <div class="w-[80px] flex items-center justify-center">
                            <img src="~/assets/img/referral/betting-rebates.png" class="w-[60px]">
                        </div>
                        <div>
                            <div class="text-sm font-black">{{ $t('betting_rebate') }}</div>
                            <template v-if="!refSummary">
                                <div class="skeleton h-5 mt-1"></div>
                                <div class="skeleton h-3 mt-2"></div>
                            </template>
                            <template v-else>
                                <div class="text-xl font-black referral-info-amount">{{ currency }} {{ $fn(betting_rebates.rebates, 2) }}
                                </div>
                                <div class="text-xs">{{ $t('people_count', { count: $fn(betting_rebates.players,2,true) }) }}</div>
                            </template>
                        </div>
                    </div> -->
        </div>
      </div>
      <div class="flex flex-wrap items-stretch justify-between">
        <div v-if="processedLeaderboard.length > 0" class="leaderboard_box">
          <div
            v-if="
              processedLeaderboard.length > 0 ||
              processedReceivedBonus.length > 0
            "
            class="text-2xl lg:text-lg text-center lg:text-left font-bold mb-4"
          >
            {{ config.public.MERCHANT == 'nex8v2' ? $t("leaderboard_3") : $t("leaderboard") }}
          </div>
          <div
            v-if="
              processedLeaderboard.length > 0 ||
              processedReceivedBonus.length > 0
            "
            class="grid gap-4 referral-leaderboard rounded p-4"
          >
            <div class="grid grid-cols-3 gap-2 mt-3">
              <div
                v-for="(n, idx) in processedLeaderboard"
                :key="n"
                :class="`${
                  idx == 0
                    ? 'order-2 md:order-1'
                    : idx == 1
                    ? 'order-1 md:order-2'
                    : 'order-3'
                }`"
                class="col-span-1 justify-end md:justify-start md:p-4 flex flex-col md:flex-row items-center gap-3 md:gap-6"
              >
                <div
                  class="relative"
                  :class="
                    idx == 0
                      ? 'scale-[1.3]'
                      : idx == 1
                      ? 'scale-[1]'
                      : 'scale-[0.9]'
                  "
                >
                  <span
                    class="bg-invite-badge absolute left-0 top-0 rounded-full shadow z-10 border-2 text-sm md:text-base w-[25px] h-[25px] md:w-[30px] md:h-[30px] text-center"
                    >{{ idx + 1 }}</span
                  >
                  <img
                    class="w-[75px] md:w-[85px]"
                    :src="`/img/referral/user-icon-${idx + 1}.png`"
                  />
                </div>
                <div class="text-center md:text-left leaderboard_text_width">
                  <div class="font-black referral-info-leaderboard-name-text">
                    {{ n.name }}
                  </div>
                  <div class="font-black referral-info-leaderboard-comm-text">
                    {{ currency }}&ensp;{{ $fn(n.comm, 2, 0) }}
                  </div>
                </div>
              </div>
            </div>
            <div v-if="processedReceivedBonus.length > 0" class="grid gap-4">
              <div
                class="text-center lg:text-left font-black referral_label_text"
              >
                {{ $t("who_received_rewards") }}
              </div>
              <div class="-mt-2">
                <div class="relative">
                  <TransitionGroup name="fade">
                    <div
                      v-for="b in processedReceivedBonus"
                      :key="b"
                      class="mt-2 md:mt-2 flex items-center md:min-h-[27.83px] referral-leaderboard-info-bg"
                    >
                      <div class="font-black truncate w-1/3 text-center">
                        {{ b.name || "-" }}
                      </div>
                      <div class="font-black text-center w-1/3">
                        {{ $t("get_an_invitation_reward") }}
                      </div>
                      <div class="font-black w-1/3 text-center referral_reward_amount">
                        {{ currency }} {{ b.comm }}
                      </div>
                    </div>
                  </TransitionGroup>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          class="income_calculator_box_container"
          :class="processedLeaderboard.length == 0 ? 'no_leaderboard' : ''"
        >
          <div
            v-if="processedLeaderboard.length > 0"
            class="text-2xl lg:text-lg text-center lg:text-left font-bold mb-4"
          >
            &nbsp;
          </div>
          <div class="income_calculator_box h-full">
            <div class="income_calculator_title">
              <img
                class="image"
                src="/img/income-calculator.png"
                alt="income-calculator"
              />
              <div class="text">{{ $t("income_calculator") }}</div>
            </div>
            <div class="income_calculator_amount">
              {{ currency }} {{ $fn(incomeCalculated, 2) }}
            </div>
            <div
              class="income_calculator_desc"
              v-html="
                $t('income_calculator_desc', {
                  n: `<span class='color'>${incomeCalculatorPerson}</span>`,
                })
              "
            ></div>
            <div class="income_calculator_slider">
              <input
                class="income_calculator_slider_input"
                type="range"
                @input="changeStep"
                v-model="incomeCalculatorStep"
                min="1"
                max="26"
                step="1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="faq_display" class="mt-5 referral-info-faq">
      <div class="text-2xl lg:text-lg text-center lg:text-left font-bold mb-4" id="refTncAnchor">
        {{ $t("faq") }}
      </div>
      <div class="referral-box p-4">
        <InfoText
          v-if="!isMobile"
          :cacheKey="`how-bonus-work_${locale}`"
          :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/how_bonus_work.html`"
          @textHandler="textHandler"
        />
        <ReferralInfoCollapse v-else />
      </div>
    </div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { locale } = useI18n();
const { isMobile } = useDevice();
const faq_display = ref(true);
const textHandler = (e) => {
  faq_display.value = false;
};
provide("textHandler", textHandler);
const dashboardStore = useDashboardStore();
const mainStore = useMainStore();

// const incomeCalculatorAmount = ref(1000);
const incomeCalculatorPerson = ref(1);
const incomeCalculatorStep = ref(1);
const changeStep = (e) => {
  if (e.target.value < 21) {
    incomeCalculatorPerson.value = e.target.value;
  } else if (e.target.value == 21) {
    incomeCalculatorPerson.value = 30;
  } else if (e.target.value == 22) {
    incomeCalculatorPerson.value = 50;
  } else if (e.target.value == 23) {
    incomeCalculatorPerson.value = 100;
  } else if (e.target.value == 24) {
    incomeCalculatorPerson.value = 300;
  } else if (e.target.value == 25) {
    incomeCalculatorPerson.value = 500;
  } else if (e.target.value == 26) {
    incomeCalculatorPerson.value = 1000;
  }
};

const currency = computed(() => {
  if (dashboardStore.ready) {
    return dashboardStore.data.currency;
  }
  return "";
});

const displayRefSummary = computed(() => {
  if(config.public.MERCHANT === "fuji9"){
    return false;
  }
  return true;
});

const refSummary = inject("refSummary");
const invitation_bonus = computed(() => {
  return {
    bonus: parseFloat(refSummary.value.invitation_bonus.replace(/,/g, '')),
    players: refSummary.value.invitation_bonus_player,
  };
});

const achievement_reward = computed(() => {
  return {
    reward: parseFloat(refSummary.value.achievement_reward.replace(/,/g, '')),
    players: refSummary.value.achievement_reward_player,
  };
});

const betting_rebates = computed(() => {
  return {
    rebates: parseFloat(refSummary.value.betting_rebates.replace(/,/g, '')),
    players: refSummary.value.betting_rebates_player,
  };
});

const commission_release = computed(() => {
  return {
    release: parseFloat(refSummary.value.comm_release.replace(/,/g, '')),
    players: refSummary.value.comm_release_player,
  };
});

const refLeaderboard = inject("refLeaderboard");
const localLeaderboard = ref([]);
// watch(() => refLeaderboard.value, (v) => {
//     localLeaderboard.value = v.map((item, index) => ({
//         ...item,
//         rank: index+1,
//     }))
// }, {
//     immediate: true
// })
const processedLeaderboard = computed(() => {
  //only show 3
  return refLeaderboard.value.slice(0, 3);
});

const refReceivedBonus = inject("refReceivedBonus");
const localReceivedBonus = ref([]);
watch(
  () => refReceivedBonus.value,
  (v) => {
    localReceivedBonus.value = v;
  },
  {
    immediate: true,
  }
);

const processedReceivedBonus = computed(() => {
  //only show 3
  return localReceivedBonus.value.slice(0, 4);
});

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    //remove first items and push again
    if (localLeaderboard.value.length > 3) {
      let rmLead = toRaw(localLeaderboard.value).splice(0, 1)[0];
      localLeaderboard.value.push(rmLead);
    }

    if (localReceivedBonus.value.length > 3) {
      let rmBonus = toRaw(localReceivedBonus.value).splice(0, 1)[0];
      localReceivedBonus.value.push(rmBonus);
    }
  }, 3000);
});


const incomeCalculated = computed(() => {
  if (dashboardStore.ready) {
    let bonus_amount = 0;
    if (!dashboardStore.data.referral_bonus) return 0;
    bonus_amount = dashboardStore.data.referral_bonus;
    // const point = config.public.MERCHANT == "8mbets" && currency.value === "BDT" ? 300 : bonus_amount;
    return bonus_amount * incomeCalculatorPerson.value;
  }
});
onBeforeUnmount(() => {
  clearInterval(timer);
});
</script>

<style scoped>
/* 1. declare transition */
.fade-move,
.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s;
}

/* 2. declare enter from and leave to state */
.fade-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

/* 3. ensure leaving items are taken out of layout flow so that moving
      animations can be calculated correctly. */
.fade-leave-active {
  width: 100%;
  position: absolute;
}

.ranking_icon {
  width: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.ranking_text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
}

.leaderboard_box {
  width: calc(70% - 10px);
}
.income_calculator_box_container {
  width: calc(30% - 10px);
  position: relative;
  display: flex;
  flex-direction: column;
}

.leaderboard_text_width {
  width: calc(100% - 80px);
  font-size: 18px;
}
@media (max-width: 1600px) {
  .leaderboard_text_width {
    font-size: 16px;
  }
}

@media (max-width: 1400px) {
  .leaderboard_box {
    width: 100%;
  }
  .income_calculator_box_container {
    width: 400px;
    margin-top: -30px;
  }
  .income_calculator_box_container.no_leaderboard {
    margin-top: 0px;
  }
  .leaderboard_text_width {
    font-size: 18px;
  }
}

@media (max-width: 767px) {
  .income_calculator_box_container {
    width: 100%;
  }
  .leaderboard_text_width {
    width: 100%;
  }
}
@media (max-width: 550px) {
  .income_calculator_box_container {
    width: 100%;
  }
  .leaderboard_text_width {
    width: 100%;
  }
  .leaderboard_text_width {
    font-size: 12px;
  }
}
@media (max-width: 400px) {
  .leaderboard_text_width {
    font-size: 10px;
  }
}
</style>
