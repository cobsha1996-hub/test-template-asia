<template>
  <div v-if="dashboardStore.data.currency == 'THB' || dashboardStore.data.currency == 'SGD' || dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'VND'">
    <div class="flex flex-wrap items-center mb-1 sm:mb-4">
      <div class="px-2 sm:px-4 w-full lg:w-1/2 flex gap-1 sm:gap-3 lg:gap-6 items-center">
        <!-- <div class="font-bold md:text-xl text-[8px] sm:text-sm">{{ $t('upcoming_live_matches') }}</div>
        <button @click="navigateTo(localePath('/sport'))"
          class="btn hover:bg-[#000AFF] hover:text-white rounded-3xl px-3 sm:px-4 text-[8px] sm:text-xs md:text-lg">
          {{ $t('football') }}
        </button>
        <button @click="navigateTo(localePath('/sport'))"
          class="btn hover:bg-[#000AFF] hover:text-white rounded-3xl px-3 sm:px-4 text-[8px] sm:text-xs md:text-lg">
          {{ $t('basketball') }}
        </button>
        <div class="font-bold md:text-xl block sm:hidden text-[8px] sm:text-sm">{{ $t('latest_video') }}</div> -->
      </div>
      <div class="sm:px-4 w-full lg:w-1/2 sm:flex gap-4 hidden lg:gap-10 mt-2 lg:mt-0">
        <div class="font-bold md:text-xl text-[8px] sm:text-sm">{{ $t('latest_video') }}</div>
      </div>
    </div>

    <div v-if="dashboardStore.data.currency == 'THB'" class="aw8-tutorial-box rounded-lg p-2 sm:p-6 sm:mb-8">
      <div v-for="(data, index) in aw8ThaiCardData" :key="index" class="aw8-tutorial-main-content relative">
        <div class="ambassador-img absolute right-0 sm:right-[unset] sm:left-[35%] sm:-translate-x-1/2 bottom-[10px] sm:bottom-[-60px]">
          <img :src="$pub('/img/aw8-ambassador-torres.png')" alt="ambassador-img" class="w-[140px] sm:w-full">
        </div>
        <div class="flex items-center sm:items-stretch">
          <div class="aw8-tutorial-content w-[50%]">
            <div class="text-start">
              <div class="text-[10px] sm:text-xl font-bold sm:pb-1">
                {{ data.heading }}
              </div>
              <div class="text-[20px] sm:text-[40px] sm:leading-10 font-bold sm:pb-3">
                {{ data.name }}
              </div>
              <p class="text-[8px] leading-2 sm:text-sm font-normal w-[100%] sm:w-[50%]">
                {{ data.description }}
              </p>
              <div class="pt-5 sm:pt-12">
                <button @click="navigateTo(localePath('/sport'))"
                  class="sport-bet-btn font-semibold rounded-3xl px-3 sm:px-10 py-1 sm:py-1.5 text-xs sm:text-base">
                  {{ $t('bet_now') }}
                </button>
              </div>
            </div>
          </div>

          <div class="hidden sm:block w-[50%] z-10">
            <iframe class="tutorial-iframe w-[175px] sm:w-full h-[95px] sm:h-full rounded-2xl" :src="data.video"
              title="YouTube video player" frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
            </iframe>
          </div>
        </div>
      </div>
    </div>

    <div v-if="dashboardStore.data.currency == 'SGD' || dashboardStore.data.currency == 'MYR'" class="aw8-tutorial-box rounded-lg p-2 sm:p-6 sm:mb-8">
      <div v-for="(data, index) in aw8CardData" :key="index" class="aw8-tutorial-main-content relative">
        <div class="ambassador-img absolute right-0 sm:right-[unset] sm:left-[35%] sm:-translate-x-1/2 bottom-[10px] sm:bottom-[-60px]">
          <img :src="$pub('/img/aw8-ambassador-torres.png')" alt="ambassador-img" class="w-[140px] sm:w-full">
        </div>
        <div class="flex items-center sm:items-stretch">
          <div class="aw8-tutorial-content w-[50%]">
            <div class="text-start">
              <div class="text-[10px] sm:text-xl font-bold sm:pb-1">
                {{ data.heading }}
              </div>
              <div class="text-[20px] sm:text-[40px] sm:leading-10 font-bold sm:pb-3">
                {{ data.name }}
              </div>
              <p class="text-[8px] leading-2 sm:text-sm font-normal w-[100%] sm:w-[50%]">
                {{ data.description }}
              </p>
              <div class="pt-5 sm:pt-12">
                <button @click="navigateTo(localePath('/sport'))"
                  class="sport-bet-btn font-semibold rounded-3xl px-3 sm:px-10 py-1 sm:py-1.5 text-xs sm:text-base">
                  {{ $t('bet_now') }}
                </button>
              </div>
            </div>
          </div>

          <div class="hidden sm:block w-[50%] z-10">
            <iframe class="tutorial-iframe w-[175px] sm:w-full h-[95px] sm:h-full rounded-2xl" :src="data.video"
              title="YouTube video player" frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
            </iframe>
          </div>
        </div>
      </div>
    </div>

     <div v-if="dashboardStore.data.currency == 'VND'" class="aw8-tutorial-box rounded-lg p-2 sm:p-6 sm:mb-8">
      <div v-for="(data, index) in aw8VndCardData" :key="index" class="aw8-tutorial-main-content relative">
        <div class="ambassador-img absolute right-0 sm:right-[unset] sm:left-[35%] sm:-translate-x-1/2 bottom-[10px] sm:bottom-[-60px]">
          <img :src="$pub('/img/aw8-ambassador-torres.png')" alt="ambassador-img" class="w-[140px] sm:w-full">
        </div>
        <div class="flex items-center sm:items-stretch">
          <div class="aw8-tutorial-content w-[50%]">
            <div class="text-start">
              <div class="text-[10px] sm:text-xl font-bold sm:pb-1">
                {{ data.heading }}
              </div>
              <div class="text-[20px] sm:text-[40px] sm:leading-10 font-bold sm:pb-3">
                {{ data.name }}
              </div>
              <p class="text-[8px] leading-2 sm:text-sm font-normal w-[100%] sm:w-[50%]">
                {{ data.description }}
              </p>
              <div class="pt-5 sm:pt-12">
                <button @click="navigateTo(localePath('/sport'))"
                  class="sport-bet-btn font-semibold rounded-3xl px-3 sm:px-10 py-1 sm:py-1.5 text-xs sm:text-base">
                  {{ $t('bet_now_aw8') }}
                </button>
              </div>
            </div>
          </div>

          <div class="hidden sm:block w-[50%] z-10">
            <iframe class="tutorial-iframe w-[175px] sm:w-full h-[95px] sm:h-full rounded-2xl"
              :src="locale == 'en-vn' ? data.videoEN : data.videoVN"
              title="YouTube video player" frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const dashboardStore = useDashboardStore();
const localePath = useLocalePath();
const { $pub } = useNuxtApp();
const { t } = useI18n();
const { isMobile, isIos, isAndroid } = useDevice();
const { locale, locales } = useI18n()
const config = useRuntimeConfig();

const aw8ThaiCardData = [
  {
    video: "https://www.youtube.com/embed/P0uYZsyvh_s?si=461p_W_dHdD_C10X",
    heading: t("brand_ambassador"),
    name: t("fernando_torres"),
    description: t("fernando_torres_description"),
  },
];

const aw8CardData = [
  {
    video: "https://www.youtube.com/embed/KWhLnzkJEl8?si=rScqDR-qUWkXuA4V",
    heading: t("brand_ambassador"),
    name: t("fernando_torres"),
    description: t("fernando_torres_description"),
  },
];

const aw8VndCardData = [
  {
    videoVN: "https://www.youtube.com/embed/cTjNKJAlm6w?si=bv3iT0pxQi7mkw4H",
    videoEN: "https://www.youtube.com/embed/3-l-Y60sRNQ?si=NIRdqLmlxuWYpo7l",
    heading: t("brand_ambassador_aw8"),
    name: t("fernando_torres"),
    description: t("fernando_torres_description"),
  },
];
</script>

<style scoped>
@media (min-width: 660px) and (max-width: 1100px) {
  .ambassador-img {
    top: 0px;
    width: 250px;
  }
}
</style>
