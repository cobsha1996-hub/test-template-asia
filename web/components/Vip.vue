<template>
	<div v-if="allowAccess" class="pb-0 md:pb-5 vippage-bg" :class="{ 'mobile': isMobile }">
        <MobileQuickNav v-if="Champ191Prod && isMobile" @back="onBack" :title="$t('vip')">
        </MobileQuickNav>
		<div class="container mobile_no_padding">
            <div v-if="!bannerStore.ready" class="skeleton w-full">
                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
            </div>
            <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden mb-[-20px] md:mb-[-50px]">
                <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}">
                    <template #default={card}>
                        <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                            <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                        </div>
                    </template>
                </CardSlider>
            </div>

            <div class="flex justify-center gap-2 md:gap-6 mb-3 md:mb-6 relative z-[2]" :class="{'mt-8 md:mt-20' : bannerStore.ready && banners.length < 1}">
                <div class="relative max-w-[175px] sm:max-w-[300px] md:max-w-[350px] lg:max-w-[550px] w-full rounded-2xl bg-vip-bonus">
                    <div class="max-w-[150px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-[450px] mx-auto">
                        <div class="absolute top-[-15px] sm:top-[-25px] md:top-[-45px] mx-auto left-0 right-0">
                            <Dotted>{{ $t('explosive_prize_show') }}</Dotted>
                        </div>
                        <div class="pt-8 sm:pt-12 md:pt-16 pb-3 md:pb-6 text-[7px] sm:text-xs md:text-sm">
                            <div class="flex items-center vtitle">
                                <div class="font-bold w-1/3 uppercase">{{ $t('date') }}</div>
                                <div class="font-bold text-center w-1/3 uppercase">{{ $t('member') }}</div>
                                <div class="text-right font-bold w-1/3 uppercase">{{ $t('bonus') }}</div>
                            </div>
                            <VipTicker v-model="explosiveList" :loaded="loaded" :rows="6"></VipTicker>
                        </div>
                    </div>
                </div>

                <div class="relative max-w-[170px] sm:max-w-[300px]  md:max-w-[350px] lg:max-w-[550px] w-full rounded-2xl bg-vip-bonus">
                    <div class="max-w-[150px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-[450px] mx-auto">
                        <div class="absolute top-[-15px] sm:top-[-25px] md:top-[-45px] mx-auto left-0 right-0">
                            <Dotted>{{ $t('bonus_display') }}</Dotted>
                        </div>
                        <div class="pt-8 sm:pt-12 md:pt-16 pb-3 md:pb-6 text-[7px] sm:text-xs md:text-sm">
                            <div class="flex items-center vtitle">
                                <div class="font-bold w-1/3 uppercase">{{ $t('date') }}</div>
                                <div class="font-bold text-center w-1/3 uppercase">{{ $t('member') }}</div>
                                <div class="text-right font-bold w-1/3 uppercase">{{ $t('bonus') }}</div>
                            </div>
                            <VipTicker v-model="bonusList" :loaded="loaded" :rows="6"></VipTicker>
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="loaded && vipList.card.length > 0" class="relative mt-[20px] md:mt-10 mb-[20px] md:mb-10 h-[155px] md:h-[225px] overflow-hidden w-full">
                <Swiper :effect="'cards'" :grabCursor="true" :modules="modules" class="mySwiper" :pagination="{clickable: true,}" :navigation="true" @slideChange="onSlideChange">
                    <SwiperSlide v-for="i in vipList.card" :key="i.level">
                        <div class="relative">
                            <img class="w-[250px] md:w-[400px]" :src="getBG(i.level)" alt="vip_bg">

                            <img v-if="i.img" class="vip_icon" :src="i.img" alt="vip_icon">
                            <img v-else class="vip_icon" :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/vip${i.level}.png?v=2`" alt="vip_icon">

                            <div class="vip_content">
                                <div class="font-bold text-base md:text-xl text-[#fff] text-shadow">{{i.level_name}}</div>
                                <div class="font-bold text-sm md:text-base text-[#fff] text-shadow">{{i.level_name}}</div>
                                <div class="font-bold text-sm md:text-base text-[#fff] text-shadow mt-[20px] md:mt-10">{{$t("points")}} >= {{ $fn(i.points,2) }}</div>
                                <div class="font-bold text-sm md:text-base text-[#fff] text-shadow">{{$t("deposit")}} >= {{ $fn(i.deposit,2) }}</div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
            <div v-else class="skeleton relative mt-[20px] md:mt-10 mb-[20px] md:mb-10 h-[225px] overflow-hidden w-full"></div>
            
            <div class="w-full mb-8 text-center">
                <button @click="navigateVIP()" class="btn btn-primary min-w-[200px]">{{ $t("redeem_vip_bonus") }}</button>
            </div>

            <div v-if="dashboardStore.ready && (dashboardStore.data?.vip_display_setting?.display_vip_info_table == '1' || dashboardStore.data?.vip_display_setting?.display_gaming_credits == '1')" class="vip-box p-[20px]">
                <div class="flex relative">
                    <div v-if="dashboardStore.ready && dashboardStore.data?.vip_display_setting?.display_vip_info_table == '1'" @click="tab = 'privillege'" class="cursor-pointer grow text-center vip-box-text font-bold text-sm md:text-base" :class="tab == 'privillege' ? 'active' : ''" ref="tab_privillege">{{$t("member_privillege")}}</div>
                    <div v-if="dashboardStore.ready && dashboardStore.data?.vip_display_setting?.display_gaming_credits == '1'" @click="tab = 'credits'" ref="tab_credits" class="cursor-pointer grow text-center vip-box-text font-bold text-sm md:text-base"  :class="tab == 'credits' ? 'active' : ''">{{ $t("vip_points") }}</div>
                    <div class="h-[5px] vip-indicator transition-all duration-300 absolute bottom-[-15px] md:bottom-[-20px]" :style="typeIndicatorPosition"></div>
                </div>
                <div v-show="tab == 'privillege'" class="mt-8">
                    <VipPrivillege :data="vipList"/>
                </div>

                <div v-if="dashboardStore.ready && dashboardStore.data?.vip_display_setting?.display_gaming_credits == '1'" v-show="tab == 'credits'" class="mt-8">
                    <VipCredits />
                </div>
            </div>
		</div>

        <FooterSEO v-if="isMobile" class="px-[10px] bg-[var(--footer-top-color)]" />

        <Modal :show="vipModal" @close="vipModal = false" clickClose :maxWidth="800">
            <div v-if="selectedData" class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="vipModal = false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
                <div class="flex items-center justify-center border-b border-color-line font-bold text-[14px] text-[var(--primary)] p-[10px]">
                    {{ selectedData.gift_name }}
                </div>
                <div class="overflow-auto mt-5">
                    <img v-if="selectedData.gift_img" style="max-width: 280px; margin: 0 auto;" :src="selectedData.gift_img" />
                </div>
            </div>
        </Modal>
	</div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-cards';
import { Navigation, Pagination, EffectCards } from 'swiper';

const {isMobile} = useDevice()
const config = useRuntimeConfig();
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const modules =  ref([Navigation, Pagination, EffectCards]);
const router = useRouter();
const route = useRoute()
const localePath = useLocalePath();

const getBG = (e) => {
    if (e == 0) {
        return `${config.public.STATIC_ROOT}img/vip/vip_bg_0.png`; 
    } else {
        let rankCategory = Math.floor((e - 1) / 10)
        if (rankCategory > 4) {
            rankCategory = 4
        }
        return `${config.public.STATIC_ROOT}img/vip/vip_bg_${rankCategory}.png`;
    }
}
const vipModal = ref(false);
const openModal = () => {
    vipModal.value = true
}
provide('openModal',openModal)
const loaded = ref(false)
provide('loaded',loaded)

const {$api, $toast} = useNuxtApp()
onMounted(() => {
    getVipList();
})

const triggerLogin = inject('triggerLogin')
const userStore = useUserStore()
const navigateVIP = () => {
    if (!userStore.loggedIn) {
      triggerLogin()
    }else{
      router.push(localePath('/my-vip'))
    }
}

const tab_privillege = ref();
const tab_credits = ref();

const tab = ref(dashboardStore.data?.vip_display_setting?.display_vip_info_table == '1' ? 'privillege' : 'credits')
watch(
    ()=> dashboardStore.ready,
    () => {
        tab.value = dashboardStore.data?.vip_display_setting?.display_vip_info_table == '1' ? 'privillege' : 'credits'
    }
)
const typeIndicatorPosition = computed(() => {
    let width = '50%'
    let left = `${(tab.value == 'privillege' ? 0 : 1) / 2 * 100}%`
    if (dashboardStore.ready && dashboardStore.data?.vip_display_setting?.display_gaming_credits != '1' ) {
        width = '100%'
         left = `0 / 2 * 100}%`

    }
    if (dashboardStore.ready && dashboardStore.data?.vip_display_setting?.display_vip_info_table != '1' ) {
        width = '100%'
        left = `0 / 2 * 100}%`
    }
    return {
        width: width, 
        left: left
    }
})

const vipList = ref(null);
const vip_privilege_data = ref([]);
const explosiveList = ref([])
const bonusList = ref([])
provide('vip_privilege_data', vip_privilege_data)
const getVipList = async () => {
    const res = await $api('vip/general-vip-details', {});
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    vipList.value = res.data;
    vip_privilege_data.value = res.data.data;
    explosiveList.value = res.data.daily_top
    bonusList.value = res.data.monthly_top

    setTimeout(() => {
        loaded.value = true;
    }, 500);
}

const sliderActiveIndex = ref(0)
const onSlideChange = (e) => {
    sliderActiveIndex.value = e.activeIndex
}

const selectedData = computed(() => {
    let d = toRaw(vip_privilege_data.value).find(obj => obj.level == sliderActiveIndex.value)
    if (d) {
        return {
            upgrade_bonus: d.upgrade_bonus,
            birthday_bonus: d.birthday_bonus,
            month_bonus: typeof d.month_bonus == 'undefined' ? 0 : d.month_bonus.amount ? d.month_bonus.amount : d.month_bonus ? d.month_bonus : 0,
            monthly_aid: d.monthly_aid,
            weekly_aid: d.weekly_aid,
            daily_aid: d.daily_aid,
            gift_name: d.gift,
            gift_img: d.gift_img,
            holiday_bonus: d.holiday_bonus,
            week_bonus: d.week_bonus && d.week_bonus.amount ? d.week_bonus.amount : 0,
        }
    }
})
provide('selectedData', selectedData)

const slide = ref(0);
const {locale} = useI18n()
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.vip) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].vip.length; i++) {
            if (bannerStore.data[locale.value].vip[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].vip[i]);
            }
        }
    }
    return bannerList;
})
const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
}


const defaultCurrency = ref("");
watchEffect(() => {
	if(menuStore.ready && dashboardStore.ready && dashboardStore.data.currency) {
		defaultCurrency.value = dashboardStore.data.currency;
		nextTick(() => {
			checkAccess()
		})
	}
}, {
	flush: 'post'
})


const allowAccess = ref(false);
const checkAccess = () => {
	if (menuStore.data.reward[defaultCurrency.value] && menuStore.data.reward[defaultCurrency.value].side.includes("vip")) {
		allowAccess.value = true;
	} else {
        router.replace({ path: localePath('/'), query: route.query })
	}
}

const onBack = () => {
    if (window.history.state.back) {
        router.replace(window.history.state.back)
        return
    } else {
        router.replace(localePath('/'))
    }
}

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

</script>

<style scoped>
.swiper {
    max-width: 400px;
}

.mySwiper.swiper-3d :deep(.swiper-slide-shadow) {
    background: transparent!important;
}

.swiper-slide {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
}

.text-shadow {
    text-shadow: 0px 0px 5px rgba(0,0,0,0.4);
}

.vip_content {
    position: absolute;
    top: 50%;
    left: 20px;
    transform: translateY(-50%);
}
.vip_icon {
    width: 150px;
    position: absolute;
    top: 50%;
    right: 30px;
    transform: translateY(-50%);
}
:deep(.vip-table) {
    width: 100%;
}
:deep(.vip-table th) {
    font-weight: 700;
    font-size: 16px;
    border-width: 1px;
    border-style: solid;
    padding: 10px 20px;
    text-align: center;
    white-space: nowrap;
}
:deep(.vip-table td) {
    font-weight: 400;
    font-size: 16px;
    border-width: 1px;
    border-style: solid;
    padding: 10px 20px;
    text-align: center;
    white-space: nowrap;
}

:deep(.vip-table .purple td) {
    color: var(--primary);
}

:deep(.vip-table-2) {
    width: 100%;
}

:deep(.vip-table-2 th) {
    font-weight: 700;
    font-size: 16px;
    color: #fff;
    border: 2px solid #111111;
    background-color: var(--primary);
    padding: 10px 20px;
    text-align: center;
    white-space: nowrap;
}
:deep(.vip-table-2 td) {
    font-weight: 400;
    font-size: 16px;
    color: #111111;
    border: 2px solid #111111;
    padding: 10px 20px;
    text-align: center;
    white-space: nowrap;
}

:deep(.voucher_btn) {
    font-weight: 500;
    font-size: 12px;
    color: #fff;
    background-color: #006CFF;
    padding: 5px 12px;
    border-radius: 5px;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 10px;
}

@media (max-width: 767px) {
    .mobile_no_padding {
        padding: 0px!important;
    }

    .swiper {
        max-width: 100%;
    }

    .vip_icon {
        width: 100px;
        right: 10px;
    }

    body.tl .vip_icon {
        width: 80px;
        top: 40px;
    }

    :deep(.vip-table th) {
        font-size: 12px;
            padding: 5px 10px;
    }
    :deep(.vip-table td) {
        font-size: 12px;
            padding: 5px 10px;
    }
}
</style>