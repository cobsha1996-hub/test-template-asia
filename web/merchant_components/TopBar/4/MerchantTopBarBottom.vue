<template>
    <div ref="topBarBottom" class="bgc-d-grey py-3 md:py-2">
        <div class="container">
            <div class="header-bottom flex items-center justify-between">
                <div class="flex items-center md:hidden topbar_bottom_order_1">
                    <svg @click="mainStore.sidebar = !mainStore.sidebar" xmlns="http://www.w3.org/2000/svg" class="burger-menu me-3" viewBox="0 0 19.401 13.581">
                        <path id="Path_91211" data-name="Path 91211" d="M20.431,6.94H2.97A.916.916,0,0,1,2,5.97.916.916,0,0,1,2.97,5H20.431a.916.916,0,0,1,.97.97A.916.916,0,0,1,20.431,6.94Zm0,5.82H2.97a.97.97,0,0,1,0-1.94H20.431a.97.97,0,0,1,0,1.94Zm0,5.82H2.97a.97.97,0,0,1,0-1.94H20.431a.97.97,0,0,1,0,1.94Z" transform="translate(-2 -5)"/>
                    </svg>
					<NuxtLink :to="localePath('/')"><img :src="$pub(`/img/logo.png`)" alt="Mobile Logo" class="w-[75px]"></NuxtLink>
				</div>
                <div class="flex items-center md:ms-0 topbar_bottom_order_2">
                    <p class="color-grey text-[13px] pr-5 hidden lg:block">{{ formattedDateTime }}</p>
                    <div class="relative lg:border-l-[1px] border-c-grey" id="dropdown">
                        <div @click.prevent="toggleMessage" class="flex items-center cursor-pointer pl-2 md:px-4">
                            <div class="flex color-grey"><img :src="`${config.public.COMMON_BUCKET}flags/${selectedCountryCode}.png`" alt="Country Icon" class="me-1 md:me-2 w-[25px]"><p class="hidden md:block">{{ selectedLangText }}</p></div>
                            <img :src="$pub(`/img/icons/slidedown_icon.png`)" alt="Slide Down Icon" class="ms-3 w-[12px] hidden md:block">
                        </div>
                        <div v-show="showMessage" class="dropdown rounded-[5px] px-4 py-3 min-w-[175px] absolute top-10 md:top-9 left-0 z-50">
                            <div v-for="(languages, countryCode) in countryLanguages" :key="countryCode" class="flex items-center mb-3 last:mb-0">
                                <img :src="`${config.public.COMMON_BUCKET}flags/${countryCode}.png`" :alt="`country_${countryCode}`" class="me-2 w-[25px]">
                                <div v-for="(lang, langIndex) in languages" :key="lang.code" class="language-country-lang-item flex items-center">
                                    <button type="button" class="color-grey" :class="lang.code == locale ? 'active' : 'text-white'"  @click="changeLang(lang)">{{lang.name}}</button>
                                    <div v-if="langIndex != languages.length - 1" class="h-[20px] w-[1px] bg-white mx-2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="!userStore.loggedIn" class="flex items-center topbar_bottom_order_3">
                    <NuxtLink class="hidden md:block a-app color-grey" :to="localePath('/app')">{{ $t('app') }}</NuxtLink>
                    <button @click="mainStore.loginModal = true" type="button" class="topbar_btn_1 mx-2 md:mx-4">{{ $t('login') }}</button>
                    <button @click="mainStore.regModal = true" type="button" v-track="'reg_btn_7'" class="topbar_btn_2">{{ $t('sign_up') }}</button>
                </div>
                <div v-else class="flex items-center topbar_bottom_order_3">
                    <div class="px-3 md:px-4 text-white flex items-center ms-1 md:ms-0 rounded-[10px] py-2 md:py-0 border-[1px] md:border-[0px] border-c-grey">{{userStore.data.currency}}&nbsp;{{$fn(processedBal, 2)}} <div @click="refreshBal" :class="{rotating: refreshing}" class="cursor-pointer ms-4"><img :src="$pub('/img/icons/msr.png')" :key="spiningKey" class="icon_restore" :class="spining ? 'spin': ''" alt="MSR Icon"></div></div>
                    <div class="hidden md:flex items-center">
                        <NuxtLink :to="localePath('/profile')" class="px-4 text-white flex items-center border-l-[1px] border-c-grey"><img :src="$pub('/img/icons/admin.png')" class="mr-4" alt="Admin Icon">{{ userStore.data.username }}</NuxtLink>
                        <NuxtLink class="hidden md:block a-app ps-4 color-grey border-l-[1px] border-c-grey" :to="localePath('/app')">{{ $t('app') }}</NuxtLink>
                        <NuxtLink :to="localePath('/deposit')" class="topbar_btn_2 grid place-content-center text-white mx-4" v-track="'deposit_btn_16'">{{ $t('deposit') }}</NuxtLink>
                        <button @click="logout" type="button" class="topbar_btn_1">{{ $t('logout') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
const showMessage = ref(false);
const localePath = useLocalePath()
const formattedDateTime = ref('')
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const config = useRuntimeConfig()
const { locale, locales } = useI18n()

let intervalId;
const updateLocalTime = () => {
    const now = new Date();
    const options1 = {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
    };
    const options2 = {
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short',
    };
    const formattedDate = now.toLocaleDateString(undefined, options1);
    const formattedTime = now.toLocaleTimeString(undefined, options2);
    formattedDateTime.value = `${formattedDate}  ${formattedTime}`;
};

onMounted(() => {
    updateLocalTime();
    intervalId = setInterval(() => {
        updateLocalTime();
    }, 1000);
});

onBeforeUnmount(() => {
    clearInterval(intervalId);
});

const selectedCountryCode = computed(() => {
    const selectedLang = locales.value.find(l => l.code == locale.value)
    if (selectedLang) {
        return selectedLang.countryCode
    }
    return locales.value[0].countryCode
})

const selectedLangText = computed(() => {
    const selectedLang = locales.value.find(l => l.code == locale.value)
    if (selectedLang) {
        return selectedLang.name
    }
    return locales.value[0].name
})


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
const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const changeLang = async(lang) => {
    showMessage.value = false;
    await router.replace(switchLocalePath(lang.code));
}

const toggleMessage = () => {
    showMessage.value = !showMessage.value;
};

const close = (e) => {
    if (!document.getElementById('dropdown').contains(e.target)) {
        showMessage.value = false;
    }
};

const {startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRefresh'})
const refreshing = ref(false)
const spining = ref(false);
const spiningKey = ref(1);
const refreshBal = async () => {
    const started = startTimer()
    if (!spining.value) {
        spining.value = true;
    }
    refreshing.value = true
    if (started) {
        const res = await userStore.getBal()
        if(!res.status) {
            $toast(res.status, res.msg)
        }
    }
    refreshing.value = false
    if (spining.value) {
        setTimeout(() => {
            spiningKey.value++;
            spining.value = false;
        }, 1000);
    }
}

const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

const logout = () => {
    userStore.logout(localePath('/'))
}

onMounted(() => {
    document.addEventListener('click', close);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', close);
});

const topBarBottom = ref();
const getTopBarBottom = computed(() => {
    if (topBarBottom.value) {
        return true;
    }
    return false;
})

watch(() => getTopBarBottom.value, (isTrue) => {
    if (isTrue) {
        mainStore.topbarMenuHeight = topBarBottom.value.clientHeight;
    }
})
</script>
