<template>
    <div class="flex min-h-screen">
        <div class="bg-page-referral w-full h-full">
            <div v-if="isMobile" class="flex flex-col h-full sticky z-50 top-0" :style="`top: calc(50px + ${redeemBannerHeight}px)`">
                <MobileQuickNav @back="onBack" :title="$t('invite_friends')"></MobileQuickNav>
            </div>
            <div class="max-w-[1050px] mx-auto md:pt-10 pb-7">
                <div class="md:px-5">
                    <div v-if="!isMobile" class="referral-title hidden md:block text-lg font-bold uppercase pb-5">{{ $t('referral') }}</div>
                    <div class="overflow-x-auto flex items-center none-scrollbar">
                        <button v-for="(t, i) in types" :key="t" class="py-2.5 px-4 md:px-6 text-sm md:text-lg whitespace-nowrap border-b-2 border-b-transparent referral-invitation-tab" :class="{'active text-primary font-semibold !border-b-primary': selectedTypeIndex == i, 'uppercase': !isMobile}" @click="handleSelectedIndex(i)">{{ $t(t) }}</button>
                    </div>
                </div>
                <div class="pt-5 md:pt-8">
                    <div v-show="selectedTypeIndex == 0">
                        <ReferralInvitation :isShown="selectedTypeIndex == 0" />
                    </div>
                    <div class="px-4 md:px-5" v-show="selectedTypeIndex == 1">
                        <ReferralMyDataStaging v-if="config.public.ENV != 'production' && ['nex191','beta345','beta911','beta855','blw99asia','mafa191asia','mafa789','nex345','mafa365','nex289','nex369v2','nex855','sanuk99asia','siam212','yufa88asia','sing55asia','beta289','win22new','mafa99','mafa168','nex212','tasmama','jit99'].includes(config.public.MERCHANT)" />
                        <ReferralMyData v-else :isShown="selectedTypeIndex == 1" />
                    </div>
                    <div v-show="selectedTypeIndex == 2 || selectedTypeIndex == 3 || selectedTypeIndex == 4 || selectedTypeIndex == 5 || selectedTypeIndex == 6 || selectedTypeIndex == 7" class="px-4 md:px-5 min-h-[400px] grid place-content-center referral-no-record">
                        <i class="icon-no-record text-6xl md:text-[80px] mx-auto"></i>
                        <p class="text-text-light md:text-lg pt-4">{{ $t('no_record') }}</p>
                    </div>
                </div>
            </div>
         </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const mainStore = useMainStore()
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}


const selectedTypeIndex = ref(0)

const handleSelectedIndex = (i) => {
    selectedTypeIndex.value = i
}

//get statistics
const statistics = ref({
    loading: true,
})
provide('statistics', statistics)
const getStatistics = async () => {
    const res = await $api('referral/referral-statistics-new', {})
    statistics.value = {
        loading: false,
        ...res
    }
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
}
const showTypes = ref()
const findTypes =async () => {
        const res = await $api('referral/get-referral-setting-display')
        if (!res.status) {
            $toast(res.status, res.msg);
            return
        }
        if (res.status) {
            showTypes.value = res.data.category;
        }

    }

const types = computed(() => {
    const baseTypes = ['invitation', 'my_data', 'rewards_center','subordinate_data', 'invite_bonus']

    if (showTypes?.value?.deposit == '1') {
        baseTypes.push('deposit_bonus')
    }

    if (showTypes?.value?.win_loss == '1') {
        baseTypes.push('win_loss_bonus')
    }

    if (showTypes?.value?.valid_bet == '1') {
        baseTypes.push('turnover_bonus')
    }

    baseTypes.push('achievement_bonus')

    return baseTypes
})

onMounted(() => {
    getStatistics()
    findTypes()
})

const redeemBannerHeight = ref(0);
let getRedeemBanner = null;

const initBannerCheck = () => {
    if (getRedeemBanner) { // already added event, skip
        return
    }
    getRedeemBanner = document.querySelector(".redeemBanner");
    if (!getRedeemBanner) { // element not found, skip
        return
    }
    window.addEventListener('resize', resizeHandler);
    resizeHandler();
}

const resizeHandler = () => {
    if (getRedeemBanner) {
        redeemBannerHeight.value = getRedeemBanner.clientHeight;
    } else {
        redeemBannerHeight.value = 0;
    }
}

onMounted(() => {
    if (mainStore.showRedeemBanner) {
        setTimeout(() => {
            initBannerCheck()
        }, 150)
    }
})


watch(() => mainStore.showRedeemBanner, (isTrue) => {
    if (isTrue) {
        nextTick(() => {
            initBannerCheck()
        })
    }
    else {
        window.removeEventListener('resize', resizeHandler);
        resizeHandler();
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandler);
})
</script>
