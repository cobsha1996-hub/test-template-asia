<template>
    <div class="space-y-3 pb-4">
        <div class="relative pb-3">
            <button class="absolute left-0 top-1/2 transform -translate-y-1/2" v-if="step == 2" @click="step = 1">
                <svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276">
                    <g transform="translate(8 14.276) rotate(180)">
                        <path d="M0,.862.862,0,8,7.138.862,14.276,0,13.413,6.275,7.138Z" transform="translate(0)"
                            fill="var(--text-light)" />
                    </g>
                </svg>
            </button>
            <h2 v-if="step !== 3" class="text-center font-bold  text-auth-title text-lg">{{ $t('create_your_account') }}</h2>
            <button class="absolute top-0 z-[10] right-1 btn-size-32" @click="closeModal">
                <img src="~/assets/img/icons/close.svg" alt="close" width="14" />
            </button>
        </div>

        <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
            <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
            {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
        </div>

        <template v-if="config.public.MERCHANT == 'aw8' && dashboardStore.data.currency == 'PHP'">
        </template>
        <template v-else>
        <div v-if="step == 1 && tabs.length > 1" class="bg-content p-1 rounded-[30px] reg-tab-container mx-auto">
            <button v-for="t in tabs" type="button" @click="changeTab(t.name)" class="reg-tab"
                :class="{ 'active': tab == t.name }">
                <i :class="`icon-${t.icon}`"></i>
                <div>{{ $t(t.name) }}</div>
            </button>
        </div>
        </template>

        <template v-if="tab == 'username'" >
            <DForm @submit="registerUsernameConfirmHandler" novalidate ref="step1ref">
                <div class="mt-7 space-y-4">
                    <div>
                        <div v-if="tab == 'username'" class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-user">
                                <span class="star-danger">*</span>
                            </i>
                            <input type="text" class="o-input mobile-big k-input" v-model="form.username"
                                :placeholder="$t('username')" autocapitalize="off"/>
                        </div>
                        <!-- <div v-if="tab == 'email'" class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-security-email">
                                <span class="star-danger">*</span>
                            </i>
                            <input type="text" class="o-input mobile-big k-input" v-model="form.email" placeholder="...@gmail.com" autocapitalize="off"/>
                        </div>
                        <DError class="absolute !text-xs" v-if="tab !== 'email'" v-model="form[tab]" required /> -->
                        <DError class="absolute !text-xs" v-model="form[tab]" required minlength="8" maxlength="16" />
                    </div>

                    <div v-if="!authFeildsSetting.hiddenFields.includes('password')">
                        <div class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-security-password z-[1]">
                                <span class="star-danger">*</span>
                            </i>
                            <PasswordInput v-model="form.pwd" :placeholder="$t('password')" tooltip selectClass="auth-input mobile-big k-input" />
                        </div>
                        <DError class="absolute !text-xs" v-model="form.pwd" required minlength="6" maxlength="16" />
                    </div>

                    <div v-if="!authFeildsSetting.hiddenFields.includes('password')">
                        <div class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-security-password z-[1]">
                                <span class="star-danger">*</span>
                            </i>
                            <PasswordInput v-model="form.c_pwd" :placeholder="$t('confirm_password')" tooltip
                                selectClass="auth-input mobile-big k-input" />
                        </div>
                        <DError class="absolute !text-xs" v-model="form.c_pwd" required minlength="6" maxlength="16"
                            :equalto="form.pwd" :messages="{ equalto: $t('passwords_do_not_match') }" />
                    </div>

                    <div class="relative">
                        <div v-if="tab == 'username'" class="input-wrapper new-reg-input-wrapper">
                            <i class="icon-user">
                                <span class="star-danger">*</span>
                            </i>
                            <input v-model="form.fullname" @input="$filterNameInput" type="text" class="o-input mobile-big k-input" :placeholder="config.public.MERCHANT == 'goat77' ? $t('enter_your_fullname_ic_withdrawal') : $t('enter_your_fullname')" />
                        </div>
                        <DError class="absolute !text-xs" v-model="form.fullname" required />
                    </div>

                    <div class="input-wrapper new-reg-input-wrapper myr relative">
                        <PhoneInput2 @change="setDefaultCurrency" ref="phoneInput2" requiredField v-model="form.mobile"
                                inputClass="auth-input mobile-big staging k-input" selectClass="mobile-big"
                                :selected-currency="{ text: selectedCurrency }" :placeholder="['jaya11','khalti88','ime88','nex8v2'].includes(config.public.MERCHANT) || ('INR').includes(selectedCurrency) ? '1XXXXXXXXX' : '0XXXXXXXX'" />
                        <div class="_df_ErrMsg absolute !text-xs" v-if="phoneError">{{ phoneError }}</div>
                    </div>

                    <div v-if="showMobileOTPUsername" class="relative">
                        <div class="input-wrapper new-reg-input-wrapper">
                            <input type="text" class="o-input o-number mobile-big otp-input k-input" v-model="form.tac"
                                :placeholder="$t('please_enter_verification_code')" :maxlength="config.public.OTP_LENGTH" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput"/>
                            <button type="button" :disabled="!form[tab] || !canStart || requesting"
                                :class="`${form['mobile']?.split('-')?.splice(1).join('').replace(/^0/, '') ? 'text-primary' : 'text-text-light'}`"
                                @click="requestOTP" class="btn !pr-0 absolute right-4 top-[50%] translate-y-[-50%]">{{
                                    $t('send')
                                }}
                                <Spinner v-if="requesting"
                                    class="absolute top-[50%] translate-x-[-50%] left-[50%] translate-y-[-50%]" />
                            </button>
                        </div>
                        <!-- <div v-if="phoneError" class="absolute _df_ErrMsg">{{ phoneError }}</div> -->
                        <DError class="absolute !text-xs" v-model="form.tac" required />
                        <div class="text-right absolute right-0 text-xs px-1 flex-shrink-0" v-if="!canStart">{{
                            $t('expire_in', { timeLeft: otpTimeDisplay }) }}</div>
                    </div>
                    
                    <div class="input-wrapper new-reg-input-wrapper">
                        <!-- <div> -->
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
                                class="relative pb-2 px-3 border border-line rounded-b-lg input-wrapper new-reg-input-wrapper"
                                :style="{ height: isReferral ? 'auto' : '0', overflow: isReferral ? 'visible' : 'hidden' }">
                                <i class="icon-referral pl-2 z-[1]"></i>
                                <input v-model="form.ref" :disabled="refInput" class="o-input mt-2 mobile-big k-input"
                                    :class="isReferral ? '' : 'opacity-0'" :placeholder="$t('please_enter_code')" />
                            </div>
                        <!-- </div> -->
                    </div>
                    <div>
                        <div class="flex justify-start">
                            <Checkbox v-model="toggleTnc" />
                            <div class="text-sm font-bold"
                                v-html="$t('i_am_18_years_old_and_have_read_tnc', { link1: `${localePath('/terms-and-conditions')}`, link2: `${localePath('/privacy-policy')}` })" />
                        </div>
                        <DError v-model="hascheckTnc" required class="absolute !text-xs"/>

                    </div>
                    <div class="relative">
                        <button :disabled="step1buttonDisable" class="btn primary w-full new-reg-buttons">{{ $t('confirm') }}</button>
                        <Spinner v-if="loading"
                            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                    </div>
                    <div class="flex justify-center gap-2 text-sm font-bold">
                        <div>{{ $t('already_have_an_account_question_mark') }}</div>
                        <NuxtLink :to="`${route.path}?login=1`">{{ $t('login') }}</NuxtLink>
                    </div>

                    <div v-if="loadingSocialSettings" class="skeleton w-full h-12"></div>
                    <div v-else-if="!authFeildsSetting.type && socialSetting.length && step == 1">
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
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400 new-reg-social-btn" />
                        </div>
                    </div>

                </div>
            </DForm>
        </template>

        <template v-if="tab == 'mobile'">
            <template v-if="step == 1">
                <DForm @submit="registerUsernameConfirmHandler" ref="step1ref">
                    <div class="mt-7 space-y-4">

                        <div class="input-wrapper new-reg-input-wrapper myr relative">
                            <PhoneInput2 @change="setDefaultCurrency" ref="phoneInput2" requiredField v-model="form.mobile"
                                inputClass="auth-input mobile-big staging k-input" selectClass="mobile-big"
                                :selected-currency="{ text: selectedCurrency }" :placeholder="['jaya11','khalti88','ime88','nex8v2'].includes(config.public.MERCHANT) || ('INR').includes(selectedCurrency) ? '1XXXXXXXXX' : '0XXXXXXXX'" />
                            <div class="_df_ErrMsg absolute !text-xs" v-if="phoneError">{{ phoneError }}</div>
                        </div>
                        <div v-if="showMobileOTP" class="relative">
                            <div class="input-wrapper new-reg-input-wrapper">
                                <input type="text" class="o-input o-number mobile-big otp-input k-input" v-model="form.tac"
                                    :placeholder="$t('please_enter_verification_code')" :maxlength="config.public.OTP_LENGTH" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput"/> 
                                    <button type="button" :disabled="!form[tab] || !canStart || requesting"
                                    :class="`${form['mobile']?.split('-')?.splice(1).join('').replace(/^0/, '') ? 'text-primary' : 'text-text-light'}`"
                                    @click="requestOTP" class="btn !pr-0 absolute right-4 top-[50%] translate-y-[-50%]">{{
                                        $t('send')
                                    }}
                                    <Spinner v-if="requesting" class="absolute top-[50%] translate-x-[-50%] left-[50%] translate-y-[-50%]" />
                                </button>
                            </div>
                            <!-- <div v-if="phoneError" class="absolute _df_ErrMsg">{{ phoneError }}</div> -->
                            <DError class="absolute !text-xs" v-model="form.tac" required />
                            <div class="text-right absolute right-0 text-xs px-1 flex-shrink-0" v-if="!canStart">{{ $t('expire_in', { timeLeft: otpTimeDisplay }) }}</div>
                        </div>
                        
                        <div class="input-wrapper new-reg-input-wrapper">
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
                                    class="relative pb-2 px-3 border border-line rounded-b-lg input-wrapper new-reg-input-wrapper"
                                    :style="{ height: isReferral ? 'auto' : '0', overflow: isReferral ? 'visible' : 'hidden' }">
                                    <i class="icon-referral pl-2 z-[1]"></i>
                                    <input v-model="form.ref" :disabled="refInput" class="o-input mt-2 mobile-big k-input"
                                        :class="isReferral ? '' : 'opacity-0'" :placeholder="$t('please_enter_code')" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-start">
                                <Checkbox v-model="toggleTnc" />
                                <div class="text-sm font-bold"
                                    v-html="$t('i_am_18_years_old_and_have_read_tnc', { link1: `${localePath('/terms-and-conditions')}`, link2: `${localePath('/privacy-policy')}` })" />
                            </div>
                            <DError v-model="hascheckTnc" required class="absolute !text-xs"/>

                        </div>

                        <div class="relative">
                            <button :disabled="step1buttonDisable" class="btn primary w-full new-reg-buttons">{{ $t('next') }}</button>
                            <Spinner v-if="loading"
                                class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                        </div>

                        <div class="flex justify-center gap-2 text-sm font-bold">
                            <div>{{ $t('already_have_an_account_question_mark') }}</div>
                            <NuxtLink :to="`${route.path}?login=1`">{{ $t('login') }}</NuxtLink>
                        </div>

                        <div v-if="loadingSocialSettings" class="skeleton w-full h-12"></div>
                        <div v-else-if="!authFeildsSetting.type && socialSetting.length && step == 1">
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
                                <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400 new-reg-social-btn" />
                            </div>
                        </div>
                        
                    </div>
                </DForm>
            </template>
            <template v-if="step == 2">
                <DForm @submit="step1Handler" novalidate>
                    <div class="mt-7 space-y-4">

                        <div v-if="!authFeildsSetting.hiddenFields.includes('password')">
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-security-password z-[1]">
                                    <span class="star-danger">*</span>
                                </i>
                                <PasswordInput v-model="form.pwd" :placeholder="$t('password')" tooltip
                                    selectClass="auth-input mobile-big k-input" />
                            </div>
                            <DError class="absolute !text-xs" v-model="form.pwd" required minlength="6" maxlength="16" />
                        </div>

                        <div v-if="!authFeildsSetting.hiddenFields.includes('password')">
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-security-password z-[1]">
                                    <span class="star-danger">*</span>
                                </i>
                                <PasswordInput v-model="form.c_pwd" :placeholder="$t('confirm_password')" tooltip
                                    selectClass="auth-input mobile-big k-input" />
                            </div>
                            <DError class="absolute !text-xs" v-model="form.c_pwd" required minlength="6" maxlength="16" :equalto="form.pwd" :messages="{ equalto: $t('passwords_do_not_match') }" />
                        </div>

                        <div class="relative">
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-user">
                                    <span class="star-danger">*</span>
                                </i>
                                <input v-model="form.fullname" @input="$filterNameInput" type="text" class="o-input mobile-big k-input" :placeholder="config.public.MERCHANT == 'goat77' ? $t('enter_your_fullname_ic_withdrawal') : $t('enter_your_fullname')" />
                            </div>
                            <DError class="absolute !text-xs" v-model="form.fullname" required />
                        </div>

                        <!-- <div v-if="tab == 'mobile'" class="input-wrapper new-reg-input-wrapper flex gap-3">
                            <div class="mobile-big o-input !w-fit k-input">
                                <i class="icon-security-mobile">
                                    <span class="star-danger">*</span>
                                </i>
                                <div class="pl-3">{{ `+${form.mobile.split('-')?.[0]}` }}</div>
                            </div>
                            <div class="mobile-big o-input k-input">
                                <div>{{ form.mobile.replace(`${form.mobile.split('-')?.[0]}-`, '') }}</div>
                            </div>
                        </div>
                        <div>
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-bank-detail z-[10]">
                                    <span class="star-danger">*</span>
                                </i>
                                <Select v-model="form.bank" :options="bankList"
                                    selectClass="auth-input !pl-10 mobile-big !py-2.5 k-input" />
                            </div>
                        </div>
                        <div>
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-bank-detail z-[1]">
                                    <span class="star-danger">*</span>
                                </i>
                                <input type="text" class="o-input mobile-big k-input" v-model="form.acc_number" @keydown="$filterAccNumberInput" :placeholder="$t('bank_account_number')" />
                            </div>
                            <DError v-model="form.acc_number" required :minlength="bankObj.min_account_number" :maxlength="bankObj.max_account_number" />
                        </div>
                        <div>
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-user z-[1]">
                                    <span class="star-danger">*</span>
                                </i>
                                <input type="text" class="o-input mobile-big k-input" v-model="form.acc_name" :placeholder="$t('account_holder_name')" @input="$filterNameInput" :disabled="bankAccVerified" />
                            </div>
                            <DError v-model="form.acc_name" required minlength="3" maxlength="128" />
                        </div>
                        <div v-if="showBankBranch">
                            <div class="input-wrapper new-reg-input-wrapper">
                                <i class="icon-bank-detail z-[1]">
                                    <span v-if="getBranchRequired == '1'" class="star-danger">*</span>
                                </i>
                                <input v-if="getBranchType == 'alphanumeric'" type="text" class="o-input mobile-big k-input" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :placeholder="bankBranchDisplay" />
                                <input v-if="getBranchType == 'alphabetic'" type="text" class="o-input mobile-big k-input" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :placeholder="bankBranchDisplay" />
                                <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" class="o-input mobile-big k-input" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :placeholder="bankBranchDisplay" />
                            </div>
                            <DError class="text-right" v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                        </div> -->
                        <div>
                            <div class="relative">
                                <button :disabled="step2buttonDisable" class="btn primary w-full new-reg-buttons">{{$t('register')}}</button>
                                <Spinner v-if="loading" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                            </div>
                        </div>
                    </div>
                </DForm>
            </template>
        </template>
        
        <SocialLoadingModal :open="requestUserStatus.requestingAuth" />
        <div class="rounded-[10px] overflow-hidden my-4 mx-auto">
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
                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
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
</template>

<script setup>
const { isMobile } = useDevice();
const dashboardStore = useDashboardStore();
const mainStore = useMainStore()
const userStore = useUserStore()
const localePath = useLocalePath()
const {locale,locales} = useI18n()
const switchLocalePath = useSwitchLocalePath()
const { $getCurrency, $api, $toast, $filterNumberInput } = useNuxtApp()
const config = useRuntimeConfig()
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'otp-request' })
const { t } = useI18n()
const step = ref(1)
const isReferral = ref(false)
const route = useRoute()
const router = useRouter()
const toggleTnc = ref(true)
const selectedCurrency = ref(mainStore.setDefaultCurrency ? mainStore.setDefaultCurrency : $getCurrency())
const loading = ref(false)
const bankList = ref([])
const acc_number_x = ref('')
const acc_number_x_value = ref('')
const step1ref = ref()
const phoneInput2 = ref(null)
const toggleRef = () => {
    isReferral.value = !isReferral.value
}
const hascheckTnc = computed(() => {
    return toggleTnc.value ? 'yes' : ''
})
const {
    socialSetting,
    authFeildsSetting,
    requestUserStatus,
    socialSettingSetup,
    loadingSocialSettings
} = useSocialAuth()
const settings = [
    { name: 'username', icon: 'user' },
    { name: 'email', icon: 'security-email' },
    { name: 'mobile', icon: 'security-mobile' }
]

const regSettings = inject('regSettings')
const tabs = regSettings.value.signup;
const tab = ref( mainStore.setDefaultTab ? mainStore.setDefaultTab : tabs?.[0]?.name || 'account')

const closeModal = (e) => {
    mainStore.loginModal = false
    mainStore.regModal = false
}


const defaultauthFeildsSetting = {
    type: '',
    token: '',
    disableFields: [],
    hiddenFields: []
}

const socials = ref([])
const changeTab = (t) => {
    form[tab.value] = '';
    tab.value = t
    form[t] = '';
    nextTick(() => {
        step1ref.value.clearErrors()
    })
}

const validatePasswords = (pwd, c_pwd) => {
    return pwd && c_pwd && pwd.length >= 6 && c_pwd.length >= 6 && pwd === c_pwd;
};

const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const step1buttonDisable = computed(() => {
    const { pwd, c_pwd, tac } = form;
    const isMobileTab = tab.value === 'mobile';
    if (loading.value) return true;

    if (isMobileTab) {
        if(['jw8'].includes(config.public.MERCHANT) && form.currency == 'INR') {
            if (!checkPhone()) return true;
        } else {
            if (!checkPhone()) return true;
            if (String(tac).length < config.public.OTP_LENGTH) return true;
        }

    } else {
        if (!form[tab.value]) return true;
        if (tab.value == 'email') {
            if (!validateEmail(form.email)) return true;
        }
        if(authFeildsSetting.hiddenFields.includes('password')) return false
        if (!validatePasswords(pwd, c_pwd)) return true;
    }

    return false;
})

const step2buttonDisable = computed(() => {
    const { pwd, c_pwd } = form;
    if (loading.value) return true;
    if(authFeildsSetting.hiddenFields.includes('password')) return false
    if (!validatePasswords(pwd, c_pwd)) return true;
    if (!form.fullname) return true
    // if (!form.acc_number || bankObj.value.min_account_number > form.acc_number.length || bankObj.value.max_account_number < form.acc_number.length) return true
    // if (!form.acc_name || form.acc_name.length < 3 || form.acc_name.length > 128) return true
    return false
})

const form = reactive({
    username: '',
    email: '',
    mobile: '',
    tac: '',
    pwd: '',
    currency: selectedCurrency.value,
    c_pwd: '',
    ref: '',
    bank: '',
    acc_name: '',
    acc_number: '',
    bank_bsb: '',
    fullname:''
})

const countryStore = useCountryStore()
const currencies = computed(() => {
    if (countryStore.ready) {
        if (config.public.MERCHANT == 'ufun') {
            let cList = countryStore.data.map(c => ({
                value: c.currency,
                text: c.currency,
                countryCode: c.abr.toLowerCase()
            }))
            return [cList[0]]
        } else {
            return countryStore.data.map(c => ({
                icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
                value: c.currency,
                text: c.currency,
                countryCode: c.abr.toLowerCase()
            }))
        }
    }
    return []
})

const phoneError = ref(null)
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
        }
        return false

    }
    catch (err) {
        return false
    }
}

const requesting = ref(false)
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

    const res = await $api('user/request-register-tac', param)
    requesting.value = false
    $toast(res.status, res.msg)

    if (res.status) {
        startTimer()
    }
}

const getbankList = async (c) => {
    const res = await $api('user/get-bank-list', {
        currency: c
    })

    let tmp = [
        {
            value: "",
            text: t("select_a_bank"),
        }
    ]

    for (let i = 0; i < res.data.data.length; i++) {
        var b = res.data.data[i];
        tmp.push({
            icon: '',
            value: b.id,
            text: b.bank_name,
            min_account_number: b.min_account_number,
            max_account_number: b.max_account_number,
            ...b
        })
    }

    bankList.value = tmp;
}

watch(() => form.mobile, () => {
    var mobileNumber = form.mobile.split('-')[1] || ''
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

const setDefaultMobile = (currency) => {
    let mobileNumber = form.mobile.split('-')[1] || ''
    const countryCode = countryStore.data.filter(i => i.currency == currency)?.[0]?.code
    form.mobile = `${countryCode}-${mobileNumber}`
}


const setDefaultCurrency = (mobile) => {
    let countryCode = mobile.split('-')[0] || ''
    const currency = countryStore.data.find(i => i.code == countryCode)?.currency || ''
    form.currency = currency
    const formCache = {
        username: form.username,
        password: form.pwd,
        confirm_password: form.c_pwd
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

    const cc = form.mobile.split('-')?.[0]
    const mn = form.mobile.split('-').slice(1).join('').replace(/^0/, '')

    if (tab.value == 'mobile') {
        form.username = `${cc}${mn}`
    }

    let param = {
        username: form.username || "",
        email: form.email || "",
        mobileno: mn || ""
    }
    const resCheck = await $api('register/check-username', param)
    if (!resCheck.status) {
        loading.value = false
        $toast(resCheck.status, resCheck.msg)
        return
    }
    
    if (tab.value == 'mobile') {
        if (['jw8'].includes(config.public.MERCHANT) && form.currency == 'INR') {
            step.value = 2;
            loading.value = false
            return
        }
        verifyPhone(e);
    } else {
        if(config.public.MERCHANT == 'aw8' && dashboardStore.data.currency == 'PHP') {
            verifyPhone(e);
        } else {
            step1Handler(e);
        }
    }
    
}

const verifyPhone = async (e) => {
    if (!e.isValid) return
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }

    const cc = form.mobile.split('-')?.[0]
    const mn = form.mobile.split('-').slice(1).join('').replace(/^0/, '')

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
    if(config.public.MERCHANT == 'aw8' && dashboardStore.data.currency == 'PHP') {
        step1Handler(e);
    } else {
        step.value = 2
    }
}


const step1Handler = async (e) => {
    if (!e.isValid) return
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    } else {
        phoneError.value = null
    }

    loading.value = true

    const cc = form.mobile.split('-')?.[0]
    const mn = form.mobile.split('-').slice(1).join('').replace(/^0/, '')

    if (tab.value == 'mobile') {
        form.username = `${cc}${mn}`
    }

    let param = {
        username: form.username || "",
        email: form.email || "",
        mobileno: mn || ""
    }

    param = {
        ...param,
        new_password: form.pwd,
        confirm_new_password: form.c_pwd,
        currency: form.currency,
        ...(form.ref ? { ref: form.ref } : {}),
        ...(tab.value === 'mobile' ? { is_mobile_signup: "1", mobile_tac: form.tac } : {}),
    }

    if (authFeildsSetting.type) {
        delete param.new_password
        delete param.confirm_new_password
        if (authFeildsSetting.type == 'google') {
            param.email = form.email
        }
    }

    if(form.fullname) {
        param.firstname = form.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "")
    }
    
    if(tab.value == 'mobile') {
        param.is_mobile_signup = "1"
    }
    
    const res = await $api('register/verify', param)
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    await getbankList(param.currency)

    selectedCurrency.value = param.currency;
    registerConfirmHandler(e);
}

const bankObj = computed(() => {
    return bankList.value.find(e => e.value == form.bank) || {}
})

const showMobileOTP = computed(()=>{
    if(form.currency == 'INR' && ['jw8'].includes(config.public.MERCHANT)) {
        return false
    } else {
        return true
    }
})

const showMobileOTPUsername = computed(()=>{
    if(form.currency == 'PHP' && config.public.MERCHANT == 'aw8' ) {
        return true
    } else if(form.currency == 'MYR' && config.public.MERCHANT == 'goat77' ) {
        return true
    } else {
        return false
    }
})

const bankAccVerified = computed(() => {
    return isVerifyBank.value && verify.value == 'verified';
})

const clearBankName = async() => {
    form.acc_number = '';
    form.acc_name = '';
    form.bank_bsb = '';
}

const isVerifyBank = ref(false);
watch(() => form.bank, (v) => {
    if (v) {
        var getBankData = bankList.value.find(i => i.value == v);
        if (getBankData && getBankData.verify && getBankData.verify == 1) {
            isVerifyBank.value = true;
        } else {
            isVerifyBank.value = false;
        }
    }
})

const registerConfirmHandler = async (e) => {
    if (!e.isValid) return

    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    } else {
        phoneError.value = null
    }

    const cc = form.mobile.split('-')?.[0]
    const mn = form.mobile.split('-').slice(1).join('').replace(/^0/, '')

    let param = {
        ...(tab.value == 'email' ? { email: form.email } : { mobileno: mn }),
        username: form.username,
        firstname: form.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        new_password: form.pwd,
        confirm_new_password: form.c_pwd,
        country_code: countryStore.data.filter(i => i.currency == form.currency)[0].code,
        country: countryStore.data.filter(i => i.currency == form.currency)[0].abr,
        currency: form.currency,
        ref: form.ref
    }

    if (form.bank) {
        param.bank_id = form.bank,
        param.account_name = form.acc_name.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        param.account_number = form.acc_number
    }

    if (form.bank_bsb) {
        param.bank_bsb = form.bank_bsb
    }

    if(tab.value == 'mobile') {
        param.is_mobile_signup = "1"
        param.setMobileVerify = "1"
        if (['jw8'].includes(config.public.MERCHANT) && form.currency == 'INR') {
            delete param.setMobileVerify
        }
    }

    // if (tab.value == 'username') {
    //     param.tacbypass = "1"
    //     param.mobile_tac = ""
    // }

    if (form.tac) {
        param.mobile_tac = form.tac
    }

    loading.value = true
    if(authFeildsSetting.type){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.auth_type = authFeildsSetting.type
        if (['google','line'].includes(authFeildsSetting.type) && !param.email) {
            param.email = form.email
        }
        if (['whatsapp','telegram','line'].includes(authFeildsSetting.type) && !param.mobileno) {
            param.country_code = selectedCurrency.value.code
            param.mobileno = form.mobile.replace('-', '').replace(selectedCurrency.value.code, '')
        }
    }
    const res = await $api('register/confirm', param)
    localStorage.removeItem('formCacheRegister')
    if (!res.status) {
        loading.value = false
        $toast(false, res.msg)
        return
    }

    let login = {
        username: res.data.username,
        password: form.pwd,
        mobile_check: config.public.AUTH_MOBILE_CHECK ? 1 : 0
    }
    let loginRes = {}
    
    if(authFeildsSetting.type){
        const loginParam = {
            "social_app": authFeildsSetting.type,
            "token": authFeildsSetting.token,
            "login": 1
        }
        loginRes = await userStore.login(loginParam,{authType:loginParam.social_app})
    }else{
        loginRes = await userStore.login(login)
    }

    if (!loginRes.status) {
        $toast(false, res.msg)
        return
    }

    loading.value = false
    mainStore.regModal = false;
    mainStore.successRegisterModal = true;
    mainStore.successRegisterData = {
        username: loginRes.data.username,
        password: form.pwd
    }
    localStorage.removeItem('_cd_register')

}

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch(() => form.bank, (v) => {
    clearBankName()
    if (v) {
        var getBankData = bankList.value.find(i => i.value == v);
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
        }
    }
})

watch(() => form.bank_bsb, () => {
    if (getBranchType.value == 'alphanumeric') {
        let inputChecking = form.bank_bsb.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
        form.bank_bsb = inputChecking;
    }

    if (getBranchType.value == 'alphabetic') {
        let inputChecking = form.bank_bsb.replace(/[^a-zA-Z]/g, '');
        form.bank_bsb = inputChecking;
    }
});

watch(acc_number_x, (newValue, oldValue) => {
    let nv = newValue
    let ov = oldValue
    let fv = nv

    if (/\s/g.test(nv)) {
        fv = nv.replace(/\s/g, '')
        return
    }

    if (ov.endsWith('-') && nv.length < ov.length) {
        fv = nv.substring(0, nv.length - 1)
        return
    }

    if (nv.length == 3 || nv.length == 6 || nv.length == 11) {
        fv = `${nv}-`
    }

    acc_number_x.value = fv
    form.acc_number = fv
    acc_number_x_value.value = fv.replaceAll('-', '')
})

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

onMounted(async() => {
    const res = await socialSettingSetup()
    if(res.status && res.authType) {
        if(['google', 'line'].includes(res.authType)) {
            // const apiData = res
            form.email =  res.email || ''
            // if(['jaya11'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV)) {
            //     let param = {
            //         email: form.email,
            //         google_name: apiData.name,
            //         google_token: apiData.token,
            //         social_login: apiData.authType
            //     }
            //     const res = await $api('register/confirm', param)
            //     if(res.status) {
                    
            //     }
            // }
        } else if (['telegram', 'whatsapp'].includes(res.authType)) {
            const [code, number] = res.mobileno.split('-')
            form.mobile = code
            phoneInput2.value.insertNumber(number)
        }
    }
})


const refInput = ref(false)
onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.ref = aff
        window.localStorage.setItem("aff", aff)
        refInput.value = true
        isReferral.value = true
    }
})

onMounted(() => {
  const saved = localStorage.getItem('formCacheRegister')
  if (saved) {
    const cache = JSON.parse(saved)
    form.username = cache.username || ''
    form.pwd = cache.password || ''
    form.c_pwd = cache.confirm_password || ''
  }
})

</script>