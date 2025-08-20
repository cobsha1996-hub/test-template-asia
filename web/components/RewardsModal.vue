<template>
  <FullScreenOverlay v-if="menuList?.length > 0" :styleClasses="[{ zIndex: 1003 },{ backdropFilter: 'blur(20px)' }]" :show="mainStore.rewardsModal" :maxWidth="999999" wrapperClass="rewards-modal-wrapper" classes="relative rewards-modal">
    <button @click="closeRewardsModal" type="button" class="absolute top-3 right-3 z-10"><i class="icon-close text-lg"></i></button>
    
    <div v-if="!mainStore.rewardsAngpowModal" class="text-center max-w-[175px] sm:max-w-[250px] mx-auto -mt-6 mb-1 sm:my-1">
      <img class="rewards" src="~/assets/img/rewards/rewards.png">
    </div>

    <div v-if="mainStore.rewardsModal" class="w-full">
      <div v-if="!mainStore.rewardsAngpowModal && menuList.length > 1" class="relative max-w-[365px] sm:max-w-[465px] mx-auto">
        <button v-if="sliderActiveIndex == 1" @click="goPrev" class="absolute z-50 top-[9px] sm:top-[11px] left-1 transform rotate-180">
          <i class="icon-double-right-arrow md:text-xl grid"></i>
        </button>
        <button v-if="sliderActiveIndex == 0" @click="goNext" class="absolute z-50 top-[9px] sm:top-[11px] right-1">
          <i class="icon-double-right-arrow md:text-xl grid"></i>
        </button>
      </div>
      <Swiper
        v-show="!mainStore.rewardsAngpowModal"
        @swiper="setThumbsSwiper"
        :loop="true"
        :spaceBetween="0"
        dir="rtl"
        :centeredSlides="true"
        :slidesPerView="3"
        :slidesPerGroup="1"
        :freeMode="true"
        :watchSlidesProgress="true"
        :modules="modules"
        :class="{ 'center' : sliderActiveIndex == 1}"
        class="mySwiper !px-6 md:!px-8 mb-4 sm:mb-5 max-w-[365px] sm:max-w-[465px] mx-auto"
        :touchRatio="1"
        :touchAngle="45"
        :simulateTouch="true"
        :shortSwipes="true"
        :longSwipes="true"
        :longSwipesRatio="0.5"
        :longSwipesMs="300"
        :followFinger="true"
        :threshold="5"
        :resistance="true"
        :resistanceRatio="0.85"
        :allowTouchMove="true"
        :touchStartPreventDefault="false"
        :touchStartForcePreventDefault="false"
        :touchMoveStopPropagation="false"
        :iOSEdgeSwipeDetection="false"
        :iOSEdgeSwipeThreshold="20"
        :touchEventsTarget="'container'"
        :preventInteractionOnTransition="false"
      >
        <SwiperSlide class="!w-auto mr-2 sm:mr-3 first:mr-0" v-for="m in menuList" :key="m.id">
          <div class="rewards-list whitespace-nowrap cursor-pointer text-center text-sm sm:text-base min-w-[100px] sm:min-w-[125px] py-1.5 sm:py-2 rounded-full">{{ m.message }}</div>
        </SwiperSlide>
      </Swiper>
      <Swiper
        @swiper="setMainSwiper"
        @slideChange="onSlideChange"
        :loop="true"
        :slidesPerView="1"
        :speed="1000"
        :thumbs="{ swiper: thumbsSwiper }"
        :modules="modules"
        :allowTouchMove="canSwipe"
        :allowSlideNext="canSwipe"
        :allowSlidePrev="canSwipe"
        class="mySwiper"
        :touchRatio="1"
        :touchAngle="45"
        :simulateTouch="true"
        :shortSwipes="true"
        :longSwipes="true"
        :longSwipesRatio="0.5"
        :longSwipesMs="300"
        :followFinger="true"
        :threshold="5"
        :resistance="true"
        :resistanceRatio="0.85"
        :grabCursor="true"
        :preventClicks="false"
        :preventClicksPropagation="false"
        :noSwiping="false"
        :noSwipingClass="'swiper-no-swiping'"
        :noSwipingSelector="null"
        :touchStartPreventDefault="false"
        :touchStartForcePreventDefault="false"
        :iOSEdgeSwipeDetection="false"
        :iOSEdgeSwipeThreshold="20"
        :touchEventsTarget="'container'"
        :preventInteractionOnTransition="false"
      >
      <SwiperSlide v-for="m in menuList" :key="m.id">
          <div v-if="m.type === 'lucky_spin' && visitedSlides.includes(m.id)" class="rewards-main-slider max-w-[500px] mx-auto px-3 sm:px-0 overflow-y-auto none-scrollbar">
            <RewardsLuckyWheel @spinning="spinning = $event" />
          </div>
          <div v-else-if="m.type === 'angpow' && visitedSlides.includes(m.id)" :class="{ 'rewards-main-slider overflow-y-auto none-scrollbar max-w-[500px] mx-auto' : !mainStore.rewardsAngpowModal }" class="px-3 sm:px-0">
            <RewardsAngpow />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
    <div v-if="!mainStore.rewardsAngpowModal" class="texl-xl py-3 sm:py-6">
        <Checkbox v-model="hideToday" class="text-black">{{$t("hide_for_today")}}</Checkbox>
    </div>
  </FullScreenOverlay>
</template>
<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { FreeMode, Navigation, Thumbs } from 'swiper'
import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'
const modules = [FreeMode, Navigation, Thumbs]
const mainStore = useMainStore()
const { t } = useI18n();
const menuStore = useMenuStore();
const userStore = useUserStore()
const dashboardStore = useDashboardStore();
const spinning = ref(false)
const thumbsSwiper = ref(null)
const checkStorage = ref(false);
const mainSwiper = ref(null)

const canSwipe = computed(() => {
  return menuList.value.length > 1 && !mainStore.rewardsAngpowModal && !spinning.value
})

// Android detection
const isAndroid = ref(false)

onMounted(() => {
  // Detect Android
  isAndroid.value = /Android/i.test(navigator.userAgent)
  
  // Android-specific touch handling
  if (isAndroid.value) {
    // More selective touch handling for Android
    document.addEventListener('touchstart', function(e) {
      const swiperElement = e.target.closest('.swiper')
      if (swiperElement) {
        // Only prevent default for horizontal swipes, allow vertical scrolling
        const touch = e.touches[0]
        if (touch) {
          // Store initial touch position for comparison
          swiperElement._touchStartX = touch.clientX
          swiperElement._touchStartY = touch.clientY
        }
      }
    }, { passive: true })
    
    document.addEventListener('touchmove', function(e) {
      const swiperElement = e.target.closest('.swiper')
      if (swiperElement && swiperElement._touchStartX !== undefined) {
        const touch = e.touches[0]
        if (touch) {
          const deltaX = Math.abs(touch.clientX - swiperElement._touchStartX)
          const deltaY = Math.abs(touch.clientY - swiperElement._touchStartY)
          
          // Only prevent default for horizontal swipes (when horizontal movement > vertical movement)
          if (deltaX > deltaY && deltaX > 10) {
            e.preventDefault()
          }
        }
      }
    }, { passive: false })
    
    document.addEventListener('touchend', function(e) {
      const swiperElement = e.target.closest('.swiper')
      if (swiperElement) {
        // Clean up touch start positions
        delete swiperElement._touchStartX
        delete swiperElement._touchStartY
      }
    }, { passive: true })
  }
})

const setThumbsSwiper = (swiperInstance) => {
  thumbsSwiper.value = swiperInstance
  if (isAndroid.value && swiperInstance) {
    // Android-specific initialization
    nextTick(() => {
      if (swiperInstance && swiperInstance.update) {
        swiperInstance.update()
      }
    })
  }
}

const setMainSwiper = (swiper) => {
  mainSwiper.value = swiper
  if (isAndroid.value && swiper) {
    // Android-specific initialization
    nextTick(() => {
      if (swiper && swiper.update) {
        swiper.update()
      }
    })
  }
}

const sliderActiveIndex = ref(0)
const visitedSlides = ref([])
const onSlideChange = (e) => {
  const index = e.realIndex 
  const id = menuList.value[index]?.id
  if (id && !visitedSlides.value.includes(id)) {
    visitedSlides.value.push(id)
  }
  sliderActiveIndex.value = index
}

onMounted(() => {
  visitedSlides.value.push(sliderActiveIndex.value)
})

const goPrev = () => mainSwiper.value?.slidePrev()
const goNext = () => mainSwiper.value?.slideNext()

// Watch for changes in rewardsAngpowModal to properly handle Swiper cleanup
watch(() => mainStore.rewardsAngpowModal, (newValue) => {
  if (mainSwiper.value) {
    // Force Swiper to reinitialize when thumbs state changes
    nextTick(() => {
      if (mainSwiper.value) {
        mainSwiper.value.update()
      }
    })
  }
})

// Watch for modal close to properly destroy Swipers
watch(() => mainStore.rewardsModal, (newValue) => {
  if (!newValue) {
    // Destroy Swipers when modal is closed
    if (mainSwiper.value) {
      mainSwiper.value.destroy(true, true)
      mainSwiper.value = null
    }
    if (thumbsSwiper.value) {
      thumbsSwiper.value.destroy(true, true)
      thumbsSwiper.value = null
    }
  }
})

const buildMenuListReady = ref(false)

const menuList = computed(() => {
    if (!menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return [];
    }
    var buildMenuList = [];

    if (menuStore.data.reward[dashboardStore.data.currency]?.side.indexOf("lucky_wheel") > -1) {
        buildMenuList.push({
            id: 0,
            message: t("lucky_spin"),
            type: "lucky_spin",
        });
    }
        
    if (dashboardStore.data && dashboardStore.data.angpow && dashboardStore.data.angpow.left_icon && dashboardStore.data.angpow.left_icon == 1) {
      buildMenuList.push({
          id: 1,
          message: t("angpow"),
          type: 'angpow',
      });
    }
    
    buildMenuListReady.value = true
    return buildMenuList;
});

watch([buildMenuListReady, checkStorage], ([isMenuReady, isCheckStorage]) => {
    if (isMenuReady && isCheckStorage) {
      mainStore.rewardsModal = menuList.value.length > 0;
    }
});


const closeRewardsModal = () => {
  if (mainStore.rewardsAngpowModal) {
    mainStore.rewardsAngpowModal = false
  } else {
    // Destroy Swipers before closing modal
    if (mainSwiper.value) {
      mainSwiper.value.destroy(true, true)
      mainSwiper.value = null
    }
    if (thumbsSwiper.value) {
      thumbsSwiper.value.destroy(true, true)
      thumbsSwiper.value = null
    }

    mainStore.rewardsModal = false
  }
}

const hideToday = ref(false);
watch(() => hideToday.value, () => {
    if (hideToday.value) {
        const today = new Date().toISOString().split('T')[0]
        window.localStorage.setItem("dontShowRewardsModal", today);
    } else {
        window.localStorage.removeItem("dontShowRewardsModal")
    }
})

watch(() => userStore.loggedIn, (loggedIn) => {
  var getRewardsModalShow = window.localStorage.getItem('dontShowRewardsModal');
  const today = new Date().toISOString().split('T')[0]
  if(loggedIn && getRewardsModalShow != today) {
    mainStore.rewardsModal = true;
  }
})

onMounted(() => {
    var getRewardsModalShow = window.localStorage.getItem('dontShowRewardsModal');
    const today = new Date().toISOString().split('T')[0]
    if (getRewardsModalShow != today) {
        mainStore.rewardsModal = true;
        checkStorage.value = true
    }
})
</script>
<style scoped>
  .rewards-main-slider {
    height: calc(var(--window-height) - 287px);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-y pinch-zoom;
  }

  ::v-deep(.center .swiper-wrapper) {
    justify-content: left !important;
  }

  .rewards-list {
    border: 1px solid var(--line);
  }

  .swiper-slide-thumb-active .rewards-list {
    background: var(--bg-main-2);
    border-color: transparent;
  }

  ::v-deep(.o-checkbox) {
    width: 20px;
    height: 20px;
    border: 2px solid #707070;
    border-radius: 4px;
  }

  ::v-deep(.o-checkbox::after) {
    top: calc(50% - 0.1em);
  }

  ::v-deep(.o-checkbox-label) {
    font-size: 16px;
    color: #fff;
  }

  .rewards-modal .icon-close::before {
    color: var(--line);
  }

  .rewards-modal .icon-double-right-arrow::before {
    color: var(--primary);
  }

  /* Android-specific touch improvements */
  ::v-deep(.swiper) {
    touch-action: pan-y pinch-zoom;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    -webkit-transform: translateZ(0);
    -moz-transform: translateZ(0);
    -ms-transform: translateZ(0);
    -o-transform: translateZ(0);
    transform: translateZ(0);
    -webkit-backface-visibility: hidden;
    -moz-backface-visibility: hidden;
    -ms-backface-visibility: hidden;
    backface-visibility: hidden;
    -webkit-perspective: 1000;
    -moz-perspective: 1000;
    -ms-perspective: 1000;
    perspective: 1000;
    /* Allow vertical scrolling */
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  ::v-deep(.swiper-slide) {
    touch-action: pan-y pinch-zoom;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    /* Ensure vertical scrolling works */
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  /* Improve touch responsiveness on Android */
  ::v-deep(.swiper-wrapper) {
    touch-action: pan-y pinch-zoom;
    -webkit-overflow-scrolling: touch;
    /* Ensure vertical scrolling works */
    overflow-y: visible;
  }

  /* Additional Android touch improvements */
  ::v-deep(.swiper-container) {
    -webkit-overflow-scrolling: touch;
  }

  /* Prevent text selection during swiping */
  ::v-deep(.swiper-slide *) {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
  }

  /* Android-specific fixes */
  ::v-deep(.swiper) {
    -webkit-transform: translateZ(0);
    -moz-transform: translateZ(0);
    -ms-transform: translateZ(0);
    -o-transform: translateZ(0);
    transform: translateZ(0);
    -webkit-backface-visibility: hidden;
    -moz-backface-visibility: hidden;
    -ms-backface-visibility: hidden;
    backface-visibility: hidden;
    -webkit-perspective: 1000;
    -moz-perspective: 1000;
    -ms-perspective: 1000;
    perspective: 1000;
  }

  /* Force hardware acceleration on Android */
  ::v-deep(.swiper-wrapper) {
    -webkit-transform: translate3d(0, 0, 0);
    -moz-transform: translate3d(0, 0, 0);
    -ms-transform: translate3d(0, 0, 0);
    -o-transform: translate3d(0, 0, 0);
    transform: translate3d(0, 0, 0);
  }

  /* Android touch event handling */
  ::v-deep(.swiper-slide) {
    -webkit-transform: translate3d(0, 0, 0);
    -moz-transform: translate3d(0, 0, 0);
    -ms-transform: translate3d(0, 0, 0);
    -o-transform: translate3d(0, 0, 0);
    transform: translate3d(0, 0, 0);
    /* Allow vertical scrolling within slides */
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  @media (max-width: 639px) {
    .rewards-main-slider {
      height: calc(var(--window-height) - 178px)
    }
    ::v-deep(.o-checkbox) {
      width: 18px;
      height: 18px;
    }
    ::v-deep(.o-checkbox-label) {
      font-size: 14px;
      margin-top: 2px;
    }
  }
</style>