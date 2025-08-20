<template>
  <div v-if="isMobile">
    <div
      class="w-full sticky top-0 left-0 z-50 h-[55px] text-lg flex items-center justify-center !bg-[--primary] mobile-promotion-header">
      <button @click="onBack" class="header_back_btn">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
          <path fill="currentColor" fill-rule="evenodd"
            d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
        </svg>
      </button>
      {{config.public.TITLE}} {{ $t("predict") }}
    </div>
  </div>
  <section class="sport-bg bg-fixed bg-[length:100%_100%] bg-no-repeat bg-top sm:pt-6 pb-8 sm:pb-16 xl:pb-[150px]">
    <div class="container !px-0 sm:!px-5 xl:!px-12">
      <div class="bg-black pt-4 sm:py-5">
        <ul
          class="scroller inline-flex gap-x-8 sm:gap-x-20 overflow-x-scroll sm:overflow-x-clip w-full whitespace-nowrap sm:justify-center pb-4 sm:pb-0 px-4 sm:px-0">
          <li @click="activeTab = 'Overview'"
            :class="['text-[15px] sm:text-[18px] leading-[18px] font-[900]', { active: activeTab === 'Overview' }]"
            class="cursor-pointer overview-li-text">
            {{ $t('overview') }}
          </li>
          <li @click="activeTab = 'Prediction'"
            :class="['text-[15px] sm:text-[18px] leading-[18px] font-[900]', { active: activeTab === 'Prediction' }]"
            class="cursor-pointer prediction-li-text">
            {{ $t('prediction') }}
          </li>
          <li @click="activeTab = 'Leaderboard'"
            :class="['text-[15px] sm:text-[18px] leading-[18px] font-[900]', { active: activeTab === 'Leaderboard' }]"
            class="cursor-pointer leaderboard-li-text">
            {{ $t('leaderboard') }}
          </li>
          <li @click="activeTab = 'LiveScore'"
            :class="['text-[15px] sm:text-[18px] leading-[18px] font-[900]', { active: activeTab === 'LiveScore' }]"
            class="cursor-pointer livescore-li-text">
            {{ $t('livescore') }}
          </li>
        </ul>
      </div>
      <div :key="refreshKey">
        <PredictorOverview @activeTab="handleActiveTab" v-show="activeTab === 'Overview'"
          :isActive="activeTab === 'Overview'" :prizeData="prizeData" />
        <PredictorPrediction @activeTab="handleActiveTab" v-show="activeTab === 'Prediction'"
          :isActive="activeTab === 'Prediction'" :userData="userData" :prizeData="prizeData" />
        <PredictorLeaderboard @activeTab="handleActiveTab" v-show="activeTab === 'Leaderboard'"
          :isActive="activeTab === 'Leaderboard'" @userPrizeData="receiveData" />
        <PredictorLiveScore @activeTab="handleActiveTab" v-show="activeTab === 'LiveScore'"
          :isActive="activeTab === 'LiveScore'" />
      </div>
    </div>
  </section>
</template>
<script setup>
definePageMeta({
  layout: "noheader",
});

useServerSeoMeta({
    robots: 'noindex, nofollow',
    googlebot: 'noindex, nofollow'
})

const config = useRuntimeConfig();
const { isMobile } = useDevice();
const userData = ref({})
const prizeData = ref({})
const router = useRouter();
const localePath = useLocalePath();
const activeTab = ref('Prediction')
const onBack = () => {
  if (!window.history.state.back) {
    router.replace(localePath('/'))
  }
  else {
    router.back()
  }
}
const handleActiveTab = (newTab) => {
  activeTab.value = newTab;
  scrollToTop();
};
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
const receiveData = (data) =>{
  userData.value = data.userData
  prizeData.value = data.prizeData
}

const dashboardStore = useDashboardStore()
const menuStore = useMenuStore()

watchEffect(() => {
	if(menuStore.ready && dashboardStore.ready && dashboardStore.data.currency) {
		nextTick(() => {
			checkAccess()
		})
	}
}, {
	flush: 'post'
})

const allowAccess = ref(false);
const checkAccess = () => {
	if (menuStore.data?.reward?.[dashboardStore.data.currency] && (menuStore.data.reward[dashboardStore.data.currency].side.includes("predictor") || menuStore.data.reward[dashboardStore.data.currency].top.includes("predictor"))) {
		allowAccess.value = true;
	} else {
    router.replace(localePath('/'))
	}
}

const refreshKey = ref(1)

const userStore = useUserStore()
watch(() => userStore.loggedIn, (hasLoggedIn) => {
  if (hasLoggedIn) {
    refreshKey.value++
  }
})

</script>
<style scoped>
.active {
  color: var(--primary);
}

.scroller::-webkit-scrollbar {
  height: 4px;
}

.scroller::-webkit-scrollbar-thumb {
  background: var(--primary);
}

@media (min-width: 640px) {
  .sport-bg {
    /* background-image: url('/siam66/img/desktop-bg.webp'); */
    background-image: url('https://uywe88soa.cloudcdnetw.com/w8v1/images/sport-prediction-v2/MY/english/desktop-bg.png');
    background-repeat: no-repeat;
    /* min-height: calc(100vh - 310px); */
  }

  .active {
    border-bottom: 1px solid var(--primary);
  }
}

@media (max-width: 639px) {
  .sport-bg {
    background-color: #E4E5E6;
  }
}
</style>