<template>
     <Modal :show="show" @close="closeHandler" clickClose :maxWidth="500">
        <div class="pt-2">
            <div class="relative">
                <button type="button" class="absolute top-0 right-[20px]" @click="closeHandler">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>
            <div class="text-center md:font-bold text-[18px] md:text-[22px]">{{$t("language")}}</div>
            <div v-if="languageReady" class="w-full flex flex-wrap justify-center px-[26px] md:px-[20px] pb-5 md:py-5">
                <div v-for="(languages, countryCode) in countryLanguages" :key="countryCode" class="language-country-item md:p-[10px] mt-[24px] md:mt-0">
                    <div class="md:font-bold text-[10px] md:text-sm">{{$t(`country_${countryCode}`)}}</div>
                    <div class="flex items-center mt-[15px] md:mt-2">
                        <img class="w-8 md:w-[30px] mr-7 md:mr-2" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="$t(`country_${countryCode}`)" >
                        <div v-for="(lang, langIndex) in languages" :key="lang.code" class="language-country-lang-item flex items-center">
                            <button type="button" class="font-normal text-xs md:text-sm" :class="{'active': lang.code == locale}"  @click="changeLang(lang)">{{lang.name}}</button>
                            <div v-if="langIndex != languages.length - 1" class="h-[20px] w-[1px] bg-text-base mx-2 languageLine"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const props = defineProps({
    show: Boolean
})

const emit = defineEmits(['close'])

const closeHandler = () => {
    emit('close')
}

const config = useRuntimeConfig()

const { locale, locales } = useI18n()


const countryLanguages = shallowRef({})
const languageReady = ref(false)
onMounted(() => {
    locales.value.forEach(l => {
        if (!countryLanguages.value[l.countryCode]) {
            countryLanguages.value[l.countryCode] = [l]
        }
        else {
            countryLanguages.value[l.countryCode].push(l)
        }
    })
    languageReady.value = true
})

const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const changeLang = async (lang) => {
	await prepRedirect(lang.code);
    router.replace(switchLocalePath(lang.code))
}

const prepRedirect = async(lcl) =>{
	let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	usrSelectedLang.value = `${lcl}`;
}
</script>