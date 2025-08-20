<template>
    <div>
        <div class="md:grid xl:grid-cols-4 gap-6">
            <div class="xl:col-span-2">
                <MobileQuickNav v-if="isMobile" @back="onBack" :title="$t('mission_diary')"></MobileQuickNav>
                <div v-if="isMobile" class="grid relative" :class="`grid-cols-${tabs.length || 3}`">
                    <button v-for="(t, i) in tabs" :key="t" class="p-3 text-xs tab-link" :class="{'active': selectedTab == i}" @click="selectedTab = i">{{ $t(`${t}_mission`) }}</button>
                    <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
                </div>
                <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('mission_diary') }}</div>
                <div v-if="!isMobile" class="mt-6 flex flex-wrap gap-3">
                    <button v-for="(t, i) in tabs" :key="t"
                        class="selection-type !rounded-[4rem] text-sm px-4 py-3"
                        :class="{'active': selectedTab == i}"
                        @click="selectedTab = i"
                    >{{ $t(`${t}_mission`) }}</button>
                </div>
                <div v-if="tabs.length == 0" class="text-xs text-center">{{$t("no_record")}}</div>
                <div :class="{'p-4': isMobile ,'p-0 py-4': !isMobile}">
                    <MissionTab :inputClass="'grid gap-4'" v-for="t in tabs" :key="t" :show="tabs[selectedTab] == t" :loading="loading" :maxWidth="550" @claim="claimHandler"/>
                </div>
            </div>
            <div v-if="!isMobile" class="xl:col-span-2">
                <div class="text-lg font-bold">{{ $t('login_mission_calendar') }}</div>
                <div class="mt-6 relative" v-if="!loading"> 
                    <MissionCalendar :missionData="missionData" @anotherMonth="anotherMonth" ref="missionCalendar" />
                    <div v-if="loadingCalendar" class="w-full h-full absolute top-0 left-0 bg-[rgba(0,0,0,0.5)] flex items-center justify-center">
                        <Spinner></Spinner>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="tnc_display" class="px-4 tnc_display md:px-0">
            <div class="bg-content-light-2 rounded-xl mt-4 md:mt-10 xl:mt-4 mb-4 md:mb-0 mission-diary-tnc-bg">
                <Collapse>
                    <template #head="{opened}">
                        <button class="flex items-center w-full gap-3 md:gap-4 rounded-xl px-4 md:px-6 py-4">
                            <div class="text-primary transform transition-all duration-300 mission_tnc_text" :class="{'rotate-180': opened}">
                                <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="transform rotate-180 grid"><Icon iconClass="icon-dropup text-lg"></Icon></div>
                                <svg v-else class="w-3 md:w-4" xmlns="http://www.w3.org/2000/svg" width="14" height="18" viewBox="0 0 14 18"><path d="M0 13V8.5l7 5 7-5V13l-7 5Zm0-8.5V0l7 5 7-5v4.5l-7 5Z" fill="currentColor"/></svg>
                            </div>
                            <span class="text-primary text-xs md:text-sm mission_tnc_text">{{ $t('terms_and_conditions') }}</span>
                        </button>
                    </template>
                    <template #body>
                        <div class="pl-[40px] md:pl-[50px] pr-4 pt-2 pb-4">
                            <InfoText class="mission-diary-info-text" :cacheKey="`dairy_mission_tnc${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV == 'development' ? 'staging' : config.public.ENV}/${locale}/dairy_mission_tnc.html`" @textHandler="textHandler" />
                        </div>
                    </template>
                </Collapse>
            </div>
        </div>

        <FullScreenOverlay v-if="claims" :show="showClaimSuccess">
            <div class="claim-success-container text-center">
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

        <StatusModal :show="showClaimFailed" :success="false" @close="showClaimFailed=false" :cta="$t('close')">
            <div class="text-center mb-4">{{$t("friendly_reminder")}}</div>
            <div class="text-center">{{ claimError }}</div>
        </StatusModal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$api, $toast} = useNuxtApp()
const { t, locale} = useI18n()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const onBack = () => {
    if (!window.history.state.back) {
        if(Champ191Prod.value) {
            router.replace(localePath('/reward-center'))
        } else {
            router.replace(localePath('/account'))
        }
    }
    else {
        router.back()
    }
}

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const userStore = useUserStore()
// const tabs = ['daily', 'accumulative', 'period']

const tabs = computed(() => {
    if(!dashboardStore.ready) return []
    var buildArray = [];
    if (dashboardStore.data.diary.dailysetting == '1') {
        buildArray.push("daily")
    }
    if (dashboardStore.data.diary.accumulativesetting == '1') {
        buildArray.push("accumulative")
    }
    if (dashboardStore.data.diary.periodsetting == '1') {
        buildArray.push("period")
    }
    return buildArray;
})

const selectedTab = ref(0)
const typeIndicatorPosition = computed(() => {
    return {
        width: `${100 / tabs.value.length}%`, 
        left: `${selectedTab.value / tabs.value.length * 100}%`
    }
})

onMounted(async () => {
    await setupDiaryMission();
    getDiaryMission()
})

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

const loading = ref(true)
const missionData = ref(null)
const haventCheck = ref(false);
const getDiaryMission = async(e) => {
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
    haventCheck.value = !res.data.calender.today_check;
}

//tab data
const tabData = computed(() => {
    return missionData.value?.[tabs.value[selectedTab.value]].filter(i => i.code != 'validdirectref') || []
})
provide('tabData',tabData)

//pagination
const missionCalendar = ref();
const loadingCalendar = ref(false);
const anotherMonth = async(e) => {
    if (loadingCalendar.value) {
        return;
    }
    loadingCalendar.value = true;
    var getMonth = "1";
    if ((e.month+1) < 10) {
        getMonth = "0"+(e.month+1)
    } else {
        getMonth = (e.month+1)
    }
    const res = await $api('diary/get-user-diary-mission', {
        month: getMonth,
        year: e.year,
    })
    loadingCalendar.value = false;
    if (!res.status) {
        $toast(false, res.msg);
        return
    }
    missionData.value = res.data;
    if ((e.month+1) == (new Date().getMonth() + 1)) {
        haventCheck.value = !res.data.calender.today_check;
    }
    nextTick(() => {
        missionCalendar.value.generateCalendar();
    })
}

const claimType = ref("")
const displayTypeMessage = computed(() => {
    return claimType.value == "dailylogin" ? t('check_in_successful') : t('congratulations')
})

//claim
const showClaimSuccess = ref(true)
const claims = ref()
const claimError = ref(null)
const showClaimFailed = ref(false)
const claimHandler = async(d) => {
    claimType.value = d.code;
    loading.value = true
    const res = await $api('diary/claim-user-diary-mission', {
        category: d.category,
        diary_id: d.diary_id
    })
    loading.value = false
    if(!res.status) {
        showClaimFailed.value = true
        claimError.value = res.msg
        return
    }
    claims.value = res.data
    showClaimSuccess.value = true
    
    await setupDiaryMission();
    getDiaryMission()
}

const tnc_display = ref(true)
const textHandler = (e) => {
    tnc_display.value = false;
}
</script>