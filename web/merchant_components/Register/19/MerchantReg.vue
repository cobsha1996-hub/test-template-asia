<template>
    <div class="auth-register overflow-auto light-scrollbar" style="max-height: calc(var(--window-height) - 150px);">
        <div v-if="authFeildsSetting.type && signupStep != 7" class="flex gap-2 justify-center items-center max-w-full w-fit mx-auto p-3 !py-2.5 !px-4  ">
            <span class="text-green-500" ><svg class="w-4 h-4 ml-3 cursor-pointer merchant_text_color profile_date_svg_2" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g fill="#684EB8" stroke="rgba(0,0,0,0)"><rect width="36" height="36" rx="5" stroke="none"></rect><rect x=".5" y=".5" width="35" height="35" rx="4.5" fill="green"></rect></g><path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" fill="currentColor"></path></svg></span>
                {{$t('connected_with_social_account', {auth_type: $t(authFeildsSetting.type)})}}
        </div>
        <template v-if="signupStep == 1">
            <DForm @submit="phoneNoConfirm" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-signup-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_your_phone_number') }}</div>
                        <div v-if="registerSettings.mobile_tac" class="text-xs md:text-sm font-normal">{{ $t('enter_your_phone_number_signup') }}</div>
                    </div>
                    <div class="relative pb-5 mx-auto max-w-[340px] md:max-w-[80%] px-4 w-full">
                        <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true" :countryHide="true" icon="left" selectClass="auth-phone-input" :placeholder="displayPhoneNumber()" v-model="form.mobileno" inputMode="numeric" :disabled="verifyingPhoneNo || requestingOtp" />
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center" v-model="form.mobileno" required validphoneRegister />
                    </div>
                    <!-- <div class="md:hidden pb-2" v-if="!['789pk','sing55','siam191'].includes(config.public.MERCHANT)">
                        <NumberKeypad @enter="(e) => phoneInputRef.insertNumber(e)" @del="phoneInputRef.removeNumber()" />
                    </div> -->
                    <div class="auth-signup-tnc text-xs md:text-sm font-normal text-center">
                        {{ $t('signup_tnc_text') }}
                        <button @click="triggerTnc" type="button" class="auth-signup-tnc-btn underline">{{ $t('terms_and_conditions') }}</button>
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit" class="auth_confirm_btn text-sm md:text-base font-medium max-w-[340px] px-5 py-3 w-[80%]" :disabled="verifyingPhoneNo || requestingOtp || disablePhoneNoConfirm">{{ $t('confirm') }}</button>
                    </div>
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
        </template>
        <template v-else-if="signupStep == 2">
            <DForm @submit="phoneNoOtpVerify" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3 relative">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('enter_otp_code') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('enter_otp_code_signup', { n: form.mobileno.replace(`${form.mobileno.split('-')[0]}-`,''), count: config.public.OTP_LENGTH }) }}</div>
                        <div class="absolute -bottom-2 w-full text-center text-[10px]">
                            <span class="text-text-light mr-1">{{$t("didnt_receive_the_pin_number")}}</span>
                            <button type="button" class="inline" :class="{'opacity-80': !allowResend}" :disabled="!allowResend" @click="resendOtp">{{$t("resend_code_n", {n: `${resendSeconds}s`})}}</button>
                        </div>
                    </div>
                    <div class="relative mt-2 pb-5 mx-auto max-w-[340px] w-full">
                        <!-- <PinInput ref="pinInputRef" :length="config.public.OTP_LENGTH" v-model="form.sms_otp" class="auth-pin-input" :disabled="verifyingOtpcode" inputMode="numeric" /> -->
                        <PasswordInput :max-lengths="config.public.OTP_LENGTH" v-model="form.sms_otp" ref="pinInputRef" :placeholder="$t('otp_code')" :disabled="verifyingOtpcode" selectClass="auth-input" inputmode="numeric" :show_icon="true"></PasswordInput>
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center" v-model="form.sms_otp" required />
                    </div>
                    <div class="mx-auto text-xs md:text-sm text-[#888693]">
                        <button type="button" class="cancel-btn" @click="signupStep = 1">{{ $t('cancel') }}</button>
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit" class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]" :disabled="verifyingOtpcode || disableVerifyOtpCode">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="signupStep == 3">
            <DForm @submit="verifyPassword" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-login-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('please_enter_password_signup') }}</div>
                    </div>
                    <div class="relative px-3 pb-5 w-full max-w-[340px] md:max-w-[80%] mx-auto">
                        <!-- <PinInput ref="pinInputRef2" type="password" :length="6" v-model="form.password" class="auth-pin-input" :disabled="verifyingPassword" inputMode="numeric" /> -->
                        <PasswordInput :max-lengths="6" v-model="form.password" ref="pinInputRef2" :disabled="verifyingPassword" :placeholder="$t('enter_your_password_dot')" selectClass="auth-input" :inputmode="['igh828'].includes(config.public.MERCHANT) ? 'numeric' : 'text'" :show_icon="true"></PasswordInput>
                        <DError class="absolute -bottom-1 left-[50%] translate-x-[-50%] w-full text-center" v-model="form.password" required />
                    </div>
                    <!-- <div class="md:hidden pb-10" v-if="!['789pk','sing55','siam191'].includes(config.public.MERCHANT)">
                        <NumberKeypad @enter="(e) => pinInputRef2.insertPin(e)" @del="pinInputRef2.removePin()" />
                    </div> -->
                    <div class="w-full flex justify-center max-w-[340px] mx-auto gap-3 px-[10px]">
                        <button type="button" @click="signupStep = 1, verifyingPhoneNo = false" class="auth_confirm_btn no-bg text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]">{{ $t('back') }}</button>
                        <button type="submit" class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]" :disabled="verifyingPassword || disableVerifyPasscode">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="signupStep == 4">
            <DForm @submit="verifyBankSelection" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-signup-text text-center pb-3">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('bank_account') }}</div>
                    </div>
                    <div class="">
                        <div class="flex flex-wrap gap-3 md:gap-5 justify-center items-center mb-6 px-6">
                            <div class="auth-signup-bank cursor-pointer rounded-full" :class="{ 'active': form.bank == bl.value }" v-for="bl in bankList" :key="`bank_${bl.value}`" @click="form.bank = bl.value">
                                <div>
                                    <img v-if="true" :src="`${config.public.COMMON_BUCKET}bank_image/${bl.img}`" :alt="bl.bank_name" class="h-12 md:h-14 aspect-square rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="w-full flex justify-center max-w-[340px] px-[10px] mx-auto">
                        <button type="submit" class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]" :disabled="form.bank == ''">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template>
        <template v-else-if="signupStep == 5">
            <DForm @submit="verifyBank" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-signup-text text-center pb-3 mb-6">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('bank_account') }}</div>
                    </div>
                    <div class="">
                        <div class="flex justify-center gap-4 items-center mb-6">
                            <div class="flex justify-center w-20">
                                <div>
                                    <img v-if="true" :src="`${config.public.COMMON_BUCKET}bank_image/${bankObj.img}`" :alt="bankObj.bank_name" class="h-12 md:h-14 aspect-square rounded-full" />
                                </div>
                            </div>
                            <div class="flex justify-center text-sm md:text-base font-medium auth-bank-text">{{ bankObj.text }}</div>
                            <div class="flex justify-center w-20 auth-bank-svg">
                                <svg class="cursor-pointer" @click="backChooseBank" xmlns="http://www.w3.org/2000/svg" width="20.004" height="20" viewBox="0 0 20.004 20">
                                    <path d="M0,13.541,10.847,2.657l4.042,4.056L4.049,17.6ZM10.516,6.215,3.547,13.209a.592.592,0,0,0,0,.83.582.582,0,0,0,.413.172.573.573,0,0,0,.413-.172l6.97-6.994a.587.587,0,0,0,0-.83.569.569,0,0,0-.41-.176A.586.586,0,0,0,10.516,6.215Zm1.175-4.379L13.108.415a1.415,1.415,0,0,1,2,0l2.04,2.049a1.437,1.437,0,0,1,.413,1.006,1.393,1.393,0,0,1-.413,1L15.733,5.893Z" transform="translate(2.442 0)" fill="currentColor" opacity="0.4"/>
                                    <path d="M1.262,370.5l-1.667,4.133a1,1,0,0,0,.223,1.084A1,1,0,0,0,.9,375.94l4.133-1.667L1.262,370.5Z" transform="translate(0.479 -356.016)" fill="currentColor"/>
                                </svg>
                            </div>
                        </div>
                        <div class="px-4 mb-1">
                            <div class="relative">
                                <input v-model="acc_number_x" :disabled="bankAccReqVerify && (verifyingBankAcc || (bankAccDoneVerify && bankAccNameRetrieved))" :minlength="bankObj.min_account_number" :maxlength="maxAccNum" type="text" @keydown="$filterAccNumberInput" class="!rounded-full !ps-14 o-input-bg-color o-input o-number mobile-big" :class="{ 'text-center !ps-5': form.acc_number }" :placeholder="$t('please_enter_account_number')">
                                <svg class="absolute top-[50%] translate-y-[-50%] w-14" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="16" height="16" viewBox="0 0 16 16">
                                    <defs>
                                        <clipPath>
                                        <rect width="16" height="16" fill="none"/>
                                        </clipPath>
                                    </defs>
                                    <g data-name="Group 42307" transform="translate(0 -0.328)">
                                        <g transform="translate(0 0.328)" clip-path="url(#clip-path)">
                                        <g transform="translate(-62)">
                                            <g transform="translate(64)">
                                            <g>
                                                <path d="M213.879,279.739l-.21,1.891A.333.333,0,0,0,214,282h1.333a.333.333,0,0,0,.331-.37l-.21-1.891a1.319,1.319,0,0,0,.546-1.072,1.333,1.333,0,0,0-2.667,0A1.319,1.319,0,0,0,213.879,279.739Zm.788-1.739a.664.664,0,0,1,.288,1.264.334.334,0,0,0-.186.337l.193,1.732h-.589l.193-1.732a.334.334,0,0,0-.186-.337.664.664,0,0,1,.288-1.264Z" transform="translate(-208.666 -268.666)" fill="#fb5e16"/>
                                                <path d="M75.667,6h-1V4.667a4.667,4.667,0,0,0-9.333,0V6h-1A.333.333,0,0,0,64,6.333v8.333A1.335,1.335,0,0,0,65.333,16h9.333A1.335,1.335,0,0,0,76,14.667V6.333A.333.333,0,0,0,75.667,6ZM66,4.667a4,4,0,0,1,8,0V6h-.667V4.667a3.333,3.333,0,0,0-6.667,0V6H66Zm6.667,0V6H67.333V4.667a2.667,2.667,0,0,1,5.333,0Zm2.667,10a.668.668,0,0,1-.667.667H65.333a.668.668,0,0,1-.667-.667v-8H75.333Z" transform="translate(-64)" fill="#fb5e16"/>
                                            </g>
                                            </g>
                                        </g>
                                        </g>
                                    </g>
                                    </svg>

                                <!-- <button v-if="bankAccReqVerify" @click="verifyBankAcc" type="button" class="absolute top-[50%] right-2 translate-y-[-50%] text-xs auth_confirm_btn px-2 py-1" :disabled="!(acc_number_x.length >= bankObj.min_account_number && acc_number_x.length <= bankObj.max_account_number)">
                                    {{ $t('verify') }}
                                </button> -->
                            </div>
                            <DError v-model="acc_number_x" :minlength="bankObj.min_account_number" :maxlength="maxAccNum" required />
                        </div>
                        <div class="px-4 mb-1" v-show="!bankAccReqVerify || (bankAccReqVerify && bankAccDoneVerify && bankAccNameRetrieved) || (bankAccReqVerify && bankAccDoneVerify && !bankAccNameRetrieved && bankAccVerifyStatus == 'SUCCESS')">
                            <div class="relative">
                                <input v-model="form.acc_name" :disabled="bankAccReqVerify && bankAccVerifyStatus != 'FAILED'" type="text" class="!rounded-full !ps-14 o-input-bg-color o-input mobile-big" :class="{ 'text-center !ps-5': form.acc_name }" :placeholder="$t('account_name_placeholder')" autocapitalize="off">
                                <svg class="absolute top-[50%] translate-y-[-50%] w-14" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="16" height="16" viewBox="0 0 16 16">
                                    <defs>
                                        <clipPath >
                                        <rect width="16" height="16" transform="translate(36 237.17)" fill="none" stroke="#777474" stroke-width="1"/>
                                        </clipPath>
                                    </defs>
                                    <g transform="translate(-36 -237.17)" clip-path="url(#clip-path)">
                                        <g transform="translate(36 237.17)">
                                        <g transform="translate(-0.001)">
                                            <path id="Path_94400" data-name="Path 94400" d="M7.347,14.667H.333a.334.334,0,0,1-.324-.414l.36-1.447A2.135,2.135,0,0,1,1.775,11.29L4.454,10.4c.4-.166.645-.765.671-1.647A2.647,2.647,0,0,1,4.16,7.094c0-.245-.082-.295-.083-.3a.277.277,0,0,1-.194-.188A4.562,4.562,0,0,1,3.56,5.28.319.319,0,0,1,3.57,5.2a.774.774,0,0,1,.3-.451c0-.08.009-.169.014-.267.017-.329.04-.769.04-1.315A3.681,3.681,0,0,1,7.333,0C9.038,0,9.863.908,10,1.495c.417.231.78.611.78,1.672V4.751a.877.877,0,0,1,.31.423.336.336,0,0,1,.017.106.345.345,0,0,1-.333.347.324.324,0,0,1-.329-.27A.2.2,0,0,0,10.4,5.3a.291.291,0,0,1-.292-.322V3.167c0-.87-.279-1.011-.446-1.094a.471.471,0,0,1-.313-.413c-.012-.2-.573-.993-2.02-.993a2.991,2.991,0,0,0-2.747,2.5c0,.561-.023,1.012-.042,1.35-.009.193-.018.348-.018.463a.334.334,0,0,1-.3.332,3.813,3.813,0,0,0,.235.941.975.975,0,0,1,.365.84,2.166,2.166,0,0,0,.847,1.25.334.334,0,0,1,.12.257c0,1.265-.393,2.125-1.106,2.421l-2.7.9a1.472,1.472,0,0,0-.969,1.045L.76,14H7.347a.333.333,0,0,1,0,.667Z" transform="translate(0.001)" fill="#fb5e16"/>
                                        </g>
                                        <g transform="translate(8 6.667)">
                                            <path d="M16,19.333a.323.323,0,0,1-.129-.027C15.712,19.241,12,17.636,12,14.357V11.571a.334.334,0,0,1,.227-.316l3.667-1.238a.334.334,0,0,1,.213,0l3.667,1.238a.333.333,0,0,1,.227.316v2.786c0,3.279-3.712,4.883-3.871,4.95A.334.334,0,0,1,16,19.333Zm-3.333-7.523v2.547c0,2.523,2.7,3.972,3.333,4.276.629-.3,3.333-1.759,3.333-4.276V11.811L16,10.685Z" transform="translate(-12 -10)" fill="#fb5e16"/>
                                        </g>
                                        <g transform="translate(10 9.667)">
                                            <path d="M16.667,17.5h-.018a.333.333,0,0,1-.242-.125l-1.333-1.667a.333.333,0,1,1,.521-.417l1.1,1.376,2.07-2.07a.333.333,0,1,1,.471.471L16.9,17.4a.329.329,0,0,1-.235.1Z" transform="translate(-15 -14.5)" fill="#fb5e16"/>
                                        </g>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                            <DError v-model="form.acc_name" required />
                        </div>
                        <div v-if="(!bankAccReqVerify || (bankAccReqVerify && bankAccDoneVerify && bankAccNameRetrieved) || (bankAccReqVerify && bankAccDoneVerify && !bankAccNameRetrieved && bankAccVerifyStatus == 'SUCCESS')) && showBankBranch" class="px-4">
                            <div class="relative">
                                <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="!rounded-full !ps-14 o-input-bg-color o-input mobile-big" :class="{ 'text-center !ps-5': form.bank_bsb }" :placeholder="bankBranchDisplay">
                                <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="!rounded-full !ps-14 o-input-bg-color o-input mobile-big" :class="{ 'text-center !ps-5': form.bank_bsb }" :placeholder="bankBranchDisplay">
                                <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="!rounded-full !ps-14 o-input-bg-color o-input mobile-big" :class="{ 'text-center !ps-5': form.bank_bsb }" :placeholder="bankBranchDisplay">
                                <svg class="absolute top-[50%] translate-y-[-50%] w-14" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="16" height="16" viewBox="0 0 16 16">
                                    <defs>
                                        <clipPath >
                                        <rect width="16" height="16" transform="translate(36 237.17)" fill="none" stroke="#777474" stroke-width="1"/>
                                        </clipPath>
                                    </defs>
                                    <g transform="translate(-36 -237.17)" clip-path="url(#clip-path)">
                                        <g transform="translate(36 237.17)">
                                        <g transform="translate(-0.001)">
                                            <path id="Path_94400" data-name="Path 94400" d="M7.347,14.667H.333a.334.334,0,0,1-.324-.414l.36-1.447A2.135,2.135,0,0,1,1.775,11.29L4.454,10.4c.4-.166.645-.765.671-1.647A2.647,2.647,0,0,1,4.16,7.094c0-.245-.082-.295-.083-.3a.277.277,0,0,1-.194-.188A4.562,4.562,0,0,1,3.56,5.28.319.319,0,0,1,3.57,5.2a.774.774,0,0,1,.3-.451c0-.08.009-.169.014-.267.017-.329.04-.769.04-1.315A3.681,3.681,0,0,1,7.333,0C9.038,0,9.863.908,10,1.495c.417.231.78.611.78,1.672V4.751a.877.877,0,0,1,.31.423.336.336,0,0,1,.017.106.345.345,0,0,1-.333.347.324.324,0,0,1-.329-.27A.2.2,0,0,0,10.4,5.3a.291.291,0,0,1-.292-.322V3.167c0-.87-.279-1.011-.446-1.094a.471.471,0,0,1-.313-.413c-.012-.2-.573-.993-2.02-.993a2.991,2.991,0,0,0-2.747,2.5c0,.561-.023,1.012-.042,1.35-.009.193-.018.348-.018.463a.334.334,0,0,1-.3.332,3.813,3.813,0,0,0,.235.941.975.975,0,0,1,.365.84,2.166,2.166,0,0,0,.847,1.25.334.334,0,0,1,.12.257c0,1.265-.393,2.125-1.106,2.421l-2.7.9a1.472,1.472,0,0,0-.969,1.045L.76,14H7.347a.333.333,0,0,1,0,.667Z" transform="translate(0.001)" fill="#fb5e16"/>
                                        </g>
                                        <g transform="translate(8 6.667)">
                                            <path d="M16,19.333a.323.323,0,0,1-.129-.027C15.712,19.241,12,17.636,12,14.357V11.571a.334.334,0,0,1,.227-.316l3.667-1.238a.334.334,0,0,1,.213,0l3.667,1.238a.333.333,0,0,1,.227.316v2.786c0,3.279-3.712,4.883-3.871,4.95A.334.334,0,0,1,16,19.333Zm-3.333-7.523v2.547c0,2.523,2.7,3.972,3.333,4.276.629-.3,3.333-1.759,3.333-4.276V11.811L16,10.685Z" transform="translate(-12 -10)" fill="#fb5e16"/>
                                        </g>
                                        <g transform="translate(10 9.667)">
                                            <path d="M16.667,17.5h-.018a.333.333,0,0,1-.242-.125l-1.333-1.667a.333.333,0,1,1,.521-.417l1.1,1.376,2.07-2.07a.333.333,0,1,1,.471.471L16.9,17.4a.329.329,0,0,1-.235.1Z" transform="translate(-15 -14.5)" fill="#fb5e16"/>
                                        </g>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                            <DError v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                        </div>
                    </div>
                    <div class="auth-login-text text-center mb-4 mt-5">
                        <div class="text-xs md:text-sm font-normal">{{ $t('signup_final_text_1') }}</div>
                        <div class="text-xs md:text-sm font-normal">{{ $t('signup_final_text_2') }}</div>
                    </div>
                    <div class="w-full flex justify-center">
                        <button v-if="!loading && bankAccReqVerify && (!bankAccDoneVerify || (bankAccDoneVerify && !bankAccNameRetrieved))" @click="verifyBankAcc" type="button" class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full max-w-[340px] md:w-[70%]" :disabled="!(acc_number_x.length >= bankObj.min_account_number && acc_number_x.length <= maxAccNum)">{{ $t('verify') }}</button>
                        <Spinner v-if="loading" class="mb-[30px]" />
                        <button v-if="!bankAccReqVerify || (bankAccReqVerify && bankAccDoneVerify && bankAccNameRetrieved)" type="submit" class="auth_confirm_btn max-w-[340px] text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]">{{ $t('confirm') }}</button>
                    </div>
                    <p v-if="loadingVerify" class="text-sm font-bold text-center check_bank_acc">{{$t("processing_please_wait_a_moement")}}</p>
                </div>
            </DForm>
        </template>
        <!-- <template v-else-if="signupStep == 6">
            <DForm @submit="signupHandler" novalidate>
                <div class="grid gap-4 pt-4">
                    <div class="auth-signup-text text-center pb-3 mb-6">
                        <div class="text-sm md:text-base font-medium mb-1">{{ $t('add_affiliate_code') }}</div>
                    </div>
                    <div class="px-4 mb-6">
                        <input v-model="form.ref" class="o-input auth-input !rounded-full" :placeholder="$t('referral_slash_affiliate')" :disabled="signingUp">
                    </div>
                    <div class="w-full flex justify-center">
                        <button type="submit" class="auth_confirm_btn text-sm md:text-base font-medium px-5 py-3 w-full md:w-[70%]" :disabled="signingUp">{{ $t('confirm') }}</button>
                    </div>
                </div>
            </DForm>
        </template> -->
        <template v-else-if="signupStep = 7">
            <div class="grid gap-4 py-[3.75rem] md:py-4">
                <Lottie class="-my-10" file="successfully.json" :width="250" />
                <div class="auth-login-text text-center">
                    <div class="text-xs md:text-sm font-normal">{{ $t('signup_final_text_3') }}</div>
                    <div class="text-xs md:text-sm font-normal">{{ $t('signup_final_text_4') }}</div>
                </div>
            </div>
        </template>

        <div class="rounded-[10px] overflow-hidden mx-auto max-w-[340px] md:max-w-[80%] px-4 py-4 ">
                <div v-if="!isMobile">
                    <div v-if="!bannerStore.ready" class="skeleton w-full">
                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                    </div>
                    <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                        <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                            <template #default={card}>
                                <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                    <img class="pointer-events-none rounded-[10px]  w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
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
                                    <img class="pointer-events-none rounded-[10px]  w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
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
const props = defineProps({
    closeRegistration: Boolean,
})
const config = useRuntimeConfig()
const { $getCurrency, $api, $toast, $trackEvent } = useNuxtApp()
const currency = $getCurrency()
const mainStore = useMainStore()
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const {locale} = useI18n()
const localePath = useLocalePath()

const phoneInputRef = ref()
const pinInputRef = ref()
const pinInputRef2 = ref()

const form = ref({
    mobileno: '',
    sms_otp: '',
    password: '',
    bank: '',
    acc_name: '',
    acc_number: '',
    ref: '',
    bank_bsb: '',
})
const acc_number_x = ref('')
const loading = ref(false);
const FR8298 =  ['blw99','igh828','luckytaj','msslot','sing55','y8','yufa88'].includes(config.public.MERCHANT)
const defaultAuthFeildsSetting = {
    type:'',
    token:'',
    disableFields:[],
    hiddenFields:[]
}
const authFeildsSetting = reactive({...defaultAuthFeildsSetting})
const loadingSocialSettings = ref(true)
const socialSetting = ref([])
// load mobile number
onBeforeMount(() => {
    if (window.authMobileNo) {
        form.value.mobileno = window.authMobileNo
    }
    if (window.localStorage.getItem("aff")) {
        form.value.ref = window.localStorage.getItem("aff")
    }
})

// save mobile number
onBeforeUnmount(() => {
    window.authMobileNo = form.value.mobileno
})

const disablePhoneNoConfirm = computed(() => {
    return form.value.mobileno.replaceAll('-','').length >= 10 ? false : true
})

const content = ref({})

const signupStep = ref(1)
const dashboardStore = useDashboardStore()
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
const updateCurrency = (newValue) => {
    selectedCurrency.value = processedCurrency.value.filter(i => i.value == newValue)?.[0] || null
}
const selectedCurrency = ref(null)
watch(() => processedCurrency.value, (list) => {
    if (list.length) {
        selectedCurrency.value = list.filter(i => i.text == currency)[0]
    }
}, {
    immediate: true
});
const triggerTnc = () => {
    mainStore.regModal = false
    setTimeout(() => {
        router.push(localePath('/terms-and-conditions'))
    }, 100);
}

const verifyingPhoneNo = ref(false)

const phoneNoConfirm = async (e) => {
    if (e && e?.isValid) {
        if (!e.isValid) return
    }
    if (verifyingPhoneNo.value) return
    verifyingPhoneNo.value = true
    
    let cc = form.value.mobileno.split('-')[0]
    let mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    mn = mn.replaceAll('-', '')
    let setMobileNo = mn;
    if (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'THB') {
        setMobileNo = mn.substring(1);
    }
    

    let param = {};
    if (config.public.MERCHANT == 'sing55') {
        param = {
            username: `${mn}`,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
        }
    } else {
        param = {
            username: `${cc}${mn}`,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
        }
    }

    if (bankAccReqVerify.value) {
        param.flag = bankAccVerifyStatus.value == 'FAILED' ? '1' : '0'
    }

    if (getAccessSettings.value) {
        param.is_mobile_signup = "1"
    }

    const res = await $api('register/verify', param)
    if (!res.status) {
        verifyingPhoneNo.value = false
        $toast(res.status, res.msg)
        return
    }

    if (registerSettings.value && registerSettings.value.mobile_tac) {
        // Send OTP to the Phone No
        let param2 = {};
        if (config.public.MERCHANT == 'sing55') {
            param2 = {
                uname: `${mn}`,
                sendType: 'mobile',
                country_code: cc,
                currency: selectedCurrency.value.text,
                mobileno: setMobileNo,
            }
        } else {
            param2 = {
                uname: `${cc}${mn}`,
                sendType: 'mobile',
                country_code: cc,
                currency: selectedCurrency.value.text,
                mobileno: setMobileNo,
            }
        }

        const res2 = await $api('user/request-register-tac', param2)
        
        verifyingPhoneNo.value = false
        if (res2.status || (!res2.status && res2.code == 140014)) {
            if (!res2.status && res2.code == 140014) {
                $toast(res2.status, res2.msg)
            }
            signupStep.value = 2

            let timer = 0 // Countdown Timer
            if (res2?.data && res2.data.indexOf('*') >= 0) {
                timer = 60*2
            } else {
                let validTill = new Date(res2.data)
                let currTime = new Date()
                let remainder = Math.ceil((validTill - currTime) / 1000)
                timer = remainder
            }

            nextTick(() => {
                startResendTimer(timer)
            })

            return
        }

        if (!res2.status) {
            verifyingPhoneNo.value = false
            $toast(res2.status, res2.msg)
            return
        }

    } else {
        signupStep.value = 3
    }
}

const verifyingOtpcode = ref(false)
const disableVerifyOtpCode = computed(() => {
    return form.value.sms_otp.length >= 4 ? false : true
})

const phoneNoOtpVerify = async (e) => {
    if (!e.isValid) return
    if (verifyingOtpcode.value) return
    verifyingOtpcode.value = true

    let cc = form.value.mobileno.split('-')[0]
    let mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    mn = mn.replaceAll('-', '')
    let setMobileNo = mn;
    if (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'THB') {
        setMobileNo = mn.substring(1);
    }

    const res = await $api('user/verify-otp', {
        receiver: setMobileNo,
        otp: form.value.sms_otp,
        country_code: cc,
    })

    verifyingOtpcode.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if (authFeildsSetting.hiddenFields.includes('password')){
        getBankList()
    } else {
        signupStep.value = 3
    }
}

const verifyingPassword = ref(false)
const disableVerifyPasscode = computed(() => {
    return form.value.password.length >= 6 ? false : true
})
const bankList = ref([])
const getBankList = async() => {
    const res2 = await $api('user/get-bank-list', {
        currency: selectedCurrency.value.text
    })
    if (!res2.status) {
        verifyingPassword.value = false
        $toast(res2.status, res2.msg)
        return
    }
    verifyingPassword.value = false

    let tmp = [...res2.data.data.map(i => ({
        text: i.bank_name,
        value: i.id,
        min_account_number: i.min_account_number,
        max_account_number: i.max_account_number,
        ...i
    }))]

    bankList.value = tmp

    signupStep.value = 4
}
const verifyPassword = async (e) => {
    if (!e.isValid) return
    if (verifyingPassword.value) return
    verifyingPassword.value = true


    let cc = form.value.mobileno.split('-')[0]
    let mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    mn = mn.replaceAll('-', '')
    let setMobileNo = mn;
    if (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'THB') {
        setMobileNo = mn.substring(1);
    }

    let param = {};
    if (config.public.MERCHANT == 'sing55') {
        param = {
            username: `${mn}`,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
            new_password: form.value.password,
            confirm_new_password: form.value.password,
        }
    } else {
        param = {
            username: `${cc}${mn}`,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
            new_password: form.value.password,
            confirm_new_password: form.value.password,
        }
    }

    if (getAccessSettings.value) {
        param.is_mobile_signup = "1"
    }

    const res = await $api('register/verify', param)
    if (!res.status) {
        verifyingPassword.value = false
        $toast(res.status, res.msg)
        return
    }

    if (['luckytaj'].includes(config.public.MERCHANT)) {
        verifyingPassword.value = false
        signupHandler()
        return
    }

    getBankList()
}

const backChooseBank = () => {
    signupStep.value = 4
    form.value.acc_name = ''
    form.value.acc_number = ''
    acc_number_x.value = ''
}

const bankObj = computed(() => {
    return bankList.value.find(e => e.value == form.value.bank) || {}
})

const bankAccReqVerify = ref(false)
const bankAccDoneVerify = ref(false)
const bankAccNameRetrieved = ref(false)
const bankAccVerifyStatus = ref()

const verifyBankSelection = () => {
    bankAccReqVerify.value = false
    bankAccDoneVerify.value = false
    bankAccNameRetrieved.value = false

    content.value['bank'] = form.value.bank
    delete content.value['bank_verify']
    delete content.value['account_name_verify']

    if (bankObj.value?.verify == 1) {
        bankAccReqVerify.value = true
        bankAccDoneVerify.value = false
        bankAccNameRetrieved.value = false
    }

    signupStep.value = 5
}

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
    form.value.acc_number = fv
})

const maxAccNum = computed(() => {
    return acc_number_x.value.split('-').length - 1 + Number(bankObj.value.max_account_number)
})

const verifyBank = (e) => {
    if (!e.isValid) return

    content.value['acc_name'] = form.value.acc_name
    content.value['acc_number'] = form.value.acc_number

    // signupStep.value = 6
    signupHandler()
}

const verifyingBankAcc = ref(false)
const matchedItem = ref(null);
const loadingVerify = ref(false)

const verifyBankAcc = async () => {
    matchedItem.value = bankList.value.find(item => item.id === form.value.bank);
    if(matchedItem.value.verify == 1){
        loading.value = true;
    }
    if (verifyingBankAcc.value) return
    verifyingBankAcc.value = true
    bankAccVerifyStatus.value = ''

    content.value['bank_verify'] = 1
    content.value['account_name_verify'] = 0
    content.value['bank_id'] = form.value.bank
    content.value['acc_number'] = form.value.acc_number

    let cc = form.value.mobileno.split('-')[0]
    let mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    mn = mn.replaceAll('-', '')
    let setMobileNo = mn;
    if (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'THB') {
        setMobileNo = mn.substring(1);
    }

    //6173
    let param = {}
    let url = 'register/check-user-bank'
    if (dashboardStore.data.currency == 'THB') {
        url = 'register/check-user-bank'
        param = {
            bank_id: form.value.bank,
            account_number: form.value.acc_number.trim()
        }
    }
    else {
        url = 'register/verify'
        if (config.public.MERCHANT == 'sing55') {
            param = {
                username: `${mn}`,
                currency: selectedCurrency.value.text,
                mobileno: setMobileNo,
                new_password: form.value.password,
                confirm_new_password: form.value.password,
                bank_id: form.value.bank,
                account_number: form.value.acc_number.trim(),
                account_name: form.value.acc_name,
                firstname: form.value.acc_name,
            }
        } else {
            param = {
                username: `${cc}${mn}`,
                currency: selectedCurrency.value.text,
                mobileno: setMobileNo,
                new_password: form.value.password,
                confirm_new_password: form.value.password,
                bank_id: form.value.bank,
                account_number: form.value.acc_number.trim(),
                account_name: form.value.acc_name,
                firstname: form.value.acc_name,
            }
        }
    }

    if (getAccessSettings.value) {
        param.is_mobile_signup = "1"
    }
    if (url == 'register/check-user-bank') {
        loadingVerify.value = true
    }
    const res = await $api(url, param)
    if (url == 'register/check-user-bank') {
        loadingVerify.value = false
    }
    verifyingBankAcc.value = false
    bankAccDoneVerify.value = true
    loading.value = false;
    if (res.status == 'FAILED') {
        bankAccVerifyStatus.value = 'FAILED'
        bankAccNameRetrieved.value = true
        return
    }
    if (res.status == 'ERROR') {
        bankAccVerifyStatus.value = 'ERROR'
        $toast(false, res.msg)
        return
    }
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    if (res?.data) {
        form.value.acc_name = res.data
        bankAccNameRetrieved.value = true
    }
}

const signingUp = ref(false)

const signupHandler = async (e) => {
    // if (!e.isValid) return
    if (signingUp.value) return
    signingUp.value = true

    content.value['ref'] = form.value.ref

    content.value['account_name_verify'] = 1

    let cc = form.value.mobileno.split('-')[0]
    let mn = form.value.mobileno.replace(`${form.value.mobileno.split('-')[0]}-`,'')
    let bn = form.value.acc_number.replace(/-/g, '');
    mn = mn.replaceAll('-', '')
    let setMobileNo = mn;
    if (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'THB') {
        setMobileNo = mn.substring(1);
    }

    let param = {};

    if (config.public.MERCHANT == 'sing55') {
        param = {
            username: `${mn}`,
            firstname: form.value.acc_name,
            new_password: form.value.password,
            confirm_new_password: form.value.password,
            country: selectedCurrency.value.country,
            country_code: cc,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
            account_number: bn,
            account_name: form.value.acc_name,
            bank_id: form.value.bank
        }
    } else if (['luckytaj'].includes(config.public.MERCHANT)) {
        param = {
            username: `${cc}${mn}`,
            firstname: form.value.acc_name,
            new_password: form.value.password,
            confirm_new_password: form.value.password,
            country: selectedCurrency.value.country,
            country_code: cc,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
        }
    } else {
        param = {
            username: `${cc}${mn}`,
            firstname: form.value.acc_name,
            new_password: form.value.password,
            confirm_new_password: form.value.password,
            country: selectedCurrency.value.country,
            country_code: cc,
            currency: selectedCurrency.value.text,
            mobileno: setMobileNo,
            account_number: bn,
            account_name: form.value.acc_name,
            bank_id: form.value.bank
        }
    }

    if (registerSettings.value && registerSettings.value.mobile_tac) {
        param.mobile_tac = form.value.sms_otp;
    }

    if (form.value.bank_bsb) {
        param.bank_bsb = form.value.bank_bsb;
    }

    if (form.value.ref) {
        param.ref = form.value.ref;
    }

    if (bankAccReqVerify.value) {
        param.flag = bankAccVerifyStatus.value == 'FAILED' ? '1' : '0'
    }

    if (getAccessSettings.value) {
        param.is_mobile_signup = "1"
    }
    if(authFeildsSetting.type == 'google'){
        param.api_version = 3
        param.token = authFeildsSetting.token
        param.email = form.value.email
        param.auth_type = authFeildsSetting.type
    }
    const res = await $api('register/confirm', param)

    signingUp.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    signupStep.value = 7

    // track register
    $trackEvent('register', {
        user_data: param.username
    })

    // Login User
    setTimeout(async () => {
        let loginParam = {};
        if (config.public.MERCHANT == 'sing55') {
            loginParam = {
                username: `${mn}`,
                password: form.value.password,
            }
        } else {
            loginParam = {
                username: `${cc}${mn}`,
                password: form.value.password,
            }
        }
    
        //used to check mobileno when login
        if (config.public.AUTH_MOBILE_CHECK) {
            loginParam.mobile_check = 1
        }
        else {
            loginParam.mobile_check = 0
        }

        if (getAccessSettings.value) {
            loginParam = {
                mobileno: `${cc}${setMobileNo}`,
                password: form.value.password,
                type: 'mobileno',
            }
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
            loginRes = await userStore.login(loginParam)
        }
        if (!loginRes.status) {
            $toast(loginRes.status, loginRes.msg)
            return
        }
        localStorage.removeItem('_cd_register');
        form.value.mobileno = ''
        mainStore.regModal = false;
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
    phoneNoConfirm()
}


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
        let setMobileNo = mn;
        if (dashboardStore.data.currency == 'MYR' || dashboardStore.data.currency == 'THB') {
            setMobileNo = mn.substring(1);
        }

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

const gettingSetting = ref(false);
const registerSettings = ref({});
const getSettings = async () => {
    if (gettingSetting.value) {
        return;
    }
    gettingSetting.value = true;
    const res = await $api('register/get-regsier-setting', {})
    gettingSetting.value = false;
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    let settings = res.data && res.data[dashboardStore.data.currency] || null
    if (settings && settings.length) {
        let tmp = {}
        for (let i = 0; i < settings.length; i++) {
            tmp[settings[i].name] = {
                display: true,
                required: settings[i].type == 'force'
            }
        }
        registerSettings.value = tmp
    }
}

const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        return true
    }
    return false
})

const displayPhoneNumber = ()=>{
    if(config.public.MERCHANT == 'luckytaj'){
        return '123-456-7890'
    }
    else if(dashboardStore.data && dashboardStore.data.currency && dashboardStore.data.currency == 'IDR'){
        return '0812-3456-7890'
    }
    else{
       return '095-123-4567'
    }
}

watch(() => getDashboardCurrency.value, (isTrue) => {
    if (isTrue) {
        getSettings()
    }
},{
    immediate: true
})

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch (() => form.value.bank, (v) => {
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

const getAccessSettings = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.access_settings && dashboardStore.data.access_settings.main_switches && dashboardStore.data.access_settings.main_switches == '1') {
        return true;
    }
    return false;
})

// Banner Section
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

// ======================= social auth Implementation ===========================
const validateSocialAuth = async () => {
    const query = useNuxtApp().$safeJsonParse(JSON.stringify(route.query))
    const authType = query.authType
    if(authType){
        const token = query.authtoken
        let params = {
            "social_app": authType,
            "token": token,
            "login": 0
        }
        // cler auth params
        delete query.authtoken
        delete query.authType
        
        loading.value = true
        const res = await $api('index/getSocialUser', params)
        nextTick(() => router.replace({query}))
        loading.value = false
        if(res.status){
            authFeildsSetting.type = authType
            authFeildsSetting.token = token
            let authNewSetting = {}
           if(authType == "google") {
                form.value.email =  res.data.email || ''
                authNewSetting = {
                    type:authType,
                    disableFields:['email'],
                    hiddenFields:['password']
                }
           }
            Object.assign(authFeildsSetting,authNewSetting)
        } else {
            $toast(false, res.msg, false)
        }
    }
}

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
onMounted(async() => {
    if (FR8298) {
        validateSocialAuth()
        getSocialSetting()
    }
})


// xxxxxxxxxxxxxxxxx social auth Implementation xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
</script>

<style scoped>
.auth-signup-bank {
    border: 2px solid transparent;
    transition: all 0.3s;
}

.auth-signup-bank.active {
    border: 2px solid var(--primary);
}
</style>
