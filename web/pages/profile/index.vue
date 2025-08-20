<template>
    <div>
        <!--
        <NuxtLink v-if="!isMobile" :to="localePath('/profile/password')" class="btn secondary w-full cursor-pointer mt-10 !px-5 !py-4 rounded-md text-center mb-5 text-sm">
            {{ $t('change_password') }} / {{userStore.isActivePin ? $t('change_withdrawal_pin') : $t('activate_withdrawal_pin') }}
        </NuxtLink> -->

        <template v-if="isMobile">
            <MobileQuickNav v-if="[1].includes(config.public?.TMPL_TYPE)" :title="$t('my_profile')" @back="backHandler"></MobileQuickNav>
            <MobileQuickNav v-else :title="$t('my_account')" @back="backHandler"></MobileQuickNav>
            <!-- <div class="text-xs md:text-sm p-4 grid grid-cols-2 gap-4 account_password_section">
                <NuxtLink :to="localePath('/profile/password')" class="btn btn-new-pass text-center">{{ $t('new_password') }}</NuxtLink>
                <NuxtLink :to="localePath('/profile/pin')" class="btn btn-new-pin text-center">{{ $t('new_withdrawal_pin') }}</NuxtLink>
            </div> -->
        </template>

        <div class="p-4" :class="{ 'md:p-0 mt-5': !isMobile }">
            <div v-if="profile">
                <AlertBar v-if="profile.verification == ''" type="pending">
                    {{ $t('verify_your_profile') }}
                    <NuxtLink :to="localePath('/id-verification')" class="underline decoration-solid">{{
                        $t('click_here') }}</NuxtLink>
                </AlertBar>
                <AlertBar v-if="profile.verification == 'pending'" type="processing">
                    {{ $t('verification_processing') }}
                </AlertBar>
                <AlertBar v-if="profile.verification == 'rejected'" type="error">
                    {{ $t('verification_resubmit') }}
                    <NuxtLink :to="localePath('/id-verification')" class="underline decoration-solid">{{
                        $t('resubmit_now') }}</NuxtLink>
                </AlertBar>
            </div>
            <div class="mb-5 mt-5 md:my-0 profile-info-list">
                <div class="px-2 pb-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('username') }}</div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <div v-if="profile">
                            <template v-if="editingUsername">
                                <DForm @submit="submitUsername">
                                    <div class="flex items-center gap-3">
                                        <div class="w-full sm:max-w-[250px]">
                                            <div class="w-full">
                                                <input type="text" class="o-input" v-model="profileUsername" @input="$filterNameInput">
                                            </div>
                                        </div>
                                        <div class="flex gap-3 submit-username-button-container">
                                            <button type="button" @click="editingUsername = false">
                                                <Icon v-if="config.public.IS_NEW_ICON" @click="handleClickEdit(false)" iconClass="icon-close w-7 h-7 cursor-pointer"></Icon>
                                                <svg v-else class="w-7 h-7 cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                                                    <g fill="#ccc" stroke="rgba(0,0,0,0)">
                                                        <rect width="36" height="36" rx="5" stroke="none" />
                                                        <rect x=".5" y=".5" width="35" height="35" rx="4.5" fill="var(--bg-exit-icon-fill)" />
                                                    </g>
                                                    <path d="M26 11.611 24.389 10 18 16.389 11.611 10 10 11.611 16.389 18 10 24.389 11.611 26 18 19.611 24.389 26 26 24.389 19.611 18Z" fill="#fff" />
                                                </svg>
                                            </button>
                                            <button type="submit">
                                                <Icon v-if="config.public.IS_NEW_ICON" iconClass="icon-tick w-7 h-7 cursor-pointer merchant_text_color"></Icon>
                                                <svg v-else class="w-7 h-7 cursor-pointer merchant_text_color" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                                                    <g fill="#684eb8" stroke="rgba(0,0,0,0)">
                                                        <rect width="36" height="36" rx="5" stroke="none" />
                                                        <rect x=".5" y=".5" width="35" height="35" rx="4.5" fill="var(--bg-save-icon-fill)" />
                                                    </g>
                                                    <path d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <DError v-model="profileUsername" required />
                                </DForm>
                            </template>
                            <template v-else>
                                <div class="flex justify-between">
                                    <span>{{ $fs(profile.username) }}</span>
                                    <div v-if="profile.username_editable && profile.username_editable == '1'" @click="editingUsername = true">
                                        <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit text-lg cursor-pointer profile-edit-icon"></Icon>
                                        <svg v-else class="w-5 h-5 cursor-pointer transition hover:scale-105" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25">
                                            <path fill="none" d="M0 0h25v25H0z" />
                                            <g fill="var(--bg-edit-icon-fill)">
                                                <path d="m13.813 24.056-1.857.021a.742.742 0 0 1-.751-.751l.021-1.858a.743.743 0 0 1 .217-.517l9.254-9.255a.742.742 0 0 1 1.05 0l1.836 1.836a.742.742 0 0 1 0 1.05l-9.255 9.257a.739.739 0 0 1-.517.217Z" />
                                                <path d="M15.682.833H4.999A4.167 4.167 0 0 0 .832 5v15a4.167 4.167 0 0 0 4.167 4.167h5.144a1.977 1.977 0 0 1-.188-.854l.021-1.857a1.984 1.984 0 0 1 .584-1.387l9.255-9.254c.01-.01.023-.017.032-.027V5A4.165 4.165 0 0 0 15.682.833Zm-6.817 18.25H4.824a.75.75 0 0 1 0-1.5h4.042a.75.75 0 0 1 0 1.5Zm4.494-5.833H4.823a.75.75 0 0 1 0-1.5h8.537a.75.75 0 0 1 0 1.5Zm2.5-5.833H4.823a.75.75 0 1 1 0-1.5h11.036a.75.75 0 1 1 0 1.5Z" />
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </template>
                        </div>
                    </div>
                </div>
                <div v-if="profile && profile.member_group && showLevelName" class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('level_name') }}
                    </div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <span>{{ $fs(profile.member_group) }}</span>
                    </div>
                </div>
                <div class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('real_name') }}
                    </div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <div v-if="profile">
                            <template v-if="editingFullname">
                                <DForm @submit="submitFullname">
                                    <div class="flex items-center gap-3">
                                        <div class="w-full sm:max-w-[250px]">
                                            <div class="w-full">
                                                <input type="text" class="o-input" v-model="profileFullname">
                                            </div>
                                        </div>
                                        <div class="flex gap-3">
                                            <button type="button" @click="editingFullname=false">
                                                <svg class="w-7 h-7 cursor-pointer" xmlns="http://www.w3.org/2000/svg"
                                                    width="36" height="36" viewBox="0 0 36 36">
                                                    <g fill="#ccc" stroke="rgba(0,0,0,0)">
                                                        <rect width="36" height="36" rx="5" stroke="none" />
                                                        <rect x=".5" y=".5" width="35" height="35" rx="4.5"
                                                            fill="var(--bg-exit-icon-fill)" />
                                                    </g>
                                                    <path
                                                        d="M26 11.611 24.389 10 18 16.389 11.611 10 10 11.611 16.389 18 10 24.389 11.611 26 18 19.611 24.389 26 26 24.389 19.611 18Z"
                                                        fill="#fff" />
                                                </svg>
                                            </button>
                                            <button type="submit">
                                                <svg class="w-7 h-7 cursor-pointer merchant_text_color"
                                                    xmlns="http://www.w3.org/2000/svg" width="36" height="36"
                                                    viewBox="0 0 36 36">
                                                    <g fill="#684eb8" stroke="rgba(0,0,0,0)">
                                                        <rect width="36" height="36" rx="5" stroke="none" />
                                                        <rect x=".5" y=".5" width="35" height="35" rx="4.5"
                                                            fill="var(--bg-save-icon-fill)" />
                                                    </g>
                                                    <path
                                                        d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z"
                                                        fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <DError v-model="profileFullname" required />
                                </DForm>
                            </template>
                            <template v-else>
                                <div class="flex justify-between">
                                    <span>{{ $fs(profile.name) }}</span>
                                    <div v-if="!profile.name || !profile.name.trim()" @click="editingFullname=true">
                                        <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit text-lg cursor-pointer profile-edit-icon"></Icon>
                                        <svg v-else
                                            class="w-5 h-5 cursor-pointer transition hover:scale-105"
                                            xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25">
                                            <path fill="none" d="M0 0h25v25H0z" />
                                            <g fill="var(--bg-edit-icon-fill)">
                                                <path
                                                    d="m13.813 24.056-1.857.021a.742.742 0 0 1-.751-.751l.021-1.858a.743.743 0 0 1 .217-.517l9.254-9.255a.742.742 0 0 1 1.05 0l1.836 1.836a.742.742 0 0 1 0 1.05l-9.255 9.257a.739.739 0 0 1-.517.217Z" />
                                                <path
                                                    d="M15.682.833H4.999A4.167 4.167 0 0 0 .832 5v15a4.167 4.167 0 0 0 4.167 4.167h5.144a1.977 1.977 0 0 1-.188-.854l.021-1.857a1.984 1.984 0 0 1 .584-1.387l9.255-9.254c.01-.01.023-.017.032-.027V5A4.165 4.165 0 0 0 15.682.833Zm-6.817 18.25H4.824a.75.75 0 0 1 0-1.5h4.042a.75.75 0 0 1 0 1.5Zm4.494-5.833H4.823a.75.75 0 0 1 0-1.5h8.537a.75.75 0 0 1 0 1.5Zm2.5-5.833H4.823a.75.75 0 1 1 0-1.5h11.036a.75.75 0 1 1 0 1.5Z" />
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </template>
                        </div>
                        <!-- <span v-else>{{ $fs(profile.name) }}</span> -->
                    </div>
                </div>

                <div class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('contact_number')
                        }}</div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <div v-if="profile">
                            <template v-if="editingPhone">
                                <DForm @submit="submitPhone">
                                    <div class="flex items-start flex-col sm:flex-row gap-2">
                                        <div class="w-full  sm:max-w-[250px]">
                                            <div class="w-full flex gap-2">
                                                <div v-if="userCountry"
                                                    class="o-input !flex items-center !bg-content-light"
                                                    style="width: auto;">
                                                    <img :src="userCountry.image" style="width:1.25rem">
                                                    <div class="pl-1 px-3 flex-shrink-0">{{ userCountry.dialCode }}
                                                    </div>
                                                </div>
                                                <input v-if="userCountry"
                                                    class="o-input flex-grow o-number !bg-content-light"
                                                    :minlength="userCountry.dialMinLength"
                                                    :maxlength="userCountry.dialMaxLength" type="text" pattern="[0-9]*"
                                                    inputmode="numeric" autocomplete="off" v-model="profilePhone"
                                                    @keydown="$filterNumberInput">
                                            </div>
                                            <DError v-model="profilePhone" required
                                                :minlength="userCountry.dialMinLength"
                                                :maxlength="userCountry.dialMaxLength" />
                                        </div>
                                        <button class="btn primary whitespace-nowrap flex-shrink-0"
                                            type="submit">{{$t('request_otp')}}</button>
                                    </div>
                                </DForm>
                            </template>
                            <template v-else>
                                <div v-if="profile" class="flex justify-between">
                                    <span>{{ $fs(profile.mobileno) }}</span>
                                    <div v-if="!profile.mobileno" @click="editingPhone=true">
                                        <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit text-lg cursor-pointer profile-edit-icon"></Icon>
                                        <svg v-else
                                            class="w-5 h-5 cursor-pointer transition hover:scale-105"
                                            xmlns="http://www.w3.org/2000/svg" width="25" height="25"
                                            viewBox="0 0 25 25">
                                            <path fill="none" d="M0 0h25v25H0z" />
                                            <g fill="var(--bg-edit-icon-fill)">
                                                <path
                                                    d="m13.813 24.056-1.857.021a.742.742 0 0 1-.751-.751l.021-1.858a.743.743 0 0 1 .217-.517l9.254-9.255a.742.742 0 0 1 1.05 0l1.836 1.836a.742.742 0 0 1 0 1.05l-9.255 9.257a.739.739 0 0 1-.517.217Z" />
                                                <path
                                                    d="M15.682.833H4.999A4.167 4.167 0 0 0 .832 5v15a4.167 4.167 0 0 0 4.167 4.167h5.144a1.977 1.977 0 0 1-.188-.854l.021-1.857a1.984 1.984 0 0 1 .584-1.387l9.255-9.254c.01-.01.023-.017.032-.027V5A4.165 4.165 0 0 0 15.682.833Zm-6.817 18.25H4.824a.75.75 0 0 1 0-1.5h4.042a.75.75 0 0 1 0 1.5Zm4.494-5.833H4.823a.75.75 0 0 1 0-1.5h8.537a.75.75 0 0 1 0 1.5Zm2.5-5.833H4.823a.75.75 0 1 1 0-1.5h11.036a.75.75 0 1 1 0 1.5Z" />
                                            </g>
                                        </svg>
                                    </div>
                                    <button
                                        v-if="profile.mobileno && !dashboardStore.data.verified.mobile_verified && !['nepal'].includes(config.public.MERCHANT)"
                                        @click="submitPhone({isValid: true})"
                                        class="btn primary whitespace-nowrap text-xs md:text-sm"
                                        type="button">{{$t('verify')}}</button>
                                </div>
                            </template>
                        </div>
                    </div>
                </div>

                <div class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('email') }}</div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <div v-if="profile">
                            <template v-if="editingEmail">
                                <DForm @submit="submitEmail">
                                    <div class="flex items-start flex-col sm:flex-row gap-2">
                                        <div class="w-full sm:max-w-[250px]">
                                            <div class="w-full">
                                                <input type="email" class="o-input profile_email_input"
                                                    v-model="profileEmail">
                                            </div>
                                            <DError v-model="profileEmail" required validemail />
                                        </div>
                                        <button class="btn primary whitespace-nowrap flex-shrink-0"
                                            type="submit">{{$t('request_otp')}}</button>
                                    </div>
                                </DForm>
                            </template>

                            <template v-else>
                                <div v-if="profile" class="flex justify-between">
                                    <span>{{ $fs(profile.email) }}</span>
                                    <div v-if="!profile.email && !dashboardStore.data.verified.email_verified"  @click="editingEmail = true">
                                        <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit text-lg cursor-pointer profile-edit-icon"></Icon>
                                        <svg v-else
                                            class="w-5 h-5 cursor-pointer transition hover:scale-105"
                                            xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25">
                                            <path fill="none" d="M0 0h25v25H0z" />
                                            <g fill="var(--bg-edit-icon-fill)">
                                                <path
                                                    d="m13.813 24.056-1.857.021a.742.742 0 0 1-.751-.751l.021-1.858a.743.743 0 0 1 .217-.517l9.254-9.255a.742.742 0 0 1 1.05 0l1.836 1.836a.742.742 0 0 1 0 1.05l-9.255 9.257a.739.739 0 0 1-.517.217Z" />
                                                <path
                                                    d="M15.682.833H4.999A4.167 4.167 0 0 0 .832 5v15a4.167 4.167 0 0 0 4.167 4.167h5.144a1.977 1.977 0 0 1-.188-.854l.021-1.857a1.984 1.984 0 0 1 .584-1.387l9.255-9.254c.01-.01.023-.017.032-.027V5A4.165 4.165 0 0 0 15.682.833Zm-6.817 18.25H4.824a.75.75 0 0 1 0-1.5h4.042a.75.75 0 0 1 0 1.5Zm4.494-5.833H4.823a.75.75 0 0 1 0-1.5h8.537a.75.75 0 0 1 0 1.5Zm2.5-5.833H4.823a.75.75 0 1 1 0-1.5h11.036a.75.75 0 1 1 0 1.5Z" />
                                            </g>
                                        </svg>
                                    </div>
                                    <button v-if="profile.email && !dashboardStore.data.verified.email_verified"
                                        @click="submitEmail({ isValid: true })"
                                        class="btn primary whitespace-nowrap text-xs md:text-sm"
                                        type="button">{{ $t('verify') }}</button>

                                </div>
                            </template>
                        </div>
                    </div>
                </div>

                <div class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('date_of_birth')
                        }}</div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <div v-else>
                            <template v-if="editingDob">
                                <div class="flex items-center dob-field">
                                    <DateInput v-model="data.dob" selectClass="profile_date_bg" />
                                    <Icon v-if="config.public.IS_NEW_ICON" @click="handleClickEdit(false)" iconClass="icon-close w-7 h-7 ml-3 profile_date_svg_1 cursor-pointer"></Icon>
                                    <svg v-else @click="handleClickEdit(false)" class="w-7 h-7 ml-3 profile_date_svg_1 cursor-pointer"
                                        xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                                        <g fill="#ccc" stroke="rgba(0,0,0,0)">
                                            <rect width="36" height="36" rx="5" stroke="none" />
                                             <rect x=".5" y=".5" width="35" height="35" rx="4.5"
                                                fill="var(--bg-exit-icon-fill)" />
                                        </g>
                                        <path
                                            d="M26 11.611 24.389 10 18 16.389 11.611 10 10 11.611 16.389 18 10 24.389 11.611 26 18 19.611 24.389 26 26 24.389 19.611 18Z"
                                            fill="#fff" />
                                    </svg>
                                    <Icon v-if="config.public.IS_NEW_ICON" @click="showEditPrompt()" iconClass="icon-tick w-7 h-7 ml-3 cursor-pointer merchant_text_color profile_date_svg_2"></Icon>
                                    <svg v-else @click="showEditPrompt()"
                                        class="w-7 h-7 ml-3 cursor-pointer merchant_text_color profile_date_svg_2"
                                        xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                                        <g fill="#947c55" stroke="rgba(0,0,0,0)">
                                            <rect width="36" height="36" rx="5" stroke="none" />
                                            <rect x=".5" y=".5" width="35" height="35" rx="4.5"
                                                fill="var(--bg-save-icon-fill)" />
                                        </g>
                                        <path
                                            d="m27.895 12.136-1.635-1.681a.351.351 0 0 0-.26-.111.337.337 0 0 0-.26.111L14.409 21.868l-4.124-4.124a.359.359 0 0 0-.52 0l-1.653 1.653a.37.37 0 0 0 0 .529l5.2 5.2a1.645 1.645 0 0 0 1.087.529 1.724 1.724 0 0 0 1.077-.511h.009l12.419-12.48a.4.4 0 0 0-.009-.528Z"
                                            fill="#ffffff" />
                                    </svg>
                                </div>
                            </template>
                            <template v-else>
                                <div v-if="profile" class="flex justify-between">
                                    <span>{{ $fs(profile?.dob) }}</span>
                                    <div v-if="!isDob" @click="handleClickEdit(true)">
                                        <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit text-lg cursor-pointer profile-edit-icon"></Icon>
                                        <svg v-else
                                            class="w-5 h-5 cursor-pointer transition hover:scale-105 edit-icon"
                                            xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25">
                                            <path fill="none" d="M0 0h25v25H0z" />
                                            <g fill="var(--bg-edit-icon-fill)">
                                                <path
                                                    d="m13.813 24.056-1.857.021a.742.742 0 0 1-.751-.751l.021-1.858a.743.743 0 0 1 .217-.517l9.254-9.255a.742.742 0 0 1 1.05 0l1.836 1.836a.742.742 0 0 1 0 1.05l-9.255 9.257a.739.739 0 0 1-.517.217Z" />
                                                <path
                                                    d="M15.682.833H4.999A4.167 4.167 0 0 0 .832 5v15a4.167 4.167 0 0 0 4.167 4.167h5.144a1.977 1.977 0 0 1-.188-.854l.021-1.857a1.984 1.984 0 0 1 .584-1.387l9.255-9.254c.01-.01.023-.017.032-.027V5A4.165 4.165 0 0 0 15.682.833Zm-6.817 18.25H4.824a.75.75 0 0 1 0-1.5h4.042a.75.75 0 0 1 0 1.5Zm4.494-5.833H4.823a.75.75 0 0 1 0-1.5h8.537a.75.75 0 0 1 0 1.5Zm2.5-5.833H4.823a.75.75 0 1 1 0-1.5h11.036a.75.75 0 1 1 0 1.5Z" />
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </template>
                        </div>
                    </div>
                </div>
                <div class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('registered') }}
                    </div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <span v-else>{{ profile.register_date }}</span>
                    </div>
                </div>
                <div class="px-2 py-4 md:px-0 md:py-0 md:grid md:grid-cols-5">
                    <div class="text-xs md:text-sm md:col-span-2 md:px-2 md:py-4 profile-info-list-title">{{ $t('last_login') }}
                    </div>
                    <div class="text-sm pt-1 md:col-span-3 md:px-2 md:py-4">
                        <div v-if="!profile" class="rounded skeleton h-5"></div>
                        <span v-else>{{ profile?.last_login }}</span> 
                    </div>
                </div>
            </div>
        </div>

        <Modal :show="showProfileEditPrompt" @close="showProfileEditPrompt=false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showProfileEditPrompt=false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
            </div>
            <div class="mt-10 mx-auto max-w-[300px] text-sm text-center">{{ $t('edit_bd_prompt_desc') }}</div>
            <div v-if="!submitting" class="grid grid-cols-2 gap-4 mt-6 mx-auto max-w-[300px] md:pb-8">
                <button type="button" class="btn cancel" @click="showProfileEditPrompt=false">{{ $t('cancel')
                    }}</button>
                <button type="button" class="btn bg-main merchant_text_color" @click="submitHandler">{{ $t('yes')
                    }}</button>
            </div>
            <Spinner v-else class="mx-auto mt-10 mb-8" />
        </Modal>

        <!-- force update profile -->
        <Modal :show="showForce" @close="showForce=false" clickClose>
            <div class="text-lg font-bold mb-5">{{ $t('update_profile') }}</div>
            <div class="max-w-[500px] pt-0 md:mb-5 mx-auto">
                <DForm @submit="forceHandler" novalidate>
                    <div class="mb-5">
                        <div class="text-xs md:text-sm mb-2">{{$t("full_name")}}</div>
                        <input v-model="form.fullname" class="o-input mt-2 !pr-[30px] mobile-big"
                            :placeholder="$t('full_name')" :disabled="fullnameDisabled" autocapitalize="off">
                        <DError v-if="!fullnameDisabled" v-model="form.fullname" maxlength="128" minlength="3" required />
                    </div>

                    <div class="mb-5">
                        <div class="text-xs md:text-sm mb-2">{{$t("date_of_birth")}}</div>
                        <DateInput v-model="form.dob" :disabled="dobDisabled" />
                        <DError v-if="!dobDisabled" v-model="form.dob" required />
                    </div>

                    <div class="mb-5">
                        <div class="text-xs md:text-sm mb-2">{{$t("email")}}</div>
                        <input v-model="form.email" class="o-input mt-2 !pr-[30px] mobile-big"
                            :placeholder="$t('email')">
                        <DError v-model="form.email" required />
                    </div>

                    <div v-if="!isMobile" class="relative mt-[40px] flex justify-center">
                        <button v-if="!submitting"
                            class="btn bg-main shining !py-5 uppercase text-white w-full !max-w-[200px] text-sm">{{
                            $t('submit') }}</button>
                        <Spinner v-else />
                    </div>
                    <MobileSubmitFooter :loading="submitting" v-else></MobileSubmitFooter>
                </DForm>
            </div>
        </Modal>
        <Modal :show="showConfirmUsernameModal" @close="showConfirmUsernameModal = false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showConfirmUsernameModal = false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
                <div class="pt-5 pb-4 md:pb-8 text-center">
                    <div>{{$t("please_confirm_your_username")}}</div>
                    <div class="mt-4 text-lg md:text-[22px]">{{ profileUsername }}</div>
                    <div class="mt-4 mb-8 text-sm">{{ $t('cannot_edit_username_after_submit') }}</div>
                    <div v-if="!updatingUsername" class="mx-auto grid grid-cols-2 gap-4" style="max-width: 360px;">
                        <button class="btn cancel" @click="showConfirmUsernameModal = false">{{ $t('cancel') }}</button>
                        <button class="btn primary" @click="confirmUsername">{{$t('submit')}}</button>
                    </div>
                    <Spinner v-else></Spinner>
                </div>
            </div>
        </Modal>
        <Modal :show="showConfirmFullnameModal" @close="showConfirmFullnameModal=false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showConfirmFullnameModal=false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
                <div class="pt-5 pb-4 md:pb-8 text-center">
                    <div>{{$t("please_confirm_your_fullname")}}</div>
                    <div class="mt-4 text-lg md:text-[22px]">{{ profileFullname }}</div>
                    <div class="mt-4 mb-8 text-sm">{{ $t('cannot_edit_fullname_after_submit') }}</div>
                    <div v-if="!updatingFullname" class="mx-auto grid grid-cols-2 gap-4" style="max-width: 360px;">
                        <button class="btn cancel" @click="showConfirmFullnameModal=false">{{ $t('cancel') }}</button>
                        <button class="btn primary" @click="confirmFullname">{{$t('submit')}}</button>
                    </div>
                    <Spinner v-else></Spinner>
                </div>
            </div>
        </Modal>
        <Modal :show="showConfirmEmailModal" @close="showConfirmEmailModal=false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showConfirmEmailModal=false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
                <div class="pt-5 pb-4 md:pb-8 text-center">
                    <div>{{$t("please_confirm_your_email")}}</div>
                    <div class="mt-4 text-lg md:text-[22px]">{{ profileEmail }}</div>
                    <div class="mt-4 mb-8 text-sm">{{ $t('cannot_edit_email_after_submit') }}</div>
                    <div v-if="!updatingEmail" class="mx-auto grid grid-cols-2 gap-4" style="max-width: 360px;">
                        <button class="btn cancel" @click="showConfirmEmailModal=false">{{ $t('cancel') }}</button>
                        <button class="btn primary" @click="confirmEmail">{{$t('submit')}}</button>
                    </div>
                    <Spinner v-else></Spinner>
                </div>
            </div>
        </Modal>
        <Modal :show="showConfirmPhoneModal" @close="showConfirmPhoneModal=false" clickClose>
            <div class="relative">
                <button type="button" class="absolute top-0 right-0 btn-size-32" @click="showConfirmPhoneModal=false">
                    <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                </button>
                <div class="pt-5 pb-4 md:pb-8 text-center">
                    <div>{{$t("please_confirm_your_phone_number")}}</div>
                    <div v-if="userCountry" class="mt-4 text-lg md:text-[22px]">{{
                        `+${userCountry.dialCode}${profilePhone}` }}</div>
                    <div class="mt-4 mb-8 text-sm">{{ $t('cannot_edit_phone_after_submit') }}</div>
                    <div v-if="!updatingPhone" class="mx-auto grid grid-cols-2 gap-4" style="max-width: 360px;">
                        <button class="btn cancel" @click="showConfirmPhoneModal=false">{{ $t('cancel') }}</button>
                        <button class="btn primary" @click="confirmPhone">{{$t('submit')}}</button>
                    </div>
                    <Spinner v-else></Spinner>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const { $api, $toast, $fds } = useNuxtApp()
const { t } = useI18n()
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const localePath = useLocalePath()
const { isMobile } = useDevice()
const router = useRouter()

const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}
const profile = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data?.profile) {
        return dashboardStore.data.profile
    }
	return null
})

const editingDob = ref(false)

//profile show edit prompt
const showProfileEditPrompt = ref(false)
const showEditPrompt = () => {
    showProfileEditPrompt.value = true;
}

const data = ref({
    dob: ''
})

const handleClickEdit = (n) => {
    if (data.value.dob === undefined) return;
    if (n) data.value.dob = profile.value.dob
    editingDob.value = n
}

//update submit dob only
const submitting = ref(false)
const submitHandler = async () => {
    if (data.value.dob == '' || data.value.dob == undefined) return
    submitting.value = true
    const res = await $api('user/update-birthday', {
        dob: data.value.dob,
    })
    if (!res.status) {
        $toast(res.status, res.msg)
        showProfileEditPrompt.value = false
        return
    }
    $toast(res.status, res.msg)
    await dashboardStore.init(true)
    submitting.value = false
    editingDob.value = false
    showProfileEditPrompt.value = false
    isDob.value = true;
}

//force submit
const showForce = computed(() => {
    if (dashboardStore.ready) {
        let show = dashboardStore.data?.need_update == 1 ? true : false
        // return show
        return false
    }
})

const fullnameDisabled = ref(false)
const dobDisabled = ref(false)
const isDob = ref(false);
const checkInfo = () => {
    if (!dashboardStore.ready && !dashboardStore.data?.profile) {
        return
    }
    if (dashboardStore.data.profile?.first_name) {
        form.value.fullname = dashboardStore.data.profile?.first_name
        fullnameDisabled.value = true
    }

    if (!('dob' in dashboardStore.data.profile)) {
        return; 
    }

    if (dashboardStore.data.profile.dob) {
        form.value.dob = dashboardStore.data.profile.dob;
        dobDisabled.value = true;
        isDob.value = true;
    } else {
        isDob.value = false;
    }
}
watch(() => showForce.value, (v) => {
    if (v) {
        if (dashboardStore.ready && dashboardStore.data.profile) {
            checkInfo()
        }
    }
})

onMounted(() => {
    checkInfo()
})
watch(() => dashboardStore.ready, () => {
    if (dashboardStore.data.profile) {
        checkInfo()
    }
})

const form = ref({
    fullname: '',
    dob: '',
    email: ''
})
const forceHandler = async (e) => {
    if (!e.isValid) return
    submitting.value = true
    const res = await $api('user/update-user-details', {
        firstName: form.value.fullname,
        // lastName: "",
        dob: form.value.dob,
        email: form.value.email
    })
    
    if (!res.status) {
        $toast(res.status, res.msg)
        submitting.value = false
        return
    }

    $toast(res.status, t('profile_changed_successfully'))
    await dashboardStore.init(true)
    submitting.value = false
}



const editingUsername = ref(false);
const profileUsername = ref('');
const updatingUsername = ref(false);
const showConfirmUsernameModal = ref(false);
const submitUsername = async(e) => {
    if (!e.isValid) return
    showConfirmUsernameModal.value = true;
}
const confirmUsername = async () => {
    if (updatingUsername.value) return
    updatingUsername.value = true;

    const res = await $api('user/update-username', {
        uid: userStore.data.uid,
        key: 'username',
        username: profileUsername.value,
    })
    updatingUsername.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    editingUsername.value = false
    showConfirmUsernameModal.value = false
    dashboardStore.data.profile.username = profileUsername.value;
    userStore.data.username = profileUsername.value;
    dashboardStore.data.profile.username_editable = "0";
    dashboardStore.init(true)
    $toast(true, t('profile_changed_successfully'))
}

const editingFullname = ref(false);
const profileFullname = ref('');
const updatingFullname = ref(false)
const showConfirmFullnameModal = ref(false)
const submitFullname = async (e) => {
    if (!e.isValid) return
    showConfirmFullnameModal.value = true
}
const confirmFullname = async () => {
    if (updatingFullname.value) return
    updatingFullname.value = true
    const res = await $api('user/update-fullname', {
    uid: userStore.data.uid,
    fullname: profileFullname.value
    })
    updatingFullname.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    editingFullname.value = false
    showConfirmFullnameModal.value = false
    dashboardStore.init(true)
    $toast(true, t('profile_changed_successfully'))
}

const editingEmail = ref(false)
const profileEmail = ref('')
watch(profileEmail, (newValue) => {
    if (/\s/g.test(newValue)) {
        profileEmail.value = profileEmail.value.replace(/\s/g, '')
    }
})

const updatingEmail = ref(false)
const showConfirmEmailModal = ref(false)
const submitEmail = async (e) => {
    if (!e.isValid) return
    if (!profile.value.email) { // first time add email, prompt confirmation modal
        showConfirmEmailModal.value = true
    }
    else {
        userStore.verifyEmailModal = true
    }
}

const confirmEmail = async () => {
    if (updatingEmail.value) return
    updatingEmail.value = true
     const res = await $api('user/update-user-detail', {
        key: 'email',
        value: profileEmail.value
     })
     updatingEmail.value = false
     if (!res.status) {
         $toast(res.status, res.msg)
         return
     }
    editingEmail.value = false
    showConfirmEmailModal.value = false
    dashboardStore.init(true)
    userStore.verifyEmailModal = true
}

const countryStore = useCountryStore()
const config = useRuntimeConfig()
const userCountry = computed(() => {
    if (!countryStore.ready || !dashboardStore.ready || !dashboardStore.data.profile) {
        return null 
    }
    const registeredCountry = dashboardStore.data.profile.country
    const matchedCountry = countryStore.data.find(c => c.abr == registeredCountry)
    if (matchedCountry) {
        return {
            image: `${config.public.COMMON_BUCKET}flags/${matchedCountry.abr.toLowerCase()}.png`,
            dialCode: matchedCountry.code,
            dialMinLength: parseInt(matchedCountry.mobileno_length_min) || 5,
            dialMaxLength: parseInt(matchedCountry.mobileno_length_max) || 13,
        }
    }
    return null

})
const editingPhone = ref(false)
const profilePhone = ref('')
watch(() => profilePhone.value, (newVal) => {
    //remove leading zero
    if (['880','63','66'].indexOf(userCountry.value.dialCode) > -1 && newVal.toString().startsWith('0')) {
        profilePhone.value = newVal.toString().substring(1)
    }
})
const updatingPhone = ref(false)
const showConfirmPhoneModal = ref(false)
const submitPhone = async (e) => {
    if (!e.isValid) return
    if (profile.value.mobileno && !dashboardStore.data.verified.mobile_verified) { // first time add email, prompt confirmation modal
        userStore.verifyPhoneModal = true
    } else {
        showConfirmPhoneModal.value = true
    }
}

const confirmPhone = async () => {
    if (updatingPhone.value) return
    updatingPhone.value = true
     const res = await $api('user/update-user-detail', {
        key: 'mobileno',
        value: `${userCountry.value.dialCode}${profilePhone.value}`
     })
     updatingPhone.value = false
     if (!res.status) {
         $toast(res.status, res.msg)
         return
     }
    editingPhone.value = false
    showConfirmPhoneModal.value = false
    dashboardStore.init(true)
    userStore.verifyPhoneModal = true
}

const showLevelName = computed(() => {
    if (['8mbets', 'mamubaji','majubaji'].includes(config.public.MERCHANT)) {
        return false
    }
    else {
        return true
    }
})
</script>
