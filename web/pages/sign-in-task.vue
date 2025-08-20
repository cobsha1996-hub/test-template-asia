<template>
    <div>
        <MobileQuickNav v-if="isMobile && !isSignInTaskOption" @back="onBack" :title="$t('sign_in_task')">
        </MobileQuickNav>
        <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('sign_in_task') }}</div>
        <div v-if="!isSignInTaskOption && !dataFetching" class="mb-[80px]">
            <div v-if="isMobile" class="mb-2 sticky top-[48px] z-10" :class="['champ191'].includes(config.public.MERCHANT) ? '' : 'bg-[var(--body)]'">
                <div class="ml-[15px] gap-2 flex overflow-x-auto">
                    <button v-for="(t, i) in headers" :key="t.id" class="sign-in-task-header text-sm px-4 py-3"
                        :class="{ 'active': selectedTab == i }" @click="claimHandler(t,i)">
                        <div class="flex gap-2 justify-center">
                            <div>{{ t.name }}</div>
                        </div>
                    </button>
                    <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0"></div>
                </div>
            </div>
            <div v-else class="my-2 flex overflow-x-auto">
                <button v-for="(t, i) in headers" :key="t.id"
                    class="sign-in-task-header text-sm px-4 py-3 border-b-[1px] border-b-[var(--line)]"
                    :class="{ 'active': selectedTab == i }" @click="claimHandler(t,i)">
                    <div class="flex gap-2 justify-center">
                        <div>{{ t.name }}</div>
                    </div>
                </button>
            </div>
            <div v-if="headers.length == 0" class="text-xs text-center">{{ $t("no_record") }}</div>
            <div>
                <div class="mt-2 relative" v-if="showDailyCheckInPromotion">
                    <DailyCheckInPromotion v-if="!loading1" :missionSettings="missionSettings" :loading="claiming"
                        @claim="claimSignInBonus" />
                    <div v-else class="w-full h-full flex items-center justify-center">
                        <Spinner></Spinner>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="dataFetching">
            <Spinner />
        </div>
        <StatusModal :show="showClaimFailed" :success="false" @close="showClaimFailed=false" :cta="$t('close')">
            <div class="text-center mb-4">{{$t("friendly_reminder")}}</div>
            <div class="text-center">{{ claimError }}</div>
        </StatusModal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { t, locale } = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const onBack = () => {
    if (window.history.state.back) {
        router.replace(window.history.state.back)
        return
    } else {
        router.replace(localePath('/'))
    }
}

const isSignInTaskOption = ref(false)
const loading = ref(true)
const dataFetching = ref(false)
const selectedTab = ref(0)
const signInData = ref([])
const headers = ref([])
const getSignIn = async () => {
    loading.value = true
    dataFetching.value = true
    let params = {
        currency: userStore.data.currency
    }

    const res = await $api('promotion/get-jounrey-promotion', params)
    loading.value = false
    dataFetching.value = false
    if (res.status) {
        headers.value = res.data
        signInData.value = res.data
        if(headers.value.length > 0) {
            claimHandler(headers.value[selectedTab.value], selectedTab.value)
        }
    }
}

const missionSettings = ref([])
const loading1 = ref(false)
const selectPromotion = ref('')
const showDailyCheckInPromotion = ref(false)
const claimHandler = async (d, i) => {
    selectedTab.value = i
    selectPromotion.value = d.id
    showDailyCheckInPromotion.value = true
    loading1.value = true
    const res = await $api('promotion/journey-promotion-user-details', {
        promotion_id: d.id,
        uid: userStore.data.uid,
        currency: userStore.data.currency
    })
    if (res.status) {
        missionSettings.value = res.data
    } if (!res.status) {
        $toast(false, res.msg);
        return
    }
    loading1.value = false
}

const claimError = ref(null)
const showClaimFailed = ref(false)
const claiming = ref(false)
const claimSignInBonus = async (d) => {
    if(claiming.value) return
    claiming.value = true
    const param = {
        promotion_id: selectPromotion.value,
        bonus_amount: d.bonus,
        day_of_claim: d.day,
        currency: userStore.data.currency
    }
    const res = await $api('promotion/jounrey-promotion-update', param)
    if (res.status) {
        $toast(true, res.msg)
        const res1 = await $api('promotion/journey-promotion-user-details', {
            promotion_id: selectPromotion.value,
            uid: userStore.data.uid,
            currency: userStore.data.currency
        })
        missionSettings.value = res1.data
        getSignIn()
        claiming.value = false
    } if (!res.status) {
        showClaimFailed.value = true
        claimError.value = res.msg
        claiming.value = false
        return
    }
    loading1.value = false
}

onMounted(() => {
    getSignIn()
})
</script>