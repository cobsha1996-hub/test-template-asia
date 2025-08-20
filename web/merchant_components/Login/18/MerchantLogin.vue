<template>
    <div>
        <div v-if="authPage">
            <div class="reg-log-modal page md:w-[530px] md:m-auto px-3.5 pt-[35px] pb-8">
                <div v-if="!mainStore.isForgot && !mainStore.isLangModal" class="flex absolute w-full left-0 top-5 px-3.5 justify-between">
                    <button v-if="loginStep != 1" @click="loginStep = 1; form.mobile = ''" type="button">
                        <i class="icon-back md:text-xl grid"></i>
                    </button>
                    <button v-if="loginStep != 1" @click="closeLoginModal">
                        <i class="icon-close md:text-xl icon-c-grey grid"></i>
                    </button>
                </div>
                <template v-if="!mainStore.isForgot && !mainStore.isLangModal">
                    <div class="signin-page-auth auth-logo-set mx-auto relative mt-6">
                        <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                        <div v-else class="auth-logo"></div>
                    </div>
                    <div class="text-center pt-9 pb-11">
                        <p v-if="['siam345', 'siam369'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)" class="font-semibold max-w-[225px] mx-auto pb-3">{{ $t('welcome_merchant_bet_hub', {merchant: config.public.TITLE})}}</p>
                        <p class="text-xs">{{ $t('direct_website_desc') }}</p>
                    </div>
                </template>
                <template v-if="mainStore.isLangModal">
                    <button class="absolute top-5 z-[10] right-5" @click="mainStore.isLangModal = false">
                        <i class="icon-close md:text-xl icon-c-grey"></i>
                    </button>
                </template>
                <div class="auth_modal_bg">
                    <div v-if="loginStep == 1 && !mainStore.isLangModal" class="auth_modal-btn-bg relative rounded-[5px] p-1.5 grid grid-cols-2 mb-9">
                        <NuxtLink :to="localePath('/login')" class="auth-modal-btn inline-block w-full text-center p-2 rounded-[5px]">
                            <div class="auth-modal-text text-sm">{{ $t('login') }}</div>
                        </NuxtLink>
                        <NuxtLink :to="localePath('/register')" class="auth-modal-btn inline-block w-full text-center p-2 rounded-[5px]">
                            <div class="relative inline-block">
                                <div class="auth-modal-text text-sm">{{ $t('sign_up') }}</div>
                                <div class="auth-option-btn-text !font-medium overflow-hidden slash-anima wavy-anima absolute -top-2 -right-[100%] text-[10px]">
                                    <span v-for="(l, i) in waveText" :style="`--i: ${i}; --b: ${waveText.length};`" :data-letter="l" :key="i">{{ l == ' ' ? '&nbsp' : l }}</span>
                                </div>
                            </div>
                        </NuxtLink>
                    </div>
                    <div id="loginPage"></div>
                </div>
            </div>
            <p v-if="!mainStore.isLangModal" class="text-sm fixed bottom-5 left-1/2 -translate-x-1/2">{{ $t('standard_genuine_website') }}</p>
        </div>
        <div v-else id="loginModal"></div>
        <ClientOnly>
            <Teleport :to="authPage ? '#loginPage' : '#loginModal'">
                <div class="relative">
                    <template v-if="mainStore.isForgot">
                        <button :class="authPage ? '-top-5' : 'top-0'" class="absolute z-[10] right-0" @click="closeModal">
                            <i class="icon-close md:text-xl icon-c-grey"></i>
                        </button>
                        <div v-if="step == 1 || step == 3" class="text-center text-xl font-semibold pb-7">{{ step == 1 ? t('forgot_pin') : step == 3 ? $t('reset_pin') : '' }}</div>
                    </template>
                    <template v-if="!mainStore.isForgot">
                        <template v-if="loginStep == 1">
                            <template v-if="!mainStore.isLangModal">
                                <div v-if="!authPage" class="auth_modal-btn-bg relative rounded-[5px] p-1.5 grid grid-cols-2 mt-11" :class="`${hasMobile && hasUsername ? 'mb-3' : 'mb-9'}`">
                                    <button @click="mainStore.loginModal = true" type="button" class="auth-modal-btn p-2" :class="`${mainStore.loginModal ? 'rounded-[5px] font-bold active' : ''}`">
                                        <div class="auth-modal-text text-sm">{{ $t('login') }}</div>
                                    </button>
                                    <button @click="mainStore.regModal = true" type="button" class="auth-modal-btn p-2" :class="`${mainStore.regModal ? 'rounded-[5px] font-bold active' : ''}`">
                                        <div class="relative inline-block">
                                            <div class="auth-modal-text text-sm">{{ $t('sign_up') }}</div>
                                            <div class="auth-option-btn-text !font-medium overflow-hidden slash-anima wavy-anima absolute -top-2 -right-[100%] text-[10px] whitespace-nowrap" :class="`${mainStore.regModal ? 'active' : ''}`">
                                                <span v-for="(l, i) in waveText" :style="`--i: ${i}; --b: ${waveText.length};`" :data-letter="l" :key="i">{{ l == ' ' ? '&nbsp' : l }}</span>
                                            </div>
                                        </div>
                                    </button>
                                </div>
                                <DForm @submit="loginHandler" novalidate ref="loginForm">
                                    <button v-if="hasMobile && hasUsername" @click="toggleMethod" type="button" class="toggle-method-btn">    
                                        <i v-if="selectedMethod == 'mobile'" class="icon-profile toggle-method-btn-icon"></i>
                                        <div v-if="selectedMethod == 'mobile'" class="toggle-method-btn-text">{{$t('login_with_username')}}</div>
                                        <i v-if="selectedMethod == 'username'" class="icon-security-mobile toggle-method-btn-icon"></i>
                                        <div v-if="selectedMethod == 'username'" class="toggle-method-btn-text">{{$t('login_with_phone_number')}}</div>
                                        <i class="icon-next toggle-method-btn-arrow"></i>
                                    </button>
                                    <template v-if="selectedMethod == 'mobile'">
                                        <p class="pb-2">{{ $t('phone_number') }}</p>
                                        <div class="new-reg-input-wrapper phone-input-wrapper">
                                            <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                                <Icon iconClass="icon-security-mobile text-xl z-[1]"></Icon>
                                                <span class="star-danger">*</span>
                                            </div>
                                            <i v-else class="icon-security-mobile text-xl z-[1]"><span class="star-danger">*</span></i>
                                            <input type="tel" inputmode="numeric" pattern="[0-9]*" name="phone" v-model="form.mobile" placeholder="09xxxxxxx" :minlength="dialMinLength" :maxlength="dialMaxLength" @keydown="$filterNumberInput" @paste="e => e.preventDefault()" class="o-input k-input mobile-big" />
                                        </div>
                                        <DError v-if="!phoneError" class="absolute !text-xs" v-model="form.mobile" required />
                                        <div v-else class="absolute !text-xs _df_ErrMsg">{{ phoneError }}</div>
                                    </template>
                                    <template v-if="selectedMethod == 'username'">
                                        <p class="pb-2">{{ $t('username') }}</p>
                                        <div class="new-reg-input-wrapper phone-input-wrapper">
                                            <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                                <Icon iconClass="icon-profile text-xl z-[1]"></Icon>
                                                <span class="star-danger">*</span>
                                            </div>
                                            <i v-else class="icon-profile text-xl z-[1]"><span class="star-danger">*</span></i>
                                            <input type="text" inputmode="text" name="username" v-model="form.username" class="o-input k-input mobile-big" :placeholder="$t('enter_your_username')" autocapitalize="off"/>
                                        </div>
                                        <DError class="absolute !text-xs" v-model="form.username" required />
                                    </template>
                                    <div class="relative mt-5">
                                        <button :disabled="nextDisabled" type="submit" class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase"><Icon class="icon-circle-next text-xl"></Icon>{{ $t('next') }}</button>
                                        <Spinner v-if="loading" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                    </div>
                                </DForm>
                                <div @click="mainStore.isLangModal = true" class="inline-flex cursor-pointer items-center gap-2.5 pt-5">
                                    <img class="w-[25px] rounded-full" :src="`${config.public.COMMON_BUCKET}flags/${selectedCountryCode?.code.split('-')[0]}.png`" alt="selectedCountryCode" />
                                    <p class="text-sm">{{ selectedCountryCode?.name }}</p>
                                    <Icon :iconClass="`${[1].includes(config.public?.TMPL_TYPE) ? 'icon-down' : 'icon-dropdown'}`"></Icon>
                                </div>
                            </template>
                            <template v-else>
                                <div class="languages-auth-modal mx-4 md:mx-16 mb-0 md:mb-5">
                                    <p class="text-center text-xl font-semibold pb-10">{{ $t('languages') }}</p>
                                    <div v-if="dashboardStore.ready" v-for="(languages, countryCode) in countryLanguages" :key="countryCode" class="border border-line rounded-md">
                                        <div @click="changeLang(lang)" v-for="lang in languages" :key="lang.code" class="flex items-center gap-1 p-3 justify-between border-b border-b-line last:border-b-0 cursor-pointer">
                                            <div class="flex items-center gap-4">
                                                <img class="w-[30px]" :src="`${config.public.COMMON_BUCKET}flags/${lang.countryCode}.png`" :alt="$t(`country_${countryCode}`)">
                                                <p>{{ lang.name }}</p>
                                            </div>
                                            <div class="languages-check grid place-content-center w-[20px] h-[20px] rounded-full border border-line" :class="{ 'active': lang.code == locale }"><i v-if="lang.code == locale" class="icon-tick text-[10px]"></i></div>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </template>
                        <template v-if="loginStep == 2">
                            <div v-if="!authPage" class="relative text-center mb-8">
                                <button @click="loginStep = 1; form.mobile = ''; form.username = ''; form.pin = ''" class="absolute top-1.5 z-[10] left-0" type="button"><i class="icon-back md:text-xl grid"></i></button>
                                <p class="text-xl text-center font-bold">{{ $t('login') }}</p>
                                <div v-if="selectedMethod == 'mobile'" class="text-2xl font-semibold pt-3">{{ form.mobile }}</div>
                                <div v-if="selectedMethod == 'username'" class="text-2xl font-semibold pt-3">{{ form.username }}</div>
                            </div>
                            <DForm @submit="loginVerifyHandler" novalidate ref="loginForm">
                                <div v-if="authPage" class="mb-5">
                                    <template v-if="selectedMethod == 'mobile'">
                                        <p class="pb-2">{{ $t('phone_number') }}</p>
                                        <div class="new-reg-input-wrapper phone-input-wrapper">
                                            <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                                <Icon iconClass="icon-security-mobile text-xl z-[1]"></Icon>
                                                <span class="star-danger">*</span>
                                            </div>
                                            <i v-else class="icon-security-mobile text-xl z-[1]"><span class="star-danger">*</span></i>
                                            <input type="tel" inputmode="numeric" pattern="[0-9]*" name="phone" disabled v-model="form.mobile" placeholder="09xxxxxxx" :minlength="dialMinLength" :maxlength="dialMaxLength" @keydown="$filterNumberInput" @paste="e => e.preventDefault()" class="o-input k-input mobile-big" />
                                        </div>
                                    </template>
                                    <template v-if="selectedMethod == 'username'">
                                        <p class="pb-2">{{ $t('username') }}</p>
                                        <div class="new-reg-input-wrapper phone-input-wrapper">
                                            <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                                <Icon iconClass="icon-profile text-xl z-[1]"></Icon>
                                                <span class="star-danger">*</span>
                                            </div>
                                            <i v-else class="icon-profile text-xl z-[1]"><span class="star-danger">*</span></i>
                                            <input type="text" inputmode="text" name="username" v-model="form.username" class="o-input k-input mobile-big" :placeholder="$t('enter_your_username')" autocapitalize="off"/>
                                        </div>
                                        <DError class="absolute !text-xs" v-model="form.username" required />
                                    </template>
                                </div>
                                <div>
                                    <p class="pb-3">{{ config.public.ENV == 'production' && ([1].includes(config.public?.TMPL_TYPE) || ['siam345', 'siam369'].includes(config.public.MERCHANT)) ? $t('enter_your_login_pin_2') : $t('enter_your_login_pin') }}</p>
                                    <div class="input-pin-wrapper new-reg-pin-wrapper">
                                        <PinInput2 ref="pinRef" :length="6" v-model="form.pin"></PinInput2>
                                    </div>
                                    <DError class="absolute !text-xs" v-model="form.pin" required />
                                </div>
                                <div class="relative mt-5">
                                    <button :disabled="loginDisabled" class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                        <Icon iconClass="icon-login text-xl"></Icon> {{ $t('login') }}
                                    </button>
                                    <Spinner v-if="loading" class="absolute !text-xs top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                                </div>
                            </DForm>
                            <div class="text-center pt-4">
                                <button @click="gotoForgot" type="button" class="text-xs">{{ config.public.ENV == 'production' && ([1].includes(config.public?.TMPL_TYPE) || ['siam345', 'siam369'].includes(config.public.MERCHANT)) ? $t('forgot_password') : $t('forgot_pin')}}</button>
                            </div>
                        </template>
                        <template v-if="loginStep == 3">
                            <div v-if="!authPage" class="relative text-center mb-8">
                                <button @click="loginStep = 1; form.mobile = ''; form.username = ''" class="absolute top-1.5 z-[10] left-0" type="button"><i class="icon-back md:text-xl grid"></i></button>
                                <p class="text-xl text-center font-bold">{{ $t('forgot_pin') }}</p>
                                <div v-if="selectedMethod == 'mobile'" class="text-2xl font-semibold pt-3">{{ form.mobile }}</div>
                                <div v-if="selectedMethod == 'username'" class="text-2xl font-semibold pt-3">{{ form.username }}</div>
                                <p class="text-xs text-text-light">{{ $t('enter_otp_sent_to_your_phone') }}</p>
                            </div>
                            <DForm @submit="verifyNexRequestOTP" novalidate ref="forgotForm">
                                <div class="input-forgot-pin-wrapper new-reg-pin-wrapper relative mt-6">
                                    <PinInput2 ref="pinRef" :length="config.public.OTP_LENGTH" v-model="form.nex_otp"></PinInput2>
                                </div>
                                <div class="mt-12 relative">
                                    <button :disabled="forgotNexReqStep2button" type="submit" class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                        <Icon iconClass="icon-verify text-xl"></Icon>{{ $t('next') }}
                                    </button>
                                    <Spinner v-if="loading" class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                </div>
                                <div class="text-center">
                                    <button type="button" class="text-primary mt-5" :class="{ 'opacity-80': !canStart }" :disabled="!canStart" @click="requestNexOTPAgain">{{ $t("resend_code_n", { n: `${!canStart ? otpTimeDisplay : 0}s` }) }}
                                    </button>
                                </div>
                            </DForm>
                        </template>
                    </template>
                    <template v-else>
                        <template v-if="step == 1">
                            <DForm @submit="requestForgotOTP" novalidate ref="forgotForm">
                                <button v-if="hasMobile && hasUsername" @click="toggleMethod" type="button" class="toggle-method-btn">    
                                    <i v-if="selectedMethod == 'mobile'" class="icon-profile toggle-method-btn-icon"></i>
                                    <div v-if="selectedMethod == 'mobile'" class="toggle-method-btn-text">{{$t('login_with_username')}}</div>
                                    <i v-if="selectedMethod == 'username'" class="icon-security-mobile toggle-method-btn-icon"></i>
                                    <div v-if="selectedMethod == 'username'" class="toggle-method-btn-text">{{$t('login_with_phone_number')}}</div>
                                    <i class="icon-next toggle-method-btn-arrow"></i>
                                </button>
                                <template v-if="selectedMethod == 'mobile'">
                                    <p class="pb-2">{{ $t('phone_number') }}</p>
                                    <div class="new-reg-input-wrapper phone-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-security-mobile text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-security-mobile text-xl z-[1]"><span
                                                class="star-danger">*</span></i>
                                        <input type="tel" inputmode="numeric" pattern="[0-9]*" name="phone"
                                            v-model="form.mobile" placeholder="09xxxxxxx" :minlength="dialMinLength"
                                            :maxlength="dialMaxLength" @keydown="$filterNumberInput"
                                            @paste="e => e.preventDefault()" class="o-input k-input mobile-big" />
                                    </div>
                                    <DError v-if="!phoneError" class="absolute !text-xs" v-model="form.mobile" required />
                                    <div v-else class="absolute !text-xs _df_ErrMsg">{{ phoneError }}</div>
                                </template>

                                <template v-if="selectedMethod == 'username'">
                                    <p class="pb-2">{{ $t('username') }}</p>
                                    <div class="new-reg-input-wrapper phone-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-profile text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-profile text-xl z-[1]"><span class="star-danger">*</span></i>
                                        <input type="text" inputmode="text" name="username" v-model="form.username" class="o-input k-input mobile-big" :placeholder="$t('enter_your_username')" autocapitalize="off"/>
                                    </div>
                                    <DError class="absolute !text-xs" v-model="form.username" required />
                                </template>

                                <button :disabled="nextDisabled" type="submit"
                                    class="new-reg-buttons btn !font-bold mt-5 !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                    <Icon iconClass="icon-circle-next text-xl"></Icon>
                                    {{ $t('next') }}
                                </button>
                            </DForm>
                            <div class="flex justify-center gap-1 text-xs pt-5">{{ $t('or_return_to') }} <button
                                    @click="goLogin" type="button" class="text-primary !underline return-login-btn">{{
                                        $t('login')
                                    }}</button></div>
                        </template>
                        <template v-if="authPage">
                            <Modal :show="step == 2" :maxWidth="450" wrapperClass="signin-modal !items-center !p-4"
                                containerClass="!py-14">
                                <button class="absolute top-5 z-[10] right-5" @click="gotoForgot">
                                    <i class="icon-close md:text-xl icon-c-grey"></i>
                                </button>
                                <div class="text-center">
                                    <p class="font-semibold pb-6">{{ $t('forgot_pin') }}</p>
                                    <p class="text-[10px]">{{ $t('forgot_pin_desc') }}</p>
                                    <div v-if="selectedMethod == 'mobile'" class="forgot-otp-sent-text font-semibold pt-4">+{{ dialCountryCode }} {{
                                        maskPhoneNumber }}</div>
                                    <div v-if="selectedMethod == 'username'" class="forgot-otp-sent-text font-semibold pt-4">{{ form.username }}</div>
                                    <DForm @submit="verifyForgotOTP" novalidate ref="forgotForm">
                                        <div class="input-forgot-pin-wrapper new-reg-pin-wrapper relative mt-6">
                                            <PinInput2 ref="pinRef" :length="config.public.OTP_LENGTH"
                                                v-model="form.otp"></PinInput2>
                                        </div>
                                        <div class="mt-12 relative">
                                            <button :disabled="forgotStep2button" type="submit"
                                                class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                                <Icon iconClass="icon-verify text-xl"></Icon>{{ $t('verify') }}
                                            </button>
                                            <Spinner v-if="loading"
                                                class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                        </div>
                                    </DForm>
                                    <div class="text-[10px] pt-5">
                                        <div class="">{{ $t('having_any_issue_question_mark') }}&nbsp; <NuxtLink
                                                target="_blank" :to="localePath('/contact-us')" type="button"
                                                class="text-primary">{{ $t('contact_customer_support') }} </NuxtLink>
                                        </div>
                                        <div class="relative mt-4">{{ $t("didnt_receive_the_pin_number") }}</div>
                                        <button type="button" class="text-primary pt-0.5"
                                            :class="{ 'opacity-80': !canStart }" :disabled="!canStart"
                                            @click="requestForgotOTPAgain">{{ $t("resend_code_n", {
                                                n: `${!canStart ?
                                                    otpTimeDisplay : 0}s`
                                            }) }}</button>
                                    </div>
                                </div>
                            </Modal>
                        </template>
                        <template v-else>
                            <template v-if="step == 2">
                                <div class="text-center">
                                    <p class="font-semibold text-xl pb-4">{{ $t('forgot_pin') }}</p>
                                    <p class="text-xs">{{ $t('forgot_pin_desc') }}</p>
                                    <div v-if="selectedMethod == 'mobile'" class="forgot-otp-sent-text font-semibold pt-4">+{{ dialCountryCode }} {{
                                        maskPhoneNumber }}</div>
                                    <div v-if="selectedMethod == 'username'" class="forgot-otp-sent-text font-semibold pt-4">{{ form.username }}</div>
                                </div>
                                <div class="pt-8">
                                    <DForm @submit="verifyForgotOTP" novalidate ref="forgotForm">
                                        <p class="pb-4">{{ $t('fill_in_otp') }}</p>
                                        <div class="input-otp-wrapper new-reg-pin-wrapper">
                                            <PinInput2 ref="pinRef" :length="config.public.OTP_LENGTH"
                                                v-model="form.otp"></PinInput2>
                                        </div>
                                        <div class="relative mt-5">
                                            <button :disabled="forgotStep2button" type="submit"
                                                class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                                <Icon iconClass="icon-verify text-xl"></Icon>{{ $t('verify') }}
                                            </button>
                                            <Spinner v-if="loading"
                                                class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                        </div>
                                        <button type="button" @click="canStart ? requestForgotOTPAgain() : ''"
                                            :disabled="!canStart"
                                            class="new-reg-timer-btn btn mt-4 !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm !font-bold">
                                            <Icon
                                                :iconClass="`text-xl ${[1].includes(config.public?.TMPL_TYPE) ? 'icon-countdown' : 'icon-timer'}`">
                                            </Icon> {{ !canStart ? otpTimeDisplay :
                                                $t('request_otp_again') }}
                                        </button>
                                    </DForm>
                                </div>
                                <div class="text-center text-sm pt-5">
                                    <div class="">{{ $t('having_any_issue_question_mark') }}&nbsp; <NuxtLink
                                            target="_blank" :to="localePath('/contact-us')" type="button"
                                            class="text-primary conntact-support-btn">{{ $t('contact_customer_support')
                                            }} </NuxtLink>
                                    </div>
                                </div>
                            </template>
                        </template>
                        <template v-if="step == 3">
                            <DForm @submit="confirmPassword" novalidate ref="forgotForm">
                                <div class="relative mb-5">
                                    <p class="pb-2">{{ $t('new_no_pin') }}</p>
                                    <div class="new-reg-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-security-password text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-security-password text-xl z-[1]"><span
                                                class="star-danger">*</span></i>
                                        <PasswordInput v-model="form.pin" inputmode="numeric"
                                            @keydown="$filterAmountInput" :maxLengths="6"
                                            :placeholder="$t('enter_new_no_pin')"
                                            selectClass="auth-input mobile-big k-input" />
                                    </div>
                                    <DError class="absolute !mt-0" v-model="form.pin" required />
                                </div>
                                <div class="relative">
                                    <p class="pb-2">{{ $t('confirm_new_no_pin') }}</p>
                                    <div class="new-reg-input-wrapper">
                                        <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                            <Icon iconClass="icon-security-password text-xl z-[1]"></Icon>
                                            <span class="star-danger">*</span>
                                        </div>
                                        <i v-else class="icon-security-password text-xl z-[1]"><span
                                                class="star-danger">*</span></i>
                                        <PasswordInput v-model="form.c_pin" inputmode="numeric"
                                            @keydown="$filterAmountInput" :maxLengths="6"
                                            :placeholder="$t('confirm_new_no_pin')"
                                            selectClass="auth-input mobile-big k-input" />
                                    </div>
                                    <DError class="absolute !mt-0" v-model="form.c_pin" required :equalto="form.pin" />
                                </div>
                                <div class="relative mt-5">
                                    <button :disabled="forgotStep3button"
                                        class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !py-3.5 rounded-md w-full text-sm uppercase">
                                        <Icon iconClass="icon-verify text-xl"></Icon>{{ $t('submit') }}
                                    </button>
                                    <Spinner v-if="loading"
                                        class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-10" />
                                </div>
                            </DForm>
                        </template>
                        <Modal :show="step == 4" :maxWidth="550" wrapperClass="signin-modal !items-center !p-4"
                            containerClass="!py-14">
                            <button class="absolute top-5 z-[10] right-5" @click="closeModal">
                                <i class="icon-close md:text-xl icon-c-grey"></i>
                            </button>
                            <div class="text-center pin-success">
                                <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-tick w-[60px] mx-auto mb-10">
                                </Icon>
                                <img v-else class="w-[60px] mx-auto mb-10" :src="$pub('/img/stickers/success.svg')"
                                    alt="success" />
                                <div class="font-semibold text-sm pb-3">{{ $t('pin_changed_successfully') }}</div>
                                <div class="text-xs">{{ $t('your_pin_changed_successfully') }}</div>
                                <div class="flex justify-center items-center pt-8">
                                    <button type="button" @click="goLogin"
                                        class="new-reg-buttons btn !font-bold !flex gap-3 justify-center items-center !px-6 !py-3.5 rounded-md text-sm uppercase">
                                        <Icon iconClass="icon-login text-xl"></Icon> {{ $t('login_now') }}
                                    </button>
                                </div>
                            </div>
                        </Modal>
                    </template>
                </div>
            </Teleport>
        </ClientOnly>
    </div>
</template>

<script setup>

const dashboardStore = useDashboardStore()
const localePath = useLocalePath()
const route = useRoute()
const mainStore = useMainStore()
const { t, locale, locales } = useI18n()
const router = useRouter()
const switchLocalePath = useSwitchLocalePath()
const config = useRuntimeConfig()
const userStore = useUserStore()
const step = ref(1)
const { canStart, otpTimeDisplay, startTimer, clearTimer } = useRefreshTimer({ seconds: 120, storageKey: 'otp-request' })
const { $getCurrency, $toast, $api } = useNuxtApp()
const loading = ref(false)
const selectedCurrency = ref($getCurrency())
const loginForm = ref()
const forgotForm = ref()
const loginStep = ref(1)
const pinRef = ref()

const authPage = computed(() => {
    if (route.path) {
        return route.path == localePath('/login')
    }
})

const hasMobile = ref(false);
const hasUsername = ref(false);
const selectedMethod = ref('')
const getDashboard = computed(() => {
    if (dashboardStore.ready && dashboardStore.data) {
        return true;
    }
    return false
})

watch(() => getDashboard.value, (isTrue) => {
    if (isTrue) {
        if (dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.settings && dashboardStore.data.access_settings.settings.login) {
            var getMobile = dashboardStore.data.access_settings.settings.login.find(obj => obj.name == 'mobileno_login')
            if (getMobile && getMobile.value == '1') {
                hasMobile.value = true;
            }

            var getUsername = dashboardStore.data.access_settings.settings.login.find(obj => obj.name == 'username_login')
            if (getUsername && getUsername.value == '1') {
                hasUsername.value = true;
            }

            if (hasMobile.value) {
                selectedMethod.value = 'mobile';
            } else if (hasUsername.value) {
                selectedMethod.value = 'username';
            } else {
                selectedMethod.value = 'mobile';
            }
        }
    }
}, {
    immediate: true
})

const toggleMethod = () => {
    if (selectedMethod.value == 'mobile') {
        selectedMethod.value = 'username';
    } else if (selectedMethod.value == 'username') {
        selectedMethod.value = 'mobile';
    }
}

const countryLanguages = computed(() => {
    if (dashboardStore.ready) {
        let items = {}
        Object.keys(dashboardStore.data.user_language).forEach((i) => {
            Object.keys(dashboardStore.data.user_language[i]).forEach((j) => {
                let list = Object.keys(dashboardStore.data.user_language[i][j]).map(k => k)
                items[j.toLowerCase()] = list.map(l => ({
                    code: `${l}-${j.toLowerCase()}`,
                    countryCode: l.toLowerCase(),
                    name: dashboardStore.data.user_language[i][j][l]
                }))
            })
        })
        return items
    }
})

const selectedCountryCode = computed(() => {
    return locales.value.find(l => l.code == locale.value)
})

const changeLang = async (lang) => {
    await router.replace(switchLocalePath(lang.code))
    mainStore.isLangModal = false
}

const form = reactive({
    mobile: '',
    username: '',
    otp: '',
    pin: '',
    c_pin: '',
    currency: selectedCurrency.value,
    nex_otp: ''
})

watch(() => form.mobile, (newVal) => {
    if (newVal && !newVal.startsWith('0')) {
        form.mobile = '0' + newVal
    }
})

watch(() => form.username, (newVal) => {
    if (/\s/g.test(newVal)) {
        form.username = form.username.replace(/\s/g, '')
    }
})

const mobileNumber = computed(() => {
    return form.mobile.startsWith('0') ? form.mobile.substring(1) : form.mobile
})

const maskPhoneNumber = computed(() => {
    const visibleDigits = 4;
    const maskedSectionLength = mobileNumber.value.length - visibleDigits;
    const maskedSection = '*'.repeat(maskedSectionLength);
    const visibleSection = mobileNumber.value.slice(-visibleDigits);
    return maskedSection + visibleSection;
})

const phoneError = ref(null)
const countryStore = useCountryStore()
const checkPhone = () => {
    try {
        let lengthError = false
        const number = form.mobile

        const country = countryStore.data.find(c => c.currency == selectedCurrency.value)

        if (country && number) {
            const minLength = parseInt(country.mobileno_length_min) || 5
            const maxLength = parseInt(country.mobileno_length_max) || 13
            if (number.length < minLength || number.length > maxLength) {
                lengthError = true
            }
        }
        if (number && !lengthError) {
            return true
        } else {
            return false
        }
    }
    catch (err) {
        return false
    }
}

const dialMinLength = ref(5)
const dialMaxLength = ref(13)
const dialCountryCode = ref('')

const setDialLength = () => {
    const country = countryStore.data.find(c => c.currency == selectedCurrency.value)
    if (country) {
        dialMinLength.value = parseInt(country.mobileno_length_min) || 5
        dialMaxLength.value = parseInt(country.mobileno_length_max) || 10
        dialCountryCode.value = country.code
    }
}

const loginDisabled = computed(() => {
    if (loading.value) {
        return true
    }
    else if (form.pin.length >= 6) {
        return false
    }
    else if (form.pin.length < 6) {
        return true
    }
    else {
        return false
    }
})

const forgotStep2button = computed(() => {
    if (loading.value) return true
    if (!form.otp || form.otp.length != config.public.OTP_LENGTH) return true
    return false
})

const forgotNexReqStep2button = computed(() => {
    if (loading.value) return true
    if (!form.nex_otp || form.nex_otp.length != config.public.OTP_LENGTH) return true
    return false
})

const forgotStep3button = computed(() => {
    if (loading.value) return true
    if (!form.pin || form.pin.length < 6) return true
    if (!form.c_pin || form.c_pin.length < 6) return true
    if (form.pin != form.c_pin) return true
    return false
})

const loginHandler = async (e) => {
    if (!e.isValid) return;
    if(selectedMethod.value == 'mobile') {
        const isPhoneValid = checkPhone();
        if (!isPhoneValid) {
            phoneError.value = t('error_validphone');
            return;
        } else {
            phoneError.value = null;
        }     
    
        if (dashboardStore.ready && dashboardStore.data?.required_forget_password) {
            if ((mainStore.wrongAccount).includes(mobileNumber.value)) {
                await requestNexRequestOTP()
            } else {
                try {
                    const res = await $api('firstlogin/is-first-time-login', {
                        username: `${dialCountryCode.value}${mobileNumber.value}`
                    });
                    if (res?.status && res.data.required_forget_password == 1) {
                        gotoForgot()
                    } else {
                        loginStep.value = 2;
                        nextTick(() => {
                            pinRef.value.focusStart()
                        })
                    }
                } catch (err) {
                    console.error('is-first-time-login error', err);
                }
            }
        } else {
            if ((mainStore.wrongAccount).includes(mobileNumber.value)) {
                await requestNexRequestOTP()
            } else {
                loginStep.value = 2;
                nextTick(() => {
                    pinRef.value.focusStart()
                })
            }
        }
    }
    if (selectedMethod.value == 'username') {

        if (dashboardStore.ready && dashboardStore.data?.required_forget_password) {
            try {
                const res = await $api('firstlogin/is-first-time-login', {
                    username: form.username,
                    type: 'username'
                });
                if (res?.status && res.data.required_forget_password == 1) {
                    gotoForgot()
                } else {
                    loginStep.value = 2;
                    nextTick(() => {
                        pinRef.value.focusStart()
                    })
                }
            } catch (err) {
                console.error('is-first-time-login error', err);
            }
        } else {
            loginStep.value = 2;
            nextTick(() => {
                pinRef.value.focusStart()
            })
        }
    }
};

watch(() => form.pin, async (val) => {
    if (val.length === 6 && loginForm.value) {
        await loginVerifyHandler()
    }
})

const loginVerifyHandler = async () => {
    if (form.pin.length < 6) return
    loading.value = true

    let param = {
        password: form.pin,
    }
    if (selectedMethod.value == 'mobile') {
        param.username = `${dialCountryCode.value}${mobileNumber.value}`
        param.mobile_check = 1
    }
    if (selectedMethod.value == 'username') {
        param.username = form.username
        param.mobile_check = 0
    }

    const res = await userStore.login(param)
    loading.value = false
    $toast(res.status, res.msg)
    if (res.status) {
        if (selectedMethod.value == 'mobile') {
            window.localStorage.setItem("mobileno", mobileNumber.value);
        }
        mainStore.loginModal = false
        mainStore.wrongAccount = []
        mainStore.wrongAccountStatus = 0
        mainStore.wrongAccountValue = { mobile: '', otp: '' }
        nextTick(() => {
            navigateTo({
                path: localePath('/'),
                replace: true
            }).then(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
            })
        })
    }
    else {
        form.pin = ''
        nextTick(() => {
            pinRef.value.clear()
            pinRef.value.focusStart()
            nextTick(() => {
                loginForm.value?.clearErrors()
            })
        })
        if (selectedMethod.value == 'mobile') {
            if ((mainStore.wrongAccount).includes(mobileNumber.value)) {
                await requestNexRequestOTP()
            } else {
                mainStore.wrongAccount.push(mobileNumber.value)
            }
        }
    }
}

const requestNexRequestOTP = async (e) => {
    loading.value = true
    const nex_request_params = {
        type: 'nex_request',
        method: 'mobileno',
        value: `${dialCountryCode.value}${mobileNumber.value}`,
        key: 'mobileno'
    }
    const res = await $api('user/request-nex-tac', nex_request_params)
    loading.value = false;
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res?.code == 140014) {
            loginStep.value = 3
            startTimer()
            nextTick(() => {
                pinRef.value.focusStart()
            })
        }
        return
    }
    else {
        loginStep.value = 3
        startTimer()
        nextTick(() => {
            pinRef.value.focusStart()
        })
    }
}

const requestForgotOTP = async (e) => {
    if (!e.isValid) return

    if(selectedMethod.value == 'mobile') {
        const isPhoneValid = checkPhone();
        if (!isPhoneValid) {
            phoneError.value = t('error_validphone');
            return;
        } else {
            phoneError.value = null;
        }    
    }

    loading.value = true

    const params = {
        type: 'forget',
    }

    if(selectedMethod.value == 'mobile') {
        params.method = 'mobileno';
        params.value = `${dialCountryCode.value}${mobileNumber.value}`;
        params.key = 'mobileno';     
    }

    if (selectedMethod.value == 'username') {
        params.method = 'username';
        params.value = form.username;
        params.key = 'username';
    }

    const res = await $api('user/request-forget-tac', params)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        if (res?.code == 140014) {
            step.value = 2
            startTimer()
            nextTick(() => {
                pinRef.value.focusStart()
            })
        }
        return
    }
    else {
        step.value = 2
        startTimer()
        nextTick(() => {
            pinRef.value.focusStart()
        })
    }
}

const requestForgotOTPAgain = async () => {
    const params = {
        type: 'forget',
    }

    if(selectedMethod.value == 'mobile') {
        params.method = 'mobileno';
        params.value = `${dialCountryCode.value}${mobileNumber.value}`;
        params.key = 'mobileno';     
    }

    if (selectedMethod.value == 'username') {
        params.method = 'username';
        params.value = form.username;
        params.key = 'username';
    }

    const res = await $api('user/request-forget-tac', params)
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    startTimer()
    nextTick(() => {
        pinRef.value.clear()
        pinRef.value.focusStart()
    })
}

const requestNexOTPAgain = async () => {
    const nex_request_params = {
        type: 'nex_request',
    }

    if(selectedMethod.value == 'mobile') {
        params.method = 'mobileno';
        params.value = `${dialCountryCode.value}${mobileNumber.value}`;
        params.key = 'mobileno';     
    }

    if (selectedMethod.value == 'username') {
        params.method = 'username';
        params.value = form.username;
        params.key = 'username';
    }

    const res = await $api('user/request-nex-tac', nex_request_params)
    $toast(res.status, res.msg)
    startTimer()
    nextTick(() => {
        pinRef.value.clear()
        pinRef.value.focusStart()
    })
}

watch(() => form.otp, async (val) => {
    if (val.length === 4) {
        await verifyForgotOTP()
    }
})

watch(() => form.nex_otp, async (val) => {
    if (val.length === 4) {
        await verifyNexRequestOTP()
    }
})

const verifyForgotOTP = async () => {
    if (form.otp.length < 4) return
    loading.value = true

    const params = {
        type: 'forget',
        otp: form.otp,
    }

    if(selectedMethod.value == 'mobile') {
        params.method = 'mobileno';
        params.value = `${dialCountryCode.value}${mobileNumber.value}`;  
    }

    if (selectedMethod.value == 'username') {
        params.method = 'username';
        params.value = form.username;
    }

    const res = await $api('user/verify-forget-tac', params)
    loading.value = false;
    $toast(res.status, res.msg)
    if (res.status) {
        step.value = 3
    }
    else {
        form.otp = ''
        pinRef.value.clear()
        pinRef.value.focusStart()
    }
}

const verifyNexRequestOTP = async () => {
    if (form.nex_otp.length < 4) return
    loading.value = true

    const params = {
        type: 'nex_request',
        otp: form.nex_otp,
    }

    if(selectedMethod.value == 'mobile') {
        params.method = 'mobileno';
        params.value = `${dialCountryCode.value}${mobileNumber.value}`;  
    }

    if (selectedMethod.value == 'username') {
        params.method = 'username';
        params.value = form.username;
    }

    const res = await $api('user/verify-nex-tac', params)
    loading.value = false;
    $toast(res.status, res.msg)
    if (res.status) {
        // step.value = 3
        mainStore.wrongAccountStatus = res.data
        redirectRegisterForget(res.data)
    }
    else {
        pinRef.value.clear()
        pinRef.value.focusStart()
    }
}

const redirectRegisterForget = (data) => {
    if (data == 1) {
        mainStore.isForgot = true
        step.value = 3
    } else {
        mainStore.regModal = true
        mainStore.wrongAccountValue.mobile = mobileNumber.value
        mainStore.wrongAccountValue.otp = form.nex_otp
    }
    // step.value = 4
    // nextTick(() => {
    //     pinRef.value.focusStart()
    // })
}

const confirmPassword = async (e) => {
    if (!e.isValid) return
    loading.value = true

    const params = {
        type: 'forget',
        otp: form.otp ? form.otp : form.nex_otp,
        new_password: form.pin,
        confirm_new_password: form.c_pin,
    }

    if(selectedMethod.value == 'mobile') {
        params.method = 'mobileno';
        params.value = `${dialCountryCode.value}${mobileNumber.value}`;  
    }

    if (selectedMethod.value == 'username') {
        params.method = 'username';
        params.value = form.username;
    }

    const res = await $api('user/reset-login-password', params)
    loading.value = false;
    $toast(res.status, res.msg);
    if (res.status) {
        step.value = 4;
        form.otp = ''
        form.nex_otp = ''
        mainStore.wrongAccount = []
        mainStore.wrongAccountStatus = 0
        mainStore.wrongAccountValue = { mobile: '', otp: '' }
    }
}

const gotoForgot = () => {
    step.value = 1
    mainStore.isForgot = true;
    nextTick(() => forgotForm.value.clearErrors())
}

const goLogin = () => {
    loginStep.value = 1
    form.mobile = '';
    mainStore.isForgot = false;
    nextTick(() => loginForm.value.clearErrors())
}

const closeModal = () => {
    mainStore.loginModal = false;
    mainStore.isForgot = false;
    loginStep.value = 1
    step.value = 1
    form.mobile = '';
}

const closeLoginModal = () => {
    navigateTo(localePath('/'))
    loginStep.value = 1
    step.value = 1
    form.mobile = '';
}

const setMobileNumber = () => {
    const getRememberedMobileno = window.localStorage.getItem('mobileno')
    form.mobile = getRememberedMobileno || ''
}

watch(() => mainStore.loginModal, () => {
    setMobileNumber()
})

onMounted(async () => {
    await countryStore.getCountries()
    setDialLength()
    setMobileNumber()
})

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

const nextDisabled = computed(() => {
    if (selectedMethod.value == 'mobile' && (form.mobile.length < dialMaxLength.value)) {
        return true
    }
    
    if (selectedMethod.value == 'username' && form.username.length == 0) {
        return true
    }
    return false
})
</script>