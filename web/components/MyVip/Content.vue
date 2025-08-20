<template>
    <div class="xl:grid xl:col-span-3 items-start">
        <div>
            <div class="grid md:grid-cols-5 xl:grid-cols-9">
                <div class="md:col-span-3 xl:col-span-6">
                    <div v-if="info" :style="{'backgroundImage': `url(${getBG(info.current_level_img)})`}" class="text-white !bg-no-repeat !bg-cover !bg-center rounded-sm overflow-hidden px-4 xl:px-6 py-4 flex items-center justify-between">
                        <div>
                            <div class="text-sm xl:text-lg">{{ $t('current_level') }}</div>
                            <div class="text-[30px] md:text-[40px] font-bold drop-shadow-lg">{{ info.current_level }}</div>
                            <!-- <div class="text-[20px] first-letter:font-medium">VIP 0</div> -->
                            <NuxtLink  v-if="info.cs_status" :to="localePath('/contact-us')" class="btn text-[11px] md:text-sm cs-status-link-btn mt-3 shining text-white">{{ $t('dedicated_cs_now') }}</NuxtLink>
                            <button v-if="info.has_next_level && info.upgrade" @click="upgradeVip" class="btn text-[11px] md:text-sm vip-next-level-btn mt-3 shining">{{ $t('upgrade_to_vip_now', {vip: info.next_level}) }}</button>
                        </div>
                        <img v-if="info.img" class="w-[130px]" :src="info.img" />
                        <img v-else class="w-[130px]" :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/${info.current_level_img.toLowerCase()}.png`" />
                    </div>
                    <div v-else class="skeleton h-full"></div>
                </div>
                <NuxtLink :to="localePath('/vip')" class="md:col-span-2  xl:col-span-3 grid place-content-center bg-content-light p-4" :class="config.public.MERCHANT == 'goldbet888' ? 'vip_introduction_container' : ''">
                    <img class="w-[50px] xl:w-[80px] mx-auto" src="~/assets/img/icons/gift.png">
                    <div class="pt-3 text-text-base">{{ $t('vip_introduction') }}</div>
                </NuxtLink>
            </div>
            <div class="px-4 md:px-0">
                <div v-if="info" class="border border-line rounded-md mt-5 overflow-hidden vip-content-box">
                    <div @click="isShow = !isShow" class="flex items-center justify-between py-3 px-5 border-b border-color-line">
                        <div class="text-sm font-bold">{{ $t('upgrade_condition', {vip: info.next_level}) }}</div>
                        <div v-if="!['m3'].includes(config.public.MERCHANT)" :class="{'completed': !info.has_next_level, 'incomplete': info.has_next_level}" class="pill-status rounded-full px-2 py-1 border text-xs font-bold">{{ !info.has_next_level ? $t('completed') : $t('incomplete') }}</div>
                        <div v-else :class="{'completed': info.upgrade, 'incomplete': !info.upgrade}" class="pill-status rounded-full px-2 py-1 border text-xs font-bold">{{ info.upgrade ? $t('completed') : $t('incomplete') }}</div>
                    </div>
                    <button v-if="!isShow" type="button" @click="isShow = !isShow" class="text-sm bg-content-light-2 text-center p-2 cursor-pointer w-full">{{ $t('more') }}</button>
                    <div class="overflow-hidden max-h-0 text-[12px] md:text-sm" :class="{'max-h-[500px]': isShow}" style="transition: max-height 0.3s;">
                        <div class="py-6 px-5">
                             <div v-if="config.public.MERCHANT != 'goat77'">
                                 <div v-if="info?.season_end_date != false" class="flex justify-start items-center flex-wrap gap-1 pr-5 pb-3 md:pb-0 mb-2">
                                     <span class="color-primary-secondary font-semibold">{{ $t('current_season_ends_in') }} : </span>
                                     <div class="flex justify-center items-center gap-2 flex-nowrap">
                                         <span :key="countdownKey">{{ getCountDown(info.season_end_date, info.season_remaining_second) }}</span>
                                         <Tooltip :direction="!isMobile ? 'top' : 'topleft'">
                                             {{ $t('season_end_date_desc') }}
                                         </Tooltip>
                                     </div>
                                 </div>
                             </div>
                            <div class="md:flex">
                                <div class="pr-5 pb-3 md:pb-0">{{ config.public.MERCHANT != 'won66npr' ? $t('current_vip_points') : $t('accumulated_vip_points')  }}: <span class="color-primary-secondary myvip-curr-point-value">{{ $fn(info.total_current_point,2) }}</span></div>
                                <div>{{ $t('current_deposit') }}: <span class="color-primary-secondary myvip-curr-deposit-value">{{ $fn(info.total_current_deposit,2) }}</span></div>
                            </div>
                            <div>
                                <div v-if="!['m3'].includes(config.public.MERCHANT)">
                                    <div v-if="!IsPointsSame">
                                        <div class="-mb-2">{{ $t('vip_points') }}</div>
                                        <div v-if="info.has_next_level">
                                            <div class="flex justify-between items-end">
                                                <div><span class="text-primary vip-current-point">{{ $fn(info.current_point,2) }}</span>&ensp;/&ensp;{{ $fn(info.next_level_point,2) }}</div>
                                                <div ref="playBtnRef" class="flex">
                                                    <NuxtLink class="text-[10px] text-white whitespace-nowrap py-1 px-3 rounded-md text-sm bg-main merchant_text_color text-center" :to="localePath('/')">{{ $t('play_now') }}</NuxtLink>   
                                                </div>
                                            </div>
                                            <ProgressBar class="rounded-full bg-vip-progressbar relative w-full mt-1 text-right" :value="pointNeededPercent" :barLabel="pointNeededPercent < 100 && $t('need_amount_more', {amount:$fn(pointNeeded)})"/>
                                        </div>
                                        <div v-else>
                                            <div class="flex justify-between items-end">
                                                <div><span class="text-primary">{{ $fn(info.next_level_point,2) }}</span>&ensp;/&ensp;{{ $fn(info.next_level_point,2) }}</div>
                                                <div ref="playBtnRef" class="flex">
                                                    <NuxtLink class="text-[10px] text-white whitespace-nowrap py-1 px-3 rounded-md text-sm bg-main merchant_text_color text-center" :to="localePath('/')">{{ $t('play_now') }}</NuxtLink>   
                                                </div>
                                            </div>
                                            <ProgressBar class="rounded-full bg-vip-progressbar relative w-full mt-1 text-right" :value="100"/>
                                        </div>
                                    </div>
            
                                    <div v-if="!IsDepositSame" class="mt-5">
                                        <div class="-mb-2">{{ $t('deposit') }}</div>
                                        <div v-if="info.has_next_level">
                                            <div class="flex justify-between items-end">
                                                <div><span class="current-deposit-text">{{ $fn(info.current_deposit,2) }}</span>&ensp;/&ensp;{{ $fn(info.next_level_deposit,2) }}</div>
                                                <div ref="depositBtnRef" class="flex">
                                                    <NuxtLink class="text-[10px] text-white whitespace-nowrap py-1 px-3 rounded-md text-sm bg-main merchant_text_color text-center" :to="localePath('/deposit')">{{ $t('deposit') }}</NuxtLink>
                                                </div>
                                            </div>
                                            <ProgressBar class="rounded-full bg-vip-progressbar relative w-full mt-1 text-right" :value="depositNeededPercent" :barLabel="depositNeededPercent < 100 && $t('need_amount_more', {amount:$fn(depositNeeded)})"/>
                                        </div>
                                        <div v-else>
                                            <div class="flex justify-between items-end">
                                                <div><span class="next-deposit-text">{{ $fn(info.next_level_deposit,2) }}</span>&ensp;/&ensp;{{ $fn(info.next_level_deposit,2) }}</div>
                                                <div ref="depositBtnRef" class="flex">
                                                    <NuxtLink class="text-[10px] text-white whitespace-nowrap py-1 px-3 rounded-md text-sm bg-main merchant_text_color text-center" :to="localePath('/deposit')">{{ $t('deposit') }}</NuxtLink>
                                                </div>
                                            </div>
                                            <ProgressBar class="rounded-full bg-vip-progressbar relative w-full mt-1 text-right" :value="100" />
                                        </div>
                                    </div>
                                </div>
                                <div v-else>
                                    <div class="mt-5">
                                        <div class="-mb-2">{{ $t('vip_points') }}</div>
                                        <div class="flex justify-between items-end">
                                            <div><span class="text-primary">{{ $fn(info.current_point,2) }}</span>&ensp;/&ensp;{{ $fn(info.next_level_point,2) }}</div>
                                            <NuxtLink class="text-[10px] w-[80px] md:w-[100px] text-white whitespace-nowrap py-1 px-3 rounded-md text-sm bg-main merchant_text_color text-center" :to="localePath('/')">{{ $t('play_now') }}</NuxtLink>
                                        </div>
                                        <ProgressBar class="rounded-full bg-vip-progressbar relative w-full mt-1 text-right" :value="pointNeededPercent" :barLabel="pointNeededPercent < 100 && $t('need_amount_more', {amount:$fn(pointNeeded)})"/>
                                    </div>
            
                                    <div class="mt-5">
                                        <div class="-mb-2">{{ $t('deposit') }}</div>
                                        <div class="flex justify-between items-end">
                                            <div><span class="current-deposit-same-text">{{ $fn(info.current_deposit,2) }}</span>&ensp;/&ensp;{{ $fn(info.next_level_deposit,2) }}</div>
                                            <NuxtLink class="text-[10px] w-[80px] md:w-[100px] text-white whitespace-nowrap py-1 px-3 rounded-md text-sm bg-main merchant_text_color text-center" :to="localePath('/deposit')">{{ $t('deposit') }}</NuxtLink>
                                        </div>
                                        <ProgressBar class="rounded-full bg-vip-progressbar relative w-full mt-1 text-right" :value="depositNeededPercent" :barLabel="depositNeededPercent < 100 && $t('need_amount_more', {amount:$fn(depositNeeded)})"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="text-[12px] md:text-sm font-semibold pt-10 privillege_reward_title">{{ $t('privillege_reward') }}</div>
        <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mt-5 text-[12px] md:text-sm">
            <div class="skeleton h-32"></div>
            <div class="skeleton h-32"></div>
            <div class="skeleton h-32"></div>
            <div class="skeleton h-32"></div>
            <div class="skeleton h-32"></div>
            <div class="skeleton h-32"></div>
        </div>
        <div v-else class="grid grid-cols-2 privillege-reward-box-container md:grid-cols-3 gap-4 md:gap-5 mt-5 text-[12px] md:text-sm">
            <div v-for="n in bonuses" :key="n.name" class="privillege-reward-box px-4 py-6 text-center rounded-md group">
                <img class="w-[42px] md:w-[85px] mx-auto mb-3 transition group-hover:scale-105" :src="$pub(`/img/vip_bonus/${n.name}.png`)" :alt="n.name" />
                <div class="break-words">{{ n.display }}</div>
                <button v-if="n.status == 0" class="text-[10px] md:text-xs btn primary insufficient mt-2 opacity-60 !cursor-default" type="button">{{ $t('insufficient_level') }}</button>
                <button v-else-if="n.status == 1 && n.name != 'vip_gift'" @click="claimBonus(toRaw(n))" class="text-[10px] md:text-xs btn primary mt-2" type="button">{{ $t('claim_now') }}</button>
                <NuxtLink v-else-if="n.status == 1 && n.name == 'vip_gift'" :to="localePath('/contact-us')" class="text-[10px] md:text-xs btn primary mt-2">{{ $t('contact_us') }}</NuxtLink>
                <button v-else-if="n.status == 2 && n.name != 'vip_gift'" class="text-[10px] md:text-xs btn primary mt-2 opacity-60 !cursor-default" type="button">{{ $t('claimed') }}</button>
            </div>
        </div>

        <Modal :show="showUpgradeSuccess">
            <div>
                <button class="absolute top-4 right-4" @click="showUpgradeSuccess=false">
                    <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
                    <img v-else src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4">
                </button>
                <div class="text-center">
                    <div class="mt-4">
                        <div class="relative mx-auto" style="width:200px;height:200px">
                            <div class="absolute z-[10] top-5 left-20">
                                <Lottie v-if="showUpgradeSuccess" file="star.json" :width="35" />
                            </div>
                            <div class="absolute z-[10] bottom-14 right-0">
                                <Lottie v-if="showUpgradeSuccess" file="star.json" :width="50" />
                            </div>
                            <div class="absolute z-[10] bottom-5 left-4">
                                <Lottie v-if="showUpgradeSuccess" file="star.json" :width="70" />
                            </div>
                            <div class="absolute z-[10] bottom-2 right-[-38px]">
                                <Lottie v-if="showUpgradeSuccess" file="celebrate.json" :width="200" />
                            </div>
                            <img src="~/assets/img/stickers/crown.png" width="160" class="absolute z-[2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        </div>
                    </div>
                    <div>
                        <div class="font-bold pb-3">{{ $t('congratulations') }}</div>
                        <div class="text-sm">{{ $t('vip_upgrade_success') }}</div>
                    </div>
                    <div class="mt-4">
                        <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="showUpgradeSuccess=false">{{ $t('okay') }}</button>
                    </div>
                </div>
            </div>
        </Modal>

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
    </div>
</template>


<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-cards';
import { Navigation, EffectCards } from 'swiper';
const modules =  ref([Navigation, EffectCards]);
// const { $fds, $toast } = useNuxtApp()
const localePath = useLocalePath()
const { t } = useI18n()
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const isShow = ref(false)
const { $api, $toast } = useNuxtApp()
const loading = ref(true)
const dashboardStore = useDashboardStore()
const bonuses = computed(() => {
    if (dashboardStore.ready) {
        // return dashboardStore.data.unclaim_bonus.filter(i => i.bonus_amount)
        return dashboardStore.data.unclaim_bonus
    }
    return []
})

const info = ref()
const getInfo = async () => {
    loading.value = true
    const res = await $api('vip/get-member-vip-details', {})
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    info.value = res.data
}

//point
const pointNeeded = computed(() => {
    if (info.value) {
        let needed = parseFloat(info.value.next_level_point) - parseFloat(info.value.current_point)
        return needed < 0 ? 0 : needed.toFixed(2)
    }
    return 0
})

const IsDepositSame = computed(() => {
    if (info.value.next_level_deposit == 0 ) {
        return true
    } else {
        return false
    }
})

const IsPointsSame = computed(() => {
    if (info.value.next_level_point == 0 ) {
        return true
    } else {
        return false
    }
})

const pointNeededPercent = computed(() => {
    if (info.value) {
        let percentage = parseFloat(info.value.current_point) / parseFloat(info.value.next_level_point) * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})

//deposit 
const depositNeeded = computed(() => {
    if (info.value) {
        let needed = parseFloat(info.value.next_level_deposit) - parseFloat(info.value.current_deposit)
        return needed < 0 ? 0 : needed
    }
    return 0
})

const depositNeededPercent = computed(() => {
    if (info.value) {
        if(parseFloat(vipList?.value?.card[sliderActiveIndex.value]?.deposit) > 0) {
            let percentage = parseFloat(info.value.current_deposit) / parseFloat(info.value.next_level_deposit) * 100
            return percentage > 100 ? 100 : percentage
        }
        return 0
    }
    return 0
})

const submitting = ref(false)
const showUpgradeSuccess = ref(false)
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

//upgrade vip
const upgradeVip = async(n) => {
    submitting.value = true
    const res = await $api('vip/manual-upgrade', {})
    submitting.value = false
    showUpgradeSuccess.value = true
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    await getInfo()
}

const getBG = (e) => {
    var replaceVIP = e.replaceAll('VIP', '')
    if (replaceVIP == 0) {
        return `${config.public.STATIC_ROOT}img/vip/vip_bg_0.png`; 
    } else {
        let rankCategory = Math.floor((replaceVIP - 1) / 10)
        if (rankCategory > 4) {
            rankCategory = 4
        }
        return `${config.public.STATIC_ROOT}img/vip/vip_bg_${rankCategory}.png`;
    }
}

const countdownInterval = ref(null);
const countdownKey = ref(0)

onMounted(() => {
    getInfo()
    countdownInterval.value = setInterval(() => {
       countdownKey.value++
    }, 60000);
})

const getCountDown = (d, time = 86400000) => {
    if (!d) {
        clearInterval(countdownInterval.value);
        return `${t('expired')}`
    };

    const targetDate = new Date(new Date(d).getTime() + time);
    const diff = targetDate - new Date();

    if (diff <= 0) {
        clearInterval(countdownInterval.value);
        return `${t('expired')}`
    };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    let format = ''

    if (days > 0) {
        format = `${days} ${t(days > 1 ? 'days' : 'day')}`
    } 
    if (hours > 0) {
        format += ` ${hours} ${t(hours > 1 ? 'hours' : 'hour')}`
    } 
    if (minutes > 0) {
        format += ` ${minutes} ${t(minutes > 1 ? 'minutes' : 'minute')}`
    }

    return format ? format : `${t('expired')}`
};

const sliderActiveIndex = ref(0)
const onSlideChange = (e) => {
    sliderActiveIndex.value = e.activeIndex
}

const vipList = ref(null);
const vip_privilege_data = ref([]);
const explosiveList = ref([])
const bonusList = ref([])
const loaded = ref(false)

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

onMounted(() => {
    getVipList()
})

onBeforeMount(() => {
    clearInterval(countdownInterval.value);
});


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
});
</script>

<style scoped>

.pill-status.completed {
    color: #46AD4D;
    border-color: #46AD4D;
}
.pill-status.incomplete {
    color: #DB342F;
    border-color: #DB342F;
}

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

.vip_introduction {
    background: linear-gradient(180deg, #FBDBCB 0%, #FEFEFD 100%);
    color: #7A2413 !important;
}
</style>