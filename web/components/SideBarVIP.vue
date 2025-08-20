<template>
    <NuxtLink v-if="info" :to="localePath('/my-vip')" @click="mainStore.sidebar = false">
        <div class="sidebar_vip_box">
            <div class="sidebar_vip_content_1">
                <div class="sidebar_vip_icon">
                    <img v-if="info.img" :src="info.img">
                    <img v-else :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/${info.current_level_img.toLowerCase()}.png`" :alt="`vip_icon_${info.current_level_img.toLowerCase()}`">
                </div>
                <div class="sidebar_vip_progress">
                    <div class="sidebar_vip_progress_text_1">
                        <div>{{$t("your_vip_progress")}}</div>
                        <div class="sidebar_vip_percent">{{$fn(pointNeededPercent, 2, true)}}%</div>
                    </div>
                    <div class="sidebar_vip_progress_bar">
                        <div :style="`width: ${pointNeededPercent}%`" class="sidebar_vip_progress_bar_active"></div>
                    </div>
                    <div class="sidebar_vip_progress_text_2">
                        <div>{{info.current_level}}</div>
                        <div>{{info.next_level}}</div>
                    </div>
                </div>
            </div>
            <div v-if="checkUnclaimBonus" class="sidebar_vip_content_2">
                <img class="sidebar_vip_gift" :src="$pub(`/img/icons/sidebar_vip_gift.png`)" alt="sidebar_vip_gift">
                <div>{{$t("you_have_rewards_to_claim")}}</div>
            </div>
        </div>
    </NuxtLink>
</template>

<script setup>
const mainStore = useMainStore()
const localePath = useLocalePath()
const { t } = useI18n()
const config = useRuntimeConfig()
const isShow = ref(false)
const { $api, $toast } = useNuxtApp()
const loading = ref(true)
const dashboardStore = useDashboardStore()

const checkUnclaimBonus = computed(() => {
    if (dashboardStore.ready && dashboardStore.data.unclaim_bonus) {
        var findClaimBonusStatus = dashboardStore.data.unclaim_bonus.find(obj => obj.status == 1);
        if (findClaimBonusStatus) {
            return true
        } else {
            return false
        }
    }
    return false
})

const bonuses = computed(() => {
    if (dashboardStore.ready) {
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
        return needed < 0 ? 0 : needed
    }
    return 0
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
        let percentage = parseFloat(info.value.current_deposit) / parseFloat(info.value.next_level_deposit) * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})

const submitting = ref(false)
const showUpgradeSuccess = ref(false)
const showClaimSuccess = ref(false)
const showClaimFailed = ref(false)

//claim bonus
const claimBonus = async(n) => {
    if (submitting.value) return
    submitting.value = true
    const res = await $api('vip/claim-bonus', {
        bonus_name: n.name
    })
    submitting.value = false
    if(!res.status) {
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

onMounted(() => {
    getInfo()
})

</script>
