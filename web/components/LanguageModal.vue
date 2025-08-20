<template>
    <Modal :show="mainStore.langModal" @close="closeHandler" containerClass="lang_modal none-scrollbar" clickClose :maxWidth="550">
       <div>
           <div class="top_lang_modal flex justify-between border-b pb-5">
                <div class="title_lang_modal font-bold text-[18px] md:text-[22px]">{{$t("currency_and_language")}}</div>
                <button type="button" class="btn-size-32" @click="closeHandler" >
                    <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-close"></i>
                    <svg v-else stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49z"></path></svg>
                </button>
           </div>
           <div v-if="dashboardStore.ready" class="pt-4 pb-2">
               <div v-for="(languages, countryCode) in rearrangeLanguage" :key="countryCode" class="list_lang_modal flex gap-3 items-center py-3 border-b last:border-b-0">
                    <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="min-w-[45px] flex gap-3 items-center">
                        <img class="w-[40px] sm:w-[40px]" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="$t(`country_${countryCode}`)">
                    </div>
                    <div v-else class="min-w-[90px] sm:min-w-[125px] flex gap-3 items-center">
                        <img class="w-[30px] sm:w-[35px]" :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="$t(`country_${countryCode}`)">
                        <p class="text_symbol_currency text-sm sm:text-base min-w-[50px] sm:min-w-[60px]">{{ getLocaleInfo(countryCode, 'symbol') }} <span class="font-bold">{{ getLocaleInfo(countryCode, 'currency') }}</span></p>
                    </div>
                    <div class="w-full grid grid-cols-2 sm:grid-cols-3 grid-flow-row items-center gap-4 sm:gap-2">
                        <button v-for="(lang) in languages" :key="lang.code" type="button" class="list_languages font-bold text-xs md:text-sm uppercase word-decoration py-[10px] px-1 rounded-md text-center border" :class="{'active border-2' : lang.code == locale}"  @click="changeLang(lang)">{{lang.name}}</button>
                    </div>
               </div>
           </div>
       </div>
   </Modal>
</template>

<script setup>
const mainStore = useMainStore()
const emit = defineEmits(['close'])

const closeHandler = () => {
  emit('close')
}

const config = useRuntimeConfig()

const { locale, locales } = useI18n()

const getLocaleInfo = (countryCode, key) => {
   const localeValue = locales.value.find((l)=> l.countryCode.startsWith(countryCode))
   return localeValue ? localeValue[key] : '';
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

const rearrangeLanguage = ref(null);
watch(() => countryLanguages.value, (v) => {
  if (v) {
        var getLanguageList = {};
        if(['aw8','jw8','wic11','siam369','siam345'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)){
          getLanguageList = reorderLocales(v);
          rearrangeLanguage.value = reorderLanguages(getLanguageList);
        }
        else{
           getLanguageList = v;
          rearrangeLanguage.value = getLanguageList;
        }
    }
},{
  immediate: true
})

function reorderLocales(obj) {
  let priorityOrder = null;
  const reordered = {};

  if (['jw8','wic11'].includes(config.public.MERCHANT)) {
     priorityOrder = [locale.value.split('-')[1],"my", "sg", "th"];
  }
  else{
      priorityOrder = [locale.value.split('-')[1]]
  }


  for (const key of priorityOrder) {
   if (config.public.MERCHANT == 'jw8') {
    if (obj[key]) {
          reordered[key] = obj[key];
    }
   }
   else{
     if (obj.hasOwnProperty(key)) {
      reordered[key] = obj[key];
    }
   }
   
  }

  for (const key in obj) {
    if (!priorityOrder.includes(key)) {
      reordered[key] = obj[key];
    }
  }

  return reordered;
}


function reorderLanguages(obj) {
  const selectedCode = locale.value; 
  const selectedCountry = selectedCode.split('-')[1]; 
  const reordered = { ...obj };

  if (reordered[selectedCountry]) {
    const originalList = reordered[selectedCountry];

    const index = originalList.findIndex(item => item.code === selectedCode);

    if (index !== -1) {
      const selectedItem = originalList[index];
      const filtered = originalList.filter(item => item.code !== selectedCode);
      reordered[selectedCountry] = [selectedItem, ...filtered];
    }
  }
  
  return reordered;
}



const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const changeLang = async(lang) => {
   closeHandler();
   await prepRedirect(lang.code);
  await router.replace(switchLocalePath(lang.code))
}

const prepRedirect = async(lcl) =>{
	let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	usrSelectedLang.value = `${lcl}`;
}
</script>