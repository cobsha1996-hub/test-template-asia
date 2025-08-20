<template>
  <div class="">
    <div v-if="config.public.MERCHANT == 'dis88'">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="pagination" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in dis88CardData">
          <div class="tutorial-content w-[100%] flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl">
              <div class="my-2 mx-4 sm:m-2 md:pl-7 pt-3">
                <img :src="data?.image" class="w-[75px] sm:w-[100px]" />
              </div>
              <h1 class="px-4 pb-2 sm:py-3 text-lg sm:text-2xl pl-6 md:pl-10 text-[#fff]">
                {{ data.heading }}
              </h1>
              <p class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.description }}
              </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <iframe class="rounded-2xl pt-5" width="100%" height="315"
        src="https://www.youtube.com/embed/bjKle1K3zfs?si=bz1cC-frWfp75X4D" title="YouTube video player" frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>

    <div v-if="['jw8','uea8','wic11'].includes(config.public.MERCHANT) && getCurrentCurrency != 'SGD'">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="pagination" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in jw8CardData">
          <div class="tutorial-content w-[100%] flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl">
              <div class="flex items-center md:block">
                <div class="md:my-2 mx-4 sm:m-2 md:pl-7 md:pt-3">
                  <img :src="data?.image" class="w-[50px] md:w-[75px]" />
                </div>
                <h1 class="md:px-4 md:pb-2 sm:py-3 text-lg sm:text-2xl md:pl-10 text-[#fff]">
                  {{ data.heading }}
                </h1>
              </div>
              <p class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.description }}
              </p>
              <p v-if="data.descriptionFriend && data.descriptionRefer" class="px-4 pt-1 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.descriptionFriend }}
              </p>
              <p v-if="data.descriptionFriend && data.descriptionRefer" class="px-4 pb-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.descriptionRefer }}
              </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency == 'MYR'"
                class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video_MYR" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
    <div v-if="config.public.MERCHANT == 'jw8' && getCurrentCurrency == 'SGD'">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="paginationSgd" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in jw8CardDataSgd">
          <div class="tutorial-content w-[100%] flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl">
              <div class="flex items-center md:block">
                <div class="md:my-2 mx-4 sm:m-2 md:pl-7 md:pt-3">
                  <img :src="data?.image" class="w-[50px] md:w-[75px]" />
                </div>
                <h1 class="md:px-4 md:pb-2 sm:py-3 text-lg sm:text-2xl md:pl-10 text-[#fff]">
                  {{ data.heading }}
                </h1>
              </div>
              <p v-if="!(data.descriptionFriend && data.descriptionRefer)" class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.description }}
              </p>
              <p v-if="data.descriptionFriend && data.descriptionRefer" class="px-4 pt-1 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.descriptionFriend }}
              </p>
              <p v-if="data.descriptionFriend && data.descriptionRefer" class="px-4 pb-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.descriptionRefer }}
              </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe v-if="locale == 'en-sg'"
                class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video_SGD" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
              <iframe v-else
                class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video_SGDC" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <div v-if="config.public.MERCHANT == 'cambo8' && getCurrentCurrency == 'SGD'">
      <iframe class="rounded-2xl pt-5" width="100%" height="315" src="https://www.youtube.com/embed/LYXNyMNV42A?si=7AV_mVDSdo4_HPFr" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>

    <div v-if="config.public.MERCHANT == 'cambo8' && getCurrentCurrency == 'USD'">
      <iframe class="rounded-2xl pt-5" width="100%" height="315" src="https://www.youtube.com/embed/HeSH3LLE0eA?si=5JWh64xZBLHk8DVo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>

    <div v-if="config.public.MERCHANT == 'jolibet'">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="pagination" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in jolibetCardData">
          <div class="tutorial-content w-[100%] flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl">
              <div class="my-2 mx-4 sm:m-2 md:pl-7 pt-3">
                <img :src="data?.image" class="w-[75px] sm:w-[100px]" />
              </div>
              <h1 class="px-4 pb-2 sm:py-3 text-lg xl:text-2xl pl-6 md:pl-10 text-[#fff]">
                {{ data.heading }}
              </h1>
              <p class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[80%] 2xl:w-[80%] text-[#fff]">
                {{ data.description }}
              </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <div v-if="config.public.MERCHANT == 'ime88'">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="pagination" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in ime88CardData">
          <div class="tutorial-content w-[100%] flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl">
              <div class="my-2 mx-3 sm:m-2 md:pl-7 pt-3">
                <img :src="data?.image" class="w-[75px] sm:w-[100px]" />
              </div>
              <h1 class="px-4 pb-2 sm:py-0 text-lg sm:text-2xl pl-6 md:pl-10 text-[#fff]">
                {{ data.heading }}
              </h1>
              <p class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]" v-html="data.description"></p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe v-if="mainStore.lang == 'en'" class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video_en" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
              <iframe v-else class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video_ne" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <div v-if="config.public.MERCHANT == 'ew8' && getCurrentCurrency == 'MYR'">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="paginationEw8" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in ew8CardData">
          <div class="tutorial-content w-[100%] flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl">
              <div class="flex items-center md:block">
                <div class="md:my-2 mx-4 sm:m-2 md:pl-7 md:pt-3">
                  <img v-if="data.card == '1' || data.card == '3'" :src="data?.image" class="w-[50px] md:w-[75px]" />
                  <div class="mt-4 md:mt-2" v-else v-html="data?.image"></div>
                </div>
                <h1 class="md:px-4 md:pb-2 sm:py-3 text-lg sm:text-2xl md:pl-10 text-[#fff]">
                  {{ data.heading }}
                </h1>
              </div>
              <p class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.description }}
              </p>
              <p v-if="data.card == '3'" class="px-4 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.tutorialDescription }}
              </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe v-if="dashboardStore.ready && dashboardStore.data"
                class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="data.video_MYR" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <div v-if="config.public.MERCHANT == 'goat77' && (['en-my', 'ms-my', 'zh-my'].includes(locale))">
      <iframe class="rounded-2xl" width="100%" height="315"
        src="https://www.youtube.com/embed/NEW8doWZ0yk?si=z8KJoulIQkmD6RWA" title="YouTube video player" frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="paginationGoat77" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in goat77Card">
          <div class="tutorial-content w-[100%] mt-5 flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl tutorial-content-detail-container">
              <div class="my-2 mx-4 sm:m-2 md:pl-7 pt-3 md:mt-7">
                <img v-if="['icon-sign-up-bonus', 'icon-deposit', 'icon-withdrawal'].includes(data?.icon)" :src="$pub(data?.imgSrc)" class="w-[75px] sm:w-[100px]" />
                <i v-else class="text-[75px] sm:w-[100px]" :class="data.icon"></i>
              </div>
              <h1 class="px-4 pb-2 sm:py-3 text-lg sm:text-2xl pl-6 md:pl-10 text-[#fff] text-center">
                {{ data.heading }}
              </h1>
              <p class="px-2 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-[42px] xl:w-[70%] 2xl:w-[65%] text-[#fff]">
                {{ data.description }}
              </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="locale == 'en-my' ? data.en_video : locale == 'ms-my' ? data.bm_video : data.cn_video" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <!-- Click Zones -->
    </div>

    <!-- FR-10151 -->
    <div v-if="config.public.MERCHANT == 'uf9' && (['en-my', 'ms-my', 'zh-my'].includes(locale))">
      <!-- <iframe class="rounded-2xl" width="100%" height="315"
        src="https://www.youtube.com/embed/NEW8doWZ0yk?si=z8KJoulIQkmD6RWA" title="YouTube video player" frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> -->
        
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="paginationuf9" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in uf9Card">
          <div class="tutorial-content w-[100%] mt-5 flex flex-col md:flex-row rounded-xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl tutorial-content-detail-container">
              <div class="my-2 mx-4 sm:m-2 md:pl-7 pt-5 md:mt-7">
                  <i :class="[data?.icon, 'text-[60px]']"></i>
              </div>
                <h1 class="px-4 pb-2 sm:py-3 text-lg sm:text-2xl pl-6 md:pl-7 text-[#fff]">
                  {{ data.heading }}
                </h1>
                <p class="px-2 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-7 xl:w-[80%] 2xl:w-[90%] text-[#fff]">
                  {{ data.description }}
                </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="locale == 'en-my' ? data.en_video : locale == 'ms-my' ? data.bm_video : data.cn_video" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <!-- Click Zones -->
    </div>
      <div v-if="config.public.MERCHANT == 'm3'  && (['en-my', 'ms-my', 'zh-my'].includes(locale))">
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in m3Card" :key="index">
          <div class="tutorial-content w-full mt-5 flex flex-col md:flex-row rounded-xl">
            <div class="mt-6 md:mt-11 w-full md:w-[40%] rounded-2xl tutorial-content-detail-container flex flex-col justify-center">
              <h1 class="px-4 sm:px-8 md:px-10 lg:px-12 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-center md:text-left text-[#000]">
                {{ data.heading }}
              </h1>
              <p class="mt-2 sm:mt-3 px-4 sm:px-8 md:px-10 lg:px-12 pb-4 text-xs sm:text-sm md:text-base lg:text-[15px] xl:w-[90%] 2xl:w-[80%] text-[#000] text-center md:text-left">
                {{ data.description }}
              </p>
            </div>
            <div class="w-full md:w-[60%] rounded-2xl overflow-hidden mt-4 md:mt-0">
              <iframe class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="locale == 'en-my' ? data.video_EN : locale == 'ms-my' ? data.video_MY : data.video_ZH"
                title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <!-- FR-10920 -->
     <div v-if="config.public.MERCHANT == 'mw99' && (['en-np', 'ne-np'].includes(locale))">
        
      <Swiper :slides-per-view="1" :auto-height="true" space-between="30" :centeredSlides="true"
        :pagination="paginationmw99" :modules="modules" @slideChange="onSlideChange" class="tutorial">
        <SwiperSlide v-for="(data, index) in mw99Card">
          <div class="tutorial-content w-[100%] mt-5 flex flex-col md:flex-row rounded-2xl">
            <div class="mt-11 w-[100%] flex-2 md:w-[40%] rounded-2xl tutorial-content-detail-container">
              <div class="my-2 mx-4 sm:m-2 md:pl-7 pt-5 md:mt-7">
                  <i :class="[data?.icon, 'text-[60px]']"></i>
              </div>
                <h1 class="px-4 pb-2 sm:py-3 text-lg sm:text-2xl pl-6 md:pl-7 text-[#fff]">
                  {{ data.heading }}
                </h1>
                <p class="px-2 py-2 text-[13px] sm:text-sm pl-[25px] md:pl-7 xl:w-[80%] 2xl:w-[90%] text-[#fff]">
                  {{ data.description }}
                </p>
            </div>
            <div class="w-[100%] flex-3 md:w-[60%] rounded-2xl overflow-hidden">
              <iframe class="tutorial-iframe rounded-2xl h-full tutorial-video" width="100%" height="100%"
                :src="locale == 'en-np' ? data.en_video : data.np_video" title="YouTube video player" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen :id="`player-${index}`">
              </iframe>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <!-- Click Zones -->
    </div>
     
  </div>
</template>

<script setup>
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide, useSwiper, useSwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper";
import tutorialDepositImage from "@/assets/img/tutorial_deposit.png";
import tutorialWithdrawImage from "@/assets/img/tutorial_withdraw.png";
import tutorialReferralImage from "@/assets/img/icon-referral.svg";
const { locale, locales } = useI18n()
const localePath = useLocalePath()

const dashboardStore = useDashboardStore();
const mainStore = useMainStore()
const config = useRuntimeConfig();
const { $pub, $getCurrency, $categoryName } = useNuxtApp();
const { t } = useI18n();
const { isMobile, isIos, isAndroid } = useDevice();
const modules = [Pagination, Navigation, Autoplay];
const pagination = {
  clickable: true,
  renderBullet: function (index, className) {
    let label;
    let icon;
    if (index === 0) {
      label = "deposit";
      icon = $pub("/img/icons_svg/icon-tutorial-deposit.svg");
    } else if (index === 1) {
      label = "withdrawal";
      icon = $pub("/img/icons_svg/icon-tutorial-withdrawal.svg");
    }else if (index === 2) {
      label = "referral";
      icon = tutorialReferralImage;
    }
    return `<span class=" ${className} flex">
                        <img class="w-[25px] pr-2" src="${icon}"/>
                        ${t(label)}
                    </span>`;
  },
};


const paginationSgd = {
  clickable: true,
  renderBullet: function (index, className) {
    let label;
    let icon;
    if (index === 0) {
      label = "deposit";
      icon = $pub("/img/icons_svg/icon-tutorial-deposit.svg");
    } else if (index === 1) {
      label = "withdrawal";
      icon = $pub("/img/icons_svg/icon-tutorial-withdrawal.svg");
    } else if (index === 2) {
      label = "referral";
      icon = tutorialReferralImage;
    }
    return `<span class=" ${className} flex">
                        <img class="w-[25px] pr-2" src="${icon}"/>
                        ${t(label)}
                    </span>`;
  },
};

// FR-9517 THIS PAGINATION IS FOR EW8 MERCHANT
const paginationEw8 = {
  clickable: true,
  renderBullet: function (index, className) {
    let label;
    let iconHtml;

    if (index === 0) {
      label = "deposit";
      iconHtml = `<img class="w-[25px] pr-2" src="${$pub("/img/icons_svg/icon-tutorial-deposit.svg")}" />`;
    } else if (index === 1) {
      label = "register";
      iconHtml = `<i class="icon-sign-in-task w-[25px] pr-2"></i>`;
    } else if (index === 2) {
      label = "withdraw";
      iconHtml = `<i class="icon-withdrawal w-[25px] pr-2"></i>`;
    }

    return `<span class="${className} flex items-center">
              ${iconHtml}
              ${t(label)}
            </span>`;
  },
};

// FR-9389 THIS PAGINATION IS FOR EW8 MERCHANT
const paginationGoat77 = {
  clickable: true,
  renderBullet: function (index, className) {
    let label;
    let iconHtml;

    // if (index === 0) {
    //   label = "welcome_bonus";
    //   iconHtml = `<i class="icon-welcome-bonus w-[25px] pr-2"></i>`;
    // }
    // else if (index === 1) {
    //   label = "claim_reward_bonus";
    //   iconHtml = `<i class="icon-claim-reward-bonus w-[25px] pr-2"></i>`;
    // } 
    if (index === 0) {
      label = "deposit";
      iconHtml = `<img class="w-[35px] px-2" src="${$pub("/img/icons/icons_png/icon-tutorial-deposit.png")}" />`;
    } else if (index === 1) {
       label = "withdraw";
      iconHtml = `<img class="w-[35px] px-2" src="${$pub("/img/icons/icons_png/icon-tutorial-withdrawal.png")}" />`;
    }
    else if (index === 2) {
      label = "register";
      iconHtml = `<img class="w-[35px] px-2" src="${$pub("/img/icons/icons_png/icon-tutorial-register.png")}" />`;
    }

    return `<span class="${className} flex items-center">
              ${iconHtml}
              ${t(label)}
            </span>`;
  },
};

const paginationuf9 = {
  clickable: true,
  renderBullet: function (index, className) {
    let label;
    let iconHtml;
    if (index === 0) {
      label = "sponsorship";
      iconHtml = `<i class="icon-partnership w-[25px] pr-2 text-[18px]"></i>`;
    }
    else if (index === 1) {
      label = "register";
      iconHtml = `<i class="icon-sign-in-task w-[25px] pr-2 text-[18px]"></i>`;
    } else if (index === 2) {
      label = "deposit";
      iconHtml = `<i class="icon-deposit w-[25px] pr-2 text-[18px]"></i>`;
    }
    else if (index === 3) {
      label = "referral";
      iconHtml = `<i class="icon-referral w-[25px] pr-2 text-[18px]"></i>`;
    }

    return `<span class="${className} flex items-center">
              ${iconHtml}
              ${t(label)}
            </span>`;
  },
};

const paginationmw99 = {
  clickable: true,
  renderBullet: function (index, className) {
    let label;
    let iconHtml;
    if (index === 0) {
      label = "deposit";
      iconHtml = `<i class="icon-deposit w-[25px] pr-2 text-[18px]"></i>`;
    }
    else if (index === 1) {
      label = "register";
      iconHtml = `<i class="icon-sign-in-task w-[25px] pr-2 text-[18px]"></i>`;
    } else if (index === 2) {
      label = "withdraw";
      iconHtml = `<i class="icon-withdrawal w-[25px] pr-2 text-[18px]"></i>`;
    }
    else if (index === 3) {
      label = "referral";
      iconHtml = `<i class="icon-referral w-[25px] pr-2 text-[18px]"></i>`;
    }

    return `<span class="${className} flex items-center">
              ${iconHtml}
              ${t(label)}
            </span>`;
  },
};

const dis88CardData = [
  {
    image: tutorialDepositImage,
    video: "https://www.youtube.com/embed/m4wjfYd0U_w?enablejsapi=1",
    heading: t("deposit_video_tutorial"),
    description: t("deposit_description"),
  },
  {
    image: tutorialWithdrawImage,
    video: "https://www.youtube.com/embed/UAS92hZf9Uc?enablejsapi=1",
    heading: t("withdrawal_video_tutorial"),
    description: t("withdraw_description"),
  },
];

const ime88CardData = [
  {
    image: tutorialDepositImage,
    video_en: "https://www.youtube.com/embed/wDgSYQo6RCs?si=8De4CLvzd8tfddvb",
    video_ne: "https://www.youtube.com/embed/4DbvCyQNOwY?si=ksbjsGQy5ZhTaY8H",
    heading: t("deposit_video_header"),
    description: t("deposit_video_description"),
  },
  {
    image: tutorialWithdrawImage,
    video_en: "https://www.youtube.com/embed/YzGXU49Py5A?si=h_GldXpYHVD-hrMD",
    video_ne: "https://www.youtube.com/embed/TVSeTZ4aVL4?si=E7VheqKGLF4C009g",
    heading: t("withdrawal_video_header"),
    description: t("withdrawal_video_description"),
  },
  {
    image: tutorialReferralImage,
    video_en: "https://www.youtube.com/embed/Xe5h32PZxbQ?si=XL4YM7faR2Bo0jZS",
    video_ne: "https://www.youtube.com/embed/vVWsDPOWmxc?si=8_vGv_TSgkd5O38o",
    heading: t("referral_video_header"),
    description: t("referral_video_description"),
  },
];

const jw8CardData = [
  {
    image: tutorialDepositImage,
    video_MYR: "https://www.youtube.com/embed/PcKU-xIKRXc?si=wRSRROjdCV8bvXWR",
    heading: t("how_to_deposit"),
    description: t("effortlessly_manage_your_deposits_at_JW8_watch_this_video_tutorial_and_learn_the_simple_steps"),
  },
  {
    image: tutorialWithdrawImage,
    video_MYR: "https://www.youtube.com/embed/dT04Afollbc?si=nsSHIT1UWP8GtAXo",
    heading: t("how_to_withdraw"),
    description: t("money_withdrawals_at_JW8_are_super_easy_Watch_this_video_tutorial_and_learn_the_simple_steps"),
  },
  {
    image: tutorialReferralImage,
    video_MYR: "https://www.youtube.com/embed/CsTj6_5Jhms?si=-GXpQFYqNM2NYwJ5" ,
    heading: t("how_to_do_referral"),
    descriptionFriend: t("refer_your_friends_CN"),
    descriptionRefer: t("now_are_super_easy_Watch_this_video_tutorial_and_learn_the_simple_steps_CN"),
  },
];
const jw8CardDataSgd = [
  {
    image: tutorialDepositImage,
    video_SGD: "https://www.youtube.com/embed/iA7X5z9aOjk?si=wRU_ISu5xGPHT879",
    video_SGDC: "https://www.youtube.com/embed/KOBwkOVguaE?si=yWGZIMKBe7SGTtZJ",
    heading: t("how_to_deposit"),
    description: t("effortlessly_manage_your_deposits_at_JW8_watch_this_video_tutorial_and_learn_the_simple_steps"),
  },
  {
    image: tutorialWithdrawImage,
    video_SGD: "https://www.youtube.com/embed/VqQg6_lqQKc?si=T5qCAoX3tyVVB-DV",
    video_SGDC: "https://www.youtube.com/embed/ecRM_tW-fpc?si=Rml2m9qIhLwxAtd-",
    heading: t("how_to_withdraw"),
    description: t("money_withdrawals_at_JW8_are_super_easy_Watch_this_video_tutorial_and_learn_the_simple_steps"),
  },
  {
    image: tutorialReferralImage,
    video_SGD: "https://www.youtube.com/embed/zrnoHMsn-U0?si=o91JARTif8Qc1Wox",
    video_SGDC: "https://www.youtube.com/embed/zrnoHMsn-U0?si=o91JARTif8Qc1Wox",
    heading: t("how_to_referral"),
    descriptionFriend: t("refer_your_friends"),
    descriptionRefer: t("now_are_super_easy_Watch_this_video_tutorial_and_learn_the_simple_steps"),
  },
];

const jolibetCardData = [
  {
    image: tutorialDepositImage,
    video: "https://www.youtube.com/embed/qCjnrNdYSuY?si=HUCPUMHRjwiye9po",
    heading: t("easy_deposit_guide"),
    description: t("easy_deposit_guide_desc"),
  },
  {
    image: tutorialWithdrawImage,
    video: "https://www.youtube.com/embed/vRMM_3A9k-Y?si=FAm-6TZTe6w5fYlB",
    heading: t("withdraw_video_tutorial"),
    description: t("withdraw_video_tutorial_desc"),
  },
  {
    image: tutorialReferralImage,
    video: "https://www.youtube.com/embed/o7OAtvvub30?si=yJwk505PxNXIf_K_",
    heading: t("referral_video_tutorial"),
    description: t("referral_video_tutorial_desc"),
  },
];

// THIS ARRAY OBJECT FOR EW8 MERCHANT 
const ew8CardData = [
  {
    image: tutorialDepositImage,
    video_MYR: "https://www.youtube.com/embed/zFobc9tsJzM?si=7ISLPlTBeHOJUm_z",
    heading: t("how_to_deposit"),
    description: t("effortlessly_manage_your_deposits_at_EW8_watch_this_video_tutorial_and_learn_the_simple_steps"),
    card: 1
  },
  {
    image: `<i class="icon-sign-in-task text-[25px] md:text-[40px] pl-2"></i>`,
    video_MYR: "https://www.youtube.com/embed/WBYSBpxSlZk?si=_kmnEd_6IzptMZnW",
    heading: t("how_to_register"),
    description: t("register_tutorial_description"),
    card: 2
  },
  {
    image: tutorialWithdrawImage,
    video_MYR: "https://www.youtube.com/embed/w_QyG1lkC_A?si=BzviqEIe_tRgTeA2",
    heading: t("how_to_withdraw"),
    description: t("ew8_withdraw_discription"),
    tutorialDescription: t('learn_how_to_withdraw_after_watching_the_tutorial_video'),
    card: 3
  },
];

// THIS OPTIONS ARE FOR GOAT77 MERCHANT
const goat77Card = [
  {
    icon: 'icon-deposit',
    imgSrc: '/img/icons/icons_png/icon-tutorial-deposit.png',
    heading: t("deposit_tutorial_2"),
    description: t("deposit_tutorial_desc_goat77"),
    en_video: "https://youtube.com/embed/XbiQLWQNJDE?si=nOy5ZBsGfGnU_T40",
    cn_video: "https://youtube.com/embed/ChTw4Ox5NoE?si=FeHOsZZKR5qCQaxm",
    bm_video: "https://youtube.com/embed/kvwKQG1-tfU?si=RCZVvKldkSjMK9XK",
  },
  {
    icon: 'icon-withdrawal',
    imgSrc: '/img/icons/icons_png/icon-tutorial-withdrawal.png',
    heading: t("withdrawal_tutorial"),
    description: t("withdrawal_tutorial_desc_goat77"),
    en_video: "https://youtube.com/embed/JCkMuHSRacc?si=VWcTz2LZAT73pKAl",
    cn_video: "https://youtube.com/embed/kInWgFw_uw4?si=BF867RvuHuRbSUe9",
    bm_video: "https://youtube.com/embed/rknavrHvMYo?si=4hLFXr-3XuyusHxr",
  },
  {
    icon: 'icon-sign-up-bonus',
    imgSrc: '/img/icons/icons_png/icon-tutorial-register.png',
    heading: t("register_tutorial"),
    description: t("register_tutorial_desc_goat77"),
    en_video: "https://youtube.com/embed/gDvjYK8wfcs?si=hw3LVL3a0y2oyatv",
    cn_video: "https://youtube.com/embed/XXpTDnNVXcA?si=dj9tBdcB2M_YI2pU",
    bm_video: "https://youtube.com/embed/u7Zb8iMpi3I?si=Tcjn9rk3gdI9R4cw",
  },
];


// THIS OPTIONS ARE FOR UF9 MERCHANT REGARDING FR-10151
const uf9Card = [
  {
    icon: 'icon-partnership',
    heading: t("how_to_sponsor"),
    description: t("how_to_sponsor_desc_uf9"),
    en_video: "https://www.youtube.com/embed/v9ae8GICQwY",
    cn_video: "https://www.youtube.com/embed/v9ae8GICQwY",
    bm_video: "https://www.youtube.com/embed/v9ae8GICQwY",
  },
  {
    icon: 'icon-sign-in-task',
    heading: t("how_to_register_become_member"),
    description: t("how_to_register_desc_uf9"),
    en_video: "https://www.youtube.com/embed/JXjTvEIidIQ?si=FR-Dha0u8IKJTYTR",
    cn_video: "https://www.youtube.com/embed/2SZ_36Wzb9U?si=ISB7RR58rAB15qec",
    bm_video: "https://www.youtube.com/embed/-Yd6e-VRfck?si=ZbUTUpDhC0ilj4CC",
  },
  {
    icon: 'icon-deposit',
    heading: t("how_to_deposit_and_play_game"),
    description: t("how_to_deposit_desc_uf9"),
    en_video: "https://www.youtube.com/embed/BG5WAG-A7Y4?si=MffE5IvoZOYsRvMw",
    cn_video: "https://www.youtube.com/embed/L0BowcgrOrs?si=dv3FuqrgSa5mjBJL",
    bm_video: "https://www.youtube.com/embed/h9ECtFA8KIQ?si=-AKBBk1mTjM1gLNW",
  },
  {
    icon: 'icon-referral',
    heading: t("how_to_referral_friend_join"),
    description: t("how_to_referral_desc_uf9"),
    en_video: "https://www.youtube.com/embed/PmKPU2oNhOA?si=8ajIa_ORQI8m662b",
    cn_video: "https://www.youtube.com/embed/uEHg7wQVP6I?si=0diK8RUUylmrbkbb",
    bm_video: "https://www.youtube.com/embed/eFmVD4xRJj0?si=hzD4IHI09VytKrJb",
  }];

const m3Card = [
{
    video_EN: "https://www.youtube.com/embed/RqvYG2BLOcs?si=2hKIX_58fzO3rcKv",
    video_MY: "https://www.youtube.com/embed/K1AK-ovLgsw?si=ofVXKgW0paGOe6_t",
    video_ZH: "https://www.youtube.com/embed/YnSc1Q48IKc?si=8Qd-NyHO9JtKJ861",
    heading :t('tutorial_title_m3'),
    description: t("tutorial_discription_m3"),
    card: 1
  },
];

// THIS OPTIONS ARE FOR MW99 MERCHANT REGARDING FR-10920
const mw99Card = [
  {
    icon: 'icon-deposit',
    heading: t("how_to_deposit"),
    description: t("how_to_deposit_desc_mw99"),
    en_video: "https://youtube.com/embed/QvzrMqsX9tA?feature=share",
    np_video: "https://youtube.com/embed/k6d17m43fyg?feature=share",
  },
  {
    icon: 'icon-sign-in-task',
    heading: t("how_to_register"),
    description: t("how_to_register_desc_mw99"),
    en_video: "https://youtube.com/embed/Fl4lyM5vUBQ?feature=share",
    np_video: "https://youtube.com/embed/ciZ9hkaPdA4?feature=share",
  },
  {
    icon: 'icon-withdrawal',
    heading: t("how_to_withdraw"),
    description: t("how_to_withdraw_desc_mw99"),
    en_video: "https://youtube.com/embed/iYabmCHhPio?feature=share",
    np_video: "https://youtube.com/embed/de1zMY3lDQE?feature=share",
  },
  {
    icon: 'icon-referral',
    heading: t("how_to_do_a_referral"),
    description: t("how_to_referral_desc_mw99"),
    en_video: "https://youtube.com/embed/TIgfcOMc1-I?feature=share",
    np_video: "https://youtube.com/embed/9-qPLOrEaCE?feature=share",
  }];

const videoUrl = computed(() => {
  if (mainStore.lang == "ms") {
    return "https://www.youtube.com/embed/8wcekRTYioI?si=84xA9_qiSif-CryL"
  } else if (mainStore.lang == "en") {
    return "https://www.youtube.com/embed/K7YUwaLJC5M?si=8m6dGiLdcR8jbqQN"
  } else if (mainStore.lang == "zh") {
    return "https://www.youtube.com/embed/IgmiswyPtfs?si=8f-nvroZ7mHjF0eH"
  }
  return null
})

const onSlideChange = () => {
  pauseVideo();
};

const pauseVideo = () => {
  const iframes = document.querySelectorAll(".tutorial-iframe");
  iframes.forEach((iframe) => {
    iframe.contentWindow.postMessage(
      '{"event":"command","func":"pauseVideo","args":""}',
      "*"
    );
  });
};

onMounted(() => {
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName("script")[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
});

const getCurrentCurrency = computed(() => {
    if (locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency) {
            return findCurrency
        }
        return ""
    }
    return ""
})

onMounted(() => {
  if (config.public.MERCHANT === 'goat77') {
    const tutorial = document.querySelector('.tutorial')
    if (!tutorial) return

    const isMobile = window.innerWidth <= 768

    tutorial.addEventListener('click', (e) => {
      const el = e.target.closest('.swiper-pagination-bullet-active')
      if (!el) return

      const paginationContainer = tutorial.querySelector('.swiper-pagination')
      if (!paginationContainer) return

      const bulletRect = el.getBoundingClientRect()
      const containerRect = paginationContainer.getBoundingClientRect()
      const scrollOffset = el.offsetLeft - (containerRect.width / 2) + (bulletRect.width / 2)

      paginationContainer.scrollTo({
        left: scrollOffset,
        behavior: 'smooth',
      })
    })
  }
})

</script>

<style scoped>
:deep(.swiper-pagination) {
  text-align: start !important;
}

@media (min-width: 768px) {
  :deep(.swiper-pagination) {
    max-width: fit-content !important;
  }
}

@media (max-width: 767px) {
  .tutorial-video {
    height: 175px !important;
  }

  :deep(.swiper-pagination) {
    bottom: 190px;
    text-align: center !important;
  }
}

:deep(.swiper-pagination-bullet-active) {
  background-color: #ffffff;
  width: 10px;
  height: 10px;
}
</style>
