<template>
    <div>       
        <Spinner class="mt-5" v-if="loadingSettings" />
        <div v-else class="space-y-3 pb-4">
            <div class="relative text-center pb-3">
                <button class="absolute left-0 top-1/2 transform -translate-y-1/2" v-if="step != 1" @click="backHandler" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276">
                    <g transform="translate(8 14.276) rotate(180)">
                        <path d="M0,.862.862,0,8,7.138.862,14.276,0,13.413,6.275,7.138Z" transform="translate(0)"
                            fill="var(--text-light)" />
                    </g>
                    </svg>
                </button>
                <div class="text-center font-bold  text-auth-title text-lg">{{ $t('create_your_account') }}</div>
                    <button class="absolute top-0 z-[10] right-1 btn-size-32" @click="closeModal">
                    <img src="~/assets/img/icons/close.svg" alt="close" width="14" />
                </button>
            </div>
            <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
                <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
                {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
            </div>
            <div v-if="step == 1" class="bg-content p-1 rounded-[30px] reg-tab-container mx-auto">
                <button v-for="t in tabs" type="button" @click="changeTab(t.name)" class="reg-tab"
                    :class="{ 'active': tab == t.name }">
                    <i :class="`icon-${t.icon}`"></i>
                    <div>{{ $t(t.name) }}</div>
                </button>
            </div>
            <div class="mt-7">
                <div v-show="step == 1">
                    <DForm @submit="registerUsernameConfirmHandler" novalidate ref="step1ref">
                        <div class="">

                            <!-- Username -->
                            <div class="input-wrapper new-reg-input-wrapper mt-4" v-if="tab == 'username'">
                                <i class="icon-user">
                                    <span class="star-danger">*</span>
                                </i>
                                <input type="text" class="o-input mobile-big k-input" v-model="form.username"
                                :placeholder="$t('username')" autocapitalize="off"/>
                                <DError class="absolute !text-xs" v-model="form.username" required minlength="8" maxlength="16" />
                            </div>

                            <!-- Password -->
                             <div v-if="!authFeildsSetting.hiddenFields.includes('password') && tab == 'username'" >
                                <div class="input-wrapper new-reg-input-wrapper mt-4">
                                    <i class="icon-security-password z-[1]">
                                    <span class="star-danger">*</span>
                                    </i>
                                    <PasswordInput v-model="form.pwd" :placeholder="$t('password')" tooltip
                                    selectClass="o-input mobile-big k-input" />
                                </div>
                                <DError v-if="!authFeildsSetting.hiddenFields.includes('password')" class="absolute !text-xs" v-model="form.pwd" required validpassword minlength="6" maxlength="16"/>
                            </div>

                            <!-- Confirm Password -->
                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')  && tab == 'username'">
                                <div class="input-wrapper new-reg-input-wrapper mt-4">
                                    <i class="icon-security-password z-[1]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <PasswordInput v-model="form.con_pwd" :placeholder="$t('confirm_password')" tooltip
                                    selectClass="o-input mobile-big k-input" />
                                </div>
                                <DError v-if="!authFeildsSetting.hiddenFields.includes('password')" class="absolute !text-xs" v-model="form.con_pwd" required :equalto="form.pwd" minlength="6" maxlength="16"/>
                            </div>

                            <!-- MOBILE -->
                            <div class="input-wrapper new-reg-input-wrapper myr relative" :class="tab == 'username' ? 'mt-4' : 'mt-7'">
                                <PhoneInput2 @change="setDefaultCurrency" ref="phoneInput2" requiredField v-model="form.mobileno"
                                inputClass="auth-input mobile-big k-input staging" selectClass="mobile-big"
                                :selected-currency="{ text: selectedCurrency }" placeholder="0XXXXXXXXX" :key="phoneKey"/>
                                <div class="_df_ErrMsg absolute !text-xs" v-if="phoneError">{{ phoneError }}</div>
                            </div>

                            <!-- MOBILE TAC -->
                            <div v-if="inputs?.mobile_tac" class="input-wrapper new-reg-input-wrapper myr mt-4">
                                <div class="flex relative items-center mt-2">
                                    <input type="text" class="o-input o-number mobile-big otp-input k-input" v-model="form.mobile_tac"
                                        :placeholder="$t('please_enter_verification_code')" :maxlength="config.public.OTP_LENGTH" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput"/>
                                    <button type="button" :disabled="!canStart || requesting"
                                        :class="`${form['mobileno']?.split('-')?.splice(1).join('').replace(/^0/, '') ? 'text-primary' : 'text-text-light'}`"
                                        @click="requestOTP" class="btn !pr-0 absolute right-4 top-[50%] translate-y-[-50%]">{{
                                            $t('send')
                                        }}
                                    <Spinner v-if="requesting" class="absolute top-[50%] translate-x-[-50%] left-[50%] translate-y-[-50%]" />
                                    </button> 
                                </div>
                                <div>
                                    <DError v-if="inputs.mobile_tac.required" v-model="form.mobile_tac" required class="absolute !text-xs"/>
                                </div>
                                <div class="text-right absolute right-0 text-xs px-1 flex-shrink-0" v-if="!canStart">{{ $t('expire_in', { timeLeft: otpTimeDisplay }) }}</div>
                            </div>

                             <!-- Referral -->
                            <div class="input-wrapper new-reg-input-wrapper mt-4">
                                <div>
                                    <div @click="toggleRef"
                                        class="flex justify-start relative items-center gap-2 cursor-pointer px-4 w-fit border-[--line] py-2"
                                        :class="`${isReferral ? 'rounded-t-lg border-t border-x ref-toggle-button' : 'rounded-lg border'}`">
                                        <div class="text-sm">{{ $t("referral_affiliate") }}</div>
                                        <svg class="new-referral_arrow duration-300" :class="{ 'rotate-180': isReferral }"
                                            xmlns="http://www.w3.org/2000/svg" width="10" viewBox="0 0 16 9">
                                            <path id="Arrow" d="M8,0l8,9H0Z" transform="translate(16 9) rotate(180)"
                                                fill="currentColor" />
                                        </svg>
                                    </div>
                                    <div v-if="isReferral"
                                        class="relative transition-all delay-800 duration-800 pb-2 px-3 border border-line rounded-b-lg input-wrapper new-reg-input-wrapper"
                                        :style="{ height: isReferral ? 'auto' : '0', overflow: isReferral ? 'visible' : 'hidden' }">
                                        <i class="icon-referral pl-2 z-[1]"></i>
                                        <input v-model="form.ref" :disabled="refInput" class="o-input mt-2 mobile-big k-input"
                                            :class="isReferral ? '' : 'opacity-0'" :placeholder="$t('please_enter_code')" />
                                    </div>
                                </div>

                                <div class="flex justify-start mt-4">
                            <Checkbox v-model="form.tnc" />
                            <div class="text-sm font-bold"
                                v-html="$t('i_am_18_years_old_and_have_read_tnc', { link1: `${localePath('/terms-and-conditions')}`, link2: `${localePath('/privacy-policy')}` })" />
                        </div>
                                <DError v-model="hascheckTnc" required class="absolute !text-xs"/>
                            </div>

                        </div>
                        <div class="relative flex justify-center mt-4">
                            <button v-if="!loading" type="submit" :disabled="step1buttonDisable" class="btn primary w-full new-reg-buttons">{{$t('next')}}</button>
                            <Spinner v-else />
                        </div>
                        
                        <div class="flex justify-center gap-2 text-sm font-bold mt-4">
                            <div>{{ $t('already_have_an_account_question_mark') }}</div>
                            <NuxtLink :to="`${route.path}?login=1`">{{ $t('login') }}</NuxtLink>
                        </div>
                    </DForm>
                    <div v-if="FR8298 && !authFeildsSetting.type && socialSetting.length" class=" grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                        <div><hr/></div>
                            <div class="text-xs">{{ $t('or_join_with') }}</div>
                        <div><hr/></div>
                    </div>
                    <div v-if="FR8298 && !authFeildsSetting.type" class="flex justify-center items-center gap-2">
                        <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400" />
                    </div>
                </div>
                <div v-show="step == 2">
                    <DForm @submit="verifyHandler" novalidate>
                        <div class="mt-5 space-y-4">
                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')" >
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-security-password z-[1]">
                                    <span class="star-danger">*</span>
                                    </i>
                                    <PasswordInput v-model="form.pwd" :placeholder="$t('password')" tooltip
                                    selectClass="o-input mobile-big k-input" />
                                </div>
                                <DError v-if="!authFeildsSetting.hiddenFields.includes('password')" class="absolute !text-xs" v-model="form.pwd" required validpassword minlength="6" maxlength="16"/>
                            </div>

                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-security-password z-[1]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <PasswordInput v-model="form.con_pwd" :placeholder="$t('confirm_password')" tooltip
                                    selectClass="o-input mobile-big k-input" />
                                </div>
                                <DError v-if="!authFeildsSetting.hiddenFields.includes('password')" class="absolute !text-xs" v-model="form.con_pwd" required :equalto="form.pwd" minlength="6" maxlength="16"/>
                            </div>

                            <!-- email -->
                            <div v-if="inputs?.email">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-security-email">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <input v-model="form.email" class="o-input mobile-big k-input" :placeholder="$t('enter_email')" :disabled="step == 3 || authFeildsSetting.disableFields.includes('email')" autocapitalize="off">
                                </div>
                                <DError v-if="inputs.email.required" class="absolute !text-xs" v-model="form.email" validemail required minlength="8" />
                            </div>

                            <!-- dob -->
                            <div v-if="inputs?.dob">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <DateInput :icon="false" selectClass="o-input mobile-big k-input" v-model="form.dob"/>    
                                </div>                                
                                <DError v-if="inputs.dob.required" class="absolute !text-xs" v-model="form.dob" required />
                            </div>

                        </div>

                        <div class="relative flex justify-center mt-4">
                            <button v-if="!loading" type="submit" class="btn primary w-full new-reg-buttons" :disabled="step2buttonDisable">{{step == 2 ? $t('next') : $t('submit')}}</button>
                            <Spinner v-else />
                        </div>  
                    </DForm>
                </div>
                <div v-show="step == 3">
                    <DForm @submit="verifyHandlerStep3" novalidate>
                        <div class="mt-5 space-y-4">
                            <template v-if="!checkBankname">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-bank-detail z-[10]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <input v-model="form.fullname" @input="$filterNameInput" class="o-input auth-input mobile-big k-input" :placeholder="$t('enter_your_fullname')" autocapitalize="off">
                                </div>
                                <DError class="text-right absolute !text-xs" v-model="form.fullname" required maxlength="128" minlength="3" />
                            </template>
                            <div v-if="inputs?.bank_account_no">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i v-if="!form.bank" class="icon-bank-detail z-[10]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <Select v-model="form.bank" :options="bankList"  :selectClass="form.bank ? 'auth-input mobile-big !py-2.5 k-input !pl-3' : 'auth-input mobile-big !py-2.5 k-input !pl-10'" selectDropdownClass="bank-select" dropdownClass="auth-skin" />
                                </div>
                                <DError v-if="inputs.bank_account_no.required" class="text-right absolute !text-xs" v-model="form.bank" required />
                            </div>

                            <template v-if="checkBankname">
                                <div v-if="inputs?.bank_account_no">
                                    <div class="input-wrapper new-reg-input-wrapper relative">
                                        <i class="icon-bank-detail z-[10]">
                                            <span class="star-danger">*</span>
                                        </i>
                                        <input v-model="form.accno" :minlength="min_account_number" :maxlength="max_account_number" class="o-input auth-input mobile-big k-input" :placeholder="$t('please_enter_account_number')" :disabled="bankAccVerified">
                                        <template v-if="isVerify">
                                            <button class="absolute top-4 right-3" v-if="verify == 'verified'" @click="clearBankName" type="button"><img src="~/assets/img/icons/close.svg" alt="close" width="14"></button>
                                        </template>
                                    </div>
                                    <DError v-if="inputs.bank_account_no.required" class="absolute !text-xs" v-model="form.accno" required />
                                </div>
                                <div v-if="showBankBranch">
                                    <div class="input-wrapper new-reg-input-wrapper">
                                        <i class="icon-user z-[1]">
                                            <span class="star-danger">*</span>
                                        </i>
                                        <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input mobile-big k-input" :placeholder="bankBranchDisplay">
                                        <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input mobile-big k-input" :placeholder="bankBranchDisplay">
                                        <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input mobile-big k-input" :placeholder="bankBranchDisplay">
                                    </div>
                                    <DError class="absolute !text-xs" v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                                </div>
                            </template>
                            <template v-else>
                                <div v-if="inputs?.bank_account_no">
                                    <div class="input-wrapper new-reg-input-wrapper">
                                        <i class="icon-bank-detail z-[10]">
                                            <span class="star-danger">*</span>
                                        </i>
                                        <input v-model="form.accno" class="o-input auth-input mobile-big k-input" :placeholder="$t('please_enter_account_number')">
                                    </div>
                                    <DError v-if="inputs.bank_account_no.required" class="absolute !text-xs" v-model="form.accno" required />
                                </div>
                                <div v-if="showBankBranch">
                                    <div class="input-wrapper new-reg-input-wrapper">
                                        <i class="icon-bank-detail z-[10]">
                                            <span class="star-danger">*</span>
                                        </i>
                                        <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input auth-input mobile-big k-input" :placeholder="bankBranchDisplay">
                                        <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input auth-input mobile-big k-input" :placeholder="bankBranchDisplay">
                                        <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input auth-input mobile-big k-input" :placeholder="bankBranchDisplay">
                                    </div>
                                    <DError class="absolute !text-xs" v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                                </div>
                            </template>

                            <div v-if="checkBankname && showAccName">
                                <div class="input-wrapper new-reg-input-wrapper">
                                    <i class="icon-user z-[1]">
                                        <span class="star-danger">*</span>
                                    </i>
                                    <input v-model="form.fullname" @input="$filterNameInput" class="o-input auth-input mobile-big k-input" :placeholder="$t('enter_your_fullname')" :disabled="fullnameDisable" autocapitalize="off">
                                </div>
                                <DError class="absolute !text-xs" v-model="form.fullname" required maxlength="128" minlength="3" />
                            </div>
                        </div>

                        <div class="relative flex flex-col items-center justify-center mt-4">
                            <button v-if="!loading" type="submit" class="btn primary w-full new-reg-buttons">{{submitBtnDisplay}}</button>
                            <Spinner v-else/>
                            <p v-if="loadingVerify" class="text-sm font-bold">{{$t("processing_please_wait_a_moement")}}</p>
                        </div>  
                    </DForm>
                </div>
            </div>

            <div class="rounded-[10px] mt-5 overflow-hidden">
                <div v-if="!isMobile">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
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
                                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                </div>
                            </template>
                        </CardSlider>
                    </div>
                </div>
            </div>
        </div>
        <SocialLoadingModal :open="requestUserStatus.requestingAuth" />
    </div>
</template>  

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $getCurrency, $trackEvent,$pub , $filterNumberInput} = useNuxtApp()
const currency = $getCurrency()
const { t } = useI18n()
const dashboardStore = useDashboardStore();
const isReferral = ref(false)
const route = useRoute()
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'otp-request' })
const mainStore = useMainStore()
const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const step = ref(1)
const step1ref = ref(null)
const FR8298 =  ['jw8','uea8', 'champ191'].includes(config.public.MERCHANT)
const loadingVerify = ref(false)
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
    fullname: '',
    email: '',
    dob: '',
    currency: '',
    bank_bsb: '',
})
const verify = ref('verify')
const phoneKey = ref(0)
const {
    socialSetting,
    socialSettingSetup,
    authFeildsSetting,
    requestUserStatus
} = useSocialAuth()
const isVerify = computed(() => {
    return bankList.value.filter(i => i.value == form.value.bank)[0]?.verify
})
const regSettings = inject('regSettings')
const tabs = regSettings.value.signup;
const tab = ref(mainStore.setDefaultTab ? mainStore.setDefaultTab : ('mobile'))
const checkBankname = computed(() => {
    return ['jw8'].indexOf(config.public.MERCHANT) > -1 && mainStore.setDefaultCurrency == 'THB'
})
// const mutipleSignupTab = ref(false)
// if (dashboardStore.data.currency == 'THB') {
//     mutipleSignupTab.value = true
//     tab.value = 'username'
// } else {
//     mutipleSignupTab.value = false
//     tab.value = 'mobileno'
// }

const changeTab = (t) => {
    form.value[tab.value] = '';
    tab.value = t
    if(t == 'mobile') {
        form.value.mobileno = form.value.mobileno.split('-')[0]
        phoneKey.value++
    }
    nextTick(() => {
        step1ref.value.clearErrors()
    })
}

const closeModal = (e) => {
    mainStore.loginModal = false
    mainStore.regModal = false
}

const setDefaultCurrency = (mobile) => {
    let countryCode = mobile.split('-')[0] || ''
    const currency = countryStore.data.find(i => i.code == countryCode)?.currency || ''
    form.value.currency = currency
    const formCache = {
        username: form.value.username,
        password: form.value.pwd,
        confirm_password: form.value.con_pwd
    }
    localStorage.setItem('formCacheRegister', JSON.stringify(formCache))
    mainStore.triggerCurrencyLocale(currency, {
        locales: locales.value,
        router,
        switchLocalePath,
    })
    mainStore.setDefaultCurrency = currency
    mainStore.setDefaultTab = tab.value
}

const logoChecking = computed(()=>{
     if(dashboardStore.ready && dashboardStore.data.currency && dashboardStore.data.currency == 'MYR' && ['champ191'].includes(config.public.MERCHANT)){
        return true
    }
    return false
})
const fullnameDisable = computed(() => {
    return isVerify.value && verify.value != 'invalid'
})

const bankAccVerified = computed(() => {
    return isVerify.value && verify.value == 'verified'
})
const showAccName = computed(() => {
    if (mainStore.setDefaultCurrency == 'THB') {
        return form.value.bank && (!isVerify.value || (isVerify.value && (verify.value == 'verified' || verify.value == 'invalid')))
    }
    return true
})

const submitBtnDisplay = computed(() => {
    if (isVerify.value) {
        return verify.value == 'verified' ? t('submit') : t('next')
    }
    return t('submit')
})

const validatePasswords = (pwd, c_pwd) => {
    return pwd && c_pwd && pwd.length >= 6 && c_pwd.length >= 6 && pwd === c_pwd;
};

const step1buttonDisable = computed(() => {
    const { pwd, con_pwd, mobile_tac } = form.value;
    const isMobileTab = tab.value === 'mobile';
    if (loading.value) return true;

    if (isMobileTab) {
        if (!checkPhone()) return true;
        if (String(mobile_tac).length < config.public.OTP_LENGTH) return true;
    } else {
        if (!form.value[tab.value]) return true;
        if (authFeildsSetting.hiddenFields.includes('password')) return false
        if (!validatePasswords(pwd, con_pwd)) return true;
        if (!checkPhone()) return true;
        if (String(mobile_tac).length < config.public.OTP_LENGTH) return true;
    }
    return false;
})

const step2buttonDisable = computed(() => {
    const { pwd, con_pwd } = form.value;
    if (loading.value) return true;
    if (authFeildsSetting.hiddenFields.includes('password')) return false
    if (!validatePasswords(pwd, con_pwd)) return true;
    
    return false;
})
const min_account_number = ref(0)
const max_account_number = ref(0)
const verifyBankName = async() => {
    if (!form.value.accno) return 
    if (verify.value == 'verifying') return
        loading.value = true;
        verify.value = 'verifying'
        loadingVerify.value = true
        const res = await $api('register/check-user-bank', {
            bank_id: form.value.bank,
            account_number: form.value.accno
        })
        loading.value = false;
        loadingVerify.value = false
        /* third party error, open fullname manually */
        if (res.status == 'FAILED') {
            verify.value = 'invalid'
            return
        }
        /* invalid bank */
        if (res.status == 'ERROR') {
            verify.value = 'verify'
            $toast(false, res.msg)
            return
        }
        if (!res.status) {
            verify.value = 'verify'
            $toast(false, res.msg)
            return
        }
        verify.value = 'verified'
        form.value.fullname = res.data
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

//handle affiliate
const refInput = ref(false)
onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.value.ref = aff
        window.localStorage.setItem("aff", aff)
        refInput.value = true
        isReferral.value = true
    }
})

const hascheckTnc = computed(() => {
    return form.value.tnc ? 'yes' : ''
})
const stepActive = computed(() => {
    return [2,3].indexOf(step.value) > -1
})
const loading = ref(false)
const backHandler = () => {
    if (step.value == 1) {
        mainStore.regModal = false
    } else if (step.value == 2) {
        step.value = 1
    } else if (step.value == 3) {
        if(tab.value == 'username') {
            step.value = 1
        } else {
            step.value = 2
        }
    }
}

const phoneError = ref(null)
const checkPhone = () => {
    try {
        let lengthError = false
        const code = form.value.mobileno.split('-')[0]
        const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')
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

watch(() => form.value.mobileno, () => {
    var mobileNumber = form.value.mobileno.split('-')[1] || ''
    if (mobileNumber) {
        const isPhoneValid = checkPhone()
        if (!isPhoneValid) {
            phoneError.value = t('error_validphone')
        } else {
            phoneError.value = ''
        }
    } else {
        phoneError.value = ''
    }
})

const affCollapse = ref();

const registerUsernameConfirmHandler = async (e) => {
    if (!e.isValid) return
    if (loading.value) return
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    } else {
        phoneError.value = null
    }

    loading.value = true

    const code = form.value.mobileno.split('-')[0]
    const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')

    if (tab.value == 'mobile') {
        form.value.username = `${code}${number}`
    }

    let param = {
        username: form.value.username || "",
        email: form.value.email || "",
        mobileno: number || ""
    }

    const resCheck = await $api('register/check-username', param)
    if (!resCheck.status) {
        loading.value = false
        $toast(resCheck.status, resCheck.msg)
        return
    }
    
    verifyPhone(e);
}

const verifyPhone = async (e) => {
    if (!e.isValid) return
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    } else {
        phoneError.value = null
    }

    if (!inputs.value.mobile_tac) {
        if(tab.value == 'username') {
            step.value = 3 
            return
        } else {
            step.value = 2
            return
        }
    }

    const code = form.value.mobileno.split('-')[0]
    const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')

    loading.value = true
    const res = await $api('user/verify-otp', {
        receiver: number,
        otp: form.value.mobile_tac,
        country_code: code
    })
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if(tab.value == 'username') {
        step.value = 3
    } else {
        step.value = 2
    }
    nextTick(() => {
        if (refInput.value) {
            affCollapse.value.triggleExpand();
            affCollapse.value.triggerUncollapsible();
        }
    })
}

const toggleRef = () => {
    isReferral.value = !isReferral.value
}

const verifyHandler = async (e) => {
    if (!e.isValid) return
    loading.value = true
    const code = form.value.mobileno.split('-')[0]
    const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')
    let param = {
        username: tab.value == 'username' ? form.value.username : `${code}${number}`,
        new_password: form.value.pwd,
        currency: form.value.currency,
        mobileno: number
    }
    if (form.value.currency != 'MYR') {
        param.confirm_new_password = form.value.con_pwd;
    } else {
        param.confirm_new_password = form.value.pwd;
    }
    if (authFeildsSetting.hiddenFields.includes('password')) {
        delete param.new_password
        delete param.confirm_new_password
    }

    if (inputs.value.email) {
        param.email = form.value.email
    }

    if (inputs.value.dob) {
        param.dob = form.value.dob
    }

    if(tab.value == 'mobile') {
        param.is_mobile_signup = "1"
    }
    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    if (form.value.currency == 'MYR') {
        var findMayBank = bankList.value.find(obj => obj.text == "Maybank");
        if (findMayBank) {
            form.value.bank = findMayBank.value;    
        }
    }
    if(form.value.currency == 'MYR' && config.public.MERCHANT == 'jw8'){
        submitHandler();
    }else{
        step.value = 3
    }
    
}


const verifyHandlerStep3 = async (e) => {
    if (!e.isValid) return
    if (isVerify.value && ['verify', 'failed'].indexOf(verify.value) > -1) {
        verifyBankName()
        return
    }
    const code = form.value.mobileno.split('-')[0]
    const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')
    loading.value = true

    let param = {
        username: tab.value == 'username' ? form.value.username : `${code}${number}`,
        new_password: form.value.pwd,
        currency: form.value.currency,
        mobileno: number,
    }
    if (isVerify.value) {
        param.flag = verify.value == 'invalid' ? '1' : '0'
    }

    if (form.value.currency != 'MYR') {
        param.confirm_new_password = form.value.con_pwd;
    } else {
        param.confirm_new_password = form.value.pwd;
    }

    if (inputs.value.bank_account_no) {
        param.bank_id = form.value.bank
        param.account_number = form.value.accno.trim()
        if (form.value.bank_bsb) {
            param.bank_bsb = form.value.bank_bsb
        }
    }

    if (inputs.value.email) {
        param.email = form.value.email
    }

    if (inputs.value.dob) {
        param.dob = form.value.dob
    }

    if(tab.value == 'mobile') {
        param.is_mobile_signup = "1"
    }

    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    
    submitHandler();
    
}

const userStore = useUserStore()
const submitHandler = async () => {
    const code = form.value.mobileno.split('-')[0]
    const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')
    let param = {
        username: tab.value == 'username' ? form.value.username : `${code}${number}`,
        firstname: form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        new_password: form.value.pwd,
        country: selectedCurrency.value.abr,
        country_code: code,
        currency: form.value.currency,
        mobileno: number,
        ref: form.value.ref
    }
    if (isVerify.value) {
        param.flag = verify.value == 'invalid' ? '1' : '0'
    }

    if (form.value.currency != 'MYR') {
        param.confirm_new_password = form.value.con_pwd;
    } else {
        param.confirm_new_password = form.value.pwd;
    }

    if (inputs.value.mobile_tac) {
        param.mobile_tac = form.value.mobile_tac
    }

    if (inputs.value.bank_account_no) {
        param.bank_id = form.value.bank
        param.account_number = form.value.accno.trim()
        param.account_name = form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "");
        if (form.value.bank_bsb) {
            param.bank_bsb = form.value.bank_bsb
        }
    }

    if (inputs.value.email) {
        param.email = form.value.email
    }

    if (inputs.value.dob) {
        param.dob = form.value.dob
    }
    
    if(tab.value == 'mobile') {
        param.is_mobile_signup = "1"
    }
    
    loading.value = true
    if (authFeildsSetting.type){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.auth_type = authFeildsSetting.type

        if( ['line', 'google'].includes(authFeildsSetting.type)){
            param.email = form.value.email
        }
    }
    
    const res = await $api('register/confirm', param)
    $toast(res.status, res.msg)
    localStorage.removeItem('formCacheRegister')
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

    if (tab.value == 'mobile') {
        loginParam = {
            mobileno: `${code}${number}`,
            password: form.value.pwd,
            type: 'mobileno',
        }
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
            "login": 1,
            "currency":$getCurrency()
        }
        loginRes = await userStore.login(loginParam,{authType:loginParam.social_app})
    }else{
        loginRes = await userStore.login(loginParam)
    }
    if (!loginRes.status) {
        loading.value = false
        mainStore.regModal = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    loading.value = false
    mainStore.regModal = false;
    mainStore.successRegisterModal = true;
    mainStore.successRegisterData = {
        username: loginRes.data.username,
        password: form.value.pwd
    }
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
    const code = form.value.mobileno.split('-')[0]
    const number = form.value.mobileno.split('-').splice(1).join('').replace(/^0/, '')

    requesting.value = true
    let param = {
        uname: form.value.username,
        sendType: 'mobile',
        country_code: code,
        currency: form.value.currency,
        mobileno: number
    }

    const res = await $api('user/request-register-tac', param)
    requesting.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            nextTick(() => {
                startTimer()
            })
        }
        return
    }
    if (res.status) {
        startTimer()
    }
}

//get bank
const bankList = ref([])
const countryStore = useCountryStore()

//this is for mobile country code
const selectedCurrency = computed(() => {
    if (countryStore.ready) {
        if (config.public.REGISTER_CURRENCY_LOCK) {
            let c_code = form.value.mobileno?.split('-')?.[0]
            if(mainStore.setDefaultCurrency) {
                return countryStore.data.filter(i => i.currency == mainStore.setDefaultCurrency)?.[0] || null;
            } else {
                return countryStore.data.filter(i => i.code == c_code)?.[0] || null
            }
        }

        if (!form.value.mobileno) {
            if(mainStore.setDefaultCurrency) {
                return mainStore.setDefaultCurrency
            } else {
                return countryStore.data[0] || null 
            }
        }
        let c_code = form.value.mobileno?.split('-')?.[0]
        if(mainStore.setDefaultCurrency) {
            return mainStore.setDefaultCurrency
        } else {
            return countryStore.data.filter(i => i.code == c_code)?.[0] || null
        }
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

/* const readyWatcher = watchEffect(() => {
    if (countryStore.ready && currencies.value) {
        form.value.currency = currencies.value[0].value
        readyWatcher()
    }
}, {
    flush: 'post'
}) */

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

const getBanks = async () => {
    const res = await $api('user/get-bank-list', {
        currency: form.value.currency
    })
    if (!res.status) {
        loading.value = false
        $toast(res.status, res.msg)
        return
    }

    let tmp = [{text: t('please_select'), value: ''}, ...res.data.data.map(i => ({
        text: i.bank_name,
        value: i.id,
        type: i.type,
        min: i.min_account_number,
        max: i.max_account_number,
        verify: i.verify,
        branch_display: i.branch_display,
        bank_column_display: i.bank_column_display,
        min_bank_branch_number: i.min_bank_branch_number,
        max_bank_branch_number: i.max_bank_branch_number,
        bank_branch_required: i.bank_branch_required || '1',
        bank_branch_type: i.bank_branch_type || '',
        icon:`${config.public.COMMON_BUCKET}bank_image/${i.img}` || '',
    }))]

    bankList.value = tmp
}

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
        if (mainStore.setDefaultCurrency) {
            form.value.currency = mainStore.setDefaultCurrency
        } else {
            form.value.currency = $getCurrency()
        }
        if (config.public.REGISTER_CURRENCY_LOCK) { 
            let mobileNumber = form.value.mobileno.split('-')[1] || ''
            form.value.mobileno = `${countryStore.data.filter(i => i.currency == form.value.currency)?.[0]?.code}-${mobileNumber}` 
        }
    })

}

//get banks when go to step 2
watch(() =>  step.value, async (s) => {
    if (tab.value == 'username' && s==3 && typeof inputs.value.bank_account_no !== 'undefined' && bankList.value.length < 1) {
        await getBanks()
    } else if (tab.value == 'mobile' && s==2 && typeof inputs.value.bank_account_no !== 'undefined' && bankList.value.length < 1) {
        await getBanks()
    }
})

onMounted(async() => {
    await getSettings()
})


// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const { locale, locales } = useI18n()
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

const clearBankName = async() => {
    verify.value = 'verify';
    form.value.accno = '';
    form.value.bank_bsb = '';
    if (checkBankname.value) {
        form.value.fullname = '';
    }
}

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch (() => form.value.bank, (v) => {
    clearBankName()
    var getBankData = bankList.value.find(i => i.value == v);
    if (getBankData) {
        min_account_number.value = getBankData.min
        max_account_number.value = getBankData.max
    }
    if (getBankData && getBankData.branch_display) {
        if (getBankData.branch_display == '1') {
            showBankBranch.value = true;
            if (getBankData.bank_branch_required) {
                getBranchRequired.value = getBankData.bank_branch_required;
            }
            if (getBankData.bank_branch_type) {
                getBranchType.value = getBankData.bank_branch_type;
            }
            bankBranchMin.value = getBankData.min_bank_branch_number;
            bankBranchMax.value = getBankData.max_bank_branch_number;
            var getLang = locale.value.split("-")[0]
            if (getBankData.bank_column_display && getBankData.bank_column_display[getLang]) {
                bankBranchDisplay.value = getBankData.bank_column_display[getLang]
            }
        } else {
            showBankBranch.value = false;
            bankBranchDisplay.value = "";
            bankBranchMin.value = "1";
            bankBranchMax.value = "11";
        }
    } else {
        showBankBranch.value = false;
    }
})

watch(() => form.value.bank_bsb, () => {
    if (getBranchType.value == 'alphanumeric') {
        let inputChecking = form.value.bank_bsb.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
        form.value.bank_bsb = inputChecking;
    }

    if (getBranchType.value == 'alphabetic') {
        let inputChecking = form.value.bank_bsb.replace(/[^a-zA-Z]/g, '');
        form.value.bank_bsb = inputChecking;
    }
});

onMounted(() => {
  const saved = localStorage.getItem('formCacheRegister')
  if (saved) {
    const cache = JSON.parse(saved)
    form.value.username = cache.username || ''
    form.value.pwd = cache.password || ''
    form.value.con_pwd = cache.confirm_password || ''
  }
})


// ======================= social auth Implementation ===========================

onMounted(async() => {
    if (FR8298) {
        const res =await socialSettingSetup()
        if(res.status && res.authType) {
            if(['google', 'line'].includes(res.authType)) {
                form.value.email =  res.email || ''
            } else if (['telegram', 'whatsapp'].includes(res.authType)) {
                form.value.mobileno = res.mobileno
                nextTick(() => form.value.mobileno = res.mobileno)
            }
        }
    }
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
    background: var(--reg-step-active-bg-color);
}

.step-bg {
    background: var(--reg-step-bg-color);
}

.rotate {
    transition: all 0.3s;
    animation: rotating 2s linear infinite;
}

.myr-reg-modal .tnc-text{
    color: var(--content);
}


:deep(.phone-input .phone-input-bg, .phone-input .phone-select-bg) {
    background: unset ;
    text-align: right;
}
:deep(.phone-input .phone-select-bg) {
    background: unset !important;
    text-align: right;
}
:deep(.phone-input.o-input:focus) {
    color: var(--o-text);
    background-color: var(--o-bg);
    border: unset;
    outline: unset;
    box-shadow: unset;
}
:deep(.phone-input.o-input.focus) {
    color: var(--o-text);
    background-color: var(--o-bg);
    border: unset;
    outline: unset;
    box-shadow: unset;
}
:deep(.phone-input) {
    color: var(--o-text);
    background-color: var(--o-bg);
    border: unset;
    outline: unset;
    box-shadow: unset;
}
</style>