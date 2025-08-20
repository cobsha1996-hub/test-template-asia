<template>
    <Modal :show="show" :max-width="500" clickClose container-class="auth-modal !overflow-visible md:h-auto !p-0" @close="closeModal">
        <button class="auth-close-btn w-9 h-9 text-sm rounded-full fixed -top-12 right-2 md:top-0 md:-right-12 z-[1] flex justify-center items-center" @click="closeModal">
            <svg v-if="['gucci13'].includes(config.public.MERCHANT)" class="auth_modal_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                <path
                    d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                    transform="translate(-4 -4)" />
            </svg>
            <svg v-else class="icon-close" xmlns="http://www.w3.org/2000/svg" width="20.001" height="20" viewBox="0 0 20.001 20">
                <g id="close" transform="translate(0.001 0.051)">
                    <rect width="20" height="20" transform="translate(0 -0.051)" fill="none"/>
                    <g transform="translate(-0.001 -0.051)">
                        <path d="M114.757,112.4l7.155-7.155a1.666,1.666,0,1,0-2.357-2.357l-7.155,7.155-7.155-7.155a1.666,1.666,0,1,0-2.357,2.357l7.155,7.155-7.155,7.155a1.666,1.666,0,1,0,2.357,2.357l7.155-7.155,7.155,7.155a1.666,1.666,0,0,0,2.357-2.357Z" transform="translate(-102.4 -102.4)" fill="currentColor"/>
                    </g>
                </g>
            </svg>
        </button>
        <div class="relative auth-section">
            <div class="flex justify-evenly items-start">
                <button @click="selectTab('signup')" class="auth-option-btn rounded-tl-md relative w-full px-6 py-6 pb-4 text-center text-sm md:text-base" :class="{'active' : mainStore.authTab == 'signup'}" v-track="'reg_btn_1'">
                    {{ $t('apply_for_membership') }}
                    <div class="auth-option-btn-text slash-anima wavy-anima absolute top-1 left-[50%] translate-x-[-50%] text-[10px] md:text-xs" :class="{'active' : mainStore.authTab == 'signup'}">
                        <span v-for="(l, i) in waveText" :style="`--i: ${i}; --b: ${waveText.length};`" :data-letter="l" :key="i">
                            {{ l == ' ' ? '&nbsp' : l }}
                        </span>
                    </div>
                </button>
                <button @click="selectTab('login')" class="auth-option-btn rounded-tr-md relative w-full px-6 py-6 pb-4 text-center text-sm md:text-base" :class="{'active' : mainStore.authTab == 'login'}">
                    {{ $t('login') }}
                </button>
            </div>
            <div v-if="show" class="pt-4 md:pt-4 md:pb-8 md:px-8">
                <div class="mx-auto md:max-w-[480px]" :key="refreshKey">
                    <MerchantLogin v-if="mainStore.authTab == 'login' && !config.public?.LOGIN_PAGE" />
                    <MerchantReg v-if="mainStore.authTab == 'signup' && !config.public?.REGISTER_PAGE" />
                </div>
            </div>
        </div>
    </Modal>
    <Modal :show="mainStore.cancelRegistrationModal" containerClass="cancel_reg_modal" @close="closeHandler" clickClose
        :maxWidth="500">
        <div class="pt-[30px] relative">
            <button type="button" class="modal_close_btn" @click="closeHandler">
                <Icon iconClass="icon-close"></Icon>
            </button>
            <div class="restore_status_text">{{ $t("cancel_registration_note") }}</div>
            <div class="text-center mt-5 block md:flex flex-wrap items-center justify-center gap-3 mb-5">
                <button @click="closeHandler" type="button" class="cancel_register_btn_1">{{ $t("continue") }}</button>
                <button @click="submitHandler" type="button"
                    class="cancel_register_btn_2">{{ $t("yes_i_want_to_cancel") }}</button>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore()
const dashboardStore = useDashboardStore()
// const customClass = computed(() => {
//     if (['jw8', 'champ191'].includes(config.public.MERCHANT)) {
//         if (['MYR'].indexOf(dashboardStore.data?.currency) < 0) {
//             return '!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px] auth-skin'
//         }
//     }
//     return '!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px]'
// })

const show = computed(() => {
    return (mainStore.loginModal && !config.public?.LOGIN_PAGE) || (mainStore.regModal && !config.public?.REGISTER_PAGE)
})

const closeHandler = () => {
    mainStore.loginModal = false
    mainStore.regModal = false
}

const pageHandler = (page) => {
    if (page == 'login') {
        mainStore.loginModal = true
        mainStore.regModal = false
    } else if (page == 'reg') {
        mainStore.loginModal = false
        mainStore.regModal = true
    }
}
provide('pageHandler', pageHandler)

const closeModal = () => {
    mainStore.regModal = false
    mainStore.loginModal = false
}


const refreshKey = ref(1);
const { t } = useI18n()

const { $getCurrency, $api, $toast } = useNuxtApp()
const currency = $getCurrency()
const countryStore = useCountryStore()
const processedCurrency = computed(() => {
    if (countryStore.ready) {
        let tmp = countryStore.data.map(i => ({
            value: i.code,
            text: i.currency,
            country: i.abr
        }))
        
        return tmp
    }
    return []
})
provide('processedCurrency', processedCurrency)

const selectedCurrency = ref()
provide('selectedCurrency', selectedCurrency)
const updateCurrency = (newValue) => {
    selectedCurrency.value = processedCurrency.value.filter(i => i.value == newValue)?.[0] || null
}
watch(() => processedCurrency.value, (list) => {
    if (list.length) {
        selectedCurrency.value = list.filter(i => i.text == currency)[0]
    }
}, {
    immediate: true
});
provide('updateCurrency', updateCurrency)

const {} = useNuxtApp()
const requestingOtp = ref(false)
const otpData = ref("")
const requestOTP = async(d, el) => {
    if (requestingOtp.value == true) {
        return;
    }
    requestingOtp.value = true
    let param = {
        sendType: d.type,
        currency: selectedCurrency.value.text,
    }

    if (d.type == 'mobile') {
        let cc = d.input.split('-')[0]
        let mn = d.input.replace(`${d.input.split('-')[0]}-`,'')
        mn = mn.replaceAll('-', '')
        let setMobileNo = mn.substring(1);
        param.country_code = cc;
        param.mobileno = setMobileNo;
    }
    
    if (d.type == 'email') {
        param.email = d.input;
    }

    const res = await $api('user/request-register-tac', param)
    requestingOtp.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            if (el) {
                nextTick(() => {
                    if (d.type == 'mobile') {
                        el.value.start()
                    }
                    if (d.type == 'email') {
                        el.value.start()
                    }
                })
            }
        }
        return res
    }
    nextTick(() => {
        if (el) {
            if (d.type == 'mobile') {
                el.value.start()
            }
            if (d.type == 'email') {
                el.value.start()
            }
        }
    })
    return res;
}

provide('requestingOtp', requestingOtp)
provide('otpData', otpData)
provide('requestOTP', requestOTP)
const selectTab = (tab) => {
    mainStore.authTab = tab;
    if (tab == 'login') {
        mainStore.loginModal = true;
        mainStore.regModal = false;
    }
    if (tab == 'signup') {
        mainStore.loginModal = false;
        mainStore.regModal = true;
    }
    refreshKey.value++;
}

const submitHandler = () => {
    mainStore.cancelRegistrationModal = false;
    refreshKey.value++;
}

watch(() => show.value, (isTrue) => {
    if (isTrue) {
        if (mainStore.loginModal && !config.public?.LOGIN_PAGE) {
            selectTab('login')
        }
        if (mainStore.regModal && !config.public?.REGISTER_PAGE) {
            selectTab('signup')
        }
    }
},{
    immediate: true
});

const waveText = ref([]);

const splitWaveText = (text) => {
    const textArr = [];
    let character = '';
    for (let char of [...text]) {
        if (char.match(/[\u0E31-\u0E3A\u0E47-\u0E4E]/)) {
            character += char
        } else {
            if (character) {
                textArr.push(character)
            }
            character = char;
        }
    }
    if (character) {
        textArr.push(character)
    }
    return textArr
}

watchEffect(() => {
    waveText.value = splitWaveText(t('new_user'));
})
</script>

<style scoped>
/* :deep(.loginModal .o-checkbox-wrapper) {
    justify-content: flex-start
} */
</style>