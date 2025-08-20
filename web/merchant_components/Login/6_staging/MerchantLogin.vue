<template>
    <div class="px-4 sm:px-6 pb-5 md:pb-3">
        <div v-if="loginStep == 1 || loginStep == 2">
            <div v-if="accessSetttingData && accessSetttingData.main_switches == 1 && getAccessSettingLogin.length > 1"
                class="multi-tab-container w-full grid my-6"
                :class="`${getAccessSettingLogin.length > 0 ? `grid-cols-${getAccessSettingLogin.length}` : ''}`">
                <div v-for="(option, index) in getAccessSettingLogin" :key="index" class="tab text-center cursor-pointer"
                    :class="`${activeTab == option.name ? 'login-active-tab' : ''}`" @click="setActiveTab(option)">
                    {{ option.name == 'mobileno_login' ? $t('mobile') : $t(`${option?.name?.replace('_login', '')}`) }}
                </div>
            </div>
        </div>
        <template v-if="loginStep == 1">
            <DForm @submit="phoneNoConfirm" novalidate>
                <div class="grid gap-4 pt-4">
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1"
                        class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t(`enter_your_${activeTab ?
                            activeTab.replace('_login','') : ''}`) }}</div>
                        <div class="text-xs md:text-sm font-normal">
                            {{ activeTab == 'mobileno_login' ? $t('enter_your_phone_number_login'):
                            $t(`enter_your_${activeTab}`) }}
                        </div>
                    </div>
                    <div v-else class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_your_phone_number') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('enter_your_phone_number_login') }}</div>
                    </div>
                    <div v-if="accessSetttingData && accessSetttingData.main_switches == 1">
                        <div v-if="activeTab == 'username_login'" class="mx-auto w-full">
                            <div class="relative">
                                <div class="o-input-wrapper left">
                                    <div class="absolute h-[16px] w-[16px] top-[50%] -translate-y-[50%] left-[10px]">
                                        <svg class="icon-user-login" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round">
                                            </g>
                                            <g id="SVGRepo_iconCarrier">
                                                <path fill-rule="evenodd" clip-rule="evenodd"
                                                    d="M12 3.53846C10.1472 3.53846 8.64516 5.03085 8.64516 6.8718C8.64516 8.71274 10.1472 10.2051 12 10.2051C13.8528 10.2051 15.3548 8.71274 15.3548 6.8718C15.3548 5.03085 13.8528 3.53846 12 3.53846ZM7.09677 6.8718C7.09677 4.18118 9.29202 2 12 2C14.708 2 16.9032 4.18118 16.9032 6.8718C16.9032 9.56241 14.708 11.7436 12 11.7436C9.29202 11.7436 7.09677 9.56241 7.09677 6.8718Z"
                                                    fill="#fff"></path>
                                                <path fill-rule="evenodd" clip-rule="evenodd"
                                                    d="M9.46618 15.3333C7.30244 15.3333 5.54839 17.0761 5.54839 19.226C5.54839 19.3389 5.56915 19.4186 5.59092 19.465C5.60929 19.5041 5.62506 19.5153 5.63821 19.5224C6.23988 19.8477 7.92682 20.4615 12 20.4615C16.0732 20.4615 17.7601 19.8477 18.3618 19.5224C18.3749 19.5153 18.3907 19.5041 18.4091 19.465C18.4309 19.4186 18.4516 19.3389 18.4516 19.226C18.4516 17.0761 16.6976 15.3333 14.5338 15.3333H9.46618ZM4 19.226C4 16.2265 6.44729 13.7949 9.46618 13.7949H14.5338C17.5527 13.7949 20 16.2265 20 19.226C20 19.7766 19.7994 20.4966 19.1019 20.8737C18.1779 21.3733 16.1959 22 12 22C7.80414 22 5.82206 21.3733 4.89812 20.8737C4.20063 20.4966 4 19.7766 4 19.226Z"
                                                    fill="#fff"></path>
                                            </g>
                                        </svg>
                                    </div>
                                    <input ref="usernameInputRef" v-model="username" class="o-input auth-input" :placeholder="$t('enter_your_username')" autocapitalize="off">
                                </div>
                            </div>
                            <DError v-model="username" required class="text-center" />
                        </div>
                        <div v-if="activeTab == 'email_login'" class="mx-auto w-full">
                            <div class="relative">
                                <div class="o-input-wrapper left">
                                    <div class="absolute h-[16px] w-[16px] top-[50%] -translate-y-[50%] left-[10px]">
                                        <svg class="icon-email-login" version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path class="st0" d="M510.746,110.361c-2.128-10.754-6.926-20.918-13.926-29.463c-1.422-1.794-2.909-3.39-4.535-5.009 c-12.454-12.52-29.778-19.701-47.531-19.701H67.244c-17.951,0-34.834,7-47.539,19.708c-1.608,1.604-3.099,3.216-4.575,5.067 c-6.97,8.509-11.747,18.659-13.824,29.428C0.438,114.62,0,119.002,0,123.435v265.137c0,9.224,1.874,18.206,5.589,26.745 c3.215,7.583,8.093,14.772,14.112,20.788c1.516,1.509,3.022,2.901,4.63,4.258c12.034,9.966,27.272,15.45,42.913,15.45h377.51 c15.742,0,30.965-5.505,42.967-15.56c1.604-1.298,3.091-2.661,4.578-4.148c5.818-5.812,10.442-12.49,13.766-19.854l0.438-1.05 c3.646-8.377,5.497-17.33,5.497-26.628V123.435C512,119.06,511.578,114.649,510.746,110.361z M34.823,99.104 c0.951-1.392,2.165-2.821,3.714-4.382c7.689-7.685,17.886-11.914,28.706-11.914h377.51c10.915,0,21.115,4.236,28.719,11.929 c1.313,1.327,2.567,2.8,3.661,4.272l2.887,3.88l-201.5,175.616c-6.212,5.446-14.21,8.443-22.523,8.443 c-8.231,0-16.222-2.99-22.508-8.436L32.19,102.939L34.823,99.104z M26.755,390.913c-0.109-0.722-0.134-1.524-0.134-2.341V128.925 l156.37,136.411L28.199,400.297L26.755,390.913z M464.899,423.84c-6.052,3.492-13.022,5.344-20.145,5.344H67.244 c-7.127,0-14.094-1.852-20.142-5.344l-6.328-3.668l159.936-139.379l17.528,15.246c10.514,9.128,23.922,14.16,37.761,14.16 c13.89,0,27.32-5.032,37.827-14.16l17.521-15.253L471.228,420.18L464.899,423.84z M485.372,388.572 c0,0.803-0.015,1.597-0.116,2.304l-1.386,9.472L329.012,265.409l156.36-136.418V388.572z"></path> </g> </g></svg>
                                    </div>
                                    <input ref="emailInputRef" v-model="email" class="o-input auth-input"
                                    :placeholder="$t('enter_your_email')" autocapitalize="off">
                                </div>
                            </div>
                            <DError v-model="email" required validemail class="text-center" />
                        </div>
                        <div v-if="activeTab == 'mobileno_login'">
                            <div class="mx-auto w-full">
                                <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"
                                    :countryDisabled="true" :countryHide="true" icon="left"
                                    selectClass="auth-phone-input" :placeholder="phoneNoPlaceholder" v-model="mobileno"
                                    inputMode="numeric" :disabled="false" />
                                <DError class="pt-1 w-full text-center" v-model="mobileno" required validphone />
                            </div>
                        </div>
                    </div>
                    <div v-else>
                        <div class="mx-auto w-full">
                            <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency"
                                :countryDisabled="true" :countryHide="true" icon="left" selectClass="auth-phone-input"
                                placeholder="095-123-4567" v-model="mobileno" inputMode="numeric" :disabled="false" />
                            <DError class="pt-1 w-full text-center" v-model="mobileno" required validphone />
                        </div>
                    </div>
                    <div class="relative pb-5">
                        <div class="relative mx-auto">
                            <PasswordInput v-model="password" :max-lengths="16" ref="passwordInputRef"
                                :placeholder="$t('enter_your_password')" selectClass="auth-input" icon></PasswordInput>
                        </div>
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="password" required />
                    </div>
                    <div class="mx-auto">
                        <button @click="loginStep = 2" type="button"
                            class="text-primary font-medium text-sm md:text-base underline">{{
                            $t('forgot_yout_password_question_mark') }}</button>
                    </div>
                    <div class="auth-signup-tnc text-xs md:text-sm font-normal text-center">
                        &nbsp;
                    </div>
                    <div v-if="accessSetttingData?.main_switches == 1" class="w-full flex justify-center">
                        <div v-if="loggingIn" class="mb-6">
                            <Spinner />
                        </div>
                        <button v-else type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full"
                            >{{ $t('confirm') }}</button>
                    </div>
                    <div v-else class="w-full flex justify-center">
                        <div v-if="loggingIn" class="mb-6">
                            <Spinner />
                        </div>
                        <button v-else type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full"
                            >{{ $t('confirm') }}</button>
                    </div>
                    <div v-if="socialSetting.length" >
                        <div class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400"  />
                        </div>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 2">
            <DForm @submit="phoneNoPasswordForgot" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('forgot_password') }}</div>
                        <div class="text-xs md:text-sm font-normal">
                            {{ activeTab == 'mobileno_login' ? $t('enter_your_phone_number_login'):
                            $t(`enter_your_${activeTab}`) }}
                        </div>
                    </div>
                    <div v-if="activeTab == 'username_login'" class="mx-auto w-full pb-5">
                            <div class="relative">
                                <div class="absolute h-[16px] w-[16px] top-[50%] -translate-y-[50%] left-[10px]">
                                    <svg class="icon-user-login" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                                        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round">
                                        </g>
                                        <g id="SVGRepo_iconCarrier">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M12 3.53846C10.1472 3.53846 8.64516 5.03085 8.64516 6.8718C8.64516 8.71274 10.1472 10.2051 12 10.2051C13.8528 10.2051 15.3548 8.71274 15.3548 6.8718C15.3548 5.03085 13.8528 3.53846 12 3.53846ZM7.09677 6.8718C7.09677 4.18118 9.29202 2 12 2C14.708 2 16.9032 4.18118 16.9032 6.8718C16.9032 9.56241 14.708 11.7436 12 11.7436C9.29202 11.7436 7.09677 9.56241 7.09677 6.8718Z"
                                                fill="#fff"></path>
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M9.46618 15.3333C7.30244 15.3333 5.54839 17.0761 5.54839 19.226C5.54839 19.3389 5.56915 19.4186 5.59092 19.465C5.60929 19.5041 5.62506 19.5153 5.63821 19.5224C6.23988 19.8477 7.92682 20.4615 12 20.4615C16.0732 20.4615 17.7601 19.8477 18.3618 19.5224C18.3749 19.5153 18.3907 19.5041 18.4091 19.465C18.4309 19.4186 18.4516 19.3389 18.4516 19.226C18.4516 17.0761 16.6976 15.3333 14.5338 15.3333H9.46618ZM4 19.226C4 16.2265 6.44729 13.7949 9.46618 13.7949H14.5338C17.5527 13.7949 20 16.2265 20 19.226C20 19.7766 19.7994 20.4966 19.1019 20.8737C18.1779 21.3733 16.1959 22 12 22C7.80414 22 5.82206 21.3733 4.89812 20.8737C4.20063 20.4966 4 19.7766 4 19.226Z"
                                                fill="#fff"></path>
                                        </g>
                                    </svg>
                                </div>
                                <input ref="usernameInputRef" v-model="forget_pass_username" class="o-input auth-input"
                                    :placeholder="$t('enter_your_username')" autocapitalize="off">
                            </div>
                            <DError v-model="forget_pass_username" required class="text-center" />
                    </div>
                    <div v-if="activeTab == 'email_login'" class="mx-auto w-full pb-5">
                            <div class="relative">
                                <div class="absolute h-[16px] w-[16px] top-[50%] -translate-y-[50%] left-[10px]">
                                    <svg class="icon-email-login" version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path class="st0" d="M510.746,110.361c-2.128-10.754-6.926-20.918-13.926-29.463c-1.422-1.794-2.909-3.39-4.535-5.009 c-12.454-12.52-29.778-19.701-47.531-19.701H67.244c-17.951,0-34.834,7-47.539,19.708c-1.608,1.604-3.099,3.216-4.575,5.067 c-6.97,8.509-11.747,18.659-13.824,29.428C0.438,114.62,0,119.002,0,123.435v265.137c0,9.224,1.874,18.206,5.589,26.745 c3.215,7.583,8.093,14.772,14.112,20.788c1.516,1.509,3.022,2.901,4.63,4.258c12.034,9.966,27.272,15.45,42.913,15.45h377.51 c15.742,0,30.965-5.505,42.967-15.56c1.604-1.298,3.091-2.661,4.578-4.148c5.818-5.812,10.442-12.49,13.766-19.854l0.438-1.05 c3.646-8.377,5.497-17.33,5.497-26.628V123.435C512,119.06,511.578,114.649,510.746,110.361z M34.823,99.104 c0.951-1.392,2.165-2.821,3.714-4.382c7.689-7.685,17.886-11.914,28.706-11.914h377.51c10.915,0,21.115,4.236,28.719,11.929 c1.313,1.327,2.567,2.8,3.661,4.272l2.887,3.88l-201.5,175.616c-6.212,5.446-14.21,8.443-22.523,8.443 c-8.231,0-16.222-2.99-22.508-8.436L32.19,102.939L34.823,99.104z M26.755,390.913c-0.109-0.722-0.134-1.524-0.134-2.341V128.925 l156.37,136.411L28.199,400.297L26.755,390.913z M464.899,423.84c-6.052,3.492-13.022,5.344-20.145,5.344H67.244 c-7.127,0-14.094-1.852-20.142-5.344l-6.328-3.668l159.936-139.379l17.528,15.246c10.514,9.128,23.922,14.16,37.761,14.16 c13.89,0,27.32-5.032,37.827-14.16l17.521-15.253L471.228,420.18L464.899,423.84z M485.372,388.572 c0,0.803-0.015,1.597-0.116,2.304l-1.386,9.472L329.012,265.409l156.36-136.418V388.572z"></path> </g> </g></svg>
                                </div>
                                <input ref="emailInputRef" v-model="forget_pass_email" class="o-input auth-input"
                                :placeholder="$t('enter_your_email')" autocapitalize="off">
                            </div>
                            <DError v-model="forget_pass_email" required validemail class="text-center" />
                    </div>
                    <div v-if="activeTab == 'mobileno_login'" class="relative pb-5 mx-auto w-full">
                        <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true"
                            :countryHide="true" icon="left" selectClass="auth-phone-input" placeholder="095-123-4567"
                            v-model="forget_pass_mobileno" inputMode="numeric" :disabled="false" />
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="forget_pass_mobileno" required validphone />
                    </div>
                    <div class="mx-auto font-medium text-sm md:text-base flex gap-2  text-[var(--text-base)]">
                            <div>{{ $t('already_have_an_account_question_mark') }}</div>
                            <button @click="loginStep = 1" type="button" class="forgot-pass-link underline">{{ $t('login_now') }}</button>
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full"
                            >{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 10">
            <DForm @submit="phoneNoOtpVerify" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3 relative">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_otp_code') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('number_digit_code_sent_to_user', { n:
                            mobileno.replace(`${mobileno.split('-')[0]}-`,''), digit: config.public.OTP_LENGTH }) }}
                        </div>
                        <div class="absolute -bottom-2 w-full text-center text-[10px]">
                            <span class="text-text-light mr-1">{{$t("didnt_receive_the_pin_number")}}</span>
                            <button type="button" class="inline" :class="{'opacity-80': !allowResend}"
                                :disabled="!allowResend" @click="resendOtp">{{$t("resend_code_n", {n:
                                `${resendSeconds}s`})}}</button>
                        </div>
                    </div>
                    <div class="relative mt-2 pb-5 mx-auto w-full">
                        <PasswordInput :max-lengths="config.public.OTP_LENGTH" v-model="otp" ref="pinInputRef2"
                            :placeholder="$t('otp_code')" :disabled="verifyingOtp" selectClass="auth-input"
                            inputmode="numeric"></PasswordInput>
                        <DError class="mt-1 absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="otp" required />
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full"
                            :disabled="verifyingOtp || disablePhoneNoOtpVerify">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 11">
            <DForm @submit="phoneNoNewPassword" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('please_enter_password_signup') }}
                        </div>
                    </div>
                    <div class="relative pb-5">
                        <div class="relative mx-auto">
                            <PasswordInput :max-lengths="16" v-model="newPassword" ref="passwordInputRef3"
                                :placeholder="$t('enter_your_password')" selectClass="auth-input"></PasswordInput>
                        </div>
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center"
                            v-model="newPassword" required />
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit"
                            class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full"
                            :disabled="settingNewPassword || disablePhoneNoNewPassword">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="loginStep == 12">
            <div class="grid gap-4 py-[5.75rem] md:py-4">
                <Lottie class="" file="success_signup.json" :width="250" />
                <div class="auth-login-text text-center">
                    <div class="text-xs md:text-sm font-normal">{{ $t('reset_password_text_1') }}</div>
                    <div class="text-xs md:text-sm font-normal">{{ $t('go_to_the_automatic_login_page_in') }}</div>
                </div>
            </div>
        </template>
    </div>
</template>

<script setup>
const { $api, $toast, $trackEvent, $getCurrency } = useNuxtApp()
const { isMobile } = useDevice();
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
const route = useRoute()
const router = useRouter()
const selectedCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        var buildOject = {
            text: dashboardStore.data.currency
        }
        return buildOject;
    }
    return null;
})


const passwordInputRef = ref()
const passwordInputRef3 = ref()

const loginStep = ref(1)
const phoneInputRef = ref()
const pinInputRef2 = ref()
const mobileno = ref('')
const forget_pass_email = ref('')
const forget_pass_username = ref('')
const forget_pass_mobileno = ref('')
const loadingSocialSettings = ref(false)
const socialSetting = ref([])

// load mobile number
onBeforeMount(() => {
    if (window.authMobileNo) {
        mobileno.value = window.authMobileNo
    }
})

// save mobile number
onBeforeUnmount(() => {
    window.authMobileNo = mobileno.value
})

const password = ref('')


const loggingIn = ref(false)
const userStore = useUserStore()
const mainStore = useMainStore()

const phoneNoConfirm = async(e) => {
    if (!e.isValid) return
    loggingIn.value = true

    let cc =  mobileno.value.split('-')[0];
    let mn =  mobileno.value.replace(`${ mobileno.value.split('-')[0]}-`,'');
    mn = mn.replaceAll('-', '');

    let param = {};

    if (config.public.MERCHANT == 'sing55') {
        param = {
            username: mn,
            password: password.value
        }
    } else {
        param = {
            username: mobileno.value.replaceAll('-',''),
            password: password.value
        }
    }

    if (accessSetttingData?.value?.main_switches == 1) {

        let cc = mobileno.value.split('-')[0]
        let mn = mobileno.value.replace(`${mobileno.value.split('-')[0]}-`,'')
        mn = mn.replaceAll('-', '')
        var setMobileNo = "";
        if (['gucci13'].includes(config.public.MERCHANT)) {
            setMobileNo = mn;
        } else {
            setMobileNo = mn.substring(1);
        }

        param.email = email.value
        param.mobileno = `${cc}${setMobileNo}`;
        param.username = username.value
        param.type = activeTab.value ? activeTab?.value?.replace('_login','') : ''
        for (let key in param) {
            if (!param[key]) {
                delete param[key]
            }
        }
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        param.mobile_check = 1
    }
    else {
        param.mobile_check = 0
    }
    if (accessSetttingData?.value?.main_switches == 1) {
        delete param.mobile_check
    }
    const res = await userStore.login(param)
    loggingIn.value = false;
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    mobileno.value = ''
    mainStore.loginModal = false;
}

const requestingPasswordForgot = ref(false)
const sendType = ref("")

const phoneNoPasswordForgot = async (e) => {
    if(!e.isValid) return 
    if (requestingPasswordForgot.value) return
    requestingPasswordForgot.value = true

    let params = {}
    if(activeTab.value == 'mobileno_login'){
        let cc = forget_pass_mobileno.value.split('-')[0]
        let mn = forget_pass_mobileno.value.replace(`${forget_pass_mobileno.value.split('-')[0]}-`,'')
        mn = mn.replaceAll('-', '')
        var setMobileNo = "";
        if (['gucci13'].includes(config.public.MERCHANT)) {
            setMobileNo = mn;
        } else {
            setMobileNo = mn.substring(1);
        }
        
        params = {
            type: 'forget',
            method: 'mobileno',
            value: `${cc}${setMobileNo}`,
            key:'mobileno'
        }
    }
    else if(activeTab.value == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            key:'username'
        }
    }
    else if(activeTab.value == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            key:'email'
        }
    }
    else{
        params = {}
    }

    const res = await $api('user/request-forget-tac', params)
    requestingPasswordForgot.value = false

    if (res.status || (!res.status && res.code == 140014)) {
        let timer = 0 // Countdown Timer
        if (res?.data?.data && res.data.data.indexOf('*') >= 0) {
            timer = 60*5
        } else {
            let validTill = new Date(res.data.data.slice(0, res.data.data.indexOf('GMT')-1))
            let currTime = new Date()
            let remainder = Math.ceil((validTill - currTime) / 1000)
            timer = remainder
        }

        nextTick(() => {
            startResendTimer(timer)
        })
    }


    if (!res.status) {
        if (res.code == 140014) { // otp still active
            loginStep.value = 10
            setTimeout(() => {
                pinInputRef2.value.focus()
            }, 400)
        } else {
            $toast(false, res.msg)
        }
        return
    }
    sendType.value = res.data.sendType
    loginStep.value = 10
    setTimeout(() => {
        pinInputRef2.value.focus()
    }, 400)
}


const otp = ref('')
const verifyingOtp = ref(false)
const disablePhoneNoOtpVerify = computed(() => {
    return otp.value.length >= 4 ? false : true
})

const phoneNoOtpVerify = async (e) => {
    if (!e.isValid) return
    if (verifyingOtp.value) return
    verifyingOtp.value = true

    let params = {}
    if(activeTab.value == 'mobileno_login'){
        let cc = forget_pass_mobileno.value.split('-')[0]
        let mn = forget_pass_mobileno.value.replace(`${forget_pass_mobileno.value.split('-')[0]}-`,'')
        mn = mn.replaceAll('-', '')
        var setMobileNo = "";
        if (['gucci13'].includes(config.public.MERCHANT)) {
            setMobileNo = mn;
        } else {
            setMobileNo = mn.substring(1);
        }

        params = {
            type: 'forget',
            method: 'mobileno',
            value: `${cc}${setMobileNo}`,
            key:'mobileno',
            otp: otp.value
        }
    }
    else if(activeTab.value == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            key:'username',
            otp: otp.value
        }
    }
    else if(activeTab.value == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            key:'email',
            otp: otp.value
        }
    }
    else{
        params = {}
    }

    const res = await $api('user/verify-forget-tac', params)

    verifyingOtp.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    loginStep.value = 11

    setTimeout(() => {
        passwordInputRef3.value.focus()
    }, 400)
}

const settingNewPassword = ref(false)
const newPassword = ref('')
const disablePhoneNoNewPassword = computed(() => {
    return newPassword.value.length >= 6 ? false : true
})

const phoneNoNewPassword = async (e) => {
    if (!e.isValid) return
    if (settingNewPassword.value) return
    settingNewPassword.value = true

    let params = {}
    if(activeTab.value == 'mobileno_login'){
        let cc = forget_pass_mobileno.value.split('-')[0]
        let mn = forget_pass_mobileno.value.replace(`${forget_pass_mobileno.value.split('-')[0]}-`,'')
        mn = mn.replaceAll('-', '')
        var setMobileNo = "";
        if (['gucci13'].includes(config.public.MERCHANT)) {
            setMobileNo = mn;
        } else {
            setMobileNo = mn.substring(1);
        }
        
        params = {
            type: 'forget',
            method: 'mobileno',
            value: `${cc}${setMobileNo}`,
            key:'mobileno',
            otp: otp.value,
            new_password: newPassword.value,
            confirm_new_password: newPassword.value,
        }
    }
    else if(activeTab.value == 'username_login'){
        params = {
            type: 'forget',
            method: 'username',
            value: forget_pass_username.value,
            key:'username',
            otp: otp.value,
            new_password: newPassword.value,
            confirm_new_password: newPassword.value,
        }
    }
    else if(activeTab.value == 'email_login'){
        params = {
            type: 'forget',
            method: 'email',
            value: forget_pass_email.value,
            key:'email',
            otp: otp.value,
            new_password: newPassword.value,
            confirm_new_password: newPassword.value,
        }
    }
    else{
        params = {}
    }

    const res = await $api('user/reset-login-password', params)

    settingNewPassword.value = false
    if (!res.status) {
        $toast(false, res.msg)
        return
    }

    loginStep.value = 12

    setTimeout(async () => {
        mobileno.value = ''
        password.value = ''
        sendType.value = ''
        otp.value = ''
        newPassword.value = ''
        loginStep.value = 1
    }, 3000)
}

let resendTimer = null
const resendSeconds = ref(120)
const allowResend = ref(false)
const startResendTimer = (sec) => {
    allowResend.value = false
    resendSeconds.value = sec
    clearInterval(resendTimer)
    resendTimer = setInterval(() => {
        resendSeconds.value = resendSeconds.value - 1
        if (resendSeconds.value <= 0) {
            allowResend.value = true
            clearInterval(resendTimer)
            resendTimer = null
        }
    }, 1000)
}

const resendOtp = () => {
    phoneNoPasswordForgot()
}

const getPhoneInputRef = computed(() => {
    if (phoneInputRef.value) {
        return true;
    }
    return false;
})

watch(() => getPhoneInputRef.value, (isTrue) => {
    if (isTrue) {
        phoneInputRef.value.focus()
    }
})

const email = ref('')
const activeTab = ref("")
const username = ref("")

const accessSetttingData = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings) {
        return dashboardStore.data.access_settings
    }
    else {
        return false
    }
})
watch(() => accessSetttingData.value, (newval) => {
    if (!newval) return;
    if (newval.settings && newval.settings.login && newval.settings.login.length) {
        activeTab.value = newval.settings.login.find((data) => data.value == 1)?.name
    }
}, { immediate: true })
const setActiveTab = (option) => {
    activeTab.value = option.name
    email.value = ''
    username.value = ''
    mobileno.value = ''
    forget_pass_email.value = ''
    forget_pass_username.value = ''
    forget_pass_email.value = ''
}

const getAccessSettingLogin = computed(()=>{
    if(dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.settings && dashboardStore.data.access_settings.settings.login && dashboardStore.data.access_settings.settings.login.length > 0) {
        var getArray = [];
        for (let i = 0; i < dashboardStore.data.access_settings.settings.login.length; i++) {
            if (dashboardStore.data.access_settings.settings.login[i].value == '1') {
                getArray.push(dashboardStore.data.access_settings.settings.login[i])
            }
        }
        return getArray
    }
    else{
        return []
    }
})
// ======================= social auth Implementation ===========================
const getSocialSetting = async() => {
        loadingSocialSettings.value = true
        const res = await $api('register/social-setting', {
            currency:$getCurrency()
        })
        loadingSocialSettings.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        }
        if(Array.isArray(res.data)){
            socialSetting.value = res.data.filter(e => e.show == "1").sort((a, b) => a.sequence - b.sequence)
        }   
}

const validateSocialAuth = async () => {
    const query = useNuxtApp().$safeJsonParse(JSON.stringify(route.query))
    const authType = query.authType
    if(authType){
        const token = query.authtoken
        let params = {
            "social_app": authType,
            "token": token,
            "login": 1
        }

        // cler auth params
        delete query.authtoken
        delete query.authType
        nextTick(() => router.replace({query})) 
        loggingIn.value = true
        const res = await userStore.login(params,{authType:authType})
        loggingIn.value = false;
        if(!res.status) {
            $toast(res.status, res.msg)
            return
        }
        
        mainStore.loginModal = false;
    }
}

const phoneNoPlaceholder = computed(()=>{
    if(config.public.MERCHANT == 'gucci13'){
        return '977-123-4567'
    }
    else if(config.public.MERCHANT == 'roiluck99'){
        return '066-123-4567'
    }
    else if(config.public.MERCHANT == 'uf9'){
        if(dashboardStore.data &&  dashboardStore.data.currency && dashboardStore.data.currency == 'AUD'){
            return '614-123-4567'
        }
        else if (dashboardStore.data &&  dashboardStore.data.currency && dashboardStore.data.currency == 'MYR'){
            return '016-123-4567'
        }
    }
    else return '095-123-4567'

})

onMounted(() => {
    validateSocialAuth()
    getSocialSetting()
})
</script>

<style>
.login-active-tab {
    color: var(--primary);
    position: relative;
    padding-bottom: 10px;
}

.login-active-tab::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    width: 100%;
    height: 4px;
    background-color: var(--primary);
    transform: translateX(-50%);
}

.icon-user-login path {
   fill: var(--primary)
}

.icon-email-login path{
    fill: var(--primary);
}

.forgot-pass-link {
	color: var(--primary)
}
</style>