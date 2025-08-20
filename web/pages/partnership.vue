<template>
    <div>
        <MarqueeAnnounce v-if="!isMobile"></MarqueeAnnounce>
        <div v-else
            class="w-full sticky top-0 left-0 z-50 h-[55px] uppercase  flex items-center justify-center mobile-partnership-header shadow-lg">
            <button @click="onBack" class="header_back_btn quick-nav-back-btn  ">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-back w-[14px] align-middle"></Icon>
                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                    <path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
            </button>
            {{ $t("partnership") }}
        </div>
        <div class="container relative h-full">
            <div class="mt-10 pb-10">
                <div class="mb-7 font-semibold max-w-[90%] ml-auto mr-auto">
                    <h1 class="text-sm md:text-lg pb-3 md:pb-4 uppercase text-primary partnership-title" v-if="!isMobile">{{
                        $t('partnership') }}</h1>
                    <div class="gap-4 md:gap-8 grid md:grid-cols-2"
                        v-if="partnershipStore.ready && dashboardStore.data.currency">
                        <template v-for="(d, i) in partnershipStore?.data[dashboardStore?.data?.currency]">
                            <PartnershipCardContainer :data="d" v-if="d.status == 1"/>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { isMobile } = useDevice()
const router = useRouter();
const localePath = useLocalePath();
const partnershipStore = usePartnershipStore()
const dashboardStore = useDashboardStore()

definePageMeta({
    layout: "noheader",
    middleware: [
        () => {
            const partnershipStore = usePartnershipStore()
            const dashboardStore = useDashboardStore()
            if (dashboardStore.ready && dashboardStore?.data?.currency && partnershipStore.ready && partnershipStore.settings && partnershipStore.settings[dashboardStore.data.currency] && (partnershipStore.settings[dashboardStore.data.currency].display_sidebarmenu || partnershipStore.settings[dashboardStore.data.currency].display_sidemenu)) {
                return (partnershipStore.settings[dashboardStore.data.currency].display_sidemenu || partnershipStore.settings[dashboardStore.data.currency].display_sidebarmenu)
            } else {
                return false
            }
        }
    ]
});


const onBack = () => {
    router.replace(localePath('/'))
}
</script>

<style scoped>
/* .mobile-partnership-header {
    background-color: var(--color-light-gray);
    color: var(--color-primary);
    padding: 10px;
    position: sticky;
    top: 0;
    z-index: 999;
} */

.header_back_btn svg path {
    fill: var(--text-base)
}
</style>