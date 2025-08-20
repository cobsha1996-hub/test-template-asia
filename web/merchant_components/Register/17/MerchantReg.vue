<template>
    <!-- Web Version -->

    <!-- mobile slider -->
    <div class="container relative register-container-bg md:bg-body" :style="`min-height: calc(var(--window-height) - ${mainStore.topBarHeight}px`">
        <div class="block md:hidden register-form-bg w-full h-auto p-4 md:p-8 rounded-md">
            <div class="block md:hidden rounded-[8px] overflow-hidden">
                <div v-if="!bannerStore.ready" class="skeleton w-full">
                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                </div>
                <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                    <CardSlider :cards="banners" v-model="slide"
                        :config="{ maxDegree: 0, cardDistance: 0, maxScale: 0 }" :aspectStyle="3.2">
                        <template #default={card}>
                            <div @click="goBannerURL(card.link)" class="relative overflow-hidden"
                                :class="card.link ? 'cursor-pointer' : ''">
                                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id"
                                    :src="isMobile ? card.mobile_img : card.desktop_img" :alt="`banner_${card.id}`" />
                            </div>
                        </template>
                    </CardSlider>
                </div>
            </div>
            <div class="block md:hidden my-10 text-center">
                <div class="lg:text-2xl md:text-xl text-lg font-bold reg-page-welcome-text">{{
                    $t('register_welcome', {
                        merchant: config.public.TITLE
                    }) }}</div>
                <div class="lg:text-xl md:text-lg text-base font-medium reg-page-catchphrase-text">{{
                    $t('register_catchphrase')
                }}</div>
            </div>
            <div class="flex md:hidden flex-row justify-around w-full gap-2 md:gap-3 py-0 md:py-4">
                <div class="text-center flex flex-col items-center justify-start">
                    <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                        <img :src="$pub(`/img/register/img_1.png`)" alt="icon-img_1">
                    </div>
                    <div class="text-center mt-2">
                        <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                            {{
                                $t('register_subtitle_1') }}</div>
                        <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                            $t('register_subcontent_1') }}</div>
                    </div>
                </div>
                <div class="text-center flex flex-col items-center justify-start">
                    <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                        <img :src="$pub(`/img/register/img_2.png`)" alt="icon-img_2">
                    </div>
                    <div class="text-center mt-2">
                        <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                            {{
                                $t('register_subtitle_2') }}</div>
                        <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                            $t('register_subcontent_2') }}</div>
                    </div>
                </div>
                <div class="text-center flex flex-col items-center justify-start">
                    <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                        <img :src="$pub(`/img/register/img_3.png`)" alt="icon-img_3">
                    </div>
                    <div class="text-center mt-2">
                        <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                            {{
                                $t('register_subtitle_3') }}</div>
                        <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                            $t('register_subcontent_3') }}</div>
                    </div>
                </div>
            </div>
            <div class="md:flex flex-row items-center justify-center my-6 md:my-0 hidden pt-0 md:pt-10">
                <div class="flex justify-center h-[40px] sm:h-[50px] md:h-[60px] lg:h-[70px] aspect-square">
                    <img :src="$pub(`/img/register/register_regulate.png`)" alt="icon-register_regulate">
                </div>
                <div class="ps-3">
                    <p class="text-[10px] font-bold reg-page-regulate-text">{{ $t("register_regulate_title") }}</p>
                    <p class="text-[8px] reg-page-regulate-text">{{ $t("register_regulate_desc") }}</p>
                </div>
            </div>
        </div>
        <div class="hidden md:block md:text-xl font-bold reg-page-action-text md:py-5 py-5 px-7">
            {{ $t('create_account_2') }}
        </div>

        <div class="flex md:flex-row gap-3">
            <div class="w-[50%] md:max-w-[500px] max-w-full md:min-w-[300px] min-w-full  relative">
                <div
                    class="block md:hidden md:text-2xl text-xl font-bold reg-page-action-text !text-black pt-5  pb-0 px-7 register-container-bg">
                    {{ $t('create_account_2') }}
                </div>
                <div class="relative block md:hidden mb-[150px]">
                    <div class="absolute z-10 flex justify-around w-full my-6 max-w-[367px] left-0 right-0 mx-auto">
                        <div class="max-w-[120px] text-center">
                            <span
                                class="active-step-bg text-[var(--reg-step-active-text-color)] rounded-full mx-auto text-xl mb-2 font-bold flex items-center justify-center w-[45px] h-[45px]">1</span>
                        </div>
                        <div class="max-w-[120px] text-center">
                            <span
                                :class="{ 'active-step-bg text-[var(--reg-step-active-text-color)]': stepActive, 'text-[var(--reg-step-text-color)] mb-2 step-bg': step == 1 }"
                                class="mx-auto text-xl rounded-full font-bold flex items-center justify-center text-center w-[45px] h-[45px]">2</span>
                        </div>
                    </div>
                    <div :class="stepActive ? 'active-step-bg' : 'step-bg'"
                        class="h-[5px]  w-[160px] mx-auto absolute top-[45px] left-0 right-0"></div>
                </div>
                <div class="w-full md:max-w-[500px] max-w-full md:min-w-[300px] min-w-full  animate-pulse"
                    v-if="loadingSettings">
                    <div class="w-[100%] h-[calc(100vh-98px)] md:h-[calc(100vh-170px)] rounded-none md:rounded-md"
                        style="background-color: rgba(223, 224, 224, 0.4)"></div>
                </div>
                <div v-else
                    class="px-7 py-0 md:py-8 md:px-8 register-container-bg rounded-none md:rounded-md relative"
                    :style=" !isMobile ?`min-height: calc(var(--window-height) - ${mainStore.topBarHeight + mainStore.topbarMenuHeight + 100}px`: ''">
                    <div class="relative hidden md:block">
                        <div class="absolute z-10 flex justify-around w-full my-6 max-w-[367px] left-0 right-0 mx-auto">
                            <div class="max-w-[120px] text-center">
                                <span
                                    class="active-step-bg text-[var(--reg-step-active-text-color)] rounded-full mx-auto text-xl mb-2 font-bold flex items-center justify-center w-[45px] h-[45px]">1</span>
                            </div>
                            <div class="max-w-[120px] text-center">
                                <span
                                    :class="{ 'active-step-bg text-[var(--reg-step-active-text-color)]': stepActive, 'text-[var(--reg-step-text-color)] mb-2 step-bg': step == 1 }"
                                    class="mx-auto text-xl rounded-full font-bold flex items-center justify-center text-center w-[45px] h-[45px]">2</span>
                            </div>
                        </div>
                        <div :class="stepActive ? 'active-step-bg' : 'step-bg'"
                            class="h-[5px]  w-[160px] mx-auto absolute top-[45px] left-0 right-0"></div>
                    </div>
                    <div class="mt-0 md:mt-[150px] relative">
                        <div v-show="step == 1">
                            <DForm @submit="verifyPhone" novalidate>
                                <div class="w-full">
                                    <!--CURRENCY-->
                                    <div>
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('currency') }}</span>
                                        </div>
                                        <Select v-model="form.currency" :options="currencies"
                                            selectClass="login-select-currency-bg" />
                                    </div>
                                    <!-- MOBILE -->
                                    <div class="relative mt-2 md:mt-4">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('mobile_number') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <div class="w-full">
                                                <PhoneInputMobileView :placeholder="$t('mobile_number')"
                                                    :register="true" v-model="form.mobileno"
                                                    class="phone_input_container"
                                                    :inputClass="`reg-page-input ${mobileNumber.length >= mobileNumberMin ? 'valid' : ''}`"
                                                    selectClass="reg-select" textClass="reg-input">
                                                </PhoneInputMobileView>
                                            </div>
                                            <div class="md:flex justify-center -mr-6 items-center hidden reg-page-valid-tick df_ValidIcon"
                                                id="df_mobileNumber">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_mobileNumber" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="mobileNumber" :minlength="mobileNumberMin"
                                            :maxlength="mobileNumberMax" required :messages="{
                                                required: $t('register_contactnumber_enter'),
                                                minlength: $t('register_contactnumber_condition'),
                                                maxlength: $t('register_contactnumber_condition'),
                                            }" />
                                    </div>
                                    <!-- MOBILE TAC -->
                                    <div v-if="inputs?.mobile_tac" class="relative mt-4 login-inp-wrap">
                                        <div class="flex items-center mt-2">
                                            <OtpInput :inputId="isAutomationPage ? 'pgt_modal_signup_otp' : null"
                                                :placeholder="$t('enter_otp_to_verify')" v-model="form.mobile_tac"
                                                storageKey="register" ref="otpInput"
                                                @request="requestOTP({ isValid: true })" inputClass="login-inp">
                                                <div>
                                                    <DError v-if="inputs.mobile_tac.required" v-model="form.mobile_tac"
                                                        required />
                                                </div>
                                            </OtpInput>
                                        </div>
                                    </div>
                                </div>
                                <div class="relative flex justify-center mt-8 mb-6">
                                    <button v-if="!loading" type="submit"
                                        class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-full">{{
                                            $t('next') }}</button>
                                    <Spinner v-else />
                                </div>
                            </DForm>
                        </div>
                        <div v-show="step == 2 || step == 3">
                            <DForm @submit="verifyHandler" novalidate>
                                <div class="flex flex-col gap-2 md:gap-4">
                                    <!--CURRENCY-->
                                    <div>
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('currency') }}</span>
                                        </div>
                                        <Select v-model="form.currency" :options="currencies"
                                            selectClass="login-select-currency-bg" disabled />
                                    </div>
                                    <!-- MOBILE -->
                                    <div class="relative">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end">
                                            <span class="hidden md:block">{{ $t('mobile_number') }}</span>
                                            <span class="text-[#222930] ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <div class="w-full">
                                                <PhoneInputMobileView :placeholder="$t('mobile_number')"
                                                    :register="true" v-model="form.mobileno" disabled
                                                    class="phone_input_container disabled"
                                                    :inputClass="`reg-page-input disabled ${mobileNumber.length >= mobileNumberMin ? 'valid' : ''}`"
                                                    selectClass="reg-select disabled" textClass="reg-input">
                                                </PhoneInputMobileView>
                                            </div>
                                        </div>
                                        <DError target="#df_mobileNumber" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="mobileNumber" :minlength="mobileNumberMin"
                                            :maxlength="mobileNumberMax" required :messages="{
                                                required: $t('register_contactnumber_enter'),
                                                minlength: $t('register_contactnumber_condition'),
                                                maxlength: $t('register_contactnumber_condition'),
                                            }" />
                                    </div>
                                    <!-- USERNAME -->
                                    <div>
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('username') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <input v-model="form.username"
                                                class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                :class="{ 'valid': form.username.length >= 8 }"
                                                :placeholder="$t('username')" autocapitalize="off">
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon"
                                                id="df_username">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_username" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="form.username" required minlength="8" maxlength="16" :messages="{
                                                required: $t('register_username_enter'),
                                                minlength: $t('register_username_condition'),
                                                maxlength: $t('register_username_condition'),
                                            }" />
                                    </div>

                                    <!-- PASSWORD -->
                                    <div>
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('password') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <div class="w-full">
                                                <PasswordInput v-model="form.pwd" :placeholder="$t('create_password')"
                                                    :selectClass="`login-select-currency-bg reg-page-input reg-input !text-md w-full py-[10px] !rounded-md px-4 ${form.pwd.length >= 8 ? 'valid' : ''}`">
                                                </PasswordInput>
                                            </div>
                                            <div class="md:flex justify-center -mr-6 items-center hidden reg-page-valid-tick df_ValidIcon"
                                                id="df_password">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_password" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="form.pwd" required validpassword :messages="{
                                                required: $t('register_password_enter')
                                            }" />
                                    </div>

                                    <!-- PASSWORD CONFIRMATION -->

                                    <div>
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('confirm_password') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <div class="w-full">
                                                <PasswordInput v-model="form.con_pwd"
                                                    :placeholder="$t('type_password_again')"
                                                    selectClass="login-select-currency-bg reg-page-input reg-input !text-md w-full py-[10px] !rounded-md px-4"
                                                    :disabled="step == 3"></PasswordInput>
                                            </div>
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon"
                                                id="con_pwd">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#con_pwd" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="form.con_pwd" required :equalto="form.pwd" :messages="{
                                                required: $t('register_passwordconfirm_enter'),
                                                equalto: $t('register_passwordconfirm_match')
                                            }" />
                                    </div>

                                    <!-- EMAIL -->
                                    <div v-if="inputs?.email">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('email') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>

                                        <div class="flex flex-row justify-between gap-1">
                                            <input v-model="form.email"
                                                class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                :placeholder="$t('enter_email')" :disabled="step == 3" autocapitalize="off">
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon"
                                                id="df_email">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_email" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="form.email" required validemail minlength="8" :messages="{validemail: `${$t('register_email_enter_valid', { valid_email: 'example@email.com' })}` }" />
                                    </div>

                                    <!-- DOB -->
                                    <div v-if="inputs?.dob">
                                        <div
                                            class="hidden md:flex text-sm font-medium -mb-2 md:mb-0 md:pb-1 justify-end md:justify-start">
                                            <span class="block">{{ $t('date_of_birth') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div
                                            class="flex flex-row justify-between gap-1 border border-color-line py-[10px] px-[1.5rem] rounded">
                                            <div
                                                class="md:hidden flex text-sm font-medium -mb-2 md:mb-0 md:pb-1 justify-end md:justify-start">
                                                <span>{{ $t('date_of_birth') }}</span>
                                                <span class="text-red-700 ml-1 text-[16px]">*</span>
                                            </div>
                                            <DateInput :icon="false"
                                                selectClass="reg-page-input !bg-transparent !p-0 !rounded-none !border-none justify-end !text-sm"
                                                v-model="form.dob" :disabled="step == 3" />
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon -mr-[50px]"
                                                id="df_dob">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_dob" class="text-left ms-[14px] pt-[7px] -mb-2"
                                            v-model="form.dob" required />
                                    </div>

                                    <!-- banks -->
                                    <div v-if="inputs?.bank_account_no">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('full_name') }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <input type="text" v-model="form.fullname" @input="$filterNameInput"
                                                class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                :placeholder="$t('enter_your_fullname')" :disabled="step == 3" autocapitalize="off">
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon"
                                                id="df_fullname">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_fullname" class="text-right" v-model="form.fullname"
                                            required maxlength="128" minlength="3" />
                                    </div>

                                    <div v-if="inputs?.bank_account_no">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ $t('bank') }}</span>
                                            <span v-if="inputs?.bank_account_no?.required"
                                                class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <Select v-model="form.bank" :options="bankList"
                                            :placeholder="$t('please_enter_account_number')" class="reg-page-input"
                                            selectClass="login-select-currency-bg reg-select !rounded-[6px]" />
                                        <DError v-if="inputs?.bank_account_no?.required" class="text-right"
                                            v-model="form.bank" required />
                                    </div>

                                    <!-- BANK ACC -->
                                    <div v-if="inputs?.bank_account_no">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ config.public.MERCHANT == 'mmyg77' ?
                                                $t('account_number_hp_no') :
                                                $t('account_number') }}</span>
                                            <span v-if="inputs?.bank_account_no?.required"
                                                class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>

                                        <div class="flex flex-row justify-between gap-1">
                                            <input v-model="form.accno"
                                                class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden"
                                                :placeholder="$t('please_enter_account_number')" :disabled="step == 3">
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon"
                                                id="df_accno">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_accno" v-if="inputs?.bank_account_no?.required"
                                            class="text-left ms-[14px] pt-[7px] -mb-2" v-model="form.accno" required />
                                    </div>

                                    <div v-if="showBankBranch">
                                        <div
                                            class="text-sm font-medium -mb-2 md:mb-0 md:pb-1 flex justify-end md:justify-start">
                                            <span class="hidden md:block">{{ bankBranchDisplay }}</span>
                                            <span class="text-red-700 ml-1 text-[16px]">*</span>
                                        </div>
                                        <div class="flex flex-row justify-between gap-1">
                                            <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden" :placeholder="bankBranchDisplay" minlength="bankBranchMin" :maxlength="bankBranchMax" :disabled="step == 3">
                                            <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden" :placeholder="bankBranchDisplay" minlength="bankBranchMin" :maxlength="bankBranchMax" :disabled="step == 3">
                                            <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-2 px-4 !rounded-md !overflow-hidden" :placeholder="bankBranchDisplay" minlength="bankBranchMin" :maxlength="bankBranchMax" :disabled="step == 3">
                                            <div class="md:flex justify-center -mr-6 items-center hidden df_ValidIcon"
                                                id="df_bank_bsb">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                    viewBox="0 0 23.248 22.981" class="reg-page-valid-tick">
                                                    <path id="verified"
                                                        d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                        transform="translate(-0.192 -0.38)" fill="currentColor" />
                                                </svg>
                                            </div>
                                        </div>
                                        <DError target="#df_bank_bsb" class="text-left ms-[14px] pt-[7px] -mb-2" v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                                    </div>
                                </div>
                                <!-- 
                                <Checkbox class="order-1 md:order-2 w-full mt-6" v-model="form.tnc">
                                    <div class="text-sm tnc-text"
                                        v-html="$t('signup_tnc', { link: `${localePath('/terms-and-conditions')}` })">
                                    </div>
                                </Checkbox>
                                <DError v-model="hascheckTnc" required /> -->
                                <!-- REFERRAL/AFFILIATE -->
                                <div>
                                    <Collapse ref="affCollapse" class="reg-page-input reg-aff relative my-4">
                                        <template #head="{ opened }">
                                            <div class="text-sm mb-[2px] flex items-center justify-between"
                                                :class="opened ? '' : 'referral-line'">
                                                <div class="reg-page-aff-input-label text-sm mt-[6px]">{{
                                                    $t("referral_slash_affiliate") }}&#32;<span
                                                        class="text-[12px]"></span></div>
                                                <svg xmlns="http://www.w3.org/2000/svg" class="referral_arrow"
                                                    :class="opened ? '' : 'close'" width="11.988" height="6.981"
                                                    viewBox="0 0 11.988 6.981">
                                                    <path class="fill-[#757575]"
                                                        d="M-1400.884,751.465a1,1,0,0,1-.707-.293,1,1,0,0,1,0-1.414l4.981-4.981a1,1,0,0,1,1.412,0l5.008,4.981a1,1,0,0,1,0,1.414,1,1,0,0,1-1.414,0l-4.3-4.277-4.275,4.275A1,1,0,0,1-1400.884,751.465Z"
                                                        transform="translate(1401.884 -744.484)" fill="#fff" />
                                                </svg>
                                            </div>
                                        </template>
                                        <template #body="{ opened }">
                                            <div>
                                                <div class="flex flex-row justify-between gap-1">
                                                    <div class="w-full">
                                                        <input v-model="form.ref"
                                                            class="o-input login-select-currency-bg reg-page-input reg-input !text-md w-full py-[10px] !rounded-md px-4"
                                                            :class="{ 'valid': form.ref.length >= 4 && opened }"
                                                            :placeholder="$t('enter_referral_code')"
                                                            :disabled="refInput" autocapitalize="off">
                                                    </div>
                                                    <div v-if="form.ref.length >= 4 && opened"
                                                        class="md:flex justify-center absolute -right-6 translate-y-[50%] items-center hidden reg-page-valid-tick">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                            viewBox="0 0 23.248 22.981">
                                                            <path id="verified"
                                                                d="M22.934,12.134A2.631,2.631,0,0,0,23.4,10.1a2.672,2.672,0,0,0-1.129-1.764L20.7,7.273a.524.524,0,0,1-.226-.4l-.14-1.882a2.656,2.656,0,0,0-.957-1.86,2.7,2.7,0,0,0-2-.624L15.5,2.7a.507.507,0,0,1-.441-.161L13.74,1.187a2.7,2.7,0,0,0-3.85,0L8.567,2.541a.507.507,0,0,1-.441.161L6.255,2.509A2.71,2.71,0,0,0,3.3,4.993l-.14,1.882a.543.543,0,0,1-.237.409L1.362,8.348A2.69,2.69,0,0,0,.7,12.134L1.8,13.672a.538.538,0,0,1,.075.462l-.516,1.817a2.7,2.7,0,0,0,.269,2.075A2.667,2.667,0,0,0,3.3,19.285l1.828.462a.527.527,0,0,1,.355.3l.774,1.721a2.687,2.687,0,0,0,3.624,1.323l1.7-.817a.524.524,0,0,1,.473,0l1.7.817a2.623,2.623,0,0,0,1.161.269,2.746,2.746,0,0,0,.925-.161,2.717,2.717,0,0,0,1.538-1.43l.774-1.721a.527.527,0,0,1,.355-.3l1.828-.462a2.682,2.682,0,0,0,1.925-3.334l-.505-1.817a.538.538,0,0,1,.075-.462Zm-6.2-2-4.99,4.99a2.389,2.389,0,0,1-3.355,0L6.9,13.639a1.161,1.161,0,0,1,0-1.656,1.181,1.181,0,0,1,1.656,0l1.484,1.484,5.043-4.99a1.167,1.167,0,1,1,1.645,1.656Z"
                                                                transform="translate(-0.192 -0.38)"
                                                                fill="currentColor" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </template>
                                    </Collapse>
                                </div>
                                <div class="relative flex justify-center mt-8">
                                    <button v-if="!loading"
                                        :id="isAutomationPage ? 'pgt_modal_signup_submit_btn' : null" type="submit"
                                        class="btn primary !block mx-auto uppercase !py-[5px] rounded-md w-full">{{ step
                                            == 2 ? submitBtnDisplay :
                                            $t('submit') }}</button>
                                    <Spinner v-else />
                                </div>
                            </DForm>
                        </div>
                        <div class="text-sm py-5 text-center reg-contact-us-text flex w-full justify-center gap-2">
                            <div>{{ $t('already_have_an_account_question_mark') }}</div>
                            <button @click="triggerLogin" type="button" class="underline text-[var(--primary)]">{{
                                $t('login') }}</button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="hidden md:block register-form-bg w-full h-auto p-4 md:p-8 rounded-md">
                <div class="hidden md:block rounded-[8px] overflow-hidden">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                        <CardSlider :cards="banners" v-model="slide"
                            :config="{ maxDegree: 0, cardDistance: 0, maxScale: 0 }" :aspectStyle="3.2">
                            <template #default={card}>
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden"
                                    :class="card.link ? 'cursor-pointer' : ''">
                                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id"
                                        :src="isMobile ? card.mobile_img : card.desktop_img"
                                        :alt="`banner_${card.id}`" />
                                </div>
                            </template>
                        </CardSlider>
                    </div>
                </div>
                <div class="hidden md:block my-10 text-center">
                    <div class="lg:text-2xl md:text-xl text-lg font-bold reg-page-welcome-text">{{
                        $t('register_welcome', {
                            merchant: config.public.TITLE
                        }) }}</div>
                    <div class="lg:text-xl md:text-lg text-base font-medium reg-page-catchphrase-text">{{
                        $t('register_catchphrase')
                        }}</div>
                </div>
                <div class="hidden md:flex flex-row justify-around w-full gap-2 md:gap-3 py-0 md:py-4">
                    <div class="text-center flex flex-col items-center justify-start">
                        <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                            <img :src="$pub(`/img/register/img_1.png`)" alt="icon-img_1">
                        </div>
                        <div class="text-center mt-2">
                            <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                                {{
                                    $t('register_subtitle_1') }}</div>
                            <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                                $t('register_subcontent_1') }}</div>
                        </div>
                    </div>
                    <div class="text-center flex flex-col items-center justify-start">
                        <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                            <img :src="$pub(`/img/register/img_2.png`)" alt="icon-img_2">
                        </div>
                        <div class="text-center mt-2">
                            <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                                {{
                                    $t('register_subtitle_2') }}</div>
                            <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                                $t('register_subcontent_2') }}</div>
                        </div>
                    </div>
                    <div class="text-center flex flex-col items-center justify-start">
                        <div class="flex justify-center h-[50px] sm:h-[60px] md:h-[70px] lg:h-[80px] aspect-square">
                            <img :src="$pub(`/img/register/img_3.png`)" alt="icon-img_3">
                        </div>
                        <div class="text-center mt-2">
                            <div class="lg:text-lg md:text-base sm:text-sm text-xs font-medium reg-page-subtitle-text">
                                {{
                                    $t('register_subtitle_3') }}</div>
                            <div class="lg:text-sm md:text-xs sm:text-[10px] text-[8px] reg-page-subcontent-text">{{
                                $t('register_subcontent_3') }}</div>
                        </div>
                    </div>
                </div>
                <div class="md:flex flex-row items-center justify-center my-6 md:my-0 hidden pt-0 md:pt-10">
                    <div class="flex justify-center h-[40px] sm:h-[50px] md:h-[60px] lg:h-[70px] aspect-square">
                        <img :src="$pub(`/img/register/register_regulate.png`)" alt="icon-register_regulate">
                    </div>
                    <div class="ps-3">
                        <p class="text-[10px] font-bold reg-page-regulate-text">{{ $t("register_regulate_title") }}</p>
                        <p class="text-[8px] reg-page-regulate-text">{{ $t("register_regulate_desc") }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast, $getCurrency, $trackEvent } = useNuxtApp()
const { t } = useI18n()
const localePath = useLocalePath()
const userStore = useUserStore()
const router = useRouter()
const route = useRoute()
const dashboardStore = useDashboardStore()

const step = ref(1)
const contactStore = useContactStore()
// const pageHandler = inject('pageHandler')
// const route = useRoute()
// const showFinal = ref(false)

watch(() => userStore.loggedIn, (isTrue) => {
    if (isTrue) {
        router.replace(localePath('/'));
    }
})

const telegramLink = (telegramId, isTele) => {
    if (parseInt(isTele) === 1) {
        if (typeof telegramId == "string") {
            if (telegramId.charAt(0) == "@") {
                telegramId = telegramId.slice(1)
            }
            return `https://t.me/${telegramId}`;
        }
    }
    return telegramId;
};

const contactList = computed(() => {
    if (!contactStore.ready) {
        return null
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return null
})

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

const mobileNumber = ref("")
const mobileNumberMin = ref(5)
const mobileNumberMax = ref(13)
const mobileNumberEntered = ref(false)

watch(() => form.value.mobileno, (nv) => {
    const [code, number] = nv.split('-')
    const country = countryStore.data.find(c => c.code == code)
    if (country) {
        mobileNumberMin.value = parseInt(country.mobileno_length_min) || 5
        mobileNumberMax.value = parseInt(country.mobileno_length_max) || 13
    }
    mobileNumber.value = number
    if (number != '') {
        mobileNumberEntered.value = true
    }
})

// Login Modal
const loggingIn = ref(false)
const login = async (e) => {
    if (!e.isValid || loggingIn.value) {
        if (username.value) {
            usernameError.value = false;
        } else {
            usernameError.value = true;
        }

        if (password.value) {
            passwordError.value = false;
        } else {
            passwordError.value = true;
        }

        return
    }
    loggingIn.value = true

    let param = {
        username: username.value,
        password: password.value
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        param.mobile_check = 1
    }
    else {
        param.mobile_check = 0
    }

    const res = await userStore.login(param)
    loggingIn.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    if (remember.value) {
        password.value = "";
        window.localStorage.setItem("username", username.value);
    } else {
        username.value = "";
        password.value = "";
        window.localStorage.removeItem("username")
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

const affCollapse = ref();

//handle affiliate
const refInput = ref(false)
onMounted(() => {
    const aff = window.localStorage.getItem('aff') || ''
    if (aff) {
        form.value.ref = aff
        window.localStorage.setItem("aff", aff)
        refInput.value = true
        setTimeout(() => {
            affCollapse.value.triggleExpand();
            affCollapse.value.triggerUncollapsible();
        }, 2000)
    }
})

const loading = ref(false)
const mainStore = useMainStore()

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
    catch (err) {
        return false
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
        confirm_new_password: form.value.pwd,
        currency: form.value.currency,
        mobileno: form.value.mobileno.replace('-', '').replace(selectedCurrency.value.code, ''),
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
    if (step.value != 2) {
        loading.value = false
    }
    if (!res.status) {
        $toast(res.status, res.msg)
        loading.value = false
        return
    }

    await submitHandler();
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
        ref: form.value.ref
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

    const loginRes = await userStore.login(loginParam)
    if (!loginRes.status) {
        loading.value = false
        $toast(loginRes.status, loginRes.msg)
        return
    }

    loading.value = false
    mainStore.regModal = false
    step.value = 2
    mainStore.successRegisterModal = true;
    mainStore.successRegisterData = {
        username: form.value.username,
        password: form.value.pwd
    }
    localStorage.removeItem('_cd_register')
    if (config.public.MERCHANT == 'jolibet') {
        router.push({ path: localePath('/deposit') })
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
    if (countryStore.ready) {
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

const getBanks = async () => {
    const res = await $api('user/get-bank-list', {
        currency: form.value.currency
    })
    if (!res.status) {
        loading.value = false
        $toast(res.status, res.msg)
        return
    }

    let tmp = [{ text: t('select_bank'), value: '' }, ...res.data.data.map(i => ({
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
    let settings = window.regSettings && window.regSettings.data[form.value.currency] || null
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

const gettingBanks = ref(false)

//get banks when go to step 2
watch(() => inputs.value?.bank_account_no, async (ban) => {
    if (ban !== 'undefined' && bankList.value.length < 1) {
        if (gettingBanks.value) return
        gettingBanks.value = true;
        await getBanks()
    }
})

// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const { locale } = useI18n()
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
onMounted(() => {
    getSettings()
})

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch(() => form.value.bank, (v) => {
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

const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

const hascheckTnc = computed(() => {
    return form.value.tnc ? 'yes' : ''
})
const stepActive = computed(() => {
    return [2, 3].indexOf(step.value) > -1
})

const submitBtnDisplay = computed(() => {
    if (isVerify.value) {
        return verify.value == 'verified' ? t('submit') : t('next')
    }
    return t('submit')
})

const isVerify = computed(() => {
    return bankList.value.filter(i => i.value == form.value.bank)[0]?.verify
})

const triggerLogin =  () => {
    router.replace(localePath('/'));
    mainStore.loginModal = true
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
</script>

<style scoped>
@media (max-width: 767px) {
    .container {
        padding: 0px 0px;
    }
}

:deep(.o-checkbox-wrapper) {
    justify-content: flex-start;
}

:deep(.o-checkbox-wrapper .o-checkbox-label) {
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

.__input.valid:after {
    position: absolute;
    right: 0;
    top: 0;
    content: '';
    background-image: url('data:image/svg+xml,<svg data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><g data-name="Group 6319"><path data-name="Path 32894" d="M7.5 0A7.5 7.5 0 1 1 0 7.5 7.479 7.479 0 0 1 7.458 0Z" fill="%23009d36"/><path data-name="Path 32895" d="m11.564 5.377-5.211 5.47-2.918-3.041 1.188-1.225 1.73 1.794 4.023-4.223Z" fill="%23fff"/></g></svg>');
    background-repeat: no-repeat;
    width: 15px;
    height: 15px;
    transform: translateY(25%);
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
    background: #5E7289;
    color: #FAFAFA;
}

.line-seperator {
    background: #D8D8D8;
}

.btn_telegram_rounded_icon {
    background: #0088cc;
    padding: 4px;
    border-radius: 50px;
    width: 20px;
    height: 20px;
}

input,
input::placeholder {
    font-size: 14px;
}

.reg-steps-number-line.active {
    background: var(--primary);
}

@media (max-width: 767px) {
    :deep(.o-icon.password_icon) {
        display: none
    }
}

:deep(.o-phone-select) {
    /* margin-right: 5px; */
    padding-right: 8px;
}

:deep(.o-phone-select .o-icon) {
    padding-right: 10px !important;
}

:deep(.phone-inp .o-phone-select .phone-select-bg) {
    border-radius: 0.375rem;
}

:deep(.phone-inp .phone-input-bg) {
    border-radius: 0.375rem;
}

.phone-inp {
    background-color: transparent;
    border-color: transparent;
}

:deep(.reg-page-input .reg-select.o-input) {
    padding: 10px 2rem 10px 1rem !important;
    height: 41.2px;
    font-size: 15.5px;
}

:deep(.reg-page-input .o-icon.right svg) {
    display: none;
}

:deep(.reg-page-input .o-icon.right) {
    right: 1.05rem;
    background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>');
    background-size: 100%;
    background-position: center;
    background-repeat: no-repeat;
    width: 16px;
    height: 16px;
}

:deep(.reg-page-input .reg-select.o-input.reg-currency .o-select-value-label-img-container) {
    display: none;
}

:deep(.reg-page-input.reg-input.o-input) {
    padding: 10px 1.5rem !important;
    height: 41.2px;
    font-size: 15.5px;
}

:deep(.reg-page-input.reg-input.o-input::placeholder) {
    font-size: 15.5px;
}

:deep(.reg-page-input .o-input) {
    padding-top: 10px !important;
    padding-bottom: 10px !important;
    height: 41.2px;
    font-size: 15.5px;
}

:deep(.reg-page-input .phone-input-bg) {
    padding: 10px 1.5rem !important;
    height: 41.2px;
    font-size: 15.5px;
    border-radius: 5px;
}

:deep(.reg-page-input.reg-aff) {
    height: 65px !important;
}

@media screen and (max-width:767px) {
    :deep(.reg-page-input.reg-aff) {
        height: 100% !important;
    }
}

:deep(.reg-page-input .o-phone-select .o-input) {
    border: unset;
    min-width: 138px !important;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    border-radius: 5px;
}

:deep(.reg-page-input .o-phone-select .o-icon.right svg) {
    display: none;
}

:deep(.reg-page-input .o-phone-select .o-icon.right) {
    right: 1.15rem;
    background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>');
    background-size: 100%;
    background-position: center;
    background-repeat: no-repeat;
    width: 16px;
    height: 16px;
}

:deep(.reg-page-input .o-phone-select .o-input .o-select-value-label-img-container) {
    /* display: none; */
}

:deep(.reg-page-input .o-phone-select .o-input:focus) {
    border: var(--o-border-width) solid var(--primary) !important;
}

:deep(.reg-page-input .phone-input-bg) {
    border: unset;
}

:deep(.reg-page-input .phone-input-bg:focus) {
    border: unset;
}

:deep(.password-eye-icon) {
    display: none;
}
</style>

<style>
.o-select-content.reg-currency .o-select-option img {
    display: none;
}

._df_ErrMsg {
    font-size: 0.875rem;
    line-height: 1.00rem;
    letter-spacing: 0.3px;
}

.df_ValidIcon,
.df_ValidIcon.invalid {
    display: none;
}

.df_ValidIcon.valid {
    display: inherit;
}
</style>