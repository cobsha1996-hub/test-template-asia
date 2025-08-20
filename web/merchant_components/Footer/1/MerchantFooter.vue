<template>
	<div class="w-full bg-[var(--footer-top-color)] relative">
		<div class="w-full sm:px-5 py-10 footer-content-container" v-if="['siam66'].includes(config.public.MERCHANT)">
			<div class="container pagcor-container">
				<div>
					<h3 class="text-xl text-center">{{ $t('your_better_choice') }}</h3>
					<p class="text-center text-lg">{{$t('merchant_footer_pacgor_text', {merchant: config.public.TITLE})}}</p>
				</div>
				<div class="flex flex-wrap sm:justify-center items-start gap-6 sm:gap-10 mt-10">
					<div class="flex flex-col gap-5 sm:gap-4 justify-evenly max-w-[400px] pacgor-content-left">
						<div>
							<img class="max-h-[100px] pacgor-time-img" :src="$pub('/img/footer/pacgor_time.png')" alt="24time">
						</div>
						<div class="flex gap-4 sm:gap-1 sm:justify-between">
							<div class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
								<Icon iconClass="icon-deposit" />
							</div>
							<div class="flex flex-col justify-start">
								<h3 class="md:text-xl font-semibold">{{ $t('deposit') }}</h3>
								<p class="md:text-lg">{{ $t('average_time') }}</p>
								<div class="relative overflow-hidden mt-1 md:mt-3 w-full h-2 rounded-md average-time-content-container">
									<div class="absolute w-[60%] h-full top-0 left-0 bg-primary rounded-md"></div>
								</div>
							</div>
							<div class="text-primary w-[100px] h-[100px] pagcor-countdown-txt inline-flex flex-col justify-center items-center">
								<h1 class="md:text-6xl font-bold text-left w-full">15</h1>
								<p class="md:text-xl text-left w-full pl-1">{{$t('seconds')}}</p>
							</div>
						</div>
						<div class="flex gap-4 sm:gap-1 sm:justify-between">
							<div class="w-[100px] h-[100px] pagcor-icon bg-main text-6xl rounded-lg flex justify-center items-center">
								<Icon iconClass="icon-withdrawal" />
							</div>
							<div class="flex flex-col justify-start">
								<h3 class="font-semibold">{{ $t('withdrawal') }}</h3>
								<p>{{ $t('average_time') }}</p>
								<div class="relative overflow-hidden mt-1 md:mt-3 w-full h-2 rounded-md average-time-content-container">
									<div class="absolute w-[60%] h-full top-0 left-0 bg-primary rounded-md"></div>
								</div>
							</div>
							<div class="text-primary w-[100px] h-[100px] pagcor-countdown-txt inline-flex flex-col justify-center items-center">
								<h1 class="md:text-6xl font-bold text-left w-full pl-2">2</h1>
								<span class="md:ext-xl text-left w-full pl-2">{{$t('minutes')}}</span>
							</div>
						</div>
						<div class="average_time_desc">
							{{ $t('average_time_desc') }}
						</div>
					</div>
					<div class="hidden md:flex flex-col justify-evenly items-center pacgor-content-center">
						<h3 class="pb-3 text-lg font-semibold">
							{{ $t('accredited_by') }}:
						</h3>
						<div>
							<img class="max-w-[80px] pacgo-cert-img" :src="$pub('/img/footer/pacgor_accredit.png')" alt="cert">
						</div>
						<div class="my-2">
							<img class="max-w-[200px] pacgo-cert-img" :src="$pub('/img/footer/pacgor_cert.png')" alt="cert">
						</div>
					</div>
					<div class="flex flex-col gap-4 justify-between h-full max-w-[400px] pacgor-content-right">
						<div class="flex justify-start py-2.5 gap-4">
							<div class="min-w-[100px] w-[100px] pagcor-icon h-[100px] flex-grow bg-main text-6xl rounded-lg flex justify-center items-center">
								<Icon iconClass="icon-profile" />
							</div>
							<div class="flex flex-col justify-start">
								<h3 class="font-semibold">{{ $t('safe_n_guard') }}</h3>
								<p>
									{{ $t('safe_n_guard_desc') }}
								</p>
							</div>
						</div>
						<div class="flex justify-start py-2.5 gap-4">
							<div class="min-w-[100px] w-[100px] pagcor-icon h-[100px] bg-main text-6xl rounded-lg flex justify-center items-center">
								<Icon iconClass="icon-card" />
							</div>
							<div class="flex flex-col justify-start">
								<h3 class="font-semibold">{{ $t('refined_selection') }}</h3>
								<p>
									{{$t('refined_selection_desc')}}
								</p>
							</div>
						</div>
						<div class="flex justify-start py-2.5 gap-4">
							<div class="min-w-[100px] w-[100px] pagcor-icon h-[100px] bg-main text-6xl rounded-lg flex justify-center items-center">
								<Icon iconClass="icon-hm-promotion" />
							</div>
							<div class="flex flex-col justify-start">
								<h3 class="font-semibold">{{ $t('exclusive_bonuses') }}</h3>
								<p>
									{{ $t('exclusive_bonuses_desc') }}
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div v-if="config.public.MERCHANT === 'pokiesroad'" class="border footer-border"></div>
		<div class="w-full px-5 py-10">
			<div class="container flex items-start justify-between flex-wrap" :class="config.public.GAME_LICENSE ? 'isGameLicense' : ''">
				<div class="flex gap-2 items-center flex-wrap min-h-[208px] footer_provider_width">
					<img v-for="p in providerList" :key="p" class="h-[30px] my-2" :src="getProviderLogo(p)" :alt="p">
					<a v-if="config.public.MERCHANT == 'jolibet'" href="https://philippinescasinos.ph/" target="_blank">
						<img class="h-[30px] my-2" :src="$pub('/img/ph_logo.png')" alt="ph_logo">
					</a>
				</div>
				<div class="flex items-start flex-wrap mt-5 md:mt-0 footer_content_width">
					<div class="relative footer_page_with flex flex-wrap">
						<div class="w-1/2 relative">
							<div class="text-xs footer-link-header font-normal">{{$t("info_links")}}</div>
							<div v-if="generalInfo" class="flex flex-col items-start">
								<NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{$t("about_us")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.deposit_tutorial_display == 1" :to="localePath('/deposit-tutorial')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("deposit_tutorial")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{ config.public.MERCHANT == 'nex8v2' ? $t("terms_and_conditions_2") : $t("terms_and_conditions")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{ config.public.MERCHANT == 'nex8v2' ? $t("privacy_policy_2") : $t("privacy_policy")}}</NuxtLink>
								<NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{ config.public.MERCHANT == 'majubaji' && dashboardStore.data.currency == 'BDT' ? $t('rules_regulations') : config.public.MERCHANT == 'nex8v2' ? $t('responsibe_gaming_2') : $t('responsible_gaming') }}</NuxtLink>
								<NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("disconnect_policy")}}</NuxtLink>

								<NuxtLink v-if="dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1" :to="localePath('/blog')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("blog")}}</NuxtLink>

								<!-- <NuxtLink :to="localePath('/')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{$t("affiliate_site")}}</NuxtLink> -->
							</div>
						</div>
						<div class="w-1/2 relative">
							<div class="text-xs footer-link-header font-normal">{{$t("help_center")}}</div>
							<div class="flex flex-col items-start">
								<NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-3">{{$t("faq")}}</NuxtLink>
								<NuxtLink :to="localePath('/contact-us')" class="footer-link-text text-xs transition-all duration-300 font-normal mt-2">{{ config.public.MERCHANT == 'nex8v2' ? $t("contact_us_2") : $t("contact_us") }}</NuxtLink>
							</div>
						</div>
					</div>
					
					<div v-if="config.public.GAME_LICENSE" class="footer_game_license_width relative mt-4 md:mt-0">
						<div class="text-xs footer-link-header font-normal">{{$t("gaming_license")}}</div>
						<div class="flex flex-col items-start">
							<img v-if="['goat77'].includes(config.public.MERCHANT)" class="h-[25px] my-2" :src="$pub('/img/license/goat77_gc.svg')" alt="gc">
							<template v-else>
								<a v-if="['majubaji'].includes(config.public.MERCHANT)"
									href="https://www.validate-dlaglobal.com/" target="_blank" rel="noopener noreferrer">
									<img class="h-[50px] my-2" :src="$pub('/img/license/lc.png')" alt="lc">
								</a>
								<img v-else class="h-[25px] my-2" :src="$pub('/img/license/gc.png')" alt="gc">
							</template>
						</div>
						<div class="text-xs footer-link-header font-normal mt-2">{{$t("certification")}}</div>
						<div class="flex flex-wrap items-start pt-2 gap-2">
							<img class="h-[25px]" :src="$pub('/img/license/bmm.png')" alt="bmm">
							<img class="h-[25px]" :src="$pub('/img/license/godaddy.png')" alt="godaddy">
							<img class="h-[25px]" :src="$pub('/img/license/itech.png')" alt="itech">
							<img class="h-[25px]" :src="$pub('/img/license/tst.png')" alt="tst">
							<img class="h-[25px]" :src="$pub('/img/license/cf.png')" alt="cf">
							<img class="h-[25px]" :src="$pub('/img/license/lgms.png')" alt="lgms">
							<img class="h-[25px]" :src="$pub('/img/license/gl.png')" alt="gl">
							<a v-if="config.public.MERCHANT == 'jolibet'" href="https://testcasinos.com/ph/" target="_blank">
								<img class="h-[25px]" :src="$pub('/img/license/test_logo.png')" alt="test_logo">
							</a>
							<a v-if="config.public.MERCHANT == 'jolibet'" href="https://spins4win.com/casinos/philippines/" target="_blank">
								<img class="h-[25px]" :src="$pub('/img/license/Spins4Win.svg')" alt="spin 4 win">
							</a>
							<a v-if="config.public.MERCHANT == 'jolibet'" href="https://sabonginternational.in" target="_blank" >
								<img class="h-[27px]" :src="$pub(`/img/license/sabonginternational.png?v=${config.public.VERSION}`)" alt="sabonginternational">
							</a>
						</div>
						<div v-if="config.public.MERCHANT == 'pesobet' || config.public.MERCHANT == 'peso88'" class="mt-4">
							<div class="text-xs footer-link-header font-normal">{{$t("read_what_our_partners_say", {merchant: config.public.TITLE})}}</div>
							<div class="flex flex-wrap items-start gap-4 mt-3">
								<a href="https://philippinescasinos.ph/" target="_blank">
									<img class="block max-w-[120px]" src="/img/phillipines-casinos.svg" alt="Phillipines Casinos"> 
								</a>
								<a href="https://testcasinos.com/ph/" target="_blank">
									<img class="block max-w-[120px]" src="/img/test-casinos.svg" alt="Test Casinos"> 
								</a>
								<a href="https://spins4win.com/casinos/philippines/" target="_blank">
									<img class="block max-w-[120px]" :src="$pub('/img/license/spin-4-win.svg')" alt="spin 4 win">
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- <div v-if="config.public.MERCHANT == '66thb'" class="container">
				<div class="mt-5">
					<div class="text-xs footer-link-header font-normal">{{$t("partnership_merchant", {merchant: config.public.MERCHANT})}}</div>
					<div class="flex flex-wrap gap-[10px] items-center">
						<img class="h-[20px]" :src="$pub('/img/logo.png')" alt="logo">
						<a href="https://jamp.to/66mbi8th" target="_blank"><img class="h-[30px]" :src="$pub('/img/license/mbi8_icon.png')" alt="mbi8_icon"></a>
						<a href="https://jamp.to/66leo77" target="_blank"><img class="h-[30px]" :src="$pub('/img/license/leo77_icon.png')" alt="leo77_icon"></a>
					</div>
				</div>
			</div> -->
		</div>
		

		<FooterSEO containerClass="container !mb-5" />

		<div v-if="config.public.MERCHANT == '8mbets' && offcialBlogLink" class="footer_offical_blog_content">
			{{$t("visit_offical_companyname_blog_at", {companyname: config.public.TITLE})}} <a href="https://8mbetsbd.com" target="_blank" rel="noopener noreferrer">{{config.public.TITLE}}</a>
		</div>

		<div class="w-full bottom-footer py-1 text-center text-[10px]">
			<div class="container">{{$t("footer_copy_right", {n: new Date().getFullYear(), companyname: config.public.TITLE})}}</div>
		</div>
	</div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig();
const providerStore = useProviderStore();
const { $pub } = useNuxtApp();
const { locale } = useI18n()
const localePath = useLocalePath()
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const FRticket8231 = config.public.ENV != 'production' //just to easily search the file name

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
.footer_provider_width {
	width: 60%;
}
.footer_content_width {
	width: 30%;
}
.footer_page_with {
	width: 100%;
}
.footer_game_license_width {
	width: 0;
}

.isGameLicense .footer_provider_width {
	width: 40%;
}

.isGameLicense .footer_content_width {
	width: 50%;
}
.isGameLicense .footer_page_with {
	width: 50%;
}
.isGameLicense .footer_game_license_width {
	width: 40%;
}

@media (max-width: 1024px) {
	.footer_provider_width {
		width: 50%;
	}
	.footer_content_width {
		width: 40%;
	}

	.isGameLicense .footer_provider_width {
		width: 100%;
	}

	.isGameLicense .footer_content_width {
		width: 100%;
		margin-top: 20px;
	}
	.isGameLicense .footer_page_with {
		width: 50%;
	}
	.isGameLicense .footer_game_license_width {
		width: 40%;
	}
}

@media (max-width: 767px) {
	.footer_provider_width {
		width: 100%;
	}
	.footer_content_width {
		width: 100%;
		margin-top: 20px;
	}
	.isGameLicense .footer_provider_width {
		width: 100%;
	}

	.isGameLicense .footer_content_width {
		width: 100%;
	}
	.isGameLicense .footer_page_with {
		width: 100%;
	}
	.isGameLicense .footer_game_license_width {
		width: 100%;
		margin-top: 20px;
	}
}
</style>