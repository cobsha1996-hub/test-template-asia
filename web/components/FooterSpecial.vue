<template>
	<div class="w-full pt-[50px]">
		<div class="footer_top">
			<div class="container">
				<div class="footer_content_left">
					<div class="footer_title">{{$t("gaming_license")}} <img class="gaming_license_check" :src="$pub('/img/footer/gaming_license_check.png')" alt="gaming_license_check"></div>
					<div class="footer_logo">
						<img class="h-[25px] md:h-[30px]" :src="$pub('/img/footer/gc.png')" alt="gc">
						<img class="h-[25px] md:h-[30px]" :src="$pub('/img/footer/pagcor.png')" alt="pagcor">
					</div>
					<div class="footer_desc">{{$t("footer_special_desc", {merchant_name: config.public.TITLE.toUpperCase()})}}</div>
				</div>
				<div class="footer_content_middle">
					<div v-if="informationDisplay" class="footer_content_middle_inner">
						<div class="footer_title">{{$t("information")}}</div>
						<div class="footer_link">
							<NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="footer_link_btn">{{$t("about_us")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="footer_link_btn">{{$t("terms_and_conditions")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="footer_link_btn">{{$t("privacy_policy")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="footer_link_btn">{{$t("responsible_gaming")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="footer_link_btn">{{$t("disconnect_policy")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.deposit_tutorial_display == 1" :to="localePath('/deposit-tutorial')" class="footer_link_btn">{{$t("deposit_tutorial")}}</NuxtLink>
						</div>
					</div>
					<div class="footer_content_middle_inner">
						<div class="footer_title">{{$t("help_center")}}</div>
						<div class="footer_link">
							<NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="footer_link_btn">{{$t("faq")}}</NuxtLink>
							<NuxtLink :to="localePath('/contact-us')" class="footer_link_btn">{{$t("contact_us")}}</NuxtLink>
						</div>
					</div>
				</div>
				<div class="footer_content_right">
					<div>
						<div class="footer_title">{{$t("responsible_gaming")}}</div>
						<div class="footer_logo">
							<img class="h-[35px]" :src="$pub('/img/footer/18+.png')" alt="18+">
							<img class="h-[35px]" :src="$pub('/img/footer/gamcare.png')" alt="gamcare">
							<img class="h-[35px]" :src="$pub('/img/footer/begambleaware.png')" alt="begambleaware">
						</div>
					</div>
					<div class="mt-[40px]">
						<div class="footer_title">{{$t("recommended_by")}}</div>
						<div class="footer_logo">
							<img class="h-[20px]" :src="$pub('/img/footer/casinopub.png')" alt="casinopub">
							<img class="h-[20px]" :src="$pub('/img/footer/livescore.png')" alt="livescore">
						</div>
					</div>
				</div>
				
				<div class="footer_content_left second">
					<div class="footer_title">{{$t("certificated_by")}}</div>
					<div class="footer_logo">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/itech.png')" alt="itech">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/reco_cert.png')" alt="reco_cert">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/tt.png')" alt="tt">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/cloudflare.png')" alt="cloudflare">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/godaddy.png')" alt="godaddy">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/lgms.png')" alt="lgms">
						<img class="h-[18px] md:h-[25px]" :src="$pub('/img/footer/bmm.png')" alt="bmm">
					</div>
				</div>
				<div class="footer_content_middle second">
					<div class="footer_title">{{$t("payment_method")}}</div>
					<div class="footer_logo">
						<img class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_1.png')" alt="pm_1">
						<img class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_2.png')" alt="pm_2">
						<img class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_3.png')" alt="pm_3">
						<img class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_4.png')" alt="pm_4">
						<img class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_5.png')" alt="pm_5">
						<img class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_6.png')" alt="pm_6">
						<img v-if="config.public.MERCHANT == 'dbo88'" class="h-[30px] md:h-[35px]" :src="$pub('/img/footer/pm_7.png')" alt="pm_7">
					</div>
				</div>
				<div v-if="contactList?.facebook || contactList?.instagram  || contactList?.youtube || contactList?.twitter || contactList?.signal" class="footer_content_right second">
					<div class="footer_title">{{$t("follow_us")}}</div>
					<div class="footer_logo">
						<a v-if="contactList?.facebook" :href="contactList.facebook" target="_blank">
							<img class="h-[35px]" :src="$pub('/img/footer/follow_fb.png')" alt="facebook">
						</a>
						<a v-if="contactList?.instagram" :href="contactList.instagram" target="_blank">
							<img class="h-[35px]" :src="$pub('/img/footer/follow_instagram.png')" alt="follow_instagram">
						</a>
						<a v-if="contactList?.youtube" :href="`${contactList.youtube}`" target="_blank">
							<img class="h-[35px]" :src="$pub('/img/footer/follow_yt.png')" alt="follow_yt">
						</a>
						<a v-if="contactList?.signal" :href="`${contactList.signal}`" target="_blank">
							<img class="h-[20px] md:h-[30px]" :src="$pub('/img/footer/follow_signal.svg')" alt="signal">
						</a>
						<a v-if="contactList?.twitter" :href="contactList.twitter" target="_blank">
							<img class="h-[35px]" :src="$pub('/img/footer/follow_twitter.png')" alt="follow_twitter">
						</a>
					</div>
				</div>
				
				<FooterSEO />
			</div>
		</div>
		<div class="footer_bottom">
			<div class="container">
				<div class="footer_copy_right">{{$t("footer_special_copy_right", {merchant_name: config.public.TITLE.toUpperCase(), merchant_year: new Date().getFullYear()})}}</div>
			</div>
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

const informationDisplay = computed(() => {
	if (generalInfo.value && (generalInfo.value?.about_us_display == 1 || generalInfo.value?.tnc_display == 1 || generalInfo.value?.privacy_policy_display == 1 || generalInfo.value?.responsible_gaming_display == 1 || generalInfo.value?.disconnect_policy_display == 1 || generalInfo.value?.deposit_tutorial_display == 1)) {
		return true;
	}
	return false;
})

const getGCLink = computed(() => {
	if (config.public.MERCHANT == 'mr8' || config.public.MERCHANT == 'fastpokies') {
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