<template>
    <div ref="quickLaunchBoxRef" v-if="(showDiary || menuList.length > 0) && quickLaunchBox" class="quickLaunchBox-v2" :class="[quickToggle ? 'vertical' : 'horizontal', { 'close': !quickLaunchBox }]">
        <button @click="quickToggle = !quickToggle" type="button" :class="isMobile ? 'w-[22px] h-[22px]' : 'w-6 h-6'" class="btn-quick-center absolute left-1/2 -translate-x-1/2 -top-8 grid place-content-center rounded-full">
            <div class="transform grid" :class="quickToggle ? 'rotate-180' : 'rotate-0'"><Icon iconClass="icon-dropup text-[10px]"></Icon></div>
        </button>
        <button @click="quickLaunchBox = false" type="button" :class="isMobile ? 'w-5 h-5 -left-4 -top-3' : '-left-2 -top-6 w-6 h-6'" class="btn-quick-box absolute grid place-content-center rounded-full"><i :class="isMobile ? 'text-[8px]' : 'text-[10px]'" class="icon-close"></i></button>
        <div v-if="quickToggle" class="flex justify-center gap-4 mb-2">
            <button v-if="!isBeginning" @click="goPrev" :class="isMobile ? 'w-[22px] h-[22px]' : 'w-6 h-6'" class="quick-toggle-nav quick-nav-prev absolute rounded-full grid place-content-center"><i :class="isMobile ? 'text-[10px]' : 'text-xs'" class="icon-up"></i></button>
            <button v-if="!isEnd" @click="goNext" :class="isMobile ? 'w-[22px] h-[22px]' : 'w-6 h-6'" class="quick-toggle-nav quick-nav-next absolute rounded-full grid place-content-center"><i :class="isMobile ? 'text-[10px]' : 'text-xs'" class="icon-down"></i></button>
        </div>
        <div ref="swiperWrapperRef" class="overflow-hidden" :class="{'swiper-container-wrapper px-1.5 sm:px-2 py-5 rounded-full' : quickToggle }">
            <Swiper
                :key="quickToggle ? 'vertical' : 'horizontal'"
                :modules="[Navigation, ...(quickToggle ? [] : [Autoplay, Pagination])]"
                :slides-per-view="quickToggle ? 4.5 : 1"
                :direction="quickToggle ? 'vertical' : 'horizontal'"
                :autoplay="!quickToggle ? { delay: 2000, disableOnInteraction: false } : false"
                :speed="1000"
                :pagination="{ clickable: true }"
                :grab-cursor="true"
                :loop="quickToggle ? false : true"
                class="mySwiper"
                @swiper="onSwiper"
                @slideChange="onSlideChange"
                >
                <SwiperSlide v-if="showDiary">
                    <div class="list flex justify-center items-center">
                        <button @click="!quickToggle ? quickToggle = true : diaryMission()" type="button" class="listed calendar">
                            <img v-if="isInHouseMerchant" class="w-full hover-enlarge" src="~/assets/img/icons/quick_calender_new.png" />
                            <img v-else-if="config.public.MERCHANT !='jj8'" class="w-full hover-enlarge" src="~/assets/img/icons/quick_calender.png" />
                            <img v-else  class="w-full hover-enlarge" :src="$pub(`/img/icons/calender.png`)" alt="">
                        </button>
                    </div>
                </SwiperSlide>
                <SwiperSlide v-for="m in menuList" :key="m.type">
                    <div class="list flex justify-center items-center">
                        <button v-if="m.type == 'leaderboard'" @click="!quickToggle ? quickToggle = true : handleLeaderboardClick()" type="button" class="listed" :class="m.type">
                            <img class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" />
                        </button>
                        <button v-else-if="m.type == 'vip' && [1].includes(config.public?.TMPL_TYPE) && isMobile" @click="!quickToggle ? quickToggle = true : handleVipClick()" type="button" class="listed" :class="m.type">
                            <img class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" />
                        </button>
                        <button v-else-if="m.type == 'sign_in_task'" @click="!quickToggle ? quickToggle = true : handleSignIntaskClick()" type="button" class="listed" :class="m.type">
                            <img class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" alt="sign_in_task">
                        </button>
                        <button v-else @click="handleClick(m)" type="button" class="listed" :class="m.type">
                            <img v-if="m.type == 'lucky_spin' && isInHouseMerchant" class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}_new.png?v=1`" />
                            <img v-else class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" />
                            <div v-if="m.type == 'angpow' && mainStore.angpau_isFixed" class="angpau_countdown">
                                {{ mainStore.angpau_isStarted ? $t("claim_now") : 
                                    `${dashboardStore.angpau_hours >= 0 ? dashboardStore.angpau_hours : 0}H:${dashboardStore.angpau_minutes >= 0 ? dashboardStore.angpau_minutes : 0}M:${dashboardStore.angpau_seconds >= 0 ? dashboardStore.angpau_seconds : 0}S`
                                }}
                            </div>
                        </button>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from 'swiper';
const config = useRuntimeConfig();
const { t } = useI18n();
const mainStore = useMainStore();
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const userStore = useUserStore();
const router = useRouter();
const localePath = useLocalePath();
const { isMobile } = useDevice();
const route = useRoute()

const isInHouseMerchant = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const swiperRef = ref(null)
const isBeginning = ref(true)
const isEnd = ref(false)

const onSlideChange = () => {
  if (swiperRef.value) {
    isBeginning.value = swiperRef.value.isBeginning
    isEnd.value = swiperRef.value.isEnd
  }
}

const onSwiper = (swiper) => {
  swiperRef.value = swiper
  isBeginning.value = swiper.isBeginning
  isEnd.value = swiper.isEnd
}

const goNext = () => swiperRef.value?.slideNext()
const goPrev = () => swiperRef.value?.slidePrev()

const quickLaunchBox = ref(true)
const swiperWrapperRef = ref(null)
const quickToggle = ref(false)
const quickLaunchBoxRef = ref(null)

let observer = null
let retryInterval = null

const adjustWidth = () => {
  const wrapper = swiperWrapperRef.value
  const box = quickLaunchBoxRef.value
  if (!wrapper || !box) return

  const slides = wrapper.querySelectorAll('.swiper-slide')
  if (!slides.length) return

  if (!quickToggle.value && slides.length > 4) {
    const slideWidth = isMobile ? 13 : 17
    const totalWidth = `${slideWidth * slides.length}px`
    box.style.setProperty('width', totalWidth, 'important')
  }
}

const waitUntilSlidesRender = () => {
  retryInterval = setInterval(() => {
    const wrapper = swiperWrapperRef.value
    const slides = wrapper?.querySelectorAll('.swiper-slide') || []
    if (slides.length > 0) {
      clearInterval(retryInterval)
      adjustWidth()
    }
  }, 100)
}

const observeSlides = () => {
  const wrapper = swiperWrapperRef.value
  if (!wrapper) return

  if (observer) observer.disconnect()

  observer = new MutationObserver(() => {
    adjustWidth()
  })

  observer.observe(wrapper, {
    childList: true,
    subtree: false
  })
}

const adjustHeight = () => {
  if (quickToggle.value && swiperWrapperRef.value) {
    const wrapper = swiperWrapperRef.value
    const slides = wrapper.querySelectorAll('.swiper-slide')
    if (!slides.length) return

    const slideHeight = isMobile ? 45 + 15 : 60 + 20
    const visibleSlides = 4.5
    const padding = 20

    const totalHeight = (slideHeight * visibleSlides) + padding
    wrapper.style.maxHeight = `${totalHeight}px`
  }
}

watch(quickToggle, async (val) => {
  await nextTick()
  if (val && swiperRef.value) {
    swiperRef.value.update()    
  }
  adjustHeight()
})

const handleVipClick = () => {
    if (userStore.loggedIn) {
      navigateTo(localePath('/my-vip'));
    } 
    else {
      navigateTo(localePath('/vip'));
    }
};

const handleSignIntaskClick = () => {
    if (userStore.loggedIn) {
        navigateTo(localePath('/sign-in-task') )
    }
    else {
        mainStore.loginModal = true;
    }
}

const handleClick = (m) => {
    if (!quickToggle.value) {
        quickToggle.value = true
    }
    else if(m.type == 'vip' && [1].includes(config.public?.TMPL_TYPE) && userStore.loggedIn && !['production'].includes(config.public.ENV)) {
        navigateTo(localePath('/my-vip'))
    }
    else {
      navigateTo(localePath(m.url))
    }
}

const diaryMission = () => {
    if (userStore.loggedIn && !isAutomationPage.value && [1].includes(config.public?.TMPL_TYPE)) {
        navigateTo(localePath('/mission-diary'))
    } 
    else if(userStore.loggedIn && !isAutomationPage.value) {
        mainStore.missionDailyModal = true;
    }
    else {
        mainStore.loginModal = true;
    }
};

const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

const handleLeaderboardClick = () => {
    if (isMobile) router.push(localePath("/leaderboard"));
    else mainStore.leaderboardModal = true;
};

const pageSlugMapping = {
    lucky_wheel: "lucky_spin",
    tournament: "leaderboard",
};

const menuList = computed(() => {
    if (
        !menuStore.ready ||
        !dashboardStore.ready ||
        !dashboardStore.data.currency
    ) {
        return [];
    }
    var buildMenuList = [];

    if (
        menuStore.data?.reward[dashboardStore.data.currency]?.side.indexOf(
            "predictor"
        ) > -1
    ) {
        buildMenuList.push({
            cat_id: "",
            message: t("predictor"),
            type: "predictor",
            width: 0,
            url: `/football-prediction`,
        });
    }

    if (
        menuStore.data.reward[dashboardStore.data.currency] &&
        menuStore.data.reward[dashboardStore.data.currency]?.side
    ) {
        for (
            let i = 0;
            i < menuStore.data.reward[dashboardStore.data.currency]?.side.length;
            i++
        ) {
            var shortcut =
                menuStore.data.reward[dashboardStore.data.currency]?.side[i];
            if (shortcut == "predictor") {
                continue;
            }
            let translateSlug = pageSlugMapping[shortcut];
            let displayName = translateSlug ? t(translateSlug) : shortcut;
            if (shortcut != 'angpow') {
                buildMenuList.push({
                    cat_id: "",
                    message: displayName,
                    type: translateSlug ? translateSlug : shortcut,
                    width: 0,
                    url: `/${translateSlug ? translateSlug.replace("_", "-") : shortcut}`,
                });
            }
        }
    }
    
    if (dashboardStore.data && dashboardStore.data.angpow && dashboardStore.data.angpow.left_icon && dashboardStore.data.angpow.left_icon == 1) {
        buildMenuList.push({
            cat_id: "",
			message: t("angpow"),
            type: 'angpow',
            width: 0,
            url: `/angpow`,
        });
    }

    return buildMenuList;
});

const showDiary = computed(() => {
    if (userStore.loggedIn && dashboardStore.ready && dashboardStore.data && dashboardStore.data.diary && dashboardStore.data.diary.sidebarsetting && dashboardStore.data.diary.sidebarsetting == '1') {
        return true;
    }
    return false
});

onMounted(async () => {
    await nextTick()
    adjustHeight()
    waitUntilSlidesRender()
    observeSlides()
    window.addEventListener('resize', adjustWidth())
    window.addEventListener('resize', adjustHeight)
})

onUnmounted(() => {
    if (observer) observer.disconnect()
    if (retryInterval) clearInterval(retryInterval)
    window.removeEventListener('resize', adjustWidth())
    window.removeEventListener('resize', adjustHeight)
})

watchEffect(() => {
    if (!quickToggle.value && (menuList.value.length > 0 || showDiary.value)) {
        nextTick(() => {
        setTimeout(() => {
            adjustWidth()
        }, 0)
        })
    }
})
</script>

<style scoped>
.quickLaunchBox-v2 {
    position: fixed;
    z-index: 10;
    right: 12px;
}

.quickLaunchBox-v2.close {
    animation: growClose 1s ease-in-out forwards;
}

@keyframes growClose {
    0% {
        transform: scale(1);
        opacity: 1;
    }
    100% {
        transform: scale(0);
        opacity: 0;
    }
}

.quickLaunchBox-v2.horizontal {
    width: 70px;
    animation: growDown 1s ease-in-out forwards;
    bottom: 120px;
}

.desktop .quickLaunchBox-v2.horizontal .swiper {
    height: 90px;
}

.mobile .quickLaunchBox-v2.horizontal {
    width: 50px;
    bottom: 100px;
}

@keyframes growDown {
    0% {
        transform: scale(0);
        opacity: 0;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
}

.quickLaunchBox-v2 .listed {
    width: 60px;
}

.mobile .quickLaunchBox-v2 .listed {
    width: 45px;
}

.quickLaunchBox-v2 .listed img {
    object-fit: fill;
}

.quickLaunchBox-v2.vertical {
    bottom: 80px;
    text-align: center;
    touch-action: none !important;
    animation: growUp 1s ease-in-out forwards;
    transform-origin: bottom center;
}

@keyframes growUp {
    0% {
        transform: scaleY(0);
        opacity: 0;
    }
    80% {
        transform: scaleY(1.05);
        opacity: 1;
    }
    100% {
        transform: scaleY(1);
    }
}

.quickLaunchBox-v2.vertical .swiper-container-wrapper {
    height: auto;
    transition: max-height 0.3s ease;
    width: 75px;
    margin: auto;
}

.mobile .quickLaunchBox-v2.vertical .swiper-container-wrapper {
    width: 60px;
}

.quickLaunchBox-v2.vertical .swiper-slide:not(:last-child) {
    margin-bottom: 20px;
}

.mobile .quickLaunchBox-v2.vertical .swiper-slide:not(:last-child) {
    margin-bottom: 15px;
}

.quickLaunchBox-v2.vertical .quick-toggle-nav {
	left: 50% !important;
	transform: translateX(-50%);
	z-index: 999;
}

.quickLaunchBox-v2.vertical .quick-nav-prev {
	top: -5px;
}

.quickLaunchBox-v2.vertical .quick-nav-next {
	bottom: -10px;
}

/* .listed.lucky_spin {
    -webkit-animation: spin 5s linear infinite;
    animation: spin 5s linear infinite;
} */

@-webkit-keyframes spin {
  0% { -webkit-transform: rotate(0deg); }
  100% { -webkit-transform: rotate(360deg); }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.listed.leaderboard {
    display: inline-block;
    animation: heartbeat 1.1s infinite;
    animation-timing-function: ease-in-out;
}
@keyframes heartbeat {
    0%   { transform: scale(1); }
    14%  { transform: scale(1.1); }
    28%  { transform: scale(1); }
    42%  { transform: scale(1.1); }
    70%  { transform: scale(1); }
    100% { transform: scale(1); }
}

.listed.vip {
    display: inline-block;
    animation: pulse 1.3s infinite;
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
}

@keyframes pulse {
    0% {
        transform: scale(1);
        /* box-shadow: 0 0 0 0 rgba(255, 170, 60, 0.7); */
    }
    50% {
        transform: scale(1.1);
        /* box-shadow: 0 0 0 12px rgba(255, 170, 60, 0); */
    }
    100% {
        transform: scale(1);
        /* box-shadow: 0 0 0 0 rgba(255, 170, 60, 0); */
    }
}

.listed.calendar {
    position: relative;
    animation: swing 0.8s ease-in-out infinite alternate;
    transform-origin: center -80px;
}

.listed.angpow{
    position: relative;
    animation: wobble 1s ease infinite;
    transform-origin: center -80px;
}

@keyframes swing {
    from { transform: rotate(-2deg); }
    to { transform: rotate(2deg); }
}

@keyframes wobble {
    0%, 100% {
        -webkit-transform: translateX(0%);
        transform: translateX(0%);
        -webkit-transform-origin: 50% 50%;
        transform-origin: 50% 50%;
    }

    15% {
        -webkit-transform: translateX(-15px) rotate(-10deg);
        transform: translateX(-15px) rotate(-10deg);
    }

    30% {
        -webkit-transform: translateX(calc(15px / 2)) rotate(10deg);
        transform: translateX(calc(15px / 2)) rotate(10deg);
    }

    45% {
        -webkit-transform: translateX(calc(-15px / 2)) rotate(calc(-10deg / 1.8));
        transform: translateX(calc(-15px / 2)) rotate(calc(-10deg / 1.8));
    }

    60% {
        -webkit-transform: translateX(calc(15px / 3.3)) rotate(calc(10deg / 3));
        transform: translateX(calc(15px / 3.3)) rotate(calc(10deg / 3));
    }

    75% {
        -webkit-transform: translateX(calc(-15px / 5.5)) rotate(calc(-10deg / 5));
        transform: translateX(calc(-15px / 5.5)) rotate(calc(-10deg / 5));
    }
}

.angpau_countdown {
    font-size: 8px;
}

.mobile .angpau_countdown {
    font-size: 7px;
}

.mySwiper :deep(.swiper-pagination-bullets) {
    width: 120px !important;
    top: unset !important;
    bottom: 0px !important;
    padding: 0 !important;
}

.mySwiper :deep(.swiper-pagination-bullet-active) {
    background: var(--primary) !important;
}

.mySwiper :deep(.swiper-pagination-bullet) {
    background: #313030;
}

@media (max-width: 991px) {
    .mySwiper :deep(.swiper-pagination-bullet) {
        width: 8px !important;
        height: 8px !important;
        margin: 0px 3px !important;
    }
}
</style>
