<template>
	<div class="w-full footer-jw8-container pt-5 md:pt-10 pb-5">
		<div class="container">
			<div v-if="!isMobile" class="flex items-start flex-wrap justify-between">
				<div class="footer_1">
					<div class="text-xs md:text-md gaming-license-title">{{$t("gaming_license")}}</div>
					<div class="flex items-center flex-wrap">
						<img class="h-[30px] my-2" :src="$pub('/img/footer/license_gc.png')" alt="gc">
					</div>
					<div class="text-xs footer-desc-jw8 font-normal mt-2">{{$t("footer_desc_jw8")}}</div>
				</div>
				<div class="footer_2">
					<div class="w-full">
						<div class="text-xs md:text-md certification-title">{{$t("certification")}}</div>
						<div class="flex items-center flex-wrap">
							<div class="hover_img w-[63px] h-[20px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/certification_bmm.png')" alt="bmm">
								<img class="hover_img_hover" :src="$pub('/img/footer/certification_bmm_hover.png')" alt="bmm">
							</div>
							<div class="hover_img w-[112px] h-[30px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/certification_godaddy.png')" alt="godaddy">
								<img class="hover_img_hover" :src="$pub('/img/footer/certification_godaddy_hover.png')" alt="godaddy">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/certification_itech.png')" alt="itech">
								<img class="hover_img_hover" :src="$pub('/img/footer/certification_itech_hover.png')" alt="itech">
							</div>
							<div class="hover_img w-[42px] h-[20px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/certification_tst.png')" alt="tst">
								<img class="hover_img_hover" :src="$pub('/img/footer/certification_tst_hover.png')" alt="tst">
							</div>
						</div>
					</div>
					<div class="w-full mt-5">
						<div class="text-xs md:text-md payment-method-title">{{$t("payment_method")}}</div>
						<div class="flex items-center flex-wrap">
							<div class="hover_img w-[30px] h-[30px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_alfapay.png')" alt="alfapay">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_alfapay_hover.png')" alt="alfapay">
							</div>
							<div class="hover_img w-[30px] h-[30px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_ibspay.png')" alt="ibspay">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_ibspay_hover.png')" alt="ibspay">
							</div>
							<div class="hover_img w-[30px] h-[30px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_papayapay.png')" alt="papayapay">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_papayapay_hover.png')" alt="papayapay">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_sfpay.png')" alt="sfpay">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_sfpay_hover.png')" alt="sfpay">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_truewallet.png')" alt="truewallet">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_truewallet_hover.png')" alt="truewallet">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_fastpay.png')" alt="fastpay">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_fastpay_hover.png')" alt="fastpay">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_fpay.png')" alt="fpay">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_fpay_hover.png')" alt="fpay">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_onlinebanking.png')" alt="onlinebanking">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_onlinebanking_hover.png')" alt="onlinebanking">
							</div>
							<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/payment_ewallet.png')" alt="ewallet">
								<img class="hover_img_hover" :src="$pub('/img/footer/payment_ewallet_hover.png')" alt="ewallet">
							</div>
						</div>
					</div>
				</div>
				<div class="footer_3">
					<div class="w-full">
						<div class="text-xs md:text-md security-title">{{$t("security")}}</div>
						<div class="flex items-center flex-wrap">
							<div class="hover_img w-[100px] h-[20px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/security_iovation.png')" alt="iovation">
								<img class="hover_img_hover" :src="$pub('/img/footer/security_iovation_hover.png')" alt="iovation">
							</div>
						</div>
					</div>
					<div class="w-full mt-5">
						<div class="text-xs md:text-md responsible-gaming-title">{{$t("responsible_gaming")}}</div>
						<div class="flex items-center flex-wrap">
							<img class="h-[25px] my-2 mr-3" :src="$pub('/img/footer/responsible_18+.png')" alt="18+">
							<img class="h-[25px] my-2 mr-3" :src="$pub('/img/footer/responsible_gamcare.png')" alt="gamcare">
							<img class="h-[25px] my-2" :src="$pub('/img/footer/responsible_begambleaware.png')" alt="begambleaware">
						</div>
					</div>
				</div>
				<div class="justify-between items-center mt-10 flex">
					<div class="text-xs footer-copyright-date font-normal">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
					<div v-if="contactList?.facebook || contactList?.instagram || contactList?.youtube" class="flex items-center flex-wrap">
						<a v-if="contactList?.facebook" :href="contactList.facebook" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_facebook.png')" alt="facebook">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_facebook_hover.png')" alt="facebook">
						</a>
						<a v-if="contactList?.instagram" :href="contactList.instagram" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_instagram.png')" alt="instagram">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_instagram_hover.png')" alt="instagram">
						</a>
						<a v-if="contactList?.youtube" :href="`${contactList.youtube}`" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_youtube.png')" alt="youtube">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_youtube_hover.png')" alt="youtube">
						</a>
						<a v-if="contactList?.signal" :href="`${contactList.signal}`" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_signal.png')" alt="signal">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_signal_hover.png')" alt="signal">
						</a>
					</div>
				</div>
				<div v-if="generalInfo" class="w-full flex items-center mt-5 mb-5">
					<NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="btn_footer">{{$t("about_us")}}</NuxtLink>
					<div class="footer_divider"></div>
					<NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="btn_footer">{{$t("terms_and_conditions")}}</NuxtLink>
					<div class="footer_divider"></div>
					<NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="btn_footer">{{$t("privacy_policy")}}</NuxtLink>
					<div class="footer_divider"></div>
					<NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="btn_footer">{{$t("responsible_gaming")}}</NuxtLink>
					<div class="footer_divider"></div>
					<NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="btn_footer">{{$t("disconnect_policy")}}</NuxtLink>
					<div class="footer_divider"></div>
					<NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class=" btn_footer">{{$t("faq")}}</NuxtLink>
					<div class="footer_divider"></div>
					<NuxtLink :to="localePath('/contact-us')" class="btn_footer">{{$t("contact_us")}}</NuxtLink>
				</div>
			</div>
			<div v-if="isMobile">
				<div class="w-full">
					<div class="text-xs md:text-md gaming-license-title">{{$t("gaming_license")}}</div>
					<div class="flex items-center flex-wrap">
						<img class="h-[30px] my-2" :src="$pub('/img/footer/license_gc.png')" alt="gc">
					</div>
					<div class="text-xs footer-desc-jw8 font-normal mt-2">{{$t("footer_desc_jw8")}}</div>
				</div>
				<div class="w-full mt-5">
					<div class="text-xs md:text-md certification-title">{{$t("certification")}}</div>
					<div class="flex items-center flex-wrap">
						<div class="hover_img w-[63px] h-[20px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/certification_bmm.png')" alt="bmm">
							<img class="hover_img_hover" :src="$pub('/img/footer/certification_bmm_hover.png')" alt="bmm">
						</div>
						<div class="hover_img w-[112px] h-[30px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/certification_godaddy.png')" alt="godaddy">
							<img class="hover_img_hover" :src="$pub('/img/footer/certification_godaddy_hover.png')" alt="godaddy">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/certification_itech.png')" alt="itech">
							<img class="hover_img_hover" :src="$pub('/img/footer/certification_itech_hover.png')" alt="itech">
						</div>
						<div class="hover_img w-[42px] h-[20px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/certification_tst.png')" alt="tst">
							<img class="hover_img_hover" :src="$pub('/img/footer/certification_tst_hover.png')" alt="tst">
						</div>
					</div>
				</div>
				<div class="w-full flex mt-5">
					<div class="w-1/2">
						<div class="text-xs md:text-md security-title">{{$t("security")}}</div>
						<div class="flex items-center flex-wrap">
							<div class="hover_img w-[100px] h-[20px] my-2 mr-3">
								<img class="hover_img_default" :src="$pub('/img/footer/security_iovation.png')" alt="iovation">
								<img class="hover_img_hover" :src="$pub('/img/footer/security_iovation_hover.png')" alt="iovation">
							</div>
						</div>
					</div>
					<div class="w-1/2">
						<div class="text-xs md:text-md responsible-gaming-title">{{$t("responsible_gaming")}}</div>
						<div class="flex items-center flex-wrap">
							<img class="h-[25px] my-2 mr-3" :src="$pub('/img/footer/responsible_18+.png')" alt="18+">
							<img class="h-[25px] my-2 mr-3" :src="$pub('/img/footer/responsible_gamcare.png')" alt="gamcare">
							<img class="h-[25px] my-2" :src="$pub('/img/footer/responsible_begambleaware.png')" alt="begambleaware">
						</div>
					</div>
				</div>
				<div class="w-full mt-5">
					<div class="text-xs md:text-md payment-method-title">{{$t("payment_method")}}</div>
					<div class="flex items-center flex-wrap">
						<div class="hover_img w-[30px] h-[30px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_alfapay.png')" alt="alfapay">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_alfapay_hover.png')" alt="alfapay">
						</div>
						<div class="hover_img w-[30px] h-[30px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_ibspay.png')" alt="ibspay">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_ibspay_hover.png')" alt="ibspay">
						</div>
						<div class="hover_img w-[30px] h-[30px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_papayapay.png')" alt="papayapay">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_papayapay_hover.png')" alt="papayapay">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_sfpay.png')" alt="sfpay">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_sfpay_hover.png')" alt="sfpay">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_truewallet.png')" alt="truewallet">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_truewallet_hover.png')" alt="truewallet">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_fastpay.png')" alt="fastpay">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_fastpay_hover.png')" alt="fastpay">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_fpay.png')" alt="fpay">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_fpay_hover.png')" alt="fpay">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_onlinebanking.png')" alt="onlinebanking">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_onlinebanking_hover.png')" alt="onlinebanking">
						</div>
						<div class="hover_img w-[25px] h-[25px] my-2 mr-3">
							<img class="hover_img_default" :src="$pub('/img/footer/payment_ewallet.png')" alt="ewallet">
							<img class="hover_img_hover" :src="$pub('/img/footer/payment_ewallet_hover.png')" alt="ewallet">
						</div>
					</div>
				</div>
				<FooterSEO />
				<div class="justify-between items-center mt-5 flex">
					<div class="text-xs footer-copyright-date font-normal">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
					<div v-if="contactList?.facebook || contactList?.instagram || contactList?.youtube" class="flex items-center flex-wrap">
						<a v-if="contactList?.facebook" :href="contactList.facebook" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_facebook.png')" alt="facebook">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_facebook_hover.png')" alt="facebook">
						</a>
						<a v-if="contactList?.instagram" :href="contactList.instagram" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_instagram.png')" alt="instagram">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_instagram_hover.png')" alt="instagram">
						</a>
						<a v-if="contactList?.youtube" :href="`${contactList.youtube}`" target="_blank" class="my-2 mr-3 hover_img w-[30px] h-[30px]">
							<img class="hover_img_default" :src="$pub('/img/footer/contact_youtube.png')" alt="youtube">
							<img class="hover_img_hover" :src="$pub('/img/footer/contact_youtube_hover.png')" alt="youtube">
						</a>
					</div>
				</div>
			</div>
		</div>
		<FooterSEO v-if="!isMobile" containerClass="container !mb-5" />
	</div>
</template>

<script setup>
const {isMobile} = useDevice()
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const { locale } = useI18n();
const contactStore = useContactStore()
const dashboardStore = useDashboardStore();
const mainStore = useMainStore()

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
</script>

<style scoped>
.footer_1 {
	width: 550px;
}
.footer_2 {
	width: 400px;
}
.footer_3 {
	width: 200px;
}
.btn_footer {
	font-weight: 400;
	font-size: 12px;
	color: #D0D0D0;
}
.footer_divider {
	width: 1px;
	height: 15px;
	background: #707070;
	margin: 0px 15px;
}

.hover_img {
	position: relative;
}
.hover_img .hover_img_default {
	width: 100%;
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	transition: all 0.3s;
	opacity: 1;
}
.hover_img .hover_img_hover {
	width: 100%;
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	transition: all 0.3s;
	opacity: 0;
}
.isDesktop .hover_img:hover .hover_img_default {
	opacity: 0;
}
.isDesktop .hover_img:hover .hover_img_hover {
	opacity: 1;
}
</style>