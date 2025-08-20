<template>
    <div v-if='config.public.MERCHANT == "jw8" && dashboardStore.data.currency == "MYR"' class="myr-reg-modal">
        <div class="flex justify-between items-center border-b border-line py-3 pl-4 pr-[55px] bg-auth-modal-header">
            <div @click="mainStore.regModal = false" class="register-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <button type="button" @click="pageHandler('login')" class="btn reg-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ t('login') }}</button>
        </div>
        <Spinner class="mt-5" v-if="loadingSettings" />
        <div v-else class="px-[20px] md:px-[59px] bg-auth-modal text-auth-modal">
            <div class="relative text-center">
                <div class="font-bold uppercase text-auth-title pt-6 text-lg">{{ $t('sign_up') }}</div>
            </div>
            <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
                <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
                {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
            </div>
            <div class="mt-[10px]">
                <div v-show="step == 1">
                    <DForm @submit="verifyHandler" novalidate>
                        <div class="rounded-[5px] py-4 px-4 md:px-6 border border-color-line modal_reg_form_box reg_step_2">
                            <div class="text-auth-title text-center pb-5">{{ $t('enter_acc_info') }}</div>
                            <div class="grid grid-cols-10 gap-3 text-sm border-b border-line py-4">
                                <div class="col-span-4 font-bold reg-input-label">{{ $t('username') }}</div>
                                <div class="col-span-6 __input relative flex items-center justify-end">
                                    <input v-model="form.username" class="o-input !bg-transparent !p-0 !rounded-none !border-none text-right" :placeholder="$t('set_your_username')" :disabled="step == 3" autocapitalize="off">
                                </div>
                            </div>
                            <DError class="text-right" v-model="form.username" required minlength="8" maxlength="16" />
                            <!-- Phone number -->
                            <div class="relative border-b border-line py-2 text-right">
                                <PhoneInput :placeholder="config.public.MERCHANT == '8mbets' ? '1xxxxxxxxx' : $t('enter_your_mobileno')" v-model="form.mobileno" :disabled="authFeildsSetting.disableFields.includes('mobileno')" selectClass="phone-input"></PhoneInput>
                                <!-- <DError v-model="form.mobileno" required validphone /> -->
                                <div class="_df_ErrMsg" v-if="phoneError">{{ phoneError }}</div>
                            </div>

                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                <div class="col-span-4 font-bold reg-input-label">{{ $t('password') }}</div>
                                <div class="col-span-6 __input relative flex items-center justify-end">
                                    <PasswordInput v-model="form.pwd" :placeholder="$t('create_password')" selectClass="!py-0 !bg-transparent !pr-[30px] !rounded-none !border-none text-right" :disabled="step == 3"></PasswordInput>
                                </div>
                            </div>
                            <DError v-if="!authFeildsSetting.hiddenFields.includes('password')" class="text-right" v-model="form.pwd" required validpassword />

                            <div v-if="form.currency == 'MYR' && !authFeildsSetting.hiddenFields.includes('password')" class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                <div class="col-span-4 font-bold reg-input-label">{{ $t('confirm_password') }}</div>
                                <div class="col-span-6 __input relative flex items-center justify-end">
                                    <PasswordInput v-model="form.con_pwd" :placeholder="$t('type_password_again')" selectClass="!py-0 !bg-transparent !pr-[30px] !rounded-none !border-none text-right" :disabled="step == 3"></PasswordInput>
                                </div>
                            </div>
                            <DError v-if="form.currency != 'MYR' && !authFeildsSetting.hiddenFields.includes('password')" class="text-right" v-model="form.con_pwd" required :equalto="form.pwd" />
                            <!-- email -->
                            <!-- <div v-if="inputs?.email">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                    <div class="col-span-4 font-bold text-[#757575]">{{ $t('email') }}</div>
                                    <div class="col-span-6 __input relative flex items-center justify-end">
                                       <input v-model="form.email" class="o-input !bg-transparent !p-0 !rounded-none !border-none text-right" :placeholder="$t('enter_email')" :disabled="step == 3 || authFeildsSetting.disableFields.includes('email')">
                                    </div>
                                </div>
                                <DError v-if="inputs.email.required" class="text-right" v-model="form.email" validemail required minlength="8" />
                            </div> -->

                            <!-- dob -->
                            <div v-if="inputs?.dob">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                    <div class="col-span-4 font-bold reg-input-label">{{ $t('date_of_birth') }}</div>
                                    <div class="col-span-6 __input relative flex items-center justify-end">
                                        <DateInput :icon="false" selectClass="!bg-transparent !p-0 !rounded-none !border-none justify-end !text-sm" v-model="form.dob" />                                    
                                    </div>
                                </div>                                
                                <DError v-if="inputs.dob.required" class="text-right" v-model="form.dob" required />
                            </div>
                        </div>
                        <Checkbox class="order-1 md:order-2 w-full mt-6" v-model="form.tnc">
                            <div class="text-sm tnc-text" v-html="$t('signup_tnc', {link: `${localePath('/terms-and-conditions')}`})"></div>
                        </Checkbox>
                        <DError v-model="hascheckTnc" required />
                        <hr class="my-4"/>
                        <div class="relative flex justify-center">
                            <button v-if="!loading" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{step == 2 ? $t('next') : $t('submit')}}</button>
                            <Spinner v-else />
                        </div>  
                        <div v-if="FR8298 && !authFeildsSetting.type && socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                            <div><hr/></div>
                            <div>{{$t('or')}}</div>
                            <div><hr/></div>
                        </div>
                        <div v-if="FR8298 && !authFeildsSetting.type" class="flex justify-center items-center gap-2">
                            <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400" />
                        </div>
                    </DForm>
                </div>
                <div class="text-sm py-5 text-center reg-contact-us-text" v-html="$t('contact_cs', {link: `${localePath('/contact-us')}`})"></div>
            </div>

            <div class="rounded-[10px] overflow-hidden">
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
                                    <div style="width: 100%; padding-top: calc(100% / 1.7);"></div>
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
    <div v-else>
        <div class="flex justify-between items-center border-b border-line py-3 pl-4 pr-[55px] bg-auth-modal-header">
            <div @click="mainStore.regModal = false" class="register-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <button type="button" @click="pageHandler('login')" class="btn reg-login uppercase !text-sm md:!text-base !py-[5px]" style="min-width: 100px;">{{ t('login') }}</button>
        </div>
        
        <Spinner class="mt-5" v-if="loadingSettings" />
        <div v-else class="px-[20px] md:px-[59px] bg-auth-modal text-auth-modal">
            <div class="relative text-center">
                <div class="font-bold uppercase text-auth-title pt-6 text-lg">{{ $t('sign_up') }}</div>
            </div>
            <div class="relative">
                <div class="reg_step_box">
                    <div class="reg_step_line reg_step_line_1" :class="step > 1 ? 'active' : ''"></div>
                    <div class="reg_step_line reg_step_line_2" :class="step > 2 ? 'active' : ''"></div>
                    <div class="reg_step_content active">
                        <div class="reg_step_number">1</div>
                        <div v-if="config.public.ENV == 'production'" class="reg_step_text">{{$t("mobile_number")}}</div>
                    </div>
                    <div class="reg_step_content" :class="step > 1 ? 'active' : ''">
                        <div class="reg_step_number">2</div>
                        <div v-if="config.public.ENV == 'production'" class="reg_step_text">{{$t("username")}}</div>
                    </div>
                    <div class="reg_step_content" :class="step > 2 ? 'active' : ''">
                        <div class="reg_step_number">3</div>
                        <div v-if="config.public.ENV == 'production'" class="reg_step_text">{{$t("bank")}}</div>
                    </div>
                </div>
            </div>
            <div v-if="authFeildsSetting.type" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
                <span><svg class="w-4 h-4 ml-3 cursor-pointer auth-check" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" ></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" ></path></svg></span>
                {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
            </div>
            <div class="mt-[10px]">
                <div v-show="step == 1">
                    <DForm @submit="verifyPhone" novalidate>
                        <div class="rounded-[5px] modal_reg_form_box py-4 px-4 md:px-6 border">
                            <!--CURRENCY-->
                            <Select v-model="form.currency" :options="currencies" :disabled="authFeildsSetting.disableFields.includes('mobileno')" selectClass="login-select-currency-bg" dropdownClass="auth-skin" />

                            <!-- MOBILE -->
                            <div class="relative mt-4 login-inp-wrap">
                                <PhoneInput :placeholder="config.public.MERCHANT == '8mbets' ? '1xxxxxxxxx' : $t('enter_your_mobileno')" v-model="form.mobileno" :disabled="authFeildsSetting.disableFields.includes('mobileno')" ></PhoneInput>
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
                            <button v-if="!loading" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{$t('next')}}</button>
                            <Spinner v-else />
                        </div>  
                    </DForm>
                    <div v-if="FR8298 && !authFeildsSetting.type && socialSetting.length" class="mx-16 grid grid-cols-[1fr,auto,1fr] gap-4 my-3 items-center" >
                        <div><hr/></div>
                        <div>{{$t('or')}}</div>
                        <div><hr/></div>
                    </div>
                    <div v-if="FR8298 && !authFeildsSetting.type" class="flex justify-center items-center gap-2">
                        <SocialAuth v-for="app in socialSetting" :authType="app.name" btnClass="!border-gray-400" />
                    </div>
                </div>
                <div v-show="step == 2">
                    <DForm @submit="verifyHandler" novalidate>
                        <div class="rounded-[5px] py-4 px-4 md:px-6 border border-color-line modal_reg_form_box reg_step_2">
                            <div class="text-auth-title text-center pb-5">{{ $t('enter_acc_info') }}</div>
                            <div class="grid grid-cols-10 gap-3 text-sm border-b border-line py-4">
                                <div class="col-span-4 font-bold reg-input-label">{{ $t('username') }}</div>
                                <div class="col-span-6 __input relative flex items-center justify-end">
                                    <input v-model="form.username" class="o-input !bg-transparent !p-0 !rounded-none !border-none text-right" :placeholder="$t('set_your_username')" :disabled="step == 3" autocapitalize="off">
                                </div>
                            </div>
                            <DError class="text-right" v-model="form.username" required minlength="8" maxlength="16" />

                            <div v-if="!authFeildsSetting.hiddenFields.includes('password')" class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                <div class="col-span-4 font-bold reg-input-label">{{ $t('password') }}</div>
                                <div class="col-span-6 __input relative flex items-center justify-end">
                                    <PasswordInput v-model="form.pwd" :placeholder="$t('create_password')" selectClass="!py-0 !bg-transparent !pr-[30px] !rounded-none !border-none text-right" :disabled="step == 3"></PasswordInput>
                                </div>
                            </div>
                            <DError v-if="!authFeildsSetting.hiddenFields.includes('password')" class="text-right" v-model="form.pwd" required validpassword />

                            <div v-if="form.currency != 'MYR' && !authFeildsSetting.hiddenFields.includes('password')" class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                <div class="col-span-4 font-bold reg-input-label">{{ $t('confirm_password') }}</div>
                                <div class="col-span-6 __input relative flex items-center justify-end">
                                    <PasswordInput v-model="form.con_pwd" :placeholder="$t('type_password_again')" selectClass="!py-0 !bg-transparent !pr-[30px] !rounded-none !border-none text-right" :disabled="step == 3"></PasswordInput>
                                </div>
                            </div>
                            <DError v-if="form.currency != 'MYR' && !authFeildsSetting.hiddenFields.includes('password')" class="text-right" v-model="form.con_pwd" required :equalto="form.pwd" />

                            <!-- email -->
                            <div v-if="inputs?.email">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                    <div class="col-span-4 font-bold reg-input-label">{{ $t('email') }}</div>
                                    <div class="col-span-6 __input relative flex items-center justify-end">
                                       <input v-model="form.email" class="o-input !bg-transparent !p-0 !rounded-none !border-none text-right" :placeholder="$t('enter_email')" :disabled="step == 3 || authFeildsSetting.disableFields.includes('email')" autocapitalize="off">
                                    </div>
                                </div>
                                <DError v-if="inputs.email.required" class="text-right" v-model="form.email" validemail required minlength="8" />
                            </div>

                            <!-- dob -->
                            <div v-if="inputs?.dob">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                    <div class="col-span-4 font-bold reg-input-label">{{ $t('date_of_birth') }}</div>
                                    <div class="col-span-6 __input relative flex items-center justify-end">
                                        <DateInput :icon="false" selectClass="!bg-transparent !p-0 !rounded-none !border-none justify-end !text-sm" v-model="form.dob" />                                    
                                    </div>
                                </div>                                
                                <DError v-if="inputs.dob.required" class="text-right" v-model="form.dob" required />
                            </div>
                        </div>

                        <div class="rounded-[5px] py-4 px-4 md:px-6 border border-color-line modal_reg_form_box reg_step_2 mt-4">
                            <Collapse ref="affCollapse">
                                <template #head="{opened}">
                                    <div class="text-xs md:text-sm mb-[5px] md:mb-0 flex items-center justify-between">
                                        <div class="font-bold referral-label">{{$t("referral_slash_affiliate")}}&#32;<span class="text-[12px]">&#40;{{$t("if_any")}}&#41;</span></div>
                                        <svg class="referral_arrow" :class="opened ? '' : 'close'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                            <path class="referral-arrow-path" d="M288.662 352H31.338c-17.818 0-26.741-21.543-14.142-34.142l128.662-128.662c7.81-7.81 20.474-7.81 28.284 0l128.662 128.662c12.6 12.599 3.676 34.142-14.142 34.142z"/>
                                        </svg>
                                    </div>
                                </template>
                                <template #body>
                                    <div class="border-b border-color-line">
                                        <input v-model="form.ref" class="o-input !bg-transparent !px-0 !rounded-none !border-none" :placeholder="$t('enter_referral_code')" :disabled="refInput" autocapitalize="off">
                                    </div>
                                </template>
                            </Collapse>
                        </div>

                        <Checkbox class="order-1 md:order-2 w-full mt-6" v-model="form.tnc">
                            <div class="text-sm tnc-text" v-html="$t('signup_tnc', {link: `${localePath('/terms-and-conditions')}`})"></div>
                        </Checkbox>
                        <DError v-model="hascheckTnc" required />
                        <hr class="my-4"/>
                        <div class="relative flex justify-center">
                            <button v-if="!loading" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{step == 2 ? $t('next') : $t('submit')}}</button>
                            <Spinner v-else />
                        </div>  
                    </DForm>
                </div>
                <div v-show="step == 3">
                    <DForm @submit="verifyHandlerStep3" novalidate>
                        <div class="rounded-[5px] py-4 px-4 md:px-6 border border-color-line modal_reg_form_box reg_step_2">
                            <div class="text-auth-title text-center pb-5">{{ $t('enter_acc_info') }}</div>
                            
                            <template v-if="!checkBankname">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                    <div class="col-span-4 font-bold reg-input-label">
                                        <div>{{ config.public.MERCHANT == "jw8" && selectedCurrency && selectedCurrency.currency == "THB" ? $t('name_surname') : $t('full_name') }}</div>
                                        <div class="text-[12px]">&#40;{{$t("same_as_bank")}}&#41;</div>
                                    </div>
                                    <div class="col-span-6 relative flex items-center">
                                        <input v-model="form.fullname" @input="$filterNameInput" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="$t('enter_your_fullname')" autocapitalize="off">
                                    </div>
                                </div>
                                <DError class="text-right" v-model="form.fullname" required maxlength="128" minlength="3" />
                            </template>

                            <div v-if="inputs?.bank_account_no">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4 items-center">
                                    <div class="col-span-4 font-bold reg-input-label">{{ $t('bank_name') }}</div>
                                    <div class="col-span-6 __input relative flex items-center justify-end">
                                        <Select v-model="form.bank" :options="bankList" selectClass="!rounded-none !border-0 !py-0 !pr-[35px] !bg-transparent" dropdownClass="auth-skin" />
                                    </div>
                                </div>
                                <DError v-if="inputs.bank_account_no.required" class="text-right" v-model="form.bank" required />
                            </div>

                            <!--6173-->
                            <template v-if="checkBankname">
                                <div v-if="inputs?.bank_account_no">
                                    <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4 items-center">
                                        <div class="col-span-4 font-bold reg-input-label">{{ $t('bank_account_number') }}</div>
                                        <div class="col-span-6 __input relative flex items-center justify-end relative gap-3">
                                            <input v-model="form.accno" :minlength="min_account_number" :maxlength="max_account_number" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="$t('please_enter_account_number')" :disabled="bankAccVerified">
                                            <template v-if="isVerify">
                                                <button v-if="verify == 'verifying'"  type="button" class="rounded-[5px] bg-info w-[30px] flex-shrink-0 p-1">
                                                    <svg class="w-[14px] mx-auto rotate" xmlns="http://www.w3.org/2000/svg" width="22.909" height="24" viewBox="0 0 22.909 24"><path d="M6.545 12a1.09 1.09 0 0 0-1.09-1.091H1.091a1.091 1.091 0 0 0 0 2.182h4.364A1.09 1.09 0 0 0 6.545 12m15.273-1.091h-2.182a1.091 1.091 0 1 0 0 2.182h2.182a1.091 1.091 0 0 0 0-2.182M12 6.545a1.09 1.09 0 0 0 1.091-1.091V1.091a1.091 1.091 0 0 0-2.182 0v4.364A1.09 1.09 0 0 0 12 6.545m0 10.91a1.09 1.09 0 0 0-1.091 1.091v4.364a1.091 1.091 0 1 0 2.182 0v-4.364A1.09 1.09 0 0 0 12 17.455M5.062 3.514a1.094 1.094 0 0 0-1.547 1.547l3.086 3.086a1.091 1.091 0 1 0 1.543-1.543Zm12.336 12.343a1.091 1.091 0 1 0-1.543 1.543l3.086 3.086a1.091 1.091 0 0 0 1.543-1.543Zm-10.797 0-3.086 3.086a1.091 1.091 0 0 0 1.543 1.543L8.144 17.4a1.091 1.091 0 0 0-1.543-1.543" fill="#707070"/></svg>
                                                </button>
                                                <button v-else-if="verify == 'verified'" @click="clearBankName" type="button"><img src="~/assets/img/icons/close.svg" alt="close" width="14"></button>
                                            </template>
                                        </div>
                                    </div>
                                    <DError v-if="inputs.bank_account_no.required" class="text-right" v-model="form.accno" required />
                                </div>
                                <div v-if="showBankBranch">
                                    <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4 items-center">
                                        <div class="col-span-3 font-bold reg-input-label">{{ bankBranchDisplay }}</div>
                                        <div class="col-span-7 relative">
                                            <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="bankBranchDisplay">
                                            <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="bankBranchDisplay">
                                            <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="bankBranchDisplay">
                                        </div>
                                    </div>
                                    <DError class="text-right" v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                                </div>
                            </template>
                            <template v-else>
                                <div v-if="inputs?.bank_account_no">
                                    <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4">
                                        <div class="col-span-4 font-bold textreg-input-label">{{ $t('bank_account_number') }}</div>
                                        <div class="col-span-6 __input relative flex items-center justify-end">
                                            <input v-model="form.accno" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="$t('please_enter_account_number')">
                                        </div>
                                    </div>
                                    <DError v-if="inputs.bank_account_no.required" class="text-right" v-model="form.accno" required />
                                </div>
                                <div v-if="showBankBranch">
                                    <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4 items-center">
                                        <div class="col-span-3 font-bold reg-input-label">{{ bankBranchDisplay }}</div>
                                        <div class="col-span-7 relative">
                                            <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="bankBranchDisplay">
                                            <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="bankBranchDisplay">
                                            <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="bankBranchDisplay">
                                        </div>
                                    </div>
                                    <DError class="text-right" v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                                </div>
                            </template>

                            <div v-if="checkBankname && showAccName">
                                <div class="grid grid-cols-10 gap-3 text-sm border-b border-color-line py-4 items-center">
                                    <div class="col-span-3 font-bold reg-input-label">{{ $t('fullname_accountholdername') }}</div>
                                    <div class="col-span-7 relative">
                                        <input v-model="form.fullname" @input="$filterNameInput" class="o-input !p-0 !rounded-none !border-none text-right !bg-transparent" :placeholder="$t('enter_your_fullname')" :disabled="fullnameDisable" autocapitalize="off">
                                    </div>
                                </div>
                                <DError class="text-right" v-model="form.fullname" required maxlength="128" minlength="3" />
                            </div>
                        </div>

                        <hr class="my-4"/>
                        <div class="relative flex justify-center">
                            <button v-if="!loading" type="submit" class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-1/2">{{submitBtnDisplay}}</button>
                            <Spinner v-else />
                            <p v-if="loadingVerify" class="text-sm font-bold text-center check_bank_acc">{{$t("processing_please_wait_a_moement")}}</p>
                        </div>  
                    </DForm>
                </div>
                <div class="text-sm py-5 text-center reg-contact-us-text" v-html="$t('contact_cs', {link: `${localePath('/contact-us')}`})"></div>
            </div>

            <div class="rounded-[10px] overflow-hidden">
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
                                    <div style="width: 100%; padding-top: calc(100% / 1.7);"></div>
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
const { $api, $toast, $getCurrency, $trackEvent,$pub } = useNuxtApp()
const currency = $getCurrency()
const { t } = useI18n()
const dashboardStore = useDashboardStore();
const pageHandler = inject('pageHandler')
const step = ref(1)
const FR8298 =  ['jw8','uea8', 'champ191'].includes(config.public.MERCHANT)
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
const {
    socialSetting,
    socialSettingSetup,
    authFeildsSetting,
    requestUserStatus
} = useSocialAuth()
const isVerify = computed(() => {
    return bankList.value.filter(i => i.value == form.value.bank)[0]?.verify
})
const checkBankname = computed(() => {
    return ['jw8','gcwin99','siam66','roiluck99','champ191','uea8'].indexOf(config.public.MERCHANT) > -1 && dashboardStore.ready && dashboardStore.data.currency == 'THB'
})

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
    if (dashboardStore.data.currency == 'THB') {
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

const min_account_number = ref(0)
const max_account_number = ref(0)

const loadingVerify = ref(false)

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
    }
})

const hascheckTnc = computed(() => {
    return form.value.tnc ? 'yes' : ''
})
const stepActive = computed(() => {
    return [2,3].indexOf(step.value) > -1
})
const loading = ref(false)
const mainStore = useMainStore()
const backHandler = () => {
    if (step.value == 1) {
        mainStore.regModal = false
    } else if (step.value == 2) {
        step.value = 1
    } else if (step.value == 3) {
        step.value = 2
    }
}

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

const affCollapse = ref();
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

    //if otp not required, skip verify otp
    if (!inputs.value.mobile_tac) {
        step.value = 2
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
    step.value = 2
    nextTick(() => {
        if (refInput.value) {
            affCollapse.value.triggleExpand();
            affCollapse.value.triggerUncollapsible();
        }
    })
}

const verifyHandler = async (e) => {
    if (!e.isValid) return
    loading.value = true
    let param = {
        username: form.value.username,
        new_password: form.value.pwd,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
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
    
    loading.value = true
    let param = {
        username: form.value.username,
        new_password: form.value.pwd,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, '')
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
    let param = {
        username: form.value.username,
        firstname: form.value.fullname.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, ""),
        new_password: form.value.pwd,
        country: selectedCurrency.value.abr,
        country_code: selectedCurrency.value.code,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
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
            "login": 1,
            "currency":$getCurrency()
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
    mainStore.regModal = false;
    mainStore.successRegisterModal = true;
    mainStore.successRegisterData = {
        username: form.value.username,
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

//get bank
const bankList = ref([])
const countryStore = useCountryStore()

//this is for mobile country code
const selectedCurrency = computed(() => {
    if (countryStore.ready) {
        if (config.public.REGISTER_CURRENCY_LOCK) {
            let c_code = form.value.mobileno?.split('-')?.[0]
            return countryStore.data.filter(i => i.code == c_code)?.[0] || null
        }

        // if (!form.value.mobileno) {
        //     let currency = $getCurrency()
        //     return countryStore.data.filter(i => i.currency == currency)?.[0] || null
        // }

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
            form.value.currency = $getCurrency()
         if (config.public.REGISTER_CURRENCY_LOCK) { 
            let mobileNumber = form.value.mobileno.split('-')[1] || ''
            form.value.mobileno = `${countryStore.data.filter(i => i.currency == form.value.currency)?.[0]?.code}-${mobileNumber}` 
        }
    })

}

//get banks when go to step 2
watch(() =>  step.value, async (s) => {
    if (s==2 && typeof inputs.value.bank_account_no !== 'undefined' && bankList.value.length < 1) {
        await getBanks()
    }
})

onMounted(() => {
    getSettings()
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