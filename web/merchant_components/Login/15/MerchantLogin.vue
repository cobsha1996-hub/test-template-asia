<template>
    <div class="pb-4 space-y-3">
        <div class="relative">
            <button v-if="isforgot" class="absolute top-2" @click="isforgot = false">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="16.276" viewBox="0 0 10 16.5">
                    <g transform="translate(8 14.276) rotate(180)">
                        <path d="M0,.862.862,0,8,7.138.862,14.276,0,13.413,6.275,7.138Z" transform="translate(0)"
                            fill="var(--text-light)" />
                    </g>
                </svg>
            </button>
            <div class="text-center pb-3 modal_title staging !text-lg">{{ isforgot ? step == 3 ? $t('reset_password') :
                $t('forgot_password') : $t('login') }}</div>

            <button class="absolute top-0 z-[10] right-1 btn-size-32" @click="closeModal">
                    <img src="~/assets/img/icons/close.svg" alt="close" width="14" />
                </button>
        </div>
        <div v-if="tabs.length > 1 && !isforgot" class="bg-content p-1 rounded-[30px] log-tab-container max-w-[250px] mx-auto"
            :class="`tabs-${tabs.length}  max-w-[${tabs.length * 100}px]`">
            <button v-for="t in tabs" type="button" @click="changeTab(t.name)" class="reg-tab"
                :class="{ 'active': tab == t.name }">
                <i :class="`icon-${t.icon}`"></i>
                <div>{{ $t(t.name) }}</div>
            </button>
        </div>
        <template v-if="!isforgot">
            <DForm @submit="loginHandler" ref="loginform">
                <div class="mt-7 space-y-4">
                    <div v-if="tab == 'account'">
                        <div class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-user">
                                <span class="star-danger">*</span>
                            </i>
                            <input type="text" class="o-input k-input mobile-big" v-model="form.account"
                                :placeholder="showUserEmailPlacholder" autocapitalize="off"/>
                        </div>
                        <DError class="absolute !text-xs" v-model="form.account" required />
                    </div>
                    <div v-if="tab == 'mobile'">
                        <div class="input-wrapper new-reg-input-wrapper myr">
                            <PhoneInput2 requiredField v-model="form[tab]"
                                inputClass="auth-input mobile-big staging k-input" selectClass="mobile-big"
                                :selected-currency="{ text: selectedCurrency }" :placeholder="['jaya11','ime88','khalti88','nex8v2'].includes(config.public.MERCHANT) ? '1XXXXXXXXX' : '0XXXXXXXXX'"  @change="setDefaultCurrency"/>
                        </div>
                        <DError v-if="!phoneError" class="absolute !text-xs" v-model="form[tab]" required />
                        <div v-else class="absolute !text-xs _df_ErrMsg">{{ phoneError }}</div>
                    </div>
                    <div v-if="showPasswordField" class="relative">
                        <div class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-security-password z-[1]">
                                <span class="star-danger">*</span>
                            </i>
                            <PasswordInput v-model="form.pwd" :placeholder="$t('password')"
                                selectClass="auth-input login-password mobile-big k-input" />
                        </div>
                        <DError class="absolute !text-xs" v-model="form.pwd" required minlength="6" maxlength="16" />
                    </div>
                    <Captcha v-if="config.public.MERCHANT == 'champ191'" v-model="form.captcha" />
                    <div v-if="showOTPField" class="relative">
                        <div class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-security-password z-[1]">
                                <span class="star-danger">*</span>
                            </i>
                            <input type="text" class="o-input o-number mobile-big k-input" v-model="form.tac"
                                :placeholder="$t('please_enter_verification_code')" :maxlength="config.public.OTP_LENGTH" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" :disabled="loading"/>
                            <button type="button" :disabled="!form[tab] || !canStart || requesting"
                                :class="`${form['mobile']?.split('-')?.splice(1).join('').replace(/^0/, '') ? 'text-primary' : 'text-text-light'}`"
                                @click="requestOTP" class="btn !pr-0 absolute right-4 top-[50%] translate-y-[-50%]">{{
                                    $t('send')
                                }}
                                <Spinner v-if="requesting" class="absolute top-[50%] translate-x-[-50%] left-[50%] translate-y-[-50%]" />
                            </button>
                        </div>
                        <DError class="absolute !text-xs" v-model="form.tac" required />
                        <div class="text-right absolute right-0 text-xs px-1 flex-shrink-0" v-if="!canStart">{{ $t('expire_in', { timeLeft: otpTimeDisplay }) }}</div>
                    </div> 
                    <div class="my-2">
                        <div class="flex justify-end mt-2 text-sm">
                            <button @click="gotoForgot" type="button" class="new_btn_modal_forgot_password">{{
                                $t('forgot_password_question_mark') }}</button>
                        </div>
                    </div>
                    <div class="relative">
                        <button :disabled="loginDisabled" class="btn primary w-full new-reg-buttons">{{ $t('login') }}</button>
                        <Spinner v-if="loading"
                            class="absolute !text-xs top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                    </div>
                    <div class="flex justify-center gap-2 text-sm font-bold dont-have-account-text">
                        <div>{{ $t('dont_have_an_account') }}</div>
                        <NuxtLink :to="`${route.path}?signup=1`" class="create-account-text">{{ $t('create_an_account') }}</NuxtLink>
                    </div>
                    <template v-if="FR8298">
                        <div v-if="socials.length">
                            <div class="grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center">
                                <div>
                                    <hr />
                                </div>
                                <div class="text-xs">{{ $t('or_join_with') }}</div>
                                <div>
                                    <hr />
                                </div>
                            </div>
                            <div class="flex justify-center items-center gap-2">
                                <SocialAuth v-for="app in socials" :authType="app.name" :login="true" btnClass="!border-gray-400 new-reg-social-btn" />
                            </div>
                        </div>
                        <div v-else-if="loadingSocials" class="skeleton w-full h-12"></div>
                    </template>
                </div>
            </DForm>
        </template>
        <template v-else>
            <div>
                <template v-if="step == 1">
                    <DForm @submit="step1forgot">
                        <div class="mt-7 space-y-4">
                            <div>
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-user">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <input type="text" class="o-input k-input mobile-big" v-model="form.account"
                                        :placeholder="$t(`username`)" autocapitalize="off"/>
                                </div>
                                <DError class="absolute !text-xs" v-model="form.account" required />
                            </div>
                            <!-- <div v-if="tab == 'mobile'">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <PhoneInput2 customIcon="security-mobile" requiredField v-model="form[tab]"
                                        inputClass="auth-input mobile-big staging" selectClass="mobile-big"
                                        :selected-currency="{ text: selectedCurrency }"
                                        :placeholder="$t('phone_number')" />
                                </div>
                                <DError v-if="!phoneError" class="absolute" v-model="form[tab]" required />
                                <div v-else class="absolute _df_ErrMsg">{{ phoneError }}</div>
                            </div> -->
                            <div class="flex justify-center gap-2">
                                <div>{{ $t('or_return_to') }}</div>
                                <button @click="isforgot = false" type="button" class="text-primary !underline">{{
                                    $t('login') }}</button>
                            </div>
                            <div class="relative">
                                <button :disabled="forgotStep1button" class="btn primary w-full new-reg-buttons">{{ $t('next') }}</button>
                                <Spinner v-if="loading"
                                    class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                            </div>
                        </div>
                    </DForm>
                </template>
                <template v-if="step == 2">
                    <div class="text-center">
                        <DForm @submit="step2forgot">
                            <div class="input-wrapper new-reg-input-wrapper">
                                <div>{{ checkEmail == 'email' ? $t('please_request_the_otp_to_be_sent_to_your_email') : $t('please_request_the_otp_to_be_sent_to_your_phone') }}</div>
                                <!-- {{ $t('please_request_the_otp_to_be_sent_to_your_phone') }} -->
                            </div>
                            <div class="forgot-otp-sent-text">{{ sentotpTo }}</div>
                            <div class="relative mt-6 reg-pin-input">
                                <PinInput :length="config.public.OTP_LENGTH" v-model="form.otp"></PinInput>
                            </div>
                            <div class="mt-6">
                                <div class="relative">
                                    <Spinner v-if="loading"
                                        class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                    <button :disabled="forgotStep2button" class="btn primary w-2/3">{{ $t('verify') }}</button>
                                </div>
                            </div>
                            <div class="mt-2">
                                {{ $t('having_any_issue_question_mark') }}&nbsp;
                                <NuxtLink target="_blank" :to="localePath('/contact-us')" type="button"
                                    class="text-primary">{{ $t('contact_customer_support') }} </NuxtLink>
                            </div>
                            <div>
                                <div class="flex justify-center gap-4 items-center">
                                    <div class="relative mt-6 text-center text-xs forgot-password-text">
                                        {{ $t("didnt_receive_the_pin_number") }} <button type="button"
                                            class="resend-code-btn inline" :class="{ 'opacity-80': !canStart }"
                                            :disabled="!canStart" @click="resendOtp">{{ $t("resend_code_n", {
                                                n:
                                            `${!canStart ? otpTimeDisplay : 0}s`}) }}</button>
                                    </div>
                                </div>
                            </div>
                        </DForm>
                    </div>
                </template>
                <template v-if="step == 3">
                    <DForm @submit="confirmPassword">
                        <div class="space-y-6">
                            <div class="relative space-y-2">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-security-password z-[1]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <PasswordInput v-model="form.pwd" :placeholder="$t('password')"
                                        selectClass="auth-input mobile-big k-input" />
                                </div>
                                <DError class="absolute !mt-0" v-model="form.pwd" required  :minLength="6"/>
                            </div>
                            <div class="relative space-y-2">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-security-password z-[1]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <PasswordInput v-model="form.c_pwd" :placeholder="$t('confirm_password')"
                                        selectClass="auth-input mobile-big k-input" />
                                </div>
                                <DError class="absolute !mt-0" v-model="form.c_pwd" required :minLength="6" :equalto="form.pwd" />
                            </div>
                            <div class="relative">
                                <Spinner v-if="loading"
                                    class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                <button :disabled="forgotStep3button" class="btn primary w-full">{{ $t('confirm') }}</button>
                            </div>
                            <template v-if="FR8298">
                                <div v-if="socials.length">
                                    <div class="grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center">
                                        <div>
                                            <hr />
                                        </div>
                                        <div class="text-xs">{{ $t('or_join_with') }}</div>
                                        <div>
                                            <hr />
                                        </div>
                                    </div>
                                    <div class="flex justify-center items-center gap-2">
                                        <SocialAuth v-for="app in socials" :authType="app.name" :login="true" btnClass="!border-gray-400 new-reg-social-btn" />
                                    </div>
                                </div>
                                <div v-else-if="loadingSocials" class="skeleton w-full h-12"></div>
                            </template>
                        </div>
                    </DForm>
                </template>
                <template v-if="step == 4">
                    <div class="text-center space-y-4">
                        <img class="w-3/12 mx-auto" :src="$pub('/img/stickers/success.svg')" alt="success" />
                        <div class="font-medium">{{ $t('password_changed_successfully') }}</div>
                        <div class="text-sm text-text-light">{{ $t('your_password_has_been_updated') }}</div>
                        <div class="flex justify-center items-center">
                            <button type="button" @click="goLogin" class="btn primary w-[25%]">{{ $t('login_now')
                                }}</button>
                        </div>
                    </div>
                </template>
            </div>
        </template>
        <div v-if="config.public.MERCHANT == '8mbets'" class="rounded-[10px] overflow-hidden">
            <div v-if="!isMobile">
                <div v-if="!bannerStore.ready" class="skeleton w-full">
                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                </div>
                <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">asdasd
                    <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                        <template #default={card}>
                            <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                            </div>
                        </template>
                    </CardSlider>
                </div>
            </div>
            <div v-if="isMobile">
                <div v-if="!bannerStore.ready" class="skeleton w-full">
                    <div style="width: 100%; padding-top: calc(100% / 1.7);"></div>
                </div>
                <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                    <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                        <template #default={card}>
                            <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                <div style="width: 100%; padding-top: calc(100% / 1.7);"></div>
                                <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                            </div>
                        </template>
                    </CardSlider>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const isforgot = ref(false)
const localePath = useLocalePath()
const mainStore = useMainStore()
const dashboardStore = useDashboardStore()
const {locale,locales,t} = useI18n()
const switchLocalePath = useSwitchLocalePath()
const config = useRuntimeConfig()
const route = useRoute()
const userStore = useUserStore()
const step = ref(1)
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'otp-request' })
const FR8298 =  ['aw8','siam345','siam369','jaya11','uea8'].includes(config.public.MERCHANT)
const { $getCurrency, $toast, $api } = useNuxtApp()
const loading = ref(false)
const selectedCurrency = ref($getCurrency())
const loginform = ref()
const regSettings = inject('regSettings')
const tabs = regSettings.value.login;
const tab = ref(selectedCurrency.value == 'THB' ? 'mobile' : (tabs?.[0]?.name || 'account'))
const loadingSocials = ref(false)
const socials = ref([])
const showPasswordField = computed(()=>{
    if (config.public.MERCHANT == 'jaya11' && tab.value == 'account') {
        return true
    } else if (config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "BDT" && tab.value == 'mobile') {
        return false
    } else if (config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "NPR" && tab.value == 'mobile') {
        return true
    } else {
        return true
    }
})
const showOTPField = computed(()=>{
    if (config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "BDT" && tab.value == 'mobile') {
        return true
    } else if (config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "NPR"  && tab.value == 'mobile') {
        return false
    } else if (config.public.MERCHANT == 'jaya11' && tab.value == 'account') {
        return false
    } else {
        return false
    }
})
const changeTab = (t) => {
    tab.value = t
}

const form = reactive({
    account: '',
    pwd: '',
    c_pwd: '',
    mobile: '',
    otp: '',
    tac:'',
    currency: selectedCurrency.value,
    captcha: ''
})

const phoneError = ref(null)
const countryStore = useCountryStore()
const checkPhone = () => {
    try {
        let lengthError = false
        const code = form.mobile.split('-')[0]
        const number = form.mobile.split('-').splice(1).join('').replace(/^0/, '')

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
        }else{
            return false
        }
    }
    catch (err) {
        return false
    }
}

const loginDisabled = computed(() => {
    if (loading.value) {
        return true
    } 
    else if ((tab.value === 'mobile' && checkPhone()) && (dashboardStore?.data?.currency === 'BDT' && config.public.MERCHANT === 'jaya11') && form.tac.length === config.public.OTP_LENGTH && !otpRequested.value
    ) {
        return false
    }
    else if ((tab.value === 'mobile' && checkPhone()) && form.pwd.length >= 6
    ) {
        return false
    } 
    else if (form.account === '' || form.pwd.length < 6) {
        return true
    } 
    else {
        return false
    }
})



const setDefaultCurrency = (mobile) => {
    let countryCode = mobile.split('-')[0] || ''
    const currency = countryStore.data.find(i => i.code == countryCode)?.currency || ''
    const formCache = {
        username: form.account
    }
    localStorage.setItem('formCacheLogin', JSON.stringify(formCache))
    mainStore.triggerCurrencyLocale(currency, {
        locales: locales.value,
        router,
        switchLocalePath,
    })

}
const closeModal = (e) => {
    mainStore.loginModal = false
    mainStore.regModal = false
}

const forgotStep1button = computed(() => {
    if (loading.value) return true
    if (!form.account) return true
    return false
})

const forgotStep2button = computed(() => {
    if (loading.value) return true
    if (!form.otp || form.otp.length != config.public.OTP_LENGTH) return true
    return false
})

const forgotStep3button = computed(() => {
    if (loading.value) return true
    if (!form.pwd || form.pwd.length < 6) return true
    if (!form.c_pwd || form.c_pwd.length < 6) return true
    if (form.pwd != form.c_pwd) return true
    return false
})

const showUserEmailPlacholder = computed(() => {
    if (
        dashboardStore.data &&
        dashboardStore.data.access_settings &&
        dashboardStore.data.access_settings.settings
    ) {
        const loginSettings = dashboardStore.data.access_settings.settings.login;
        
        const username = loginSettings.find(
            item => item.name === "username_login" && item.value === "1"
        );
        const email = loginSettings.find(
            item => item.name === "email_login" && item.value === "1"
        );

        if (username && email && selectedCurrency.value === 'VND' && ['aw8'].includes(config.public.MERCHANT)) return `${t('username')}`;
        if (username && email) return `${t('username')+'/'+t('email')}`;
        if (username) return t('username');
        if (email) return t('email');
    }
    return ""; // default placeholder if nothing matches
});

const loginHandler = async (e) => {
    if (!e.isValid) return
    const isPhoneValid = tab.value == 'mobile' ? checkPhone() : true;
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }

    const cc = form.mobile.split('-')[0]
    const mn = form.mobile.split('-').splice(1).join('').replace(/^0/, '')

    if (config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "BDT" && tab.value == 'mobile') {
        loading.value = true
        const res = await $api('user/verify-otp', {
            receiver: mn,
            otp: form.tac,
            country_code: cc
        })
        loading.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
    }

    let param = {}
    // Check if form.account is a valid email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (tab.value === 'account' && emailRegex.test(form.account)) {
        param = {
            email: form.account,
            ...(!isforgot.value ? { password: form.pwd } : {
                method: 'email'
            }),
            type: 'email'
        }
    } else {
        param = {
            username: `${tab.value == 'account' ? form.account : `${cc}${mn}`}`,
            ...(!isforgot.value ? { password: config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "BDT"  && tab.value == 'mobile' ? "" : form.pwd} : {
                method: tab.value == 'mobile' ? 'mobileno' : 'username',
            }),
            ...(tab.value == 'mobile' ? { mobile_check: 1 } : {}),
            ...(config.public.MERCHANT == 'jaya11' && dashboardStore?.data?.currency == "BDT" && tab.value == 'mobile' ? {
                type:'login',
                otp: form.tac,
            } : {})
        }
    }

    if (config.public.MERCHANT == 'champ191') {
        param.captcha = form.captcha
    }

    loading.value = true
    const res = await userStore.login(param)
    loading.value = false
    localStorage.removeItem('formCacheLogin')
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    mainStore.loginModal = false
    nextTick(() => {
        navigateTo({
            path: localePath('/'),
            replace: true
        })
    })
}

const gotoForgot = () => {
    tab.value = 'account';
    isforgot.value = true;
}

const requesting = ref(false)
const otpRequested = ref(true)
const requestOTP = async () => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }

    const code = form.mobile.split('-')[0]
    const number = form.mobile.split('-').splice(1).join('').replace(/^0/, '')

    requesting.value = true
    let param = {
        uname: `${code}${number}`,
        sendType: 'mobile',
        country_code: code,
        currency: form.currency,
        mobileno: number
    }

    const res = await $api('user/request-login-tac', param)
    requesting.value = false
    otpRequested.value = false
    $toast(res.status, res.msg)

    if (res.status) {
        startTimer()
    }
}



// request otp function
const sentotpTo = ref('')
const step1forgot = async (e) => {
    if (!e.isValid) return

    let method = ''
    // if (tab.value === 'mobile') {
    //     method = 'mobileno';
    // } else {
    //     // Check if the input is a valid email
    //     const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //     method = email.test(form.account) ? 'email' : 'username';
    // }

    const params = {
        type: 'forget',
        method: 'username',
        value: form.account,
        key: 'username'
    }

    loading.value = true
    const res = await $api('user/request-forget-tac', params)
    loading.value = false
    if (!res.status) {
        if (res?.code == 140014) {
            sentotpTo.value = res?.data?.data || '';
            step.value = 2
        }
        $toast(res.status, res.msg)
        return
    }
    sentotpTo.value = res?.data?.data || ''
    
    

    nextTick(() => {
        startTimer()
    })
    step.value = 2
}
const resendOtp = async (e) => {
    const params = {
        type: 'forget',
        method: 'username',
        value: form.account,
        key: 'username'
    }

    loading.value = true
    const res = await $api('user/request-forget-tac', params)
    loading.value = false
    if (!res.status) {
        if (res?.code == 140014) {
            sentotpTo.value = res?.data?.data || '';
            step.value = 2
        }
        $toast(res.status, res.msg)
        return
    }
    sentotpTo.value = res?.data?.data || ''

    nextTick(() => {
        startTimer()
    })
    step.value = 2
}

const checkEmail = computed(()=>{
    if (sentotpTo.value.includes("@")) {
        return "email"
    } else {
        return "mobile"
    }
})

// veify otp function
const step2forgot = async (e) => {
    if (!e.isValid || form.otp.length != config.public.OTP_LENGTH) return
    loading.value = true
    const params = {
        type: 'forget',
        method: 'username',
        value: form.account,
        otp: form.otp,
    }
    const res = await $api('user/verify-forget-tac', params)
    loading.value = false;
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    nextTick(() => step.value = 3)
}

const confirmPassword = async (e) => {
    if (!e.isValid) return
    loading.value = true;
    const params = {
        type: 'forget',
        method: 'username',
        value: form.account,
        otp: form.otp,
        new_password: form.pwd,
        confirm_new_password: form.c_pwd,
    }
    const res = await $api('user/reset-login-password', params)
    loading.value = false;
    if (!res.status) {
        $toast(false, res.msg);
        return
    }
    step.value = 4;
}

watch(isforgot, (v) => step.value = 1)

const goLogin = () => {
    form.account = '';
    form.c_pwd = '';
    form.pwd = '';
    form.otp = '';
    isforgot.value = false;
    nextTick(() => loginform.value.clearErrors())
}

// ======================= social auth Implementation ===========================
const getSocialSetting = async () => {
    loadingSocials.value = true
    const res = await $api('register/social-setting', {
        currency: $getCurrency()
    })
    loadingSocials.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if (Array.isArray(res.data)) {
        socials.value = res.data.filter(e => e.show == "1").sort((a, b) => a.sequence - b.sequence)
    }
}

const router = useRouter()
const validateSocialAuth = async () => {
    const query = useNuxtApp().$safeJsonParse(JSON.stringify(route.query))
    const authType = query.authType
    if (authType) {
        const token = query.authtoken
        let params = {
            "social_app": authType,
            "token": token,
            "login": 1
        }

        // cler auth params
        delete query.authtoken
        delete query.authType
        nextTick(() => router.replace({ query }))
        loading.value = true
        const res = await userStore.login(params, { authType: authType })
        loading.value = false;
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        mainStore.loginModal = false;
    }
}
// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.login) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].login.length; i++) {
            if (bannerStore.data[locale.value].login[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].login[i]);
            }
        }
    }
    return bannerList;
})
onMounted(() => {
  const saved = localStorage.getItem('formCacheLogin')
  if (saved) {
    const cache = JSON.parse(saved)
    form.account = cache.username || ''
  }
})

onMounted(() => {
    if (FR8298) {
        validateSocialAuth()
        getSocialSetting()
    }
})
</script>