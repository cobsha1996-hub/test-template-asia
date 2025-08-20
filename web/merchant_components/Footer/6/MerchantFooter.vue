<template>
	<div class="footer">
		<div class="page_container">
			<div v-if="!userStore.loggedIn || (userStore.loggedIn && route.path == localePath('/'))" class="footer_content_1">
				<div class="footer_label">{{$t("gaming_license")}}</div>
				<div class="footer_content">
					<img class="h-[30px]" :src="$pub('/img/game_license/gl.png')" alt="gl">
				</div>
			</div>
			<div v-if="!userStore.loggedIn || (userStore.loggedIn && route.path == localePath('/'))" class="footer_content_2">
				<div class="footer_label">{{$t("certification")}}</div>
				<div class="footer_content">
					<img class="h-[30px]" :src="$pub('/img/game_license/tst.png')" alt="tst">
					<img class="h-[25px]" :src="$pub('/img/game_license/bmm.png')" alt="bmm">
					<img class="h-[30px]" :src="$pub('/img/game_license/godaddy.png')" alt="godaddy">
					<img class="h-[25px]" :src="$pub('/img/game_license/itech.png')" alt="itech">
				</div>
			</div>
			<div v-if="!userStore.loggedIn || (userStore.loggedIn && route.path == localePath('/'))" class="footer_line"></div>
			<div class="footer_content_3" :class="`${!userStore.loggedIn ? '' : 'mt-[20px]'}`">
				<div class="footer_logo">
					<img :src="$pub('/img/logo-black.png')" alt="logo">
				</div>
				<div class="footer_link_box">
					<div class="footer_label">{{$t("info_links")}}</div>
					<div v-if="generalInfo" class="footer_content">
						<NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="footer_link">{{$t("about_us")}}</NuxtLink>
						<NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="footer_link">{{$t("faq")}}</NuxtLink>
						<NuxtLink :to="localePath('/contact-us')" class="footer_link">{{$t("contact_us")}}</NuxtLink>
						<NuxtLink v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1" :to="localePath('/blog')" class="footer_link">{{$t("blog")}}</NuxtLink>
						<NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="footer_link">{{$t("terms_and_conditions")}}</NuxtLink>
						<NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="footer_link">{{$t("privacy_policy")}}</NuxtLink>
						<NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="footer_link">{{$t("responsible_gaming")}}</NuxtLink>
						<NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="footer_link">{{$t("disconnect_policy")}}</NuxtLink>
					</div>
				</div>
				<div class="footer_content_3_box_1">
					<div class="footer_label">{{$t("payment")}}</div>
					<div class="footer_content">
						<img class="h-[30px]" :src="$pub('/img/game_license/speedpay.png')" alt="speedpay">
						<img class="h-[30px]" :src="$pub('/img/game_license/alfapay.png')" alt="alfapay">
					</div>
				</div>
				<div v-if="contactStore.ready && (contactList.facebook || contactList.instagram || contactList.twitter || contactList.youtube || contactList?.signal)" class="footer_content_3_box_2">
					<div class="footer_label">{{$t("get_in_touch")}}</div>
					<div v-if="contactStore.ready" class="footer_content">
						<a v-if="contactList.facebook" :href="`${contactList.facebook}`" target="_blank" class="footer_content_media_button">
							<img class="w-full" :src="$pub('/img/icons/footer_contact_fb.svg')" alt="footer_contact_fb">
						</a>
						<a v-if="contactList.instagram" :href="`${contactList.instagram}`" target="_blank" class="footer_content_media_button">
							<img class="w-full" :src="$pub('/img/icons/footer_contact_ig.svg')" alt="footer_contact_ig">
						</a>
						<a v-if="contactList.twitter" :href="`${contactList.twitter}`" target="_blank" class="footer_content_media_button">
							<img class="w-full" :src="$pub('/img/icons/footer_contact_tw.svg')" alt="footer_contact_tw">
						</a>
						<a v-if="contactList.youtube" :href="`${contactList.youtube}`" target="_blank" class="footer_content_media_button">
							<img class="w-full" :src="$pub('/img/icons/footer_contact_yt.svg')" alt="footer_contact_yt">
						</a>
						<a v-if="contactList?.signal" :href="`${contactList.signal}`" target="_blank" class="footer_content_media_button">
							<img class="w-full" :src="$pub('/img/footer/footer_contact_signal.png')" alt="footer_contact_signal">
						</a>
					</div>
				</div>
			</div>
			<div class="footer_line"></div>
			<FooterSEO />
			<div class="flex items-center justify-between flex-wrap my-[10px] gap-[10px] mobile-center">
				<div class="footer_copy_right">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE.toUpperCase()})}}</div>
				<div class="flex items-center flex-wrap logo-footer-mobile">
					<!-- <a v-if="route.path == localePath('/')" href="https://www.ibsgaming.com/" target="_blank" class="ibs_btn mr-3">
						<img class="h-[25px]" :src="$pub('/img/game_license/ibs.png')" alt="ibs">
					</a> -->
					<img class="h-[30px] mr-3" :src="$pub('/img/game_license/gamcare.png')" alt="gamcare">
					<img class="h-[30px] mr-3" :src="$pub('/img/game_license/18+.png')" alt="18+">
					<img class="h-[30px]" :src="$pub('/img/game_license/begambleaware.png')" alt="begambleaware">
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const userStore = useUserStore()
const localePath = useLocalePath()
const { locale } = useI18n()
const route = useRoute()
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const mainStore = useMainStore()
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore()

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
</script>