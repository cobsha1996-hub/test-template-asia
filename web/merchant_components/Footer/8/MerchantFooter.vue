<template>
	<div class="mt-5 md:mt-10">
		<div class="footer_top">
			<div class="container flex flex-wrap gap-[20px] md:gap-[50px] lg:gap-[50px] xl:gap-[0px] justify-between">
				<div class="flex items-start gap-[50px] footer-content-width">
					<div v-if="config.public.MERCHANT !== '321win'">
						<div class="footer_label">{{$t("entertainment")}}</div>
						<div class="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
							<NuxtLink v-for="m in menuList" :key="m.type" :to="localePath(m.url)" class="footer_link">{{m.message}}</NuxtLink>
						</div>
					</div>
					<div>
						<div class="footer_label">{{$t("information")}}</div>
						<div v-if="generalInfo" class="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
							<NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="footer_link">{{$t("about_us")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="footer_link">{{$t("faq")}}</NuxtLink>
							<NuxtLink :to="localePath('/contact-us')" class="footer_link">{{config.public.MERCHANT == '321win' ? $t("contacts") : $t("contact_us")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="footer_link">{{$t("terms_and_conditions")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="footer_link">{{$t("privacy_policy")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="footer_link">{{$t("responsible_gaming")}}</NuxtLink>
							<NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="footer_link">{{$t("disconnect_policy")}}</NuxtLink>
							<NuxtLink v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1" class="footer_link">{{$t("blog")}}</NuxtLink>
							<a v-if="config.public.AFFILIATE_URL[locale.split('-')[1]]" :href="`${config.public.AFFILIATE_URL[locale.split('-')[1] || '']}${locale}`" target="_blank" class="footer_link">{{config.public.MERCHANT == '321win' ? $t("affiliate_program") : $t("affiliate")}}</a>
						</div>
					</div>
				</div>
				<div class="footer-content-width">
					<div class="footer_label">{{ $t(['321win'].includes(config.public.MERCHANT) ? 'payment_method_1' : 'payment_method') }}</div>
					<div class="flex flex-wrap gap-2 mt-3">
						<img class="h-[35px]" :src="$pub('/img/game_license/3.svg')" alt="payment_method_1">
						<img class="h-[35px]" :src="$pub('/img/game_license/4.svg')" alt="payment_method_2">
						<img v-if="config.public.MERCHANT !== '321win'" class="h-[35px]" :src="$pub('/img/game_license/1.svg')" alt="payment_method_3">
						<img v-if="config.public.MERCHANT !== '321win'" class="h-[35px]" :src="$pub('/img/game_license/2.png')" alt="payment_method_4">
						<img v-if="config.public.MERCHANT == '321win'" class="h-[35px]" :src="$pub('/img/game_license/spb.png')" alt="payment_method_5">
						<img v-if="config.public.MERCHANT == '321win'" class="h-[35px]" :src="$pub('/img/game_license/mir.png')" alt="payment_method_6">
						<img v-if="config.public.MERCHANT == '321win'" class="h-[35px]" :src="$pub('/img/game_license/crypto.png')" alt="payment_method_7">
						<!-- <img v-if="config.public.MERCHANT == '321win'" class="h-[30px]" :src="$pub('/img/dpay.png')" alt="payment_method_8"> -->
					</div>
					<div v-if="currency == 'PHP'" class="footer_label text-center pt-6" v-html="$t('footer_desc_2', {link: 'https://philippinescasinos.ph/casino/22win/', merchant: config.public.MERCHANT})"></div>
					<div class="flex flex-wrap gap-2 mt-3">
						<a v-if="currency == 'PHP'" href="https://testcasinos.com/ph/" target="_blank">
							<img class="h-[35px]" :src="$pub('/img/game_license/testcasino.png')" alt="testcasino">
						</a>

						<a v-if="currency == 'PHP'" href="https://spins4win.com/casinos/philippines/" target="_blank">
							<img class="h-[30px]" :src="$pub('/img/game_license/Spins4Win.svg')" alt="testcasino">
						</a>
					</div>
				</div>
				<div v-if="contactList && (contactList.facebook || contactList.instagram || contactList.twitter || contactList.youtube)" class="footer-content-width">
					<div class="footer_label">{{$t("get_in_touch")}}</div>
					<div class="flex flex-wrap gap-2 mt-3">
						<a v-if="contactList?.facebook" :href="`${contactList.facebook}`" target="_blank" class="w-[30px]">
							<img class="w-full" src="~/assets/img/contact/contact_facebook.png">
						</a>
						<a v-if="contactList?.instagram" :href="`${contactList.instagram}`" target="_blank" class="w-[30px]">
							<img class="w-full" src="~/assets/img/contact/contact_instagram.png">
						</a>
						<a v-if="contactList?.twitter" :href="contactList.twitter" target="_blank" class="w-[30px]">
							<img class="w-full" src="~/assets/img/contact/contact_twitter.png">
						</a>
						<a v-if="contactList?.youtube" :href="`${contactList.youtube}`" target="_blank" class="w-[30px]">
							<img class="w-full" src="~/assets/img/contact/contact_youtube.png">
						</a>
					</div>
				</div>
			</div>
		</div>
		<div class="footer_middle hidden md:block">
			<div class="container">
				<div class="footer_desc" v-if="config.public.MERCHANT !== '321win'">{{$t("footer_desc", {merchant: config.public.MERCHANT})}}</div>
				<div class="footer_line mt-7" v-if="config.public.MERCHANT !== '321win'"></div>
				<FooterSEO v-if="!isMobile"></FooterSEO>
				<div class="footer_provider_list none-scrollbar" ref="footerProviderList">
					<img v-for="p in providerList" :key="p" class="footer_provider" :src="getProviderLogo(p)" :alt="p" loading="lazy">
				</div>
			</div>
		</div>
		<div class="block md:hidden">
			<div class="container">
				<div class="footer_line"></div>
			</div>
		</div>
		<FooterSEO v-if="isMobile"></FooterSEO>
		<div class="footer_bottom">
			<div class="container footer_desc flex items-center" :class="config.public.MERCHANT == '321win' ? 'justify-between' : 'justify-center'">
				{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}
				<img v-if="config.public.MERCHANT == '321win'" class="h-[30px]"  :src="$pub(`/img/18+.png`)" alt="18+">
			</div>
		</div>
	</div>
</template>

<script setup>
const localePath = useLocalePath()
const { t, locale, locales } = useI18n();
const {isMobile} = useDevice()
const route = useRoute()
const config = useRuntimeConfig();
const providerStore = useProviderStore();
const { $pub, } = useNuxtApp();
const mainStore = useMainStore()

const currency = computed(() => {
	return locales.value.find(o => o.code == locale.value).currency
})
const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider_long_white/${p.toUpperCase()}.png`;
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
    return buildProviderArray;
})

const footerProviderList = ref();
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    footerProviderList.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: footerProviderList.value.scrollLeft,
        top: footerProviderList.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    footerProviderList.value.scrollTop = pos.value.top - dy;
    footerProviderList.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    footerProviderList.value.style.removeProperty('scrollBehavior');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(footerProviderList, (el) => {
    if (el) {
        footerProviderList.value.addEventListener('mousedown', mouseDownHandler);
    }
})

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

const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();

const menuList = computed(() => {
    if (!menuStore.ready || !dashboardStore.ready || !dashboardStore.data.currency) {
        return []
    }

    var buildMenu = [];

    if (menuStore.data.game_category[locale.value]) {
        Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
			buildMenu.push({
				cat_id: m.cat_id,
				message: 
					(config.public.MERCHANT == '321win' && m.type == 'slot') ? t('casino') : 
					(config.public.MERCHANT == '321win' && m.type == 'instantwin') ? t('instant') : 
					(config.public.MERCHANT == '321win' && m.type == 'card') ? t('card') : 
					(config.public.MERCHANT == '321win' && m.type == 'fish') ? t('fish') : 
					t(`category_${m.type}`),
				type: m.type,
				width: 0,
				url: `/${m.type}`,
				isDropdown: false,
			});
        })
    }

    return buildMenu;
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
