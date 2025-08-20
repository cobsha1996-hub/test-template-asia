<template>
	<div :class="`${(config.public.MERCHANT == 'powerlah' || config.public.MERCHANT == 'pokiesroad') ? '' : 'pt-5 md:pt-10 pb-5'}`" class="w-full footer_2_bg">
		<div v-if="(config.public.MERCHANT == 'powerlah' || config.public.MERCHANT == 'pokiesroad')" class="border-t-line pb-4 border-t"></div>
		<div :class="`${isMobile ? 'footer_container' : 'container'}`">
			<div class="flex items-start flex-wrap">
				<div class="w-full md:w-1/2 lg:w-1/4 pr-5">
					<div class="text-xs md:text-md footer_2_text_color_1 f_tex_color_3">{{$t("about_companyname", {companyname: config.public.TITLE})}}</div>
					<div class="text-xs footer_2_text_color_2 font-normal mt-2">{{$t("footer_desc_companyname", {companyname: config.public.TITLE})}}</div>
					<div class="text-xs md:text-md footer_2_text_color_1 mt-5">{{$t("gaming_license")}}</div>
					<div class="flex items-center flex-wrap">
						<div>
							<a v-if="getGCLink" :href="getGCLink" target="_blank">
								<img class="h-[30px] my-2" :src="$pub('/img/footer/gc.png')" alt="gc">
							</a>
							<img v-else class="h-[30px] my-2" :src="$pub('/img/footer/gc.png')" alt="gc">
						</div>
						<div v-if="['fastpokies', 'pokiesroad'].includes(config.public.MERCHANT)"  class="ml-2">
							<a v-if="dashboardStore?.data?.currency == 'MYR'" href="https://heylink.me/mbi8partnership" target="_blank">
								<img class="h-[30px] my-2" :src="$pub('/img/footer/mbi8.png')" alt="gc">
							</a>
						</div>
						
					</div>
				</div>
				<div class="w-full md:w-1/2 lg:w-2/4 hidden md:block">
					<div class="relative flex flex-wrap">
						<div class="w-1/3 relative">
						<div class="text-xs md:text-md footer_2_text_color_1">{{$t("info_links")}}</div>
							<div v-if="generalInfo"  class="flex flex-col items-start">
								<NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("about_us")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.deposit_tutorial_display == 1" :to="localePath('/deposit-tutorial')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("deposit_tutorial")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("terms_and_conditions")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("privacy_policy")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("responsible_gaming")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("disconnect_policy")}}</NuxtLink>
							</div>
						</div>
						<div class="w-1/3 relative">
							<div class="text-xs md:text-md footer_2_text_color_1">{{$t("help_center")}}</div>
							<div class="flex flex-col items-start">
								<NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class=" text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("faq")}}</NuxtLink>
								<NuxtLink :to="localePath('/contact-us')" class="text-xs footer_2_text_color_2 transition-all duration-300 hover:footer_2_text_color_1 font-normal mt-2">{{$t("contact_us")}}</NuxtLink>
							</div>
						</div>
					</div>
				</div>
				<!-- Certifcation For md -->
				<div class="w-full md:w-1/2 lg:w-1/4 mt-5 lg:mt-0 hidden md:block footer-certification">
					<div class="text-xs md:text-md footer_2_text_color_1">{{$t("certification")}}</div>
					<div class="flex items-center flex-wrap">
						<img class="h-[20px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/bmm.png')" alt="bmm">
						<img class="h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/godaddy.png')" alt="godaddy">
						<img class="h-[25px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/itech.png')" alt="itech">
						<img class="h-[20px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/tst.png')" alt="tst">
						<a v-if="config.public.MERCHANT == 'fuji9'" href="https://www.dmca.com/r/kzpkyjl">
							<img src="https://i.ibb.co/m5SRrhbd/DMCA-logo.png" alt="dmca" class="h-[50px] my-2">
						</a>
					</div>
				</div>
			</div>
			<div class="w-full h-[1px] footer_2_line_color my-5 hidden md:block"></div>
			<div class="flex items-start flex-wrap">
				<div class="w-full md:w-1/2 lg:w-1/4 mt-5 md:mt-0 order-1">
					<div class="text-xs md:text-md footer_2_text_color_1">{{$t("payment_method")}}</div>
					<template v-if="['pokiesroad'].includes(config.public.MERCHANT)">
						<div class="flex items-center flex-wrap">
							<img class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/gPay.png')" alt="gpay">
							<img class="h-[20px] md:h-[25px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/applePay.png')" alt="applepay">
							<img class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/masterCard.png')" alt="masterCard">
							<img class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/oskoPay.png')" alt="oskoPay">
							<img class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/payid.png')" alt="payid">
							<img class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/visa.png')" alt="visa">
						</div>
					</template>
					<template v-else>
						<div class="flex items-center flex-wrap">
							<img class="h-[20px] md:h-[25px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/bank_deposit.png')" alt="bank_deposit">
							<img class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/fpay.png')" alt="fpay">
							<img v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[35px] w-[35px] md:h-[40px] md:mt-2 md:w-[40px] my-0 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/fpx.png')" alt="fpxpay">
							<img v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[45px] w-[45px] md:h-[55px] md:w-[55px] my-0 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/grabpay.png')" alt="grabpay">
							<img v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/tng.png')" alt="tng">
							<img v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[30px] md:h-[50px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/duitnow.png')" alt="duitnow">
							<img v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/shopeepay.png')" alt="shopeepay">
							<img v-if="['mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/boost.png')" alt="boost">
							<img v-if="!['dis88', 'fastpokies', 'mr8','powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[20px] md:h-[30px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/sfpay.png')" alt="sfpay">
							<img v-if="!['dis88', 'fastpokies', 'mr8','powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[20px] md:h-[25px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/speedpay.png')" alt="speedpay">
							<img v-if="!['dis88','mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)" class="h-[20px] md:h-[25px] my-2 color_hover" :src="$pub('/img/footer/alfapay.png')" alt="alfapay">
						</div>
					</template>
				</div>
				<!-- Certifcation For xs -->
				<div class="w-1/2 mt-5 block md:hidden order-2">
					<div class="text-xs md:text-md footer_2_text_color_1">{{$t("certification")}}</div>
					<div class="flex items-center flex-wrap">
						<img class="h-[15px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/bmm.png')" alt="bmm">
						<img class="h-[20px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/godaddy.png')" alt="godaddy">
						<img class="h-[20px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/itech.png')" alt="itech">
						<img class="h-[15px] my-2 color_hover" :src="$pub('/img/footer/tst.png')" alt="tst">
					</div>
				</div>
				<div v-if="contactList?.facebook || contactList?.instagram  || contactList?.youtube || contactList?.twitter || contactList?.signal" class="w-1/2 lg:w-1/4 mt-5 lg:mt-0 order-4 md:order-3">
					<div class="text-xs md:text-md footer_2_text_color_1">{{$t("follow_us")}}</div>
					<div class="flex items-center flex-wrap">
						<a v-if="contactList?.facebook" :href="contactList.facebook" target="_blank" class="my-2 mr-4 md:mr-3 color_hover">
							<img class="h-[20px] md:h-[30px]" :src="$pub('/img/footer/facebook.svg')" alt="facebook">
						</a>
						<a v-if="contactList?.instagram" :href="contactList.instagram" target="_blank" class="my-2 mr-4 md:mr-3 color_hover">
							<img class="h-[20px] md:h-[30px]" :src="$pub('/img/footer/instagram.svg')" alt="instagram">
						</a>
						<a v-if="contactList?.youtube" :href="`${contactList.youtube}`" target="_blank" class="my-2 mr-4 md:mr-3 color_hover">
							<img class="h-[20px] md:h-[30px]" :src="$pub('/img/footer/youtube.svg')" alt="youtube">
						</a>
						<a v-if="contactList?.signal" :href="`${contactList.signal}`" target="_blank" class="my-2 mr-4 md:mr-3 color_hover">
							<img class="h-[20px] md:h-[30px]" :src="$pub('/img/footer/Signal.svg')" alt="signal">
						</a>
						<a v-if="contactList?.twitter" :href="contactList.twitter" target="_blank" class="my-2 color_hover">
							<img class="h-[20px] md:h-[30px] my-2" :src="$pub('/img/footer/twitter.svg')" alt="twitter">
						</a>
					</div>
				</div>
				<div class="w-1/2 lg:w-1/4 mt-5 md:mt-0 order-3 md:order-4">
					<div class="text-xs md:text-md footer_2_text_color_1">{{$t("security")}}</div>
					<div class="flex items-center flex-wrap">
						<img class="h-[15px] md:h-[20px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/iovation.png')" alt="iovation">
						<img class="h-[20px] md:h-[25px] my-2 color_hover" :src="$pub('/img/footer/threatmetrix.png')" alt="threatmetrix">
					</div>
				</div>
				<div class="w-1/2 lg:w-1/4 mt-5 lg:mt-0 order-5">
					<div class="text-xs md:text-md footer_2_text_color_1">{{$t("responsible_gaming")}}</div>
					<div class="flex items-center flex-wrap">
						<img class="h-[20px] md:h-[25px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/18+.png')" alt="18+">
						<img class="h-[20px] md:h-[25px] my-2 mr-4 md:mr-3 color_hover" :src="$pub('/img/footer/gamcare.png')" alt="gamcare">
						<img class="h-[20px] md:h-[25px] my-2 color_hover" :src="$pub('/img/footer/begambleaware.png')" alt="begambleaware">
					</div>
				</div>
			</div>
			<FooterSEO />
			<div v-if="!['pokiesroad','nbpay9','won66npr','npr8','nex855','mafa365'].includes(config.public.MERCHANT)" class="text-xs footer_2_text_color_2 footer_bottom font-normal mt-5 md:mt-8 hidden md:block">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
		</div>
		<div v-if="['pokiesroad','nbpay9','won66npr','npr8','nex855','mafa365'].includes(config.public.MERCHANT)" class="bg-[--footer-bottom-color] mt-3 py-2 footer-copy-right">
			<div class="container">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
		</div>
	</div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const dashboardStore = useDashboardStore();
const mainStore = useMainStore()
const { locale, locales } = useI18n()
const contactStore = useContactStore()
const contactList = computed(() => {
    if (!contactStore.ready) {
        return ""
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return "";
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

const getGCLink = computed(() => {
	if (config.public.MERCHANT == 'mr8' || config.public.MERCHANT == 'fastpokies' || config.public.MERCHANT == 'jj8' ) {
		return '';
	}
	if (locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency && findCurrency == 'MYR') {
			if (config.public.MERCHANT == 'dis88') {
				return 'https://licensing.gamingcarucao.com/validator/lh%253Df7ab678c281f2c9811bd80c7c860ec52.html';
			} else {
				return 'https://licensing.gamingcarucao.com/validator/l%3Flh=f7ab678c281f2c9811bd80c7c860ec52';
			}
        }
		return '';
    }
	return '';
})
</script>

<style scoped>
.color_hover {
	filter: grayscale(1);
	transition: all 0.3s;
}

.isDesktop .color_hover:hover {
	filter: grayscale(0);
}

.footer_container {
	padding: 0px;
	margin: 0 auto;
	width: 100%;
	max-width: 100%;
}
</style>