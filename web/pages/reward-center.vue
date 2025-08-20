<template>
    <div>
        <MobileQuickNav v-if="isMobile" @back="onBack" :title="$t('reward_center')">
            <div v-if="userStore.loggedIn" @click="copyUserIdToClipboard" class="flex flex-col items-center">
                <div class="rebate-share-container gap-1 bounce">
                    <span class="text-xs font-bold reward-center-share-text">{{ $t('share') }}</span>
                    <img :src="$pub(`/img/rebate/daily.png`)" class="w-3 h-3 mt-[1px]">
                </div>
                <Icon iconClass="icon-referral" class="text-lg topbar-referral" :class="['mr8'].includes(config.public.MERCHANT) ? 'text-white' : 'text-[var(--primary)]'"></Icon>
            </div>
        </MobileQuickNav>
        <div class="md:grid xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <div v-if="!isMobile" class="text-lg font-bold uppercase p-2">{{ $t('reward_center') }}</div>
                <div v-if="[1].includes(config.public?.TMPL_TYPE) || ['aw8','dis88','finbet8','gcwin99','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','champ191','jaya11','sanuk99'].includes(config.public.MERCHANT)">
                    <div v-if="loading" class="grid grid-rows-2 md:grid-rows-3 gap-4 md:gap-5 mt-5 text-[12px] md:text-sm px-2">
                    <div class="skeleton h-32"></div>
                    <div class="skeleton h-32"></div>
                    <div class="skeleton h-32"></div>
                    <div class="skeleton h-32"></div>
                    <div class="skeleton h-32"></div>
                    <div class="skeleton h-32"></div>
                </div>
                <div v-else class="flex flex-col gap-2 md:gap-5 p-2" :class="[1].includes(config.public?.TMPL_TYPE) ? 'pt-7' : ''">
                    <div v-for="d in filteredRewardCenterData" :key="d.name"
                        class="reward-option-container gap-4 md:gap-6 rounded-[10px] py-[1.2rem] sm:py-4 px-4 sm:px-6">
                        <div class="flex items-center gap-4">
                            <div v-if="['production'].includes(config.public.ENV)" class="reward-center-img-container">
                                <img class="w-full" :class="`animate-${d.name}`"
                                    :src="$pub(`/img/reward_center/${d.name}.png`)" :alt="`icon-${d.name}`">
                            </div>
                            <div v-else class="reward-center-img-container">
                                <div v-if="d.img_type == 'default'">
                                    <img class="w-full" :class="`animate-${d.name}`"
                                        :src="$pub(`/img/reward_center/${d.name}.png`)" :alt="`icon-${d.name}`">
                                </div>
                                <div v-if="d.img_type == 'custom'">
                                    <img class="w-full" :class="`animate-${d.name}`"
                                        :src="d.img" :alt="`icon-${d.name}`">
                                </div>
                            </div>
                            <div class="flex flex-col">
                                <div v-if="['production'].includes(config.public.ENV)" class="reward-center-text">
                                    {{ getDisplayName(d) }}
                                </div>
                                <div v-else class="reward-center-text">
                                    {{ d.display_name }}
                                </div>
                                <div v-if="d.name == 'random' && ![1].includes(config.public?.TMPL_TYPE)">{{d.release_amount}} {{ currency }}</div>
                            </div>
                        </div>
                        <div>
                            <NuxtLink v-if="d.name == 'slotshack'" target="_blank" :to="d?.domain" type="button"
                                class="relative btn !overflow-visible text-center min-w-[80px] sm:min-w-[100px]"
                                :class="[
                                    isMobile ? 'py-1 px-4 text-sm !rounded font-bold' : 'py-2.5 px-7 !rounded-lg',
                                    d.count > 0 ? 'claim-btn' : 'view-btn'
                                ]">
                                {{ d.count > 0 ? $t("claim") : $t('view') }}
                                <div v-if="d.count > 0" class="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 flex items-center justify-center">
                                    <Lottie file="coin-flip.json" :width="isMobile ? 35 : 50" />
                                </div>
                            </NuxtLink>
                            <button v-else-if="d.name != 'random'" @click="navigatePageTo(d.url, d.count)" type="button"
                                class="relative btn !overflow-visible min-w-[80px] sm:min-w-[100px]"
                                :class="[
                                    isMobile ? 'py-1 px-4 text-sm !rounded font-bold' : 'py-2.5 px-7 !rounded-lg',
                                    d.count > 0 ? 'claim-btn' : 'view-btn'
                                ]">
                                {{ d.count > 0 ? $t("claim") : $t('view') }}     
                                <div v-if="d.count > 0" class="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 flex items-center justify-center">
                                    <Lottie file="coin-flip.json" :width="isMobile ? 35 : 50" />
                                </div>
                       
                            </button>
                            <button v-else :disabled="claiming" @click="claimRandomRebate(d)" type="button" class="relative btn !overflow-visible min-w-[80px] sm:min-w-[100px] claim-btn">
                                {{ $t("claim") }}
                                <div v-if="d.count > 0" class="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 flex items-center justify-center">
                                    <Lottie file="coin-flip.json" :width="isMobile ? 35 : 50" />
                                </div>

                            </button>
                        </div>
                    </div>

                    <!-- Slotshack-->
                    <!-- <template v-if="config.public.ENV != 'production'">
                        <div v-if="([1].includes(config.public?.TMPL_TYPE) || ['gcwin99'].includes(config.public.MERCHANT)) && dashboardData?.currency == 'THB'" class="reward-option-container gap-4 md:gap-6 rounded-[10px] py-[1.2rem] sm:py-4 px-4 sm:px-6">
                            <div class="flex items-center gap-4">
                                <div class="reward-center-img-container">
                                    <img class="w-full" :class="`animate-slotshack`"
                                        :src="$pub(`/img/reward_center/slotshack.png`)" :alt="`icon-slotshack`">
                                </div>
                                <div class="flex flex-col">
                                    <div class="reward-center-text">{{ $t('slotshack') }}</div>
                                </div>
                            </div>
                            <div>
                                <div v-if="!userStore.loggedIn">
                                    <button @click="triggerLogin()" type="button"
                                        class="btn  view-btn text-center !overflow-visible min-w-[80px] sm:min-w-[100px]"
                                        :class="isMobile ? 'py-1 px-4 text-sm !rounded font-bold' : 'py-2.5 px-7 !rounded-lg'"
                                    >
                                        {{ $t("view") }}
                                    </button>
                                </div>
                                <div v-else>
                                    <a :href="`https://slothack.win/${config.public.MERCHANT}`" target="_blank"
                                        class="btn  view-btn text-center !overflow-visible min-w-[80px] sm:min-w-[100px]"
                                        :class="isMobile ? 'py-1 px-4 text-sm !rounded font-bold' : 'py-2.5 px-7 !rounded-lg'"
                                    >
                                        {{$t('view') }}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <div v-if="['nex191','nex789','gcwin99'].includes(config.public.MERCHANT) && dashboardData?.currency == 'THB'" class="reward-option-container gap-4 md:gap-6 rounded-[10px] py-[1.2rem] sm:py-4 px-4 sm:px-6">
                            <div class="flex items-center gap-4">
                                <div class="reward-center-img-container">
                                    <img class="w-full" :class="`animate-slotshack`"
                                        :src="$pub(`/img/reward_center/slotshack.png`)" :alt="`icon-slotshack`">
                                </div>
                                <div class="flex flex-col">
                                    <div class="reward-center-text">{{ $t('slotshack') }}</div>
                                </div>
                            </div>
                            <div>
                                <div v-if="!userStore.loggedIn">
                                    <button @click="triggerLogin()" type="button"
                                        class="btn  view-btn text-center !overflow-visible min-w-[80px] sm:min-w-[100px]"
                                        :class="isMobile ? 'py-1 px-4 text-sm !rounded font-bold' : 'py-2.5 px-7 !rounded-lg'"
                                    >
                                        {{ $t("view") }}
                                    </button>
                                </div>
                                <div v-else>
                                    <a :href="`https://slothack.win/${config.public.MERCHANT}`" target="_blank"
                                        class="btn  view-btn text-center !overflow-visible min-w-[80px] sm:min-w-[100px]"
                                        :class="isMobile ? 'py-1 px-4 text-sm !rounded font-bold' : 'py-2.5 px-7 !rounded-lg'"
                                    >
                                        {{$t('view') }}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </template> -->
                </div>

                </div>
                <div v-else>
                    <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mt-5 text-[12px] md:text-sm px-2">
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                        <div class="skeleton h-32"></div>
                    </div>
                    <div v-else class="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5 p-2">
                        <div v-for="d in filteredRewardCenterData" :key="d.name"  @click="navigatePageTo(d.url, d.count)"
                            class="reward-option-container flex flex-col justify-center items-center px-2 sm:px-4 py-4 sm:py-6 text-center rounded-md group">
                            <div class="img-background-circle p-5 rounded-full relative">
                                <img class="w-[80px] h-[80px] flex items-center justify-center"
                                    :src="$pub(`/img/reward_center/${d.name}.png`)" :alt="`icon-${d.name}`">
                                <div v-if="d.count > 0" class="absolute -top-2 -right-[15px]">
                                    <Lottie file="coin-flip.json" :width="50" />
                                </div>
                            </div>
                            {{ d.name }}
                            <div class="reward-center-text !font-normal">{{ $t(d.name) }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="!isMobile" class="hidden sm:block xl:col-span-2">
                <PromotionList />
            </div>
            <Modal :show="showClaimSuccess" containerClass="w-full">
                <div> 
                    <button @click="showClaimSuccess = false" class="absolute top-4 right-4">
                        <Icon v-if="config.public.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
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
                        </div>
                        <div class="mt-4">
                            <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="showClaimSuccess=false">{{ $t('okay') }}</button>
                        </div>
                    </div>
                </div>
            </Modal>

            <FullScreenOverlay :show="showClaimSuccessTmp1" @close="showClaimSuccessTmp1 = false" :maxWidth="600">
                <div class="relative">
                    <div class="relative p-4 md:px-0 overflow-auto" style="max-height: var(--window-height)">
                        <div class="relative w-full md:w-[400px]">
                            <div class="check_in_success_text">
                                <div class="font-bold">{{ $t('successful_claim') }}</div>
                                <div class="-mt-4">
                                    <div class="relative mx-auto" style="width:310px;height:310px">
                                        <div class="absolute z-[2] w-full top-1/2 -translate-y-1/2">
                                            <Lottie file="reward-light.json" :width="310" />
                                        </div>
                                        <div class="absolute z-[2] w-full top-1/2 -translate-y-1/2">
                                            <Lottie file="gold-coins.json" :width="310" />
                                        </div>
                                        <img src="~/assets/img/stickers/gift.png" width="160" class="absolute z-[2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    </div>
                                </div>
                                <div class="-mt-6">
                                    <div class="text-sm">{{ $t('you_have_won') }}</div>
                                    <div class="mt-3 check_in_text font-bold"><span class="text-3xl">{{dashboardStore.data?.currency}} {{ $fn(claimAmount, 2)}}</span></div>
                                </div>
                                <div class="mt-4">
                                    <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="showClaimSuccessTmp1 = false">{{ $t('okay') }}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </FullScreenOverlay>

            <StatusModal :show="showClaimFailed" :success="false" @close="showClaimFailed=false" :cta="$t('close')">
                <div class="text-center mb-4">{{$t("friendly_reminder")}}</div>
                <div class="text-center">{{ claimError }}</div>
            </StatusModal>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $fn } = useNuxtApp()
const { t, locale } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const showClaimSuccess = ref(false)
const showClaimSuccessTmp1 = ref(false)
const triggerLogin = inject('triggerLogin')

const loading = ref(false)
const claimError = ref(null)
const showClaimFailed = ref(false)

const claimAmount = ref('')

definePageMeta({
    layout: 'account',
    middleware: ['not-mobile']
})

const dashboardData = computed(() => {
    if(dashboardStore.ready && dashboardStore.data) {
        return dashboardStore.data
    } return null
})

const onBack = () => {
    if (window.history.state.back) {
        if(window.history.state.back == window.history.state.current) {
            router.replace(localePath('/'))
        } else {
            router.replace(window.history.state.back)
            return
        }
    } else {
        router.replace(localePath('/'))
    }
}

const rewardCenterData = ref([])
const setupRewardCenter = async () => {
    loading.value = true
    let params = {}
    const res = await $api('reward/reward-center', params)
    if (!res.status) {
        return
    }
    rewardCenterData.value = res.data.display_setting.map(item => {
        let updatedName = item.name;
        let displayName = item.display_name ? item.display_name : item.name

        if (item.name === "promotion") {
            updatedName = "bonus";
        } else if (item.name === "diary_mission") {
            updatedName = "mission_diary";
        } else if (item.name === "invite_friend") {
            updatedName = "invite_friends";
        } else if (item.name === "signin_task") {
            updatedName = "sign_in_task";
        } else if(item.name == "random_rebate"){
            updatedName = "random";
        }
        

        return {
            ...item,
            display_name: displayName,
            name: updatedName,
            url: generateUrl(updatedName)
        }
    })
    loading.value = false
}

const generateUrl = (name) => {
    switch (name) {
        case "bonus":
            return "/promo-center";
        case "vip":
            return "/my-vip";
        case "rebate":
            return "/rebate";
        case "mission_diary":
            return "/mission-diary";
        case "lucky_spin":
            return "/lucky-spin";
        case "invite_friends":
            return "/referral-user";
        case "angpow":
            return "/angpow";
        case "sign_in_task":
            return "/sign-in-task";
        case "cashback":
            return "/cashback";
        default:
            return "/";
    }
}

const getDisplayName = (d) => {
  if (d.name === 'bonus') {
    return t('bonus_jayabaji')
  } else if (d.name === 'random') {
    return d.display_name
  } else if (config.public.MERCHANT === 'aw8' && d.name === 'rebate') {
    return t('rebate_2')
  }
  else if (config.public.MERCHANT === 'aw8' && d.name === 'lucky_spin') {
    return t('lucky_spin_2')
  } else {
    return t(d.name)
  }
}

const navigatePageTo = (d, count) => {
    if(d == '/my-vip' && !userStore.loggedIn) {
        navigateTo({
            path: localePath('/vip')
        })
        return
    }
    if(!userStore.loggedIn && d != '/angpow' && d != '/referral-user' && d != '/lucky-spin' && d != '/rebate' && d != '/cashback') {
        triggerLogin()
        return
    }
    if (d === '/cashback') {
        navigateTo({
            path: localePath(d),
            query: { count: count == 1 ? '1' : '0' }
        })
        return
    }

    navigateTo({
        path: localePath(d)
    })
}

const filteredRewardCenterData = computed(() => {
    return rewardCenterData.value.filter(d =>
    (d.name === 'cashback'
      ? (d.value == 1 && (d.count == 1 || d.flag == 1))
      : (d.value == 1 || d.value == 2))
  )
})

const referralDomain = ref()
const referralLink = computed(() => {
    return `${referralDomain.value}${userStore.data?.member_id}`
})

const copyUserIdToClipboard = async () => {
    try {
        await window.navigator.clipboard.writeText(referralLink.value)
        $toast(true, t('copy_referral_link'));
    }
    catch(err) {
        console.log(err)
    }
}

const claiming = ref(false)

const claimRandomRebate = async(d) => {
    claiming.value = true
    claimAmount.value = ''
    const ids = d.item.map(e => e.id).join(', ')

    const res = await $api('promotion/claim-pending-rebate-new', {
        user_id: userStore.data.uid,
        rebate_id: ids
    })
    if (!res.status) {
        showClaimFailed.value = true
        claimError.value = res.msg
        claiming.value = false
        return
    }else{
        if (res.data.rebate_amount) {
            claimAmount.value = `${res.data.rebate_amount}`
        }
        if ([1].includes(config.public?.TMPL_TYPE)) {
            showClaimSuccessTmp1.value = true
        }else { 
            showClaimSuccess.value = true
        }
            
    
        claiming.value = false
        nextTick(() => {
            setupRewardCenter()
        })
    }
}

const currency = computed(() => {
    if(dashboardStore.ready) {
        return dashboardStore.data.currency
    }
})

onMounted(async () => {
    referralDomain.value = `${window.location.origin}/${locale.value}/reward-center/?ref=`
    await setupRewardCenter();
})

</script>

<style scoped>
.view-btn {
    color: var(--primary);
    border: 1px solid var(--primary);
    padding: 0.5rem;
}

.claim-btn {
    background: var(--primary);
    color: var(--content);
    padding: 0.5rem;
}

@keyframes subtle-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}

.bounce {
  animation: subtle-bounce 1.2s infinite ease-in-out;
}

.img-background-circle {
    opacity: 1;
    background: #5d52d90d;
}
</style>