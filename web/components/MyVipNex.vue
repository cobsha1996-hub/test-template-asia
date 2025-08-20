<template>
    <div :class="['vip-slider-' + Math.floor(sliderActiveIndex <= 5 ? 0 : (sliderActiveIndex - 1) / 5), 'bg-slider-' + sliderActiveIndex]" class="w-full max-w-[800px]">
        <div class="text-2xl font-bold uppercase my-4">{{ $t('vip') }}</div>
        <div v-if="loaded && vipList.card.length > 0" class="vip-slide min-h-[700px] p-5">
            <Swiper v-if="!userStore.loggedIn" :modules="[Navigation, Pagination, Autoplay]" :slides-per-view="1.05"
                :grabCursor="true"
                :space-between="10"
                :centered-slides="true"
                class="mySwiper prediction"
                @slideChange="onSlideChange">
                <SwiperSlide v-for="i in vipList.card" :key="i">
                    <div class="vip-slide-level min-h-[135px] mt-11 rounded-[10px] p-3 relative">
                        <div class="bahoda-one-italic text-4xl -mt-7 -ml-2 pb-2.5">{{i.level_name}}</div>
                        <img v-if="i.img" class="vip_icon_upload w-[110px] right-3" :src="i.img" alt="vip_icon">
                        <img v-else class="vip_icon_default w-[120px] right-2" :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/vip${i.level}.png`" alt="vip_icon">
                        <p v-if="i.level == 0" class="text-sm font-semibold pb-3">{{ $t('current_level') }}</p>
                        <p v-else class="text-sm font-semibold pb-3">{{ $t('not_reached') }}</p>
                        <div>
                            <p v-if="i.level > 0" v-html="$t('vip_upgrage_condition_1', { points: $fn(i.points,0), level: i.level_name })" class="text-sm" />
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
            <div v-else class="vip-slide-level min-h-[230px] mt-11 rounded-[10px] p-3 mx-4">
                <div class="bahoda-one-italic text-4xl -mt-7 -ml-2 pb-2.5">{{ info?.current_level }}</div>
                <img v-if="info?.img" class="w-[110px] absolute -top-[66px] right-3" :src="info.img" alt="vip_icon">
                <img v-else class="w-[120px] absolute -top-[55px] right-2" :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/vip0.png`" alt="vip_icon">
                <p class="text-sm font-semibold pb-3">{{ $t('current_level') }}</p>
                <!-- [FPT-3539] Add CTA for VIP -->
                <div>
                    <div>
                        <div class="flex justify-between items-end gap-1">
                            <div>
                                <p class="text-[12px] pb-1">{{ $t('vip_points') }}</p>
                                <p class="text-[12px]">
                                    {{ dashboardStore.data.currency }} {{ $fn(info?.current_point,0) }}/<span class="font-bold">{{ $fn(info?.next_level_point,0) }}</span>
                                </p>
                            </div>
                            <div ref="playBtnRef" class="flex">
                                <NuxtLink v-if="pointNeededPercent < 100" class="btn text-[10px] uppercase vip_cta_btn text-white text-center" :to="localePath('/')">{{ $t('play_now') }}</NuxtLink>
                            </div>
                        </div>
                        <ProgressBar class="vip-bar account-progress-bar w-full" :value="pointNeededPercent" :barLabel="$t('vip_upgrage_condition_3', { currency: dashboardStore.data.currency, points: $fn(info?.next_level_point,0), level: info?.next_level })"/>
                    </div>
                    <div>
                        <div class="flex justify-between items-end gap-1">
                            <div>
                                <p class="text-[12px] pb-1 pt-2">{{ $t('deposit') }}</p>
                                <p class="text-[12px]">{{ dashboardStore.data.currency }} {{ $fn(info?.current_deposit,0) }}/<span class="font-bold">{{ $fn(info?.next_level_deposit,0) }}</span>
                                </p>
                            </div>
                            <div ref="depositBtnRef" class="flex">
                                <NuxtLink v-if="depositNeededPercent < 100" class="btn text-[10px] uppercase vip_cta_btn text-white text-center" :to="localePath('/deposit')">{{ $t('deposit') }}</NuxtLink>
                            </div>
                        </div>
                        <ProgressBar class="vip-bar account-progress-bar w-full" :value="depositNeededPercent" :barLabel="$t('vip_upgrage_condition_4', {  points: $fn(info?.next_level_deposit,0), level: info?.next_level })"/>
                    </div>
                </div>
            </div>
            <div class="px-4">
                <div class="vip-slide-tab rounded-[5px] grid grid-flow-row my-5 text-sm" :class="tnc_display ? 'grid-cols-2' : 'grid-cols-1'">
                    <button @click="setTab('benefits')" type="button" :class="{ 'active' : vipTab == 'benefits' }" class="tab py-2.5 rounded-[5px]">{{ $t('benefits') }}</button>
                    <button @click="setTab('faq')" type="button" :class="{ 'active' : vipTab == 'faq' }" class="tab py-2.5 rounded-[5px]" v-if="tnc_display">{{ $t('faq') }}</button>
                </div>
                <div ref="benefits">
                    <p class="text-sm flex gap-2 items-center pb-[18px]"><i class="icon-vip tab-icon text-xl"></i>{{ userStore.loggedIn ? info?.current_level : currentLevelName }} Level Benefits</p>
                    <div v-if="!userStore.loggedIn" class="grid grid-flow-row grid-cols-3 gap-2.5">
                        <div v-if="hasUpgradeBonus" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('upgrade_bonus') }}</p>
                            <div  class="mt-[14px] text-sm text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.upgrade_bonus ? $fn(selectedData.upgrade_bonus, 2) : '--'}}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-upgrade-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-upgrade-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="hasBirthdayBonus" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('birthday_bonus') }}</p>
                            <div class="mt-[14px] text-sm text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.birthday_bonus != 0 ?
                            $fn(selectedData.birthday_bonus, 2) : '--'}}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-birthday-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-birthday-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="hasHolidayBonus" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('holiday_bonus') }}</p>
                            <div class="mt-[14px] text-sm text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.holiday_bonus != 0 ?
                            $fn(selectedData.holiday_bonus, 2) : '--'}}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-holiday-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-holiday-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="hasMonthBonus" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('month_bonus') }}</p>
                            <div class="mt-[14px] text-sm text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.month_bonus != 0 ?
                            $fn(selectedData.month_bonus, 2) : '--'}}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-month-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-month-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="hasWeekBonus" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('weekly_bonus') }}</p>
                            <div class="mt-[14px] text-sm text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.week_bonus != 0 ?
                            $fn(selectedData.week_bonus, 2) : '--'}}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-weekly-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-weekly-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="hasDailylyAid" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('daily_aid') }}</p>
                            <div class="mt-[14px] text-sm text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.daily_aid != 0 ?
                            `${$fn(selectedData.daily_aid, 0)}%` : '--'}}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-daily-aid-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-daily-aid-bonus tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-if="hasBonusGift && selectedData?.gift_name" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden">
                            <p class="text1 text-sm font-semibold pb-2">{{ $t('vip_gift') }}</p>
                            <div>
                                <button v-if="selectedData?.gift_name" @click="openModal" type="button" class="voucher_btn">{{
                                selectedData ? selectedData?.gift_name : '--' }}</button>
                                <div v-else class="voucher_btn">--</div>
                            </div>
                            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-vip-gift tab-icon text-3xl absolute right-[18px] bottom-[18px]"></Icon>
                            <i v-else class="icon-vip-gift tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else class="grid grid-flow-row grid-cols-3 gap-2.5">
                        <button type="button" v-for="n in bonuses" @click="handleBonusCard(n)" :key="n.name" class="vip-level-benefits min-h-[140px] rounded-[5px] p-3 relative overflow-hidden" :class="n.status == 2 || n.status == 0 ? 'opacity-40':'opacity-100 can_claim'">
                            <p class="text1 text-sm font-semibold pb-2">{{ n.display }}</p>
                            <p v-if="n.status == 0" class="text-[12px]">{{ $t('insufficient_level') }}</p>
                            <p v-else-if="n.status == 2 && n.name != 'vip_gift'" class="text-[12px]">{{ $t('claimed') }}</p>
                            <div v-else-if="n.status == 1 && n.name != 'vip_gift'"  class="text-[12px] btn vip_claim_btn">{{ $t('claim') }}</div>
                            <Icon v-if="config.public?.IS_NEW_ICON" :iconClass="`${bonusIcons[n.name]} tab-icon text-3xl absolute right-[18px] bottom-[18px]`"></Icon>
                            <i v-else :class="bonusIcons[n.name]" class=" tab-icon text-3xl absolute right-[18px] bottom-[18px]"></i>
                            <div class="benefits-line absolute -right-[20px] -bottom-[20px]">
                                <div class="benefits-line1 grid place-content-center border rounded-full w-[110px] h-[110px]">
                                    <div class="benefits-line2 grid place-content-center border rounded-full w-[85px] h-[85px]">
                                        <div class="benefits-line3 border rounded-full w-[60px] h-[60px]"></div>
                                    </div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
                <div ref="faq" v-if="tnc_display" class="vip-faq pt-5">
                    <p class="text-sm flex gap-2 items-center pb-[18px]"><i class="icon-question-circle tab-icon text-base"></i> {{ $t('faq') }}</p>
                    <div class="content-bg rounded-md px-3 pt-4 pb-3">
                        <div class="overflow-auto text-sm vip-content">
                            <InfoText :cacheKey="`vip_credit_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/vip_tnc_gaming_credit.html`" textClass="vip_desc" @textHandler="textHandler" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="vip-center-dark rounded-full w-[150px] h-[150px] top-1/2 -translate-y-1/2 left-0 fixed"></div>
        <div class="vip-bottom-dark rounded-full w-[200px] h-[200px] bottom-0 right-0 fixed opacity-50"></div>
            <Modal :show="showClaimSuccess">
                <div>
                    <button class="absolute top-4 right-4" @click="showClaimSuccess=false">
                        <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
                        <img v-else src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4">
                    </button>
                    <div class="text-center">
                    <div class="mt-4">
                        <div class="relative mx-auto" style="width:200px;height:200px">
                            <div class="absolute z-[10] top-5 left-20">
                                <Lottie v-if="showClaimSuccess" file="star.json" :width="35" />
                            </div>
                            <div class="absolute z-[10] bottom-14 right-0">
                                <Lottie v-if="showClaimSuccess" file="star.json" :width="50" />
                            </div>
                            <div class="absolute z-[10] bottom-5 left-4">
                                <Lottie v-if="showClaimSuccess" file="star.json" :width="70" />
                            </div>
                            <div class="absolute z-[10] bottom-2 right-[-38px]">
                                <Lottie v-if="showClaimSuccess" file="celebrate.json" :width="200" />
                            </div>
                            <img src="~/assets/img/stickers/gifts.png" width="160" class="absolute z-[2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        </div>
                    </div>
                    <div>
                        <div class="font-bold pb-3">{{ $t('successful_claim') }}</div>
                        <div class="text-sm">{{ $t('successful_claims_desc') }}</div>
                    </div>
                    <div class="mt-4">
                        <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="showClaimSuccess=false">{{ $t('okay') }}</button>
                    </div>
                </div>
            </div>
        </Modal>

        <StatusModal :lottie="'sad.json'" :cta="$t('okay')" :show="showClaimFailed" @close="showClaimFailed=false">
            <div>{{ $t('claim_failed') }}</div>
            <div class="mt-4"><div>{{ claim_error_msg }}</div></div>
        </StatusModal>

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
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from 'swiper';
const userStore = useUserStore()
const config = useRuntimeConfig()
const {locale} = useI18n()
const router = useRouter()
const { $api, $toast } = useNuxtApp()
const localePath = useLocalePath()

const vipTab = ref('benefits')
const benefits = ref(null)
const faq = ref(null)

const setTab = async (v) => {
    vipTab.value = v
    await nextTick()
    const targetRef = v === 'benefits' ? benefits.value : faq.value
    targetRef?.scrollIntoView({ behavior: 'smooth' })
}

const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const sliderActiveIndex = ref(0)
const onSlideChange = (e) => {
    sliderActiveIndex.value = e.activeIndex
}

const vipList = ref(null);
const loaded = ref(false)
const vip_privilege_data = ref([]);
const getVipList = async () => {
    const res = await $api('vip/general-vip-details', {});
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    vipList.value = res.data;
    vip_privilege_data.value = res.data.data;

    setTimeout(() => {
        loaded.value = true;
    }, 500);
}

const currentLevelName = computed(() => {
    if (vipList.value) {
        return vipList?.value?.card[sliderActiveIndex.value]?.level_name
    }
})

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

const vipModal = ref(false);
const openModal = () => {
    vipModal.value = true
}

const info = ref()
const getInfo = async () => {
    const res = await $api('vip/get-member-vip-details', {})
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    info.value = res.data
}

const currentLevel = computed(() => info.value?.current_level.replace(/\D/g, ''))
const nextLevel = computed(() => info.value?.next_level.replace(/\D/g, ''))

const pointNeededPercent = computed(() => {
    if (info.value) {
        let percentage = parseFloat(info.value.current_point) / parseFloat(info.value.next_level_point) * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})

const depositNeededPercent = computed(() => {
    if (info.value) {
        let percentage = parseFloat(info.value.current_deposit) / parseFloat(info.value.next_level_deposit) * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})

const tnc_display = ref(true)
const textHandler = (e) => {
    tnc_display.value = false;
}

// UNCLAIM BONUS FUNCTIONALITY

const bonusIcons = {
    upgrade_bonus: 'icon-upgrade-bonus',
    birthday_bonus: 'icon-birthday-bonus',
    holiday_bonus: 'icon-holiday-bonus',
    month_bonus: 'icon-month-bonus',
    week_bonus: 'icon-weekly-bonus',
    daily_loss: 'icon-daily-aid-bonus',
    vip_gift:'icon-vip-gift',
    monthly_loss: 'icon-monthly-aid-bonus',
    weekly_loss: 'icon-weekly-aid-bonus'

}

const dashboardStore = useDashboardStore()
const bonuses = computed(() => {
    if (dashboardStore.ready) {
        return dashboardStore.data.unclaim_bonus
    }
    return []
})

const handleBonusCard = (data) => {
    if (data.status == 0) {
        return
    }
    else if (data.status == 2 && data.name != 'vip_gift') {
        return
    }
    else if (data.status == 1 && data.name == 'vip_gift') {
        navigateTo(localePath('/contact-us'))
    }
    else if (data.status == 1 && data.name != 'vip_gift') {
        claimBonus(toRaw(data))
    }
}

const submitting = ref(false)
const showClaimSuccess = ref(false)
const showClaimFailed = ref(false)
const claim_error_msg = ref('')

//claim bonus
const claimBonus = async(n) => {
    if (submitting.value) return
    submitting.value = true
    const res = await $api('vip/claim-bonus', {
        bonus_name: n.name
    })
    submitting.value = false
    if(!res.status) {
        claim_error_msg.value = res?.data?.msg || t('please_try_again_tq')
        showClaimFailed.value = true
        return
    }
    showClaimSuccess.value = true
    await dashboardStore.init(true)
    await getInfo()
}

const hasUpgradeBonus = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.upgrade_bonus && vipList.value.display.upgrade_bonus == 1) {
        return true;
    }
    return false;
})

const hasUpgradePoints = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.upgrade_points && vipList.value.display.upgrade_points == 1) {
        return true;
    }
    return false;
})

const hasAccumulateDeposit = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.accumulate_deposit && vipList.value.display.accumulate_deposit == 1) {
        return true;
    }
    return false;
})

const hasBirthdayBonus = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.birthday_bonus && vipList.value.display.birthday_bonus == 1) {
        return true;
    }
    return false;
})

const hasMonthBonus = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.month_bonus && vipList.value.display.month_bonus == 1) {
        return true;
    }
    return false;
})

const hasWeekBonus = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.week_bonus && vipList.value.display.week_bonus == 1) {
        return true;
    }
    return false;
})

const hasMonthlyAid = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.monthly_loss && vipList.value.display.monthly_loss == 1) {
        return true;
    }
    return false;
})

const hasWeeklyAid = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.weekly_loss && vipList.value.display.weekly_loss == 1) {
        return true;
    }
    return false;
})

const hasDailylyAid = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.daily_loss && vipList.value.display.daily_loss == 1) {
        return true;
    }
    return false;
})

const hasHolidayBonus = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.holiday_bonus && vipList.value.display.holiday_bonus == 1) {
        return true;
    }
    return false;
})

const hasBonusGift = computed(() => {
    if (vipList.value && vipList.value.display && vipList.value.display.vip_gift && vipList.value.display.vip_gift == 1) {
        return true;
    }
    return false;
})

onMounted(() => {
    if(userStore.loggedIn) {
        getInfo()
    }
    getVipList()
})

const playBtnRef = ref()
const playBtnSize = ref(0);
const depositBtnRef = ref(0)
const getPlayBtnRef = computed(() => {
  return playBtnRef.value ? true : false;
});

watch(() => getPlayBtnRef.value, (isTrue) => {
    if (isTrue) {
        observerHandler();
    }
})

let resizeObserver = null
const observerHandler = (e) => {
    if (playBtnRef.value) {
        playBtnSize.value = playBtnRef.value.clientWidth;
        resizeObserver = new ResizeObserver((el) => {
            playBtnSize.value = el[0].target.clientWidth;
        });
        resizeObserver.observe(playBtnRef.value);
    }
}

onBeforeUnmount(() => {
    if (resizeObserver) {
        resizeObserver.disconnect();
    }
});

watch(playBtnSize, (newWidth) => {
    depositBtnRef.value.children[0].style.width = `${newWidth}px`;
    depositBtnRef.value.children[0].style.whiteSpace = 'nowrap';
});</script>

<style scoped>
    .vip-level-benefits {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        text-align: left;
        padding: 0.75rem;
    }

    .vip_icon_upload{
        position: absolute;
        /* top: -65px; */
        margin-top: -95px;
    }

    .vip_icon_default{
        position: absolute;
        /* top: -120px; */
        margin-top: -80px;
    }
</style>