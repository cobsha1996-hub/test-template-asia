<template>
	<div class="btn_sidebar_lang">
		<div v-if="screenWidth > 768">
			<div v-if="!mainStore.sidebar" class="relative">
				<div class="sidebar_dropdown_language_box" :style="`max-height: ${dropdownBoxSetHeight}px;`">
					<div ref="dropdownBoxHeight">
						<div v-if="countryLanguages" class="py-[5px] px-[20px]">
							<div v-for="(languages, countryCode) in countryLanguages" :key="countryCode" class="w-full">
								<SideBarDropdown @toggle="toggleCountry">
									<template v-slot:head>
										<button class="btn_sidebar_language_country">
											<div class="icon">
												<img class="sidebar_icon w-[25px]" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="$t(`country_${countryCode}`)">
											</div>
											<div class="text">{{$t(`country_${countryCode}`)}}</div>
										</button>
									</template>
									<template v-slot:body>
										<div class="grid grid-cols-1 gap-2">
											<button v-for="lang in languages" :key="lang.code" class="btn_sidebar_language_country_lang" :class="lang.code == locale ? 'active' : ''" @click="changeLang(lang)">
												<div class="text">{{lang.name}}</div>
											</button>
										</div>
									</template>
								</SideBarDropdown>
							</div>
						</div>
					</div>
				</div>
				<div class="px-[15px]">
					<div class="relative flex items-center" @click="open = !open">
						<button type="button" class="btn_sidebar_2">
							<div class="icon">
								<img class="sidebar_icon w-[25px]" :src="$pub(`/img/icons/icon-language.png`)" :alt="`icon-language`">
							</div>
							<div class="text">{{$t("language")}}</div>
						</button>
						<svg class="sidebar_dropdown_arrow" :class="open ? 'active' : ''" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13.544 8">
							<path id="Path_91165" data-name="Path 91165" d="M13.328,101.367l-.444-.447a.743.743,0,0,0-1.048,0l-5.061,5.061-5.067-5.067a.743.743,0,0,0-1.048,0l-.444.444a.742.742,0,0,0,0,1.048l6.033,6.054a.757.757,0,0,0,.525.238h0a.757.757,0,0,0,.524-.238l6.027-6.038a.748.748,0,0,0,.216-.529A.741.741,0,0,0,13.328,101.367Z" transform="translate(0 -100.698)" fill="#fff"/>
						</svg>
					</div>
				</div>
			</div>
			<div v-else class="relative toggle">
				<div class="px-[15px] hidden md:block">
					<div class="relative flex items-center btn_sidebar_lang_hover">
						<button type="button" class="btn_sidebar_2">
							<div class="icon">
								<img class="sidebar_icon w-[25px]" :src="$pub(`/img/icons/icon-language.png`)" :alt="`icon-language`">
							</div>
							<div class="text">{{$t("language")}}</div>
						</button>
						<div class="sidebar_dropdown_language_box">
							<div v-if="countryLanguages" class="px-[10px]">
								<div v-for="(languages, countryCode) in countryLanguages" :key="countryCode" class="w-full">
									<SideBarDropdown @toggle="toggleCountry">
										<template v-slot:head>
											<button class="btn_sidebar_language_country">
												<div class="icon">
													<img class="sidebar_icon w-[25px]" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="$t(`country_${countryCode}`)">
												</div>
												<div class="text">{{$t(`country_${countryCode}`)}}</div>
											</button>
										</template>
										<template v-slot:body>
											<div class="grid grid-cols-1 gap-2">
												<button v-for="lang in languages" :key="lang.code" class="btn_sidebar_language_country_lang" :class="lang.code == locale ? 'active' : ''" @click="changeLang(lang)">
													<div class="text">{{lang.name}}</div>
												</button>
											</div>
										</template>
									</SideBarDropdown>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="block md:hidden">
					<div class="sidebar_dropdown_language_box" :style="`max-height: ${dropdownBoxSetHeight}px;`">
						<div ref="dropdownBoxHeight">
							<div v-if="countryLanguages" class="py-[5px] px-[20px]">
								<div v-for="(languages, countryCode) in countryLanguages" :key="countryCode" class="w-full">
									<SideBarDropdown @toggle="toggleCountry">
										<template v-slot:head>
											<button class="btn_sidebar_language_country">
												<div class="icon">
													<img class="sidebar_icon w-[25px]" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="$t(`country_${countryCode}`)">
												</div>
												<div class="text">{{$t(`country_${countryCode}`)}}</div>
											</button>
										</template>
										<template v-slot:body>
											<div class="grid grid-cols-1 gap-2">
												<button v-for="lang in languages" :key="lang.code" class="btn_sidebar_language_country_lang" :class="lang.code == locale ? 'active' : ''" @click="changeLang(lang)">
													<div class="text">{{lang.name}}</div>
												</button>
											</div>
										</template>
									</SideBarDropdown>
								</div>
							</div>
						</div>
					</div>
					<div class="px-[15px]">
						<div class="relative flex items-center" @click="open = !open">
							<button type="button" class="btn_sidebar_2">
								<div class="icon">
									<img class="sidebar_icon w-[25px]" :src="$pub(`/img/icons/icon-language.png`)" :alt="`icon-language`">
								</div>
								<div class="text">{{$t("language")}}</div>
							</button>
							<svg class="sidebar_dropdown_arrow" :class="open ? 'active' : ''" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13.544 8">
								<path id="Path_91165" data-name="Path 91165" d="M13.328,101.367l-.444-.447a.743.743,0,0,0-1.048,0l-5.061,5.061-5.067-5.067a.743.743,0,0,0-1.048,0l-.444.444a.742.742,0,0,0,0,1.048l6.033,6.054a.757.757,0,0,0,.525.238h0a.757.757,0,0,0,.524-.238l6.027-6.038a.748.748,0,0,0,.216-.529A.741.741,0,0,0,13.328,101.367Z" transform="translate(0 -100.698)" fill="#fff"/>
							</svg>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const mainStore = useMainStore();
const config = useRuntimeConfig();
const { locale, locales } = useI18n();
const router = useRouter();
const open = ref(false);
const dropdownBoxSetHeight = ref(0);
const dropdownBoxHeight = ref();

const selectedCountryCode = computed(() => {
    const selectedLang = locales.value.find(l => l.code == locale.value)
    if (selectedLang) {
        return selectedLang.countryCode
    }
    return locales.value[0].countryCode
})

watch(() => open.value, () => {
	if (open.value) {
		dropdownBoxSetHeight.value = dropdownBoxHeight.value.clientHeight;
	} else {
		dropdownBoxSetHeight.value = 0;
	}
})

const toggleCountry = (e) => {
	dropdownBoxSetHeight.value = dropdownBoxSetHeight.value + e;
}

const dashboardStore = useDashboardStore()
const countryLanguages = computed(() =>{
	if (dashboardStore.ready) {
		let items = {}
		Object.keys(dashboardStore.data.user_language).forEach((i) => {
			Object.keys(dashboardStore.data.user_language[i]).forEach((j) => {
				let list = Object.keys(dashboardStore.data.user_language[i][j]).map(k => k)
				items[j.toLowerCase()] = list.map(l => ({
					code: `${l}-${j.toLowerCase()}`,
					countryCode: j.toLowerCase(),
					name: dashboardStore.data.user_language[i][j][l]
				}))
			})
		})
		return items
	}
})
const mobile_lang_dropdown = ref();
const switchLocalePath = useSwitchLocalePath()
const changeLang = async(lang) => {
	await prepRedirect(lang.code);
    await router.replace(switchLocalePath(lang.code));
	mainStore.sidebar = false;
	open.value = false;
}

const prepRedirect = async(lcl) =>{
	let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	usrSelectedLang.value = `${lcl}`;
}

const screenWidth = ref(0);
const onResize = (e) => {
	screenWidth.value = window.innerWidth;
}

watch(() => mainStore.sidebar, () => {
    screenWidth.value = window.innerWidth;
})

onMounted(() => {
	window.addEventListener('resize', onResize);
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', onResize);
})
</script>