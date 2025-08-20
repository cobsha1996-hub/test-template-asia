<template>
    <div v-if="config.public?.IS_LITE_MODE" class="lite-container" :class="{ 'm' : isMobile }">
        <div class="lite-body-container">
            <div class="w-full overflow-auto none-scrollbar" :style="`height: calc(var(--window-height) - 60px)`">
                <slot></slot>
            </div>
            <!-- <MerchantMenuNav /> -->
        </div>
        <Toast />
    </div>
    <div v-else>
		<div v-if="!isMobile">
            <MerchantTopBar />
            <MarqueeAnnounce></MarqueeAnnounce>
			<div class="flex min-h-screen">
                <div class="flex flex-col grow overflow-x-hidden w-full">
                    <div class="grow w-full mx-auto layout_info_box about-us-container-bg" style="max-width:1600px; width: calc(100% - 100px);">
                        <div class="block lg:hidden overflow-auto">
                            <InfoMenu></InfoMenu>
                        </div>
                        <div class="flex w-full h-full bg-inform">
                            <div class="hidden lg:block py-8 flex-shrink-0" style="width:300px">
                                <div v-if="generalInfo" class="p-inform">
                                    <NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="inform_btn">{{$t("about_us")}}</NuxtLink>
                                    <NuxtLink v-if="generalInfo?.deposit_tutorial_display == 1" :to="localePath('/deposit-tutorial')" class="inform_btn">{{$t("deposit_tutorial")}}</NuxtLink>
                                    <NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="inform_btn">{{$t("faq")}}</NuxtLink>
                                    <NuxtLink :to="localePath('/contact-us')" class="inform_btn">{{ config.public.MERCHANT == 'nex8v2' ? $t("contact_us_2") : $t("contact_us")}}</NuxtLink>
                                    <NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="inform_btn">{{ config.public.MERCHANT == 'nex8v2' ? $t("terms_and_conditions_2") : $t("terms_and_conditions")}}</NuxtLink>
                                    <NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="inform_btn">{{ config.public.MERCHANT == 'nex8v2' ? $t("privacy_policy_2") : $t("privacy_policy")}}</NuxtLink>
                                    <NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="inform_btn">{{ config.public.MERCHANT == 'majubaji' && dashboardStore.data.currency == 'BDT' ? $t('rules_regulations') : config.public.MERCHANT == 'nex8v2' ? $t('responsibe_gaming_2') : $t('responsible_gaming') }}</NuxtLink>
                                    <NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="inform_btn">{{$t("disconnect_policy")}}</NuxtLink>
                                </div>
                            </div>
                            <div class="info-container p-4 md:p-8 flex-grow">
                                <slot />
                            </div>
                        </div>
                    </div>
                    <Footer />
                </div>
            </div>
		</div>
		<div v-else class="w-full mobile-info-bg">
            <div class="w-full sticky top-0 left-0 z-50 h-[55px] bg-modal mobile-head uppercase text-lg flex items-center justify-center">
				<NuxtLink :to="localePath('/')" class="header_back_btn">
                    <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-back"></i>
					<svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
						<path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
					</svg>
				</NuxtLink>
                {{pageName}}
			</div>
			<div class="p-4 flex flex-col overflow-auto" style="height: calc(var(--window-height) - 105px);">
				<InfoMenu></InfoMenu>
                <slot />
			</div>
			<MerchantMenuNav></MerchantMenuNav>
		</div>
        <Toast />
	</div>


</template>

<script setup>
const { isMobile } = useDevice();
const route = useRoute()
const localePath = useLocalePath();
const { t } = useI18n();
const mainStore = useMainStore()
const dashboardStore = useDashboardStore();
const config = useRuntimeConfig();

const pageName = computed(() => {
    if (route.path == localePath('/about-us')) {
        return t("about_us");
    }
    if (route.path == localePath('/faq')) {
        return t("faq");
    }
    if (route.path == localePath('/contact-us')) {
        return t("contact_us");
    }
    if (route.path == localePath("/terms-and-conditions")) {
        return t("terms_and_conditions");
    }
    if (route.path == localePath("/privacy-policy")) {
        return t("privacy_policy");
    }
    if (route.path == localePath("/responsible-gaming")) {
        return config.public.MERCHANT == 'majubaji' && dashboardStore.data.currency == 'BDT' ? t('rules_regulations') : t('responsible_gaming');
    }
    if (route.path == localePath("/disconnect-policy")) {
        return t("disconnect_policy")
    }
    if (route.path == localePath("/deposit-tutorial")) {
        return t("deposit_tutorial")
    }
    return '';
});

const generalInfo = computed(() => {
    if (!mainStore.generalData) {
        return ""
    }
    if (dashboardStore.ready && mainStore.generalData.data[dashboardStore.data.currency]) {
        return mainStore.generalData.data[dashboardStore.data.currency][0]
    }
    return "";
})

</script>

<style scoped>
@media screen and (min-width: 1024px) {
    .info-container {
        max-width: calc(100% - 300px);
    }
}
</style>