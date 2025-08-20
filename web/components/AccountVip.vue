<template>
    <div v-if="profile && vip" class="flex gap-3 items-center mt-4">
        <div v-if="!(config.public.MERCHANT == 'jaya11' && dashboardStore.data && dashboardStore.data.currency == 'BDT') &&
                   !(config.public.MERCHANT == 'mamubaji' && dashboardStore.data && (dashboardStore.data.currency == 'BDT' || dashboardStore.data.currency == 'NPR')) &&
                   !(config.public.MERCHANT == 'majubaji' && dashboardStore.data && (dashboardStore.data.currency == 'BDT' || dashboardStore.data.currency == 'NPR')) &&
                    !(config.public.MERCHANT == '8mbets' && dashboardStore.data && (dashboardStore.data.currency == 'BDT' || dashboardStore.data.currency == 'NPR')) &&
                    !(config.public.MERCHANT == 'jaya11' && dashboardStore.data && dashboardStore.data.currency == 'NPR')
                    && !(config.public.MERCHANT == 'ime88' && dashboardStore.data && dashboardStore.data.currency == 'NPR')"
        class="text-sm uppercase member_group_text">{{ profile.member_group }}</div>
        <div class="account-vip-pill border flex items-center gap-1 text-sm rounded-full pl-1 pr-3 font-semibold">
            <img v-if="vip.img" class="w-[25px]" :src="vip.img" />
            <img v-else class="w-[25px]" :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/${vip.current_level_img?.toLowerCase()}.png`" />
            <span>{{ vip.current_level }}</span>
        </div>
    </div>
</template>

<script setup>
    const {isMobile} = useDevice()
    const config = useRuntimeConfig()
    const dashboardStore = useDashboardStore()
    const profile = computed(() => {
        if (dashboardStore.ready) {
            return dashboardStore.data.profile
        }
        return null
    })

    const vip = computed(() => {
        if (dashboardStore.ready) {
            return dashboardStore.data.vip_details
        }
        return null
    })

</script>