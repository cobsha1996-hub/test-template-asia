<template>
    <div>
        <div class="flex justify-between items-center border-b border-line py-3 pl-4 pr-[55px] bg-auth-modal-header">
            <div v-if="!showQuickFinal" @click="mainStore.regModal = false" class="register-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <div v-else>
                <button @click="showQuickFinal = false" class="mr-2 uppercase flex justify-center items-center gap-3">
                        <svg class="o-arrow rotate-90" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                            viewBox="0 0 12.121 7.121">
                            <g transform="translate(-153.9 -3.939)">
                                <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                    stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                    stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                            </g>
                        </svg>
                        {{ $t('save_username_n_password') }}
                    </button>
            </div>
            <button type="button" v-if="!userStore.loggedIn" @click="pageHandler('login')" class="btn reg-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ t('login') }}</button>
        </div>

        <Spinner class="mt-5" v-if="loadingSettings" />
        <div v-else class="px-[20px] md:px-[59px] bg-auth-modal">
            <div v-if="!showQuickFinal" class="relative text-center">
                <div class="font-bold uppercase text-auth-title pt-6 text-lg">{{ regStep == 'quick' && step == 2 ? $t('successfully_signed_up') : $t('sign_up') }}</div>
            </div>
            <div v-if="!(regStep == 'quick' && step == 2)" class="flex w-full justify-center mt-6 items-center bg-content-light rounded-md quick-full-signup-nav">
                <button type="button" @click="regStep = 'quick'" class="btn uppercase text-text-light !shadow-none w-full" :class="`${regStep == 'quick' ? 'bg-main active' : ''}`">{{ $t('quick_sign_up') }}</button>
                <button type="button" @click="regStep = 'full'" class="btn uppercase text-text-light !shadow-none w-full" :class="`${regStep == 'full' ? 'bg-main active' : ''}`">{{ $t('full_sign_up') }}</button>
            </div>
            <div class="relative min-h-[80px]" v-if="regStep == 'full'">
                <div class="absolute z-10 flex justify-around w-full my-6 max-w-[367px] left-0 right-0 mx-auto">
                    <div class="max-w-[120px] text-center">
                        <span class="active-step-bg text-[var(--reg-step-active-text-color)] rounded-full mx-auto text-xl mb-2 font-bold flex items-center justify-center w-[45px] h-[45px]">1</span>
                        <span class="text-sm">{{ $t('username') }}</span>
                    </div>
                    <div class="max-w-[120px] text-center">
                        <span :class="{'active-step-bg text-[var(--reg-step-active-text-color)]': stepActive, 'text-[var(--reg-step-text-color)] mb-2 step-bg': step == 1}" class="mx-auto text-xl rounded-full font-bold flex items-center justify-center text-center w-[45px] h-[45px]">2</span>
                        <span class="text-sm">{{ $t('mobile_number') }}</span>
                    </div>
                </div>
                <div :class="stepActive ? 'active-step-bg' : ''" class="h-[5px] step-bg w-[160px] mx-auto absolute top-[45px] left-0 right-0"></div>
            </div>
            <div v-if="regStep == 'full'" class="mt-[30px]">
                <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
                    <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
                    {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
                </div>
                <div v-show="step == 1">
                    <DForm @submit="step1Handler">
                        <div class="rounded-[5px] modal_reg_form_box py-4 px-4 md:px-6 border spacy-y-6">
                            <!-- username -->
                            <div class="mt-4">
                                <input v-model="form.username" class="o-input" :placeholder="$t('username')" :disabled="step == 3" autocapitalize="off"/>
                                <DError class="text-right text-sm mt-1" v-model="form.username" required minlength="8" maxlength="16" />
                            </div>
                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="mt-4">
                                <PasswordInput v-model="form.pwd" :placeholder="$t('password')"></PasswordInput>
                                <DError class="text-right text-sm mt-1" v-model="form.pwd" required validpassword />
                            </div>
                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="mt-4">
                                <PasswordInput v-model="form.con_pwd" :placeholder="$t('type_password_again')"></PasswordInput>
                                <DError class="text-right text-sm mt-1" v-model="form.con_pwd" required :equalto="form.pwd" />
                            </div>
                            <div class="mt-4">
                                <input v-model="form.ref" class="o-input" :placeholder="`${$t('referral_code')}(${$t('if_any')})`" :disabled="refInput" autocapitalize="off">
                            </div>
                        </div>
                        <hr class="mt-8 mb-6"/>
                        <div class="relative flex justify-center">
                            <button v-if="!loading && !requestUserStatus.gettingUserData" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{$t('next')}}</button>
                            <Spinner v-else />
                        </div> 
                        <div v-if="!authFeildsSetting.type && socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div v-if="!authFeildsSetting.type" class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400" v-if="step == 1 " />
                        </div>
                    </DForm>
                </div>
                <div v-show="step == 2">
                    <DForm @submit="step2Handler" novalidate>
                        <div class="rounded-[5px] modal_reg_form_box py-4 px-4 md:px-6 border">
                            <!--CURRENCY-->
                            <Select @change="changeCurrency" v-model="form.currency" :options="currencies" selectClass="login-select-currency-bg" />

                            <!-- MOBILE -->
                            <div class="relative mt-4 login-inp-wrap">
                                <PhoneInput :placeholder="config.public.MERCHANT == '8mbets' ? '1xxxxxxxxx' : $t('enter_your_mobileno')" v-model="form.mobileno"></PhoneInput>
                                <!-- <DError v-model="form.mobileno" required validphone /> -->
                                <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                            </div>

                            <!-- MOBILE TAC -->
                            <div v-if="inputs?.mobile_tac" class="relative mt-4 login-inp-wrap">
                                <div class="flex items-center mt-2">
                                    <OtpInput :placeholder="$t('enter_otp_to_verify')" v-model="form.mobile_tac" storageKey="register" ref="otpInput" @request="requestOTP({isValid: true})" inputClass="login-inp">
                                        <div>
                                            <DError v-if="inputs.mobile_tac.required" v-model="form.mobile_tac" required />
                                        </div>
                                    </OtpInput>
                                </div>
                            </div>
                        </div>
                        <hr class="mt-8 mb-6"/>
                        <div class="relative flex justify-center">
                            <button v-if="!loading && !requestUserStatus.gettingUserData" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{$t('sign_up')}}</button>
                            <Spinner v-else />
                        </div>  
                    </DForm>
                </div>
                <div class="text-sm py-5 text-center reg-contact-us-text" v-html="$t('contact_cs', {link: `${localePath('/contact-us')}`})"></div>
            </div>
            <div v-if="regStep == 'quick'">
                <template v-if="step == 1">
                    <div class="mt-[30px]">

                        <DForm @submit="handleQuickSignup">
                            <div class="rounded-[5px] modal_reg_form_box py-4 px-4 md:px-6 border">
                                <!--CURRENCY-->
                                <Select v-model="form.currency" :options="currencies" selectClass="login-select-currency-bg" />
                                <div class="relative mt-4">
                                    <div class="!bg-[--o-phone-bg]">
                                        <input v-model="form.ref" class="o-input !bg-[--o-phone-bg]" :placeholder="`${$t('referral_code')}(${$t('if_any')})`" :disabled="refInput" autocapitalize="off">
                                    </div>
                                </div>
                            </div>
                            <hr class="mt-8 mb-6" />
                            <div>
                                <div class="relative w-full">
                                    <button :disabled="loading" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{ $t('sign_up') }}</button>
                                    <Spinner class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" v-if="loading" />
                                </div>
                                <div class="text-sm py-5 text-center reg-contact-us-text" v-html="$t('contact_cs', {link: `${goPage}`})"></div>
                            </div>
                        </DForm>
                    </div>
                </template>
                <template v-if="step == 2">
                    <div v-show="!showQuickFinal" class="mt-[30px]">
                        <div class="p-[1rem] bg-primary-light rounded-md text-sm label">
                            <p>1. {{ $t('please_keep_in_mind_your_username') }}</p>
                            <p>2. {{ $t('you_can_access_your_account_by') }}</p>
                        </div>
                        <div class="mt-[30px]">
                            <div ref="successQuickShot" class="rounded-[5px] w-full py-4 px-4 border">
                                <div class="flex w-full justify-between border-b border-line pb-4">
                                    <div>{{ $t('username') }}</div>
                                    <div class="flex justify-center gap-3 items-center">
                                        <LiteCopyButton :copyText="form.username" slotClass="text-text-base">
                                            {{ form.username || '-' }}
                                        </LiteCopyButton>
                                    </div>
                                </div>
                                <div class="flex w-full justify-between pt-4">
                                    <div>{{ $t('password') }}</div>
                                    <div class="flex justify-center gap-3 items-center">
                                        <LiteCopyButton :copyText="form.pwd" slotClass="text-text-base">
                                            {{ form.pwd || '-' }}
                                        </LiteCopyButton>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <hr class="mt-8 mb-6"/>
                        <div class="flex flex-col w-full gap-3 mb-6">
                            <button @click="depositNow" type="button" class="btn main !shadow-none uppercase">{{ $t('deposit') }}</button>
                            <button type="button" @click="navigateToHome" class="btn text-center uppercase outline-primary quick-reg-go-home-btn">{{ $t('go_to_homepage') }}</button>
                        </div>
                        <div class="flex flex-col w-full gap-3 text-center space-y-2 mb-5">
                            <div>{{ $t('dont_forget_to_save_username_n_password') }}</div>
                            <button @click="showQuickFinal = true" class="btn uppercase save-usr-pass-btn !flex !justify-between items-center">
                                {{ $t('save_username_n_password') }}
                                <svg class="o-arrow -rotate-90" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                                    viewBox="0 0 12.121 7.121">
                                    <g transform="translate(-153.9 -3.939)">
                                        <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                            stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                        <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                            stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                    </g>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div v-show="showQuickFinal" class="my-[30px] relative">
                        <!-- for screen shot to work it has to be rendered in the DOM -->
                        <div ref="successQuickShot" class="rounded-[5px] absolute w-[400px] z-[-1] mt-5 py-4 px-4 border">
                            <div class="flex w-full justify-between border-b border-line pb-4">
                                <div>{{ $t('username') }}</div>
                                <div class="flex justify-center font-bold gap-3 items-center">
                                    {{ form.username || '-' }}
                                </div>
                            </div>
                            <div class="flex w-full justify-between pt-4">
                                <div>{{ $t('password') }}</div>
                                <div class="flex justify-center font-bold gap-3 items-center">
                                    {{ form.pwd || '-' }}
                                </div>
                            </div>
                        </div>
                        <div class="capitalize">
                            <button @click="saveAsPicture" class="w-full border-b capitalize py-5  flex justify-start items-center gap-4 pl-4">
                                <div class="text-primary">
                                    <span v-html="downloadIcon"></span>
                                </div>
                                <div>{{ $t('save_as_picture') }}</div>
                            </button>
                            <button @click="saveAsFile" class="w-full border-b capitalize py-5 flex justify-start items-center gap-4 pl-4">
                                <div class="text-primary">
                                    <span v-html="downloadIcon"></span>
                                </div>
                                <div>{{ $t('save_to_file') }}</div>
                            </button>
                            <button class="w-full border-b capitalize py-5  flex justify-start items-center gap-4 pl-4">
                                <LiteCopyButton :copy-text="`${form.username} ${form.pwd}`" slotClass="text-text-base font-medium pl-2" reverse>
                                    {{$t('copy')}}
                                </LiteCopyButton>
                            </button>
                        </div>
                    </div>
                </template>
            </div>
        </div>
        <div class="rounded-[8px] overflow-hidden my-4 px-[20px] md:px-[59px] bg mx-auto">
                    <div v-if="!isMobile">
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                            <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                <template #default={card}>
                                    <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                        <img class="pointer-events-none w-full rounded-[8px] absolute top-0 left-0" :key="card.id" :src="isMobile ? card.mobile_img : card.desktop_img" :alt="`banner_${card.id}`"/>
                                    </div>
                                </template>
                            </CardSlider>
                        </div>
                    </div>
                    <div v-if="isMobile">
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                            <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                            <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                <template #default={card}>
                                    <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                        <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                                        <img class="pointer-events-none w-full rounded-[8px] absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                    </div>
                                </template>
                            </CardSlider>
                        </div>
                </div>
                </div>
    </div>
</template>  

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $getCurrency, $trackEvent } = useNuxtApp()
const { t, locale, locales } = useI18n()
const {takeScreenShot} = useScreenShot()
const pageHandler = inject('pageHandler')
const successQuickShot = ref()
const step = ref(1)
const loading = ref(false)
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()
const mainStore = useMainStore()
const getSocialSettingMount = ref(false)
const regStep = ref('quick')
const showQuickFinal = ref(false)
const userStore = useUserStore()
const {
    socialSetting,
    authFeildsSetting,
    requestUserStatus,
    socialSettingSetup
} = useSocialAuth()
const downloadIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16.024" height="17.359" viewBox="0 0 20.024 21.359">
<g transform="translate(0)">
    <g transform="translate(4.672)">
        <path  d="M138.617,9.736a.666.666,0,0,0-.607-.391h-2.67V.667A.668.668,0,0,0,134.673,0H132a.668.668,0,0,0-.667.667V9.344h-2.67a.667.667,0,0,0-.5,1.107l4.672,5.34a.666.666,0,0,0,1,0l4.672-5.34A.665.665,0,0,0,138.617,9.736Z" transform="translate(-127.998)" fill="currentColor"/>
    </g>
    <g transform="translate(0 14.684)">
    <g transform="translate(0)">
        <path d="M33.354,352v4H18.67v-4H16v5.34a1.335,1.335,0,0,0,1.335,1.335H34.689a1.334,1.334,0,0,0,1.335-1.335V352Z" transform="translate(-16 -352)" fill="currentColor"/>
    </g>
    </g>
</g>
</svg>`


const goPage = computed(() => {
    if (config.public.ENV === 'production') {
        return `https://nepal.isoftgame.site/${locale.value}/contact-us`;
    } else {
        return `https://member-nepal.ibstest.site/${locale.value}/contact-us`;
    }
})

const navigateToHome = () => {
    mainStore.regModal  = false
    navigateTo(localePath('/'), {
        replace: true
    })
}

const depositNow = () => {
    $trackEvent('deposit_click');
    mainStore.regModal  = false
    nextTick(() => {
        navigateTo(localePath('/deposit', {
            replace: true
        }))
    })
}

const showFinal = ref(false)
const form = ref({
    ref: '',
    tnc: true,
    username: '',
    mobileno: '',
    mobile_tac: '',
    pwd: '',
    con_pwd: '',
    bank: '',
    bank_name: computed(() => toRaw(bankList.value).filter(i => i.value == form.value.bank)?.[0]?.text),
    accno: '',
    bank_bsb: '',
    pay_id: '',
    fullname: '',
    email: '',
    dob: '',
    currency: ''
})

const step1Handler = async (e) => {
    // if (!e.isValid) return
    if (!e.isValid) return
    loading.value = true
    let param = {
        username: form.value.username,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
    }

    if (form.value.ref) {
        param.ref = form.value.ref
    }

    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    step.value = 2
}

const step2Handler = async (e) => {
    if (!e.isValid) return
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }

    //if otp not required, skip verify otp
    if (!inputs.value.mobile_tac) {
        submitHandler()
        return
    }

    loading.value = true
    const res = await $api('user/verify-otp', {
        receiver: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
        otp: form.value.mobile_tac,
        country_code: selectedCurrency.value.code
    })
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if (res.status) {
        submitHandler()
    }
}

// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.signup) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].signup.length; i++) {
            if (bannerStore.data[locale.value].signup[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].signup[i]);
            }
        }
    }
    return bannerList;
})

const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
}

watch(() => form.value.username, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.value.username = form.value.username.replace(/\s/g, '')
    }
})

watch(() => form.value.email, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.value.email = form.value.email.replace(/\s/g, '')
    }
})

watch(() => form.value.ref, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.value.ref = form.value.ref.replace(/\s/g, '')
    }
})

// quick sign up
const handleQuickSignup = async (e) => {
    if (!e.isValid) return

    let params = {
        currency: form.value.currency,
        country_code: selectedCurrency.value.code
    }

    if (form.value.ref) {
        params.ref = form.value.ref
    }

    loading.value = true
    const res = await $api('register/quick-confirmation-nepal', params)
    if (!res.status) {
        loading.value = false;
        $toast(false, res.msg)
        return
    }
    loading.value = false;
    if (res.status) {
        form.value.username = res.data.username;
        form.value.pwd = res.data.password;

        nextTick(async() => {
            await userStore.login({
                username: form.value.username,
                password: form.value.pwd
            })
        })
        step.value = 2
    }
    loading.value = false;
}


const saveAsFile = () => {
    const textContent = `USERNAME: ${form.value.username}\nPASSWORD: ${form.value.pwd}`;
    const blob = new Blob([textContent], { type: 'text/plain' });
    const link = document.createElement('a');
    link.download = `${form.value.username}-${new Date().getTime()}.txt`;
    link.href = URL.createObjectURL(blob);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

const saveAsPicture = async () => {
    const img = await takeScreenShot(successQuickShot.value)
    
    const link = document.createElement('a');
    link.href = img;
    link.download = `screenshot-${form.value.username}-${new Date().getTime()}.png`;
    nextTick(() => {
        link.click();
    })
}

watch(regStep, () => {
    step.value = 1;
}, {immediate: true})

//handle affiliate
const refInput = ref(false)
onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.value.ref = aff
        window.localStorage.setItem("aff", aff)
        refInput.value = true
    }
})

const stepActive = computed(() => {
    return [2,3].indexOf(step.value) > -1
})

const phoneError = ref(null)
const checkPhone = () => {
    try {
        let lengthError = false
        const [code, number] = form.value.mobileno.split('-')
        const country = countryStore.data.find(c => c.code == code)
        if (country && number) {
            const minLength = parseInt(country.mobileno_length_min) || 5
            const maxLength = parseInt(country.mobileno_length_max) || 13
            if (number.length < minLength || number.length > maxLength) {
                lengthError = true
            }
        }
        if (code && number && !lengthError) {
            return true
        }
        return false
        
    }
    catch(err) {
        return false
    }
}

const submitHandler = async () => {
    let param = {
        username: form.value.username,
        firstname: form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
        country: selectedCurrency.value.abr,
        country_code: selectedCurrency.value.code,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
        ref: form.value.ref,
    }

    if (inputs.value.mobile_tac) {
        param.mobile_tac = form.value.mobile_tac
    }
    if(authFeildsSetting.type){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.auth_type = authFeildsSetting.type
        if (['google','line'].includes(authFeildsSetting.type) && !param.email) {
            param.email = form.value.email
        }
        if (['whatsapp','telegram','line'].includes(authFeildsSetting.type) && !param.mobileno) {
            param.mobileno = form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
        }
    }
    loading.value = true
    const res = await $api('register/confirm', param)
    $toast(res.status, res.msg)
    if (!res.status) {
        loading.value = false
        return
    }

    // track register
    $trackEvent('register', {
        user_data: param.username
    })

    //proceed to login
    let loginParam = {
        username: form.value.username,
        password: form.value.pwd,
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1
    }
    else {
        loginParam.mobile_check = 0
    }

    let loginRes = {}
    if(authFeildsSetting.type){
        const loginParam = {
            "social_app": authFeildsSetting.type,
            "token": authFeildsSetting.token,
            "login": 1
        }
        if (config.public.AUTH_MOBILE_CHECK) {
            loginParam.mobile_check = 1
        }
        else {
            loginParam.mobile_check = 0
        }
        loginRes = await userStore.login(loginParam,{authType:loginParam.social_app})
    }else{
       loginRes = await userStore.login(loginParam)
    }
    if (!loginRes.status) {
        loading.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    loading.value = false
    mainStore.regModal = false
    showFinal.value = false
    localStorage.removeItem('_cd_register')
}

//request otp
const requesting = ref(false)
const otpInput = ref()
const requestOTP = async() => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }

    if (requesting.value) {
        return;
    }
    
    requesting.value = true
    let param = {
        uname: form.value.username,
        sendType: 'mobile',
        country_code: selectedCurrency.value.code,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
    }

    const res = await $api('user/request-register-tac', param)
    requesting.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            nextTick(() => {
                otpInput.value.start()
            })
        }
        return
    }
    nextTick(() => {
        otpInput.value.start()
    })
}

const countryStore = useCountryStore()

//this is for mobile country code
const selectedCurrency = computed(() => {
    if (countryStore.ready) {
        if (config.public.REGISTER_CURRENCY_LOCK) {
            let c_code = form.value.mobileno?.split('-')?.[0]
            return countryStore.data.filter(i => i.code == c_code)?.[0] || null
        }
            if (!form.value.mobileno) {
            return countryStore.data[0] || null
        }
        let c_code = form.value.mobileno?.split('-')?.[0]
        return countryStore.data.filter(i => i.code == c_code)?.[0] || null
    }
    return null
})

const currencies = computed(() => {
    if(countryStore.ready) {
        return countryStore.data.map(c => ({
            icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
            value: c.currency,
            text: c.currency,
        }))
    }
    return []
})

watch(() => selectedCurrency.value, (v) => {
    if (config.public.REGISTER_CURRENCY_LOCK && v && form.value.currency != v.currency) { 
        form.value.currency = v.currency
    }
    generateSettings()
})

watch(() => form.value.currency, (v) => {
    if (config.public.REGISTER_CURRENCY_LOCK && (!selectedCurrency.value || selectedCurrency.value.currency != v)) { 
        let mobileNumber = form.value.mobileno.split('-')[1] || ''
        form.value.mobileno = `${countryStore.data.filter(i => i.currency == v)?.[0]?.code}-${mobileNumber}` 
    }
    generateSettings()
})

//get register settings (follow api naming)
const inputs = ref({})
const loadingSettings = ref(true)

const generateSettings = () => {
   //show hide inputs
    let settings =  window.regSettings && window.regSettings.data[form.value.currency] || null
    if (settings && settings.length) {
        let tmp = {}
        for (let i = 0; i < settings.length; i++) {
            tmp[settings[i].name] = {
                display: true,
                required: settings[i].type == 'force'
            }            
        }
        inputs.value = tmp
    }
    loadingSettings.value = false
}

const getSettings = async () => {
    if (!window.regSettings) {
        const res = await $api('register/get-regsier-setting', {})
        if (!res.status) {
            loadingSettings.value = false
            $toast(res.status, res.msg)
            return
        }
        window.regSettings = res
        generateSettings()        
        
    } else {
        generateSettings()
    }
    loadingSettings.value = false
    nextTick(() => {
            form.value.currency = $getCurrency()
         if (config.public.REGISTER_CURRENCY_LOCK) { 
            let mobileNumber = form.value.mobileno.split('-')[1] || ''
            form.value.mobileno = `${countryStore.data.filter(i => i.currency == form.value.currency)?.[0]?.code}-${mobileNumber}` 
        }
    })

}

const changeCurrency = () =>{
    mainStore.triggerCurrencyLocale(form.value.currency, {
        locales: locales.value,
        router,
        switchLocalePath,
    })
}
// ======================= social auth Implementation ===========================
const getSocialSetting = async () =>{
    getSettings()
    const res =await socialSettingSetup()
    if(res.status && res.authType) {
        regStep.value = 'full'
        if(['google', 'line'].includes(res.authType)) {
            form.value.email =  res.email || ''
        } else if (['telegram', 'whatsapp'].includes(res.authType)) {
            form.value.mobileno = res.mobileno
            nextTick(() => form.value.mobileno = res.mobileno)
        }
    }
}
onMounted(async() => {
    await getSocialSetting()
    getSocialSettingMount.value = true
})

watch(()=> form.value.currency,async()=>{
    if(!getSocialSettingMount.value) {
        return
    }
    await getSocialSetting()
})


// xxxxxxxxxxxxxxxxx social auth Implementation xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    background-color: var(--auth-modal-bg);
}

:deep(.o-checkbox-wrapper) {
    justify-content: flex-start;
}
:deep(.o-checkbox-wrapper .o-checkbox-label){
    color: #111111;
}

:deep(.__input .o-select-value-label) {
    justify-content: end;
}
:deep(.__input .password_icon) {
    right: 0;
}
.__input.valid {
    padding-right: 25px;
}

.__input.valid:after{
    position: absolute;
    right: 0;
    top: 50%;
    content: '';
    background-image: url('data:image/svg+xml,<svg data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><g data-name="Group 6319"><path data-name="Path 32894" d="M7.5 0A7.5 7.5 0 1 1 0 7.5 7.479 7.479 0 0 1 7.458 0Z" fill="%23009d36"/><path data-name="Path 32895" d="m11.564 5.377-5.211 5.47-2.918-3.041 1.188-1.225 1.73 1.794 4.023-4.223Z" fill="%23fff"/></g></svg>');
    background-repeat: no-repeat;
    width: 15px;
    height: 15px;
    transform: translateY(-50%);
}

.referral_arrow {
    width: 15px;
    margin-left: 10px;
    position: relative;
    transform: rotate(0deg);
    cursor: pointer;
    transition: all 0.3s;
}
.referral_arrow.close {
    transform: rotate(180deg);
}

.active-step-bg {
    background: var(--reg-step-active-bg-color) !important;
}

.step-bg {
    background: var(--reg-step-bg-color);
}

.rotate {
    transition: all 0.3s;
    animation: rotating 2s linear infinite;
}
</style>