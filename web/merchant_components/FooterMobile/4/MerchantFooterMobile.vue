<template>
    <div class="px-[10px] py-5 mobile_footer_bg">
        <FooterSEO />
        <div class="pt-2" :class="{ 'pt-6' : seoMetaStore.footerContent }">
            <div class="footer-link-header text-lg font-semibold pb-3">{{$t("partner")}}</div>
            <div class="flex gap-3 items-center flex-wrap min-h-[208px] footer_provider_width">
                <img v-for="p in providerList" :key="p" class="h-[30px]" :src="getProviderLogo(p)" :alt="p">
            </div>
        </div>
        <div class="w-full mt-5 text-center">
            <div class="mobile_footer_text_color text-[13px] font-normal">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
        </div>
		</div>
</template>

<script setup>
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const seoMetaStore = useSeoMetaStore();
const providerStore = useProviderStore();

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
</script>

<style scoped>
    ::v-deep(.footer-hr) {
        display: none
    }
    ::v-deep(.html-content-wrapper) {
        padding-top: 10px;
    }
</style>