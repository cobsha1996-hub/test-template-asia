<template>
    <div>
        <div class="py-3" :class="`${!showfinal ? 'border-b border-line': ''}`">
            <div class="container">
                <div v-if="!showfinal" class="flex justify-between items-center">
                    <div @click="mainStore.regModal = false" class="register-auth auth-logo-set relative">
                        <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                        <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
                    </div>
                    <NuxtLink v-if="!(regStep == 'quick' && step == 2)" :to="localePath('/login')" class="btn outline-primary auth-page-tab-btn" style="min-width: 100px;">{{ t('login') }}</NuxtLink>
                </div>
                <div v-if="showQuickFinal" class="flex justify-between items-center">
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
            </div>
        </div>
        <Spinner class="mt-5" v-if="loadingSettings" />
        <div v-else class="bg-auth-modal">
            <template v-if="!showfinal">
                <div class="relative flex items-center gap-2 p-2.5 bg-primary text-white">
                    <div @click="navigateToHome" class="svg-arrow-bg cursor-pointer w-[38px] h-[38px] rounded grid place-content-center">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="18px" width="18px" xmlns="http://www.w3.org/2000/svg"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 73.4-73.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-128 128z"></path></svg>
                    </div>
                    <div class="font-bold uppercase">{{ $t('sign_up') }}</div>
                </div>
                <div class="p-2.5">
                    <div class="grid grid-cols-4 gap-1 w-full items-center rounded-md quick-full-signup-nav new">
                        <button type="button" class="flex flex-col justify-center items-center" @click="regStep = 'one-click'" :class="`${regStep == 'one-click' ? 'active' : ''}`">
                            <img class="w-[30px]" :src="$pub('/img/icons/one_click.svg')" alt="">
                            <div class="text-xs quick-full-nav-btn-title whitespace-nowrap">
                                {{ $t('one_click') }}
                            </div>
                        </button>
                        <button type="button" class="flex flex-col justify-center items-center" @click="regStep = 'username'" :class="`${regStep == 'username' ? 'active' : ''}`">
                            <img class="w-[30px]" :src="$pub('/img/icons/by_username.svg')" alt="">
                            <div class="text-xs quick-full-nav-btn-title whitespace-nowrap">
                                {{ $t('by_username') }}
                            </div>
                        </button>
                        <button type="button" class="flex flex-col justify-center items-center" @click="regStep = 'mobile'" :class="`${regStep == 'mobile' ? 'active' : ''}`">
                            <img class="w-[30px]" :src="$pub('/img/icons/by_mobile.svg')" alt="">
                            <div class="text-xs quick-full-nav-btn-title whitespace-nowrap">
                                {{ $t('by_mobile') }}
                            </div>
                        </button>
                        <button type="button" class="flex flex-col justify-center items-center" @click="regStep = 'email'" :class="`${regStep == 'email' ? 'active' : ''}`">
                            <img class="w-[30px]" :src="$pub('/img/icons/by_email.svg')" alt="">
                            <div class="text-xs quick-full-nav-btn-title whitespace-nowrap">
                                {{ $t('by_email') }}
                            </div>
                        </button>
                    </div>
                    <div class="border-t py-4" v-if="['username', 'mobile', 'email'].includes(regStep)">
                        <div class="relative">
                            <div class="relative z-10 flex justify-around w-full max-w-[200px] mx-auto">
                                <!-- step 1  -->
                                <div v-if="regStep == 'username'" class="text-center w-[50%]">
                                    <span class="active-step-bg rounded-full mx-auto text-xl font-bold flex items-center justify-center w-[10px] h-[10px]"></span>
                                </div>
                                <div v-if="regStep == 'email'" class="text-center w-[50%]">
                                    <span class="active-step-bg rounded-full mx-auto text-xl font-bold flex items-center justify-center w-[10px] h-[10px]"></span>
                                </div>
                                <div v-if="regStep == 'mobile'" class="text-center w-[50%]">
                                    <span class="active-step-bg rounded-full mx-auto text-xl font-bold flex items-center justify-center w-[10px] h-[10px]"></span>
                                </div>
                                <!-- step 2 -->
                                <div v-if="['username', 'email'].includes(regStep)" class="text-center w-[50%]">
                                    <span :class="{'active-step-bg text-[var(--reg-step-active-text-color)]': stepActive, 'text-[var(--reg-step-text-color)] step-bg': step == 1}" class="mx-auto text-xl rounded-full font-bold flex items-center justify-center text-center w-[10px] h-[10px]"></span>
                                </div>
                                <div v-else class="text-center w-[50%]">
                                    <span :class="{'active-step-bg text-[var(--reg-step-active-text-color)]': stepActive, 'text-[var(--reg-step-text-color)] step-bg': step == 1}" class="mx-auto text-xl rounded-full font-bold flex items-center justify-center text-center w-[10px] h-[10px]"></span>
                                </div>
                            </div>
                            <div :class="stepActive ? 'active-step-bg' : ''" class="h-[1px] step-bg w-[100px] absolute top-[5px] left-1/2 -translate-x-1/2 mx-auto z-0"></div>
                            <div class="text-center text-sm pt-2" v-html="$t('step_no', {num1: step, num2: 2})"></div>
                        </div>
                    </div>
                    <div v-if="['username', 'email', 'mobile'].includes(regStep)">
                        <div v-show="step == 1">
                            <div v-show="['username'].includes(regStep)">
                                <DForm @submit="step1Handler">
                                    <div class="modal_reg_form_box">
                                        <!-- username -->
                                        <div class="">
                                            <input v-model="form.username" class="o-input" :placeholder="$t('username')" :disabled="step == 3" autocapitalize="off"/>
                                            <DError class="text-right text-sm mt-1" v-model="form.username" required minlength="8" maxlength="16" />
                                        </div>
                                        <div class="mt-4">
                                            <PasswordInput v-model="form.pwd" :placeholder="$t('password')"></PasswordInput>
                                            <DError class="text-right text-sm mt-1" v-model="form.pwd" required validpassword />
                                        </div>
                                        <div class="mt-4">
                                            <PasswordInput v-model="form.con_pwd" :placeholder="$t('type_password_again')"></PasswordInput>
                                            <DError class="text-right text-sm mt-1" v-model="form.con_pwd" required :equalto="form.pwd" />
                                        </div>
                                    </div>
                                    <div class="mt-4 relative flex justify-center">
                                        <button v-if="!loading" type="submit" class="btn auth-page-handler-btn">{{$t('next')}}</button>
                                        <Spinner v-else />
                                    </div>
                                </DForm>
                            </div>
                            <div v-show="['mobile'].includes(regStep)">
                                <DForm @submit="step1Handler">
                                    <div class="modal_reg_form_box">
                                       <!-- MOBILE -->
                                        <div class="relative login-inp-wrap">
                                            <PhoneInput :disabled="!canStart" :placeholder="$t('enter_your_mobileno')" v-model="form.mobileno"></PhoneInput>
                                            <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                                        </div>
                                        <!-- MOBILE TAC -->
                                        <div v-if="inputs?.mobile_tac" class="relative mt-4 login-inp-wrap">
                                            <div class="text-text-light text-sm text-center pb-2 px-2">{{ $t('sms_desc') }}</div>
                                            <button type="button" :disabled="!canStart || form.mobileno.length < 5" class="w-full !py-3 btn rounded-md text-sm uppercase text-white otp_btn" @click="requestOTP({isValid: true})">
                                                <div v-if="!request">{{ $t('send_sms') }}</div>
                                                <div v-else class="text-white flex justify-center gap-2">
                                                    <svg class="w-[15px]" viewBox="0 0 512 512"><path fill="#fff" d="M256 8a248 248 0 100 496 248 248 0 000-496zm0 448a200 200 0 110-400 200 200 0 010 400zm62-104l-85-62c-3-2-5-6-5-10V116c0-7 5-12 12-12h32c7 0 12 5 12 12v142l67 48c5 4 6 12 2 17l-18 26c-4 5-12 7-17 3z"></path></svg>
                                                    <div>{{ otpTimeDisplay }}</div>
                                                    <div>{{ $t('request_otp_again') }}</div>
                                                </div>
                                            </button>
                                            <div v-if="request" class="bg-content-light py-2 mt-4">
                                                <div class="text-center font-bold pb-2.5">{{ $t('enter_confirm_code') }}</div>
                                                <div class="relative">
                                                    <PinInput ref="otpInput" storageKey="registerOTP" :length="config.public.OTP_LENGTH" v-model="form.mobile_tac"></PinInput>
                                                </div>
                                                <div class="pin mt-2">
                                                    <DError v-model="form.mobile_tac" required />
                                                </div>
                                            </div>
                                        </div>
                                         <!--CURRENCY-->
                                         <Select nepalLite labelText v-model="form.currency" :label="$t('select_currency')" :options="currencies" selectClass="login-select-currency-bg mt-4" />
                                        
                                    </div>
                                    <div class="mt-4 relative flex justify-center">
                                        <button v-if="!loading" type="submit" class="btn auth-page-handler-btn">{{$t('next')}}</button>
                                        <Spinner v-else />
                                    </div>
                                </DForm>
                            </div>
                            <div v-show="['email'].includes(regStep)">
                                <DForm @submit="step1Handler">
                                    <div class="modal_reg_form_box">
                                        <!-- email -->
                                        <div class="">
                                            <input v-model="form.email" class="o-input" :placeholder="$t('email')" :disabled="step == 3" autocapitalize="off"/>
                                            <DError class="text-right text-sm mt-1" v-model="form.email" required validemail />
                                        </div>
                                        <div class="mt-4">
                                            <PasswordInput v-model="form.pwd" :placeholder="$t('password')"></PasswordInput>
                                            <DError class="text-right text-sm mt-1" v-model="form.pwd" required validpassword />
                                        </div>
                                        <div class="mt-4">
                                            <PasswordInput v-model="form.con_pwd" :placeholder="$t('type_password_again')"></PasswordInput>
                                            <DError class="text-right text-sm mt-1" v-model="form.con_pwd" required :equalto="form.pwd" />
                                        </div>
                                    </div>
                                    <div class="mt-4 relative flex justify-center">
                                        <button :disabled="loading" type="submit" class="btn auth-page-handler-btn">{{$t('next')}}</button>
                                        <Spinner v-if="loading" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                                    </div>
                                </DForm>
                            </div>
                        </div>
                        <div v-show="step == 2">
                            <div v-show="['username', 'email'].includes(regStep)">
                                <DForm @submit="step2Handler" novalidate>
                                    <div class="modal_reg_form_box">
                                        <!-- MOBILE -->
                                        <div class="relative login-inp-wrap">
                                            <PhoneInput :disabled="!canStart" :placeholder="config.public.MERCHANT == '8mbets' ? '1xxxxxxxxx' : $t('enter_your_mobileno')" v-model="form.mobileno"></PhoneInput>
                                            <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                                        </div>
                                        <!-- MOBILE TAC -->
                                        <div v-if="inputs?.mobile_tac" class="relative mt-4 login-inp-wrap">
                                            <div class="text-text-light text-sm text-center pb-2 px-2">{{ $t('sms_desc') }}</div>
                                            <button type="button" :disabled="!canStart  || form.mobileno.length < 5" class="w-full !py-3 btn rounded-md text-sm uppercase text-white otp_btn" @click="requestOTP({isValid: true})">
                                                <div v-if="!request">{{ $t('send_sms') }}</div>
                                                <div v-else class="text-white flex justify-center gap-2">
                                                    <svg class="w-[15px]" viewBox="0 0 512 512"><path fill="#fff" d="M256 8a248 248 0 100 496 248 248 0 000-496zm0 448a200 200 0 110-400 200 200 0 010 400zm62-104l-85-62c-3-2-5-6-5-10V116c0-7 5-12 12-12h32c7 0 12 5 12 12v142l67 48c5 4 6 12 2 17l-18 26c-4 5-12 7-17 3z"></path></svg>
                                                    <div>{{ otpTimeDisplay }}</div>
                                                    <div>{{ $t('request_otp_again') }}</div>
                                                </div>
                                            </button>
                                            <div v-if="request" class="bg-content-light py-2 mt-4">
                                                <div class="text-center font-bold pb-2.5">{{ $t('enter_confirm_code') }}</div>
                                                <div class="relative">
                                                    <PinInput ref="otpInput" :length="config.public.OTP_LENGTH" v-model="form.mobile_tac"></PinInput>
                                                </div>
                                                <div class="pin mt-2">
                                                    <DError v-model="form.mobile_tac" required />
                                                </div>
                                            </div>
                                        </div>
                                        <!--CURRENCY-->
                                        <Select nepalLite labelText :label="$t('currency')" v-model="form.currency" :options="currencies" selectClass="login-select-currency-bg mt-4" />
                                    </div>
                                    <div class="mt-4 relative flex justify-center">
                                        <button :disabled="loading" type="submit" class="btn auth-page-handler-btn">{{$t('next')}}</button>
                                        <Spinner v-if="loading" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                                    </div>
                                </DForm>
                            </div>
                            <div v-show="['mobile'].includes(regStep)">
                                <DForm @submit="step2Handler">
                                    <div class="modal_reg_form_box">
                                        <div class="mt-4">
                                            <PasswordInput v-model="form.pwd" :placeholder="$t('password')"></PasswordInput>
                                            <DError class="text-right text-sm mt-1" v-model="form.pwd" required validpassword />
                                        </div>
                                        <div class="mt-4">
                                            <PasswordInput v-model="form.con_pwd" :placeholder="$t('type_password_again')"></PasswordInput>
                                            <DError class="text-right text-sm mt-1" v-model="form.con_pwd" required :equalto="form.pwd" />
                                        </div>
                                    </div>
                                    <div class="mt-4 relative flex justify-center">
                                        <button :disabled="loading" type="submit" class="btn auth-page-handler-btn">{{$t('next')}}</button>
                                        <Spinner v-if="loading" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                                    </div>
                                </DForm>
                            </div>
                        </div>
                    </div>
                    <div class="border-t pt-[15px]" v-if="regStep == 'one-click'">
                        <div v-show="step == 1">
                            <DForm @submit="handleQuickSignup">
                                <div class="modal_reg_form_box">
                                    <!--CURRENCY-->
                                    <Select nepalLite searchIcon labelText :label="$t('select_country')" v-model="form.country" :options="countries" selectClass="login-select-currency-bg" />
                                    <!--CURRENCY-->
                                    <Select nepalLite searchIcon labelText :label="$t('select_currency')" v-model="form.currency" :options="currencies" selectClass="login-select-currency-bg mt-4" />
                                </div>
                                <div class="relative w-full mt-4">
                                    <button :disabled="loading" class="btn auth-page-handler-btn">{{ $t('sign_up') }}</button>
                                    <Spinner class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" v-if="loading" />
                                </div>
                            </DForm>
                        </div>
                    </div>
                    <div class="text-sm py-4 text-center">
                        <div class="text-xs text-text-light" v-html="$t('register_link_desc', {link1: `${localePath('/terms-and-conditions')}`, link2: `${localePath('/privacy-policy')}`})"></div>
                        <hr class="mt-4 mb-4">
                        <div class="text-text-light" v-html="$t('register_login', {link: `${localePath('/login')}`})"></div>
                        <div class="text-sm pt-1 reg-contact-us-text">
                            <p>{{ $t('any_issues_please_contact') }}</p>
                            <NuxtLink :to="localePath('/contact-us')" class="lowercase">{{ $t('customer_service') }}</NuxtLink>
                        </div>
                    </div>
                </div>
            </template>
            <template v-if="showfinal">
                <div v-if="showQuickFinal" class="mb-[30px] relative">
                    <!-- for screen shot to work it has to be rendered in the DOM -->
                    <div ref="successQuickShot" class="rounded-[5px] w-full absolute z-[-1] mt-5 py-4 px-4 border space-y-4">
                        <div class="flex w-full relative justify-start gap-20">
                        <div>{{ $t('username') }}</div>
                            <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-1"></div>
                            <div class="flex justify-start gap-3 items-center">
                                <LiteCopyButton :copyText="form.username" show-slot-only slotClass="text-text-base">
                                    {{ form.username || '-' }}
                                </LiteCopyButton>
                            </div>
                        </div>
                        <hr />
                        <div class="flex w-full relative justify-start gap-20">
                            <div>{{ $t('password') }}</div>
                            <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-[50%] translate-y-[-50%]"></div>
                            <div class="flex justify-start gap-3 items-center">
                                <LiteCopyButton :copyText="form.pwd" show-slot-only slotClass="text-text-base">
                                    {{ form.pwd || '-' }}
                                </LiteCopyButton>
                            </div>
                        </div>
                    </div>
                    <div class="capitalize">
                        <button @click="saveAsPicture" class="w-full border-b capitalize py-3.5  flex justify-start items-center gap-4">
                            <img class="w-[18px]" :src="$pub('/img/icons/save.svg')" alt="">
                            <div>{{ $t('save_as_picture') }}</div>
                        </button>
                        <button @click="saveAsFile" class="w-full border-b capitalize py-3.5 flex justify-start items-center gap-4">
                            <img class="w-[18px]" :src="$pub('/img/icons/save.svg')" alt="">
                            <div>{{ $t('save_to_file') }}</div>
                        </button>
                        <button @click="emailModal = true" class="w-full border-b capitalize py-3.5 flex justify-start items-center gap-4">
                            <img class="w-[18px]" :src="$pub('/img/icons/sent_to_mail.svg')" alt="">
                            <div>{{ $t('send_to_email') }}</div>
                        </button>
                        <button class="w-full border-b capitalize py-3.5  flex justify-start items-center gap-4">
                            <LiteCopyButton :copy-text="`${form.username} ${form.pwd}`" slotClass="text-text-base font-medium pl-2" reverse>
                                {{$t('copy')}}
                            </LiteCopyButton>
                        </button>
                    </div>
                </div>
            </template>
            <Modal v-if="showfinal" :show="!showQuickFinal">
                <button class="absolute top-3 right-3" @click="navigateToHome">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14.269" height="14.269" viewBox="0 0 14.269 14.269">
                        <g transform="translate(7.135 -4.306) rotate(45)">
                            <path d="M0,0H16.179" transform="translate(0 8.09)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                            <path d="M0,0H16.179" transform="translate(8.09 0) rotate(90)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                        </g>
                    </svg>
                </button>
                <div v-if="!showQuickFinal">
                    <div class="pt-6 flex justify-center items-center flex-col">
                        <img class="w-[50px] mb-[5px] mx-auto" alt="logo" :src="$pub('/img/icons/success-register.png')" />
                        <div class="font-bold text-auth-title text-xl">{{ $t('welcome') }}</div>
                    </div>
                    <div class="text-center font-medium mt-3">{{ $t('play_with_below_user_n_password') }}</div>
                    <div class="mt-[30px]">
                        <div ref="successQuickShot" class="rounded-[5px] w-full py-4 px-4 border">
                            <div class="grid grid-cols-[130px_1fr] w-full relative border-b border-line pb-4">
                                <div>{{ $t('username') }}</div>
                                <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-1"></div>
                                <div class="flex justify-between items-center">
                                    <div class="text-text-base font-semibold text-sm">{{ form.username || '-' }}</div>
                                    <div>
                                        <LiteCopyButton :copyText="form.username" slotClass="text-text-base font-semibold"></LiteCopyButton>
                                    </div>
                                </div>
                            </div>
                            <div class="grid grid-cols-[130px_1fr] w-full relative border-b border-line py-4">
                                <div>{{ $t('password') }}</div>
                                <div class="absolute left-[35%] h-[25px] w-[1px] bg-line top-[50%] translate-y-[-50%]"></div>
                                <div class="flex justify-between items-center">
                                    <div class="text-text-base font-semibold text-sm">{{ form.pwd || '-' }}</div>
                                    <div>
                                        <LiteCopyButton :copyText="form.pwd" slotClass="text-text-base font-semibold"></LiteCopyButton>
                                    </div>
                                </div>
                            </div>
                            <div v-if="getPromotionList" class="grid grid-cols-[130px_1fr] w-full relative items-center pt-4">
                                <div class="whitespace-nowrap">{{ $t('redeem_code') }}</div>
                                <div class="absolute left-[35%] h-[25px] w-[1px] bg-line bottom-1"></div>
                                <div class="flex justify-between items-center">
                                    <div class="text-text-base max-w-[110px]">
                                        <input type="text" class="o-input" v-model="form.redeem_code" autocapitalize="off"/>
                                    </div>
                                    <button type="button" @click="handleRedeem" class="btn primary final-signup-claim-btn">{{ $t('claim') }}</button>
                                </div>
                            </div>
                            <div v-else class="grid grid-cols-[130px_1fr] w-full relative items-center h-[40px] skeleton mt-4"></div>
                        </div>
                    </div>
                    <div class="flex flex-col w-full gap-3 my-6">
                        <button @click="depositNow('/deposit')" type="button" class="btn auth-page-handler-btn">{{ $t('deposit') }}</button>
                        <button type="button" @click="navigateToHome" class="btn outline-primary quick-reg-go-home-btn">{{ $t('go_to_homepage') }}</button>
                    </div>
                    <div v-if="regStep === 'one-click'" class="flex flex-col font-semibold w-full gap-3 text-center space-y-2 mb-5">
                        <div class="font-semibold">{{ $t('dont_forget_to_save_username_n_password') }}</div>
                        <button @click="showQuickFinal = true" class="btn uppercase !bg-content-light font-semibold !flex !justify-between items-center save-usr-pass-btn">
                            <div></div>
                            <div>{{ $t('save_username_n_password') }}</div>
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
            </Modal>
            <Modal :show="emailModal">
                <button class="absolute top-3 right-3" @click="emailModal = false">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14.269" height="14.269" viewBox="0 0 14.269 14.269">
                        <g transform="translate(7.135 -4.306) rotate(45)">
                            <path d="M0,0H16.179" transform="translate(0 8.09)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                            <path d="M0,0H16.179" transform="translate(8.09 0) rotate(90)" fill="none" stroke="#848484" stroke-linecap="round" stroke-width="2"/>
                        </g>
                    </svg>
                </button>
                <DForm @submit="sendToEmail" v-if="emailModal">
                    <div class="py-5" v-if="mailStep == 1">
                        <div class="flex flex-col w-full gap-3">
                            <div class="mb-2 font-semibold text-lg text-center">{{ $t('enter_your_email') }}</div>
                            <div>
                                <input type="text" :placeholder="$t('enter_your_email')" class="o-input auth-input !py-[12px]" v-model="form.email" autocapitalize="off"/>
                                <DError v-model="form.email" required validemail />
                            </div>
                        </div>
                        <div class="mt-3 relative">
                            <button :disabled="sendingEmail" class="btn btn-primary w-full uppercase">{{ $t('send') }}</button>
                            <Spinner v-if="sendingEmail" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                        </div>
                    </div>
                    <div v-if="mailStep == 2">
                        <div class="flex flex-col w-full gap-3">
                            <img class="w-[50px] mb-[5px] mx-auto" alt="logo" :src="$pub('/img/icons/success-register.png')" />
                            <div class="mb-2 font-semibold text-xl text-primary text-center">{{ $t('send_email_success') }}!</div>
                        </div>
                        <div class="mt-3">
                            <button type="button" @click="emailModal = false" class="btn btn-primary w-full uppercase">{{ $t('okay') }}</button>
                        </div>
                    </div>
                </DForm>
            </Modal>
        </div>
    </div>
</template>  

<script setup>
const localePath = useLocalePath()
const config = useRuntimeConfig()
const { $api, $toast, $getCurrency, $getCountry, $trackEvent } = useNuxtApp()
const {takeScreenShot} = useScreenShot()
const { t, locale } = useI18n()
const step = ref(1)
const regStep = ref('one-click')
const showQuickFinal = ref(false)
const showfinal = ref(false)
const successQuickShot = ref()
const countryStore = useCountryStore()
const loading = ref(false)
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const mainStore = useMainStore()
const promotionList = ref([])
const emailModal = ref(false)


const navigateToHome = () => {
    navigateTo(localePath('/'), {
        replace: true
    })
}

const handleRedeem = () => {
    if (!form.value.redeem_code) {
        $toast(false, t('error_code'))
        return
    }

    const redeemCode = form.value.redeem_code;
    const promotion = promotionList.value.find(i => i.code === redeemCode);

    if (!promotion) {
        $toast(false, t('invalid_code'));
        return;
    }

    if (promotion.bonus_type == 'deposit' && promotion.eligible_status == 'eligible') {
        mainStore.promoId = promotion.id;
        depositNow('/deposit');
    } 
    
    if (promotion.bonus_type == 'free-credit' && promotion.eligible_status == 'eligible') {
        navigateToHome()
    } 
}

const depositNow = (path) => {
    $trackEvent('deposit_click');
    nextTick(() => {
        navigateTo(localePath(path), {
            replace: true,
        });
    });
};

const form = ref({
    username: '',
    mobileno: '',
    mobile_tac: '',
    pwd: '',
    con_pwd: '',
    redeem_code: '',
    email: '',
    currency: '',
    country: '',
    ref: ''
})

// Username Signup
const step1UsernameSignUp = async () => {
    loading.value = true
    let param = {
        username: form.value.username,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
    }

    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return false
    }
    return true;
}

// Mobile Signup
const step1MobileSignUp = async () => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return false
    }
    else {
        phoneError.value = null
    }

    //if otp not required, skip verify otp
    if (!inputs.value.mobile_tac) {
        step.value = 2
        return false;
    }

    loading.value = true
    const res = await $api('user/verify-otp', {
        receiver: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
        otp: form.value.mobile_tac,
        country_code: selectedCurrency.value.code,
    })
    if (!res.status) {
        $toast(res.status, res.msg)
        loading.value = false
        return false
    }

    const cc = form.value.mobileno.split('-')[0]
    const mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    
    const verify = await $api('register/verify', {
        is_mobile_signup: "1",
        mobileno: form.value.mobileno,
        mobile_tac: form.value.mobile_tac,
        is_mobile_signup: "1",
    })
    
    if (!verify.status) {
        $toast(verify.status, verify.msg)
        loading.value = false
        return false
    }

    form.value.username = verify.data.username
    loading.value = false
    return true
}

// Email Signup
const step1EmailSignUp = async () => {
    loading.value = true
    let param = {
        email: form.value.email,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
    }

    const res = await $api('register/verify', param)
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return false
    }
    return true;
}

const step1Handler = async (e) => {
    if (!e.isValid) return
    let success = false
    if (regStep.value == 'username') {
        success = await step1UsernameSignUp()
    }
    if (regStep.value == 'mobile') {
        success = await step1MobileSignUp()
    }
    if (regStep.value == 'email') {
        success = await step1EmailSignUp()
    }
    if (!success) return
    step.value = 2
}

// step 2 -------------------------------------->

const step2MobileVerify = async () => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return false
    }
    else {
        phoneError.value = null
    }

    //if otp not required, skip verify otp
    if (!inputs.value.mobile_tac) {
        submitHandler()
        return;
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
        return false
    }
    return true
}

const step2Handler = async (e) => {
    if (!e.isValid) return
    let success = false
    if (regStep.value == 'username') {
        // second step - mobile verify
        success = await step2MobileVerify()
    }
    if (regStep.value == 'mobile') {
        // second step - password verify
        success = true
    }
    if (regStep.value == 'email') {
        // second step - mobile verify
        success = await step2MobileVerify()
    }
    if (success) {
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
        country_code: selectedCurrency.value.code,
        ...(form.value.ref ? {ref: form.value.ref} : {}),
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
            const res2 = await userStore.login({ username: form.value.username, password: form.value.pwd })
            if (res2.status) {
                await getDepositPromotion(res2.data)
            }
        })
        showfinal.value = true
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

const sendingEmail = ref(false)
const mailStep = ref(1)
const sendToEmail = async (e) => {
    if (!e.isValid) return
    // pending API
    sendingEmail.value = true
    const res = await $api('user/send-email', {
        email: form.value.email,
        title: t('share_username_n_password'),
        content: `${t('username')}: ${form.value.username} ${t('password')}: ${form.value.pwd}`
    })
    sendingEmail.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    mailStep.value = 2
}

watch(()=> emailModal.value, (v) => {
    if (!v) {
        mailStep.value = 1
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

// promotion code
const getPromotionList = ref(false)
const getDepositPromotion = async (data) => {
    getPromotionList.value = false;
    const params = {
        currency: data.currency,
        member_group: data.member_group,
        username: data.username,
    }
    getPromotionList.value = false;
    const res = await $api('promotion/get-promotion-center-list', params)
    if (!res.status) {
        getPromotionList.value = true;
        $toast(res.status, res.msg)
        return
    }

    if (!res.data) {
        getPromotionList.value = true;
        return
    }

    promotionList.value = res.data.promotion.map((item) => {
        return {
            code: item.bonus_code,
            bonus_type: item.bonus_type_category,
            id: item.promotion_id,
            eligible_status: item.eligible_status
        }
    }).filter((g) => g.eligible_status == 'eligible')
    getPromotionList.value = true;
}

const submitHandler = async () => {
    let param = {
        username: form.value.username,
        email: form.value.email,
        new_password: form.value.pwd,
        confirm_new_password: form.value.con_pwd,
        country: selectedCurrency.value.abr,
        country_code: selectedCurrency.value.code,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
        ref: form.value.ref
    }

    if (regStep.value == 'username') {
        delete param.email
    }

    if (regStep.value == 'email') {
        delete param.username
    }

    if (regStep.value == 'mobile') {
        delete param.email
        delete param.username
    }

    if (inputs.value.mobile_tac) {
        param.mobile_tac = form.value.mobile_tac
    }

    loading.value = true
    const res = await $api('register/confirm', param)
    $toast(res.status, res.msg)
    if (!res.status) {
        loading.value = false
        return
    }

    if (['email','mobile'].includes(regStep.value)) {
        form.value.username = res.data.username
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

    const loginRes = await userStore.login(loginParam)
    if (!loginRes.status) {
        loading.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    await getDepositPromotion(loginRes.data)
    loading.value = false
    mainStore.regModal = false
    localStorage.removeItem('_cd_register')
    showfinal.value = true;
    // navigateToHome();
}

//request otp
const requesting = ref(false)
const request = ref(false)
const otpInput = ref()
const requestOTP = async() => {
    request.value = true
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
                start()
            })
        }
        return
    }
    nextTick(() => {
        start()
    })
}

const {canStart, otpTimeDisplay, startTimer, clearTimer} = useRefreshTimer({seconds: 120, storageKey: 'registerOTP'})


const start = () => {
    startTimer()
}

const clear = () => {
    clearTimer()
}

defineExpose({start, clear})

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

const countries = computed(() => {
    if(countryStore.ready) {        
        return countryStore.data.map(c => ({
            icon: `${config.public.COMMON_BUCKET}flags/${c.abr.toLowerCase()}.png`,
            value: c.abr.toLowerCase(),
            text: c.en,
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
            form.value.country = $getCountry()
         if (config.public.REGISTER_CURRENCY_LOCK) { 
            let mobileNumber = form.value.mobileno.split('-')[1] || ''
            form.value.mobileno = `${countryStore.data.filter(i => i.currency == form.value.currency)?.[0]?.code}-${mobileNumber}` 
        }
    })

}

const goPage = computed(() => {
    return `/${locale.value}/contact-us`
})

watch(regStep, () => {
    step.value = 1;
}, {immediate: true})

onMounted(() => {
    getSettings()
    const aff = window.localStorage.getItem('aff');
    if (aff) {
        form.value.ref = aff
        window.localStorage.setItem("aff", aff)
    }
})
</script>

<style scoped>
.bg-auth-modal-header {
    background-color: var(--auth-modal-header-bg);
}
.bg-auth-modal {
    padding: 0 !important;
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