<template>
	<div class="w-full bg-[var(--footer-top-color)] footer-container relative">
        <FooterSEO containerClass="container !mt-6" />
		<div class="container">
            <div :class="{ 'border-t border-t-[--line] mt-8' : seoMetaStore.footerContent }">
                <div class="w-full xl:max-w-[85%] mx-auto py-8">
                    <div class="grid gap-3 lg:gap-x-12 lg:grid-cols-12">
                        <div class="col-span-7">
                            <div class="footer-link-header font-normal pb-2">{{$t("partner")}}</div>
                            <div class="flex gap-3 items-center flex-wrap min-h-[208px] footer_provider_width">
                                <img v-for="p in providerList" :key="p" class="h-[30px]" :src="getProviderLogo(p)" :alt="p">
                            </div>
                        </div>
                        <div class="col-span-5 flex flex-col justify-between">
                            <div class="relative footer_page_with flex flex-wrap">
                                <div class="w-1/2 relative">
                                    <div class="footer-link-header font-normal">{{$t("info_links")}}</div>
                                    <div v-if="generalInfo" class="flex flex-col items-start">
                                        <NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{$t("about_us")}}</NuxtLink>
                                        <NuxtLink v-if="generalInfo?.deposit_tutorial_display == 1" :to="localePath('/deposit-tutorial')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{$t("deposit_tutorial")}}</NuxtLink>
                                        <NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{config.public.MERCHANT == 'aw8' && config.public.ENV == 'production' ? $t("terms_and_conditions_2"): $t("terms_and_conditions")}}</NuxtLink>
                                        <NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("privacy_policy")}}</NuxtLink>
                                        <NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("responsible_gaming")}}</NuxtLink>
                                        <NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("disconnect_policy")}}</NuxtLink>
                                        <NuxtLink v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1" :to="localePath('/blog')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("blog")}}</NuxtLink>
                                    </div>
                                </div>
                                <div class="w-1/2 relative">
                                    <div class="footer-link-header font-normal">{{$t("help_center")}}</div>
                                    <div class="flex flex-col items-start">
                                        <NuxtLink  v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{$t("faq")}}</NuxtLink>
                                        <NuxtLink :to="localePath('/contact-us')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("contact_us")}}</NuxtLink>
                                    </div>
                                </div>
                            </div>
                            
                            <div v-if="config.public.GAME_LICENSE" class="footer_game_license_width relative mt-4 md:mt-6">
                                <div class="footer-link-header font-normal pb-3">{{$t("certification")}}</div>
                                <div class="flex gap-4 flex-wrap items-start">
                                    <img class="h-[25px]" :src="$pub('/img/license/bmm.png')" alt="bmm">
                                    <img class="h-[25px]" :src="$pub('/img/license/godaddy.png')" alt="godaddy">
                                    <img class="h-[25px]" :src="$pub('/img/license/itech.png')" alt="itech">
                                    <img class="h-[25px]" :src="$pub('/img/license/tst.png')" alt="tst">
                                    <img class="h-[25px]" :src="$pub('/img/license/cf.png')" alt="cf">
                                    <img class="h-[25px]" :src="$pub('/img/license/lgms.png')" alt="lgms">
                                    <img class="h-[25px]" :src="$pub('/img/license/gl.png')" alt="gl">
                                    <img class="h-[25px]" :src="$pub('/img/license/gc.png')" alt="gc">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
		</div>

		<div class="footer-bottom-content w-full bg-[var(--footer-bottom-color)] py-2 text-center">
			<div class="container">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
		</div>
	</div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig();
const providerStore = useProviderStore();
const seoMetaStore = useSeoMetaStore()
const { $pub } = useNuxtApp();
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore()

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider-dropdown${config.public.FOOTER_PROVIDER_LOGO}/${(p.toUpperCase())}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const providerList = computed(() => {
    if (!providerStore.ready) {
        return []
    }

	var payload = providerStore.data;
	var buildProviderArray = [];
	Object.keys(payload).forEach(category => {
		payload[category].forEach(provider => {
			const arrayExists = buildProviderArray.includes(provider.providerName);
			if (!arrayExists) {
				buildProviderArray.push(provider.providerName);
			}
		})
	})

    return buildProviderArray.slice(0, 24);
})

const offcialBlogLink = ref(false);
const {host} = useRequestURL()
onMounted(() => {
	if (['localhost:3000', 'www.8mbets.co', 'www.8mbets.club'].includes(host)) {
		offcialBlogLink.value = true;
	} else {
		offcialBlogLink.value = false;
	}
})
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
    ::v-deep(.footer-hr) {
        display: none
    }
</style>