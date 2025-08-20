<template>
	<div  v-if="dashboardStore.hasLanguageSelection" ref="dropdownToggle" @click="open = !open">
		<div class="relative flex items-center">
			<button type="button" class="w-5 h-5 md:w-[35px] md:h-[35px]">
				<img v-if="['aw8','papua'].includes(config.public.MERCHANT)" class="w-full rounded-full" :src="$pub('/img/icons/language.png')" :alt="selectedCountryCode.countryCode" />
				<img v-else-if="['goldbet888'].includes(config.public.MERCHANT) && selectedCountryCode == 'kh'" class="w-full rounded-full" :src="$pub('/img/icons/usdt.png')" :alt="selectedCountryCode.countryCode" />
				<img v-else class="w-full rounded-full" :src="`${config.public.COMMON_BUCKET}flags/${selectedCountryCode}.png?v=1`" alt="selectedCountryCode" />
			</button>
		</div>
		<ClientOnly>
			<OptionsWrapper :open="open" :el="dropdownToggle" @close="open=false" :width="300" :wrapperClass="`!rounded-none none-scrollbar dropdown-toggle-wrapper`">
				<div class="language_dropdown_bg py-2 px-2">
					<div v-if="dashboardStore.countryLanguages">
						<div v-if="['jw8','wic11','champ191'].includes(config.public.MERCHANT)">
							<div v-for="l in langList" :key="l.langCode">
								<Collapse v-if="l.currencies.length > 1">
									<template #head="{opened}">
										<button type="button" class="lang_text_collapse" :class="opened ? 'active' : ''">
											<div class="content">
												<img class="flag" :src="`${config.public.COMMON_BUCKET}flags/${l.langCode}.png`" :alt="`country_${l.langCode}`" >
												<div class="text">{{l.name}}</div>
											</div>
											<div class="icon">
												<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10">
													<path id="Path_94706" data-name="Path 94706" d="M172.667,298.667l6,6,6-6,2,2-8,8-8-8Z" transform="translate(-170.667 -298.666)"/>
												</svg>
											</div>
										</button>
									</template>
									<template #body>
										<div>
											<button v-for="c in l.currencies" :key="c.locale" @click="changeCurrency(c)" type="button" class="btn_currency" :class="c.locale == locale ? 'active' : ''">{{c.currency_display}}&#32;&#40;{{c.name}}&#41;</button>
										</div>
									</template>
								</Collapse>
							</div>
							<div v-for="l in langList" :key="l.langCode">
								<button v-if="l.currencies.length == 1" type="button" class="lang_text_collapse" :class="l.currencies[0]['locale'] == locale ? 'highlight' : ''" @click="changeCurrency(l.currencies[0])">
									<div class="content">
										<img class="flag" :src="`${config.public.COMMON_BUCKET}flags/${l.langCode}.png`" :alt="`country_${l.langCode}`" >
										<div class="text">{{l.name}}&#32;&#40;{{l.currencies[0]['name']}}&#41;</div>
									</div>
								</button>
							</div>
						</div>
						<div v-else>
							<div v-for="(languages, countryCode) in dashboardStore.countryLanguages" :key="countryCode" class="language-country-item md:p-[10px] mt-[24px] md:mt-0">
								<div class="flex items-center">
									<img v-if="config.public.MERCHANT != 'goldbet888'" class="w-8 md:w-[30px] mr-7 md:mr-2 text-white" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="`country_${countryCode}`" >
									<img v-else-if="config.public.MERCHANT == 'goldbet888' && countryCode == 'kh'" class="w-8 md:w-[30px] mr-7 md:mr-2 text-white" :src="$pub('/img/icons/usdt.png')"  :alt="`country_${countryCode}`" >
									<img v-else class="w-8 md:w-[30px] mr-7 md:mr-2 text-white" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="`country_${countryCode}`" >
									<div v-for="(lang, langIndex) in languages" :key="lang.code" class="language-country-lang-item flex items-center">
										<button type="button" class="font-normal text-xs md:text-sm" :class="lang.code == locale ? 'active' : 'text-white'"  @click="changeLang(lang)">{{lang.name}}</button>
										<div v-if="langIndex != languages.length - 1" class="h-[20px] w-[1px] bg-white mx-2"></div>
									</div>
								</div>
							</div>
						</div>
						
					</div>
				</div>
			</OptionsWrapper>
		</ClientOnly>
	</div>
</template>

<script setup>
const dashboardStore = useDashboardStore()
const countryStore = useCountryStore()
const dropdownToggle = ref();
const open = ref(false);

const config = useRuntimeConfig()
const { locale, locales } = useI18n()
const selectedCountryCode = computed(() => {
    const selectedLang = locales.value.find(l => l.code == locale.value)
    if (selectedLang) {
        return selectedLang.countryCode
    }
    return locales.value[0].countryCode
})

const close = () => {
	open.value = false
}
defineExpose({close})

const router = useRouter()
const switchLocalePath = useSwitchLocalePath()

const changeLang = async(lang) => {
	open.value = false;
	await prepRedirect(lang.code);
    await router.replace(switchLocalePath(lang.code));
}

const changeCurrency = async(currency) => {
	open.value = false;
	await prepRedirect(currency.locale);
    await router.replace(switchLocalePath(currency.locale));
}

const prepRedirect = async(lcl) =>{
	let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	usrSelectedLang.value = `${lcl}`;
}

const langList = computed(() =>{
	if (dashboardStore.ready && countryStore.ready) {
		let items = []

		// compile languages from dashboard
		Object.values(dashboardStore.data.user_language).forEach((l) => {
			for (let countryCode in l) {
				for (let languageCode in l[countryCode]) {
					const matchedLanguage = items.find(il => il.langCode == languageCode)
					if (!matchedLanguage) {
						items.push({
							name: l[countryCode][languageCode],
							langCode: languageCode,
							countryCode: [countryCode.toLowerCase()],
							currencies: [],
							
						})
					}
					else {
						matchedLanguage.countryCode.push(countryCode.toLowerCase())
					}
				}
			}
		})
		
		// assign currencies from countryStore
		items.forEach(l => {
			l.countryCode.forEach(c => {
				const matchedCurrency = countryStore.data.find(cd => cd.abr.toLowerCase() == c)
				if (matchedCurrency) {
					l.currencies.push({
						name: matchedCurrency.currency,
						currency_display: matchedCurrency.currency_display,
						locale: `${l.langCode}-${c}`
					})
				}
			})
			// delete l.langCode
			delete l.countryCode
		})

		// remove any language that has no currency
		items = items.filter(l => l.currencies.length > 0)
		return items
	}
	return []
})

</script>
