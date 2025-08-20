<template>
    <div class="flex min-h-screen">
        <div class="bg-page-referral w-full h-full">
            <div v-if="isMobile" class="flex flex-col h-full sticky z-50" :style="`top: ${mainStore.redeemBannerHeight + mainStore.downloadBarHeight + mainStore.topBarHeight}px`">
                <MobileQuickNav @back="onBack" :title="$t('invite_friends')"></MobileQuickNav>
            </div>
            <div class="max-w-[1050px] mx-auto md:pt-10 pb-7">
                <div class="md:px-5">
                    <div v-if="!isMobile" class="referral-title hidden md:block text-lg font-bold uppercase pb-5 referral_header">{{ $t('referral') }}</div>
                    <div class="overflow-x-auto flex items-center none-scrollbar">
                        <button v-for="(t, i) in types" :key="t" class="py-2.5 px-4 md:px-6 text-sm md:text-lg whitespace-nowrap border-b-2 border-b-transparent referral-invitation-tab" :class="{'active text-primary font-semibold !border-b-primary': selectedTypeIndex == i, 'uppercase': !isMobile}" @click="handleSelectedIndex(i)">{{ $t(t) }}</button>
                    </div>
                </div>
                <div class="pt-5 md:pt-8">
                    <div v-show="selectedTypeIndex == 0">
                        <ReferralInvitation :isShown="selectedTypeIndex == 0" @updateSelectedTypeIndex="handleUpdateSelectedType" />
                    </div>
                    <div class="px-4 md:px-5" v-show="selectedTypeIndex == 1">
                        <ReferralMyData :isShown="selectedTypeIndex == 1" />
                    </div>
                    <div v-show="selectedTypeIndex == 2 || selectedTypeIndex == 3 || selectedTypeIndex == 4" class="min-h-[400px] grid place-content-center referral-no-record">
                        <i class="icon-no-record text-6xl md:text-[80px] mx-auto"></i>
                        <p class="text-text-light md:text-lg pt-4">{{ $t('no_record') }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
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

let types =  ['invitation', 'my_data', 'rewards_center', 'record', 'invite_list'];

const selectedTypeIndex = ref(0)

const handleSelectedIndex = (i) => {
    selectedTypeIndex.value = i
}

const handleUpdateSelectedType = ()=> {
    selectedTypeIndex.value = 3;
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

onMounted(() => {
    getStatistics()
})
</script>
