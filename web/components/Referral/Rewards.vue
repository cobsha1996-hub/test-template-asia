<template>
    <div>
        <div>
            <MissionTab :inputClass="'grid md:grid-cols-2 gap-4'" :show="true" :loading="loading" @claim="claimHandler"/>
        </div>
        <FullScreenOverlay v-if="claims" :show="showClaimSuccess">
            <div class="claim-success-message text-center">
                <div class="font-bold">{{ displayTypeMessage }}</div>
                <div class="-mt-4">
                    <div class="relative" style="width:310px;height:310px">
                        <div class="absolute z-[2] w-full top-1/2 -translate-y-1/2">
                            <Lottie v-if="showClaimSuccess" file="reward-light.json" :width="310" />
                        </div>
                        <div class="absolute z-[2] w-full top-1/2 -translate-y-1/2">
                            <Lottie v-if="showClaimSuccess" file="gold-coins.json" :width="310" />
                        </div>
                        <img src="~/assets/img/stickers/gift.png" width="160" class="absolute z-[2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    </div>
                </div>
                <div class="-mt-6">
                    <div class="text-sm">{{ $t('you_have_won') }}</div>
                    <div class="mt-3 check_in_text font-bold">
                        <span class="text-3xl">{{ claims.reward }}</span>
                        <!-- &nbsp;<span class="text-xl">{{ $t('points') }}</span> -->
                    </div>
                </div>
                <div class="mt-4">
                    <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="showClaimSuccess=false">{{ $t('okay') }}</button>
                </div>
            </div>
        </FullScreenOverlay>
    </div>
</template>

<script setup>
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)
watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }
}, {immediate: true})

const {$api,$toast} = useNuxtApp()
const loading = ref(false)
const { t, locale, locales } = useI18n()
const missionData = ref()
const getRewards = async () => {
    var getMonth = "1";
    if ((new Date().getMonth() + 1) < 10) {
        getMonth = "0"+(new Date().getMonth() + 1)
    } else {
        getMonth = (new Date().getMonth() + 1)
    }
    loading.value = true
    const res = await $api('diary/get-user-diary-mission', {
        month: getMonth,
        year: new Date().getFullYear(),
    })
    loading.value = false
    if (!res.status) {
        $toast(false, res.msg);
        return
    }
    missionData.value = res.data
}

//tab data
const tabData = computed(() => {
    return missionData.value?.accumulative.filter(i => i.code == 'validdirectref') || []
})
provide('tabData',tabData)

onMounted(() => {
    getRewards()
})

const claimType = ref("")
const displayTypeMessage = computed(() => {
    return claimType.value == "dailylogin" ? t('check_in_successful') : t('congratulations')
})

//claim
const showClaimSuccess = ref(true)
const claims = ref()
const claimHandler = async(d) => {
    loading.value = true
    claimType.value = d.code;
    const res = await $api('diary/claim-user-diary-mission', {
        category: d.category,
        diary_id: d.diary_id
    })
    loading.value = false
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    claims.value = res.data
    showClaimSuccess.value = true
    
    await setupDiaryMission();
    getRewards()
}

const userStore = useUserStore()
const setupDiaryMission = async(e) => {
    const res = await $api('diary/setup-diary-mission', {
        currency: userStore.data.currency,
        member_group: userStore.data.member_group,
        username: userStore.data.username,
    })
    if (!res.status) {
        return
    }
    return res
}
</script>