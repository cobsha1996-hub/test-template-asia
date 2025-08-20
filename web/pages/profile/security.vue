<template>
    <div>
        <MobileQuickNav v-if="isMobile" :title="$t('security_center')" @back="backHandler"></MobileQuickNav>
        <div class="px-4 md:px-0 mb-12 md:my-5 security-container">
            <div class="flex items-center gap-3 md:gap-6 rounded-[5px] p-4 security-head">
                <ProgressCircle 
                    v-if="dashboardStore.ready" 
                    :percentage=percentage 
                    circleClass="w-[90px] h-[90px] md:w-[160px] md:h-[160px]" 
                    percentClass="text-[25px] md:text-[35px] text-[--progress-text-color]"
                />
                <div v-else class="skeleton w-[90px] h-[90px] md:w-[160px] md:h-[160px]"></div>
                <div class="flex flex-col gap-1">
                    <div class="text-sm md:text-base font-bold">{{ $t('security_level') }}</div>
                    <div class="security-svg flex gap-2">
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="flex gap-2">
                            <i v-for="l in light" :class="l ?  'shine' : 'light'" :key="l" class="icon-security-progress"></i>
                        </div>
                        <div v-else class="flex gap-2">
                            <svg v-for="l in light" :class="l ?  'shine' : 'light'" :key="l" xmlns="http://www.w3.org/2000/svg" width="10.032" height="18.811" viewBox="0 0 10.032 18.811"><path data-name="Path 94382" d="M10.032 6.486h-4.3L9.719 0H4.703l-4.7 9.73h3.7l-3.7 9.081Z" :fill="l ? '#ED1942' : '#9B9B9B'" /></svg>
                        </div>
                    </div>
                    <div class="text-xs md:text-sm text-text-light flex last_login_ip">{{ $t('last_login_ip') }}:&ensp;<div v-if="!dashboardStore.ready" class="skeleton h-5 w-[100px]"></div><span v-else>{{ profile?.last_login_ip }}</span></div>
                    <div class="text-xs md:text-sm text-text-light flex">{{ $t('last_login_time') }}:&ensp;<div v-if="!dashboardStore.ready" class="skeleton h-5 w-[100px]"></div><span v-else>{{ profile?.last_login }}</span></div>
                </div>
            </div>
            <div v-if="Champ191Prod">
                <Verifications></Verifications>
            </div>
            <div class="profile-action-list rounded-[5px]" :class="Champ191Prod ? '' : 'mt-4 md:mt-8'">

                <!--personal-->
                <NuxtLink :to="localePath('/profile')" class="flex gap-5 items-center p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-profile profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3">
                                <span class="text-text-base text-sm profile-action-list-text">{{ $t('personal_information') }}</span>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('complete_personal_information') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </NuxtLink>

                <!--id verification-->
                <NuxtLink :to="localePath('/id-verification')" class="flex gap-5 items-center hide-mamubaji p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-security-id profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3 profile-action-text">
                                <span class="text-text-base text-sm profile-action-list-text">{{ $t('id_verification') }}</span>
                                <template v-if="dashboardStore.ready">
                                    <svg v-if="!verified?.profile_verified" data-name="red sign" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><circle data-name="Ellipse 1140" cx="6.5" cy="6.5" r="6.5" fill="#ff1f1f"/><g data-name="Group 40778" transform="translate(5.372 1.527)" fill="#fff"><path data-name="Path 94399" d="M.261 6.562.001.943C-.058-.318 2.312-.31 2.25.944l-.256 5.618v.456a.867.867 0 0 1-1.733 0Z" fill-rule="evenodd"/><circle data-name="Ellipse 1141" cx=".865" cy=".865" r=".865" transform="translate(.263 8.228)"/></g></svg>
                                    <svg v-else data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path d="M6.5 13A6.5 6.5 0 1 0 0 6.5 6.5 6.5 0 0 0 6.5 13ZM2.955 6.247l.836-.836L5.879 7.5l3.343-3.343.836.836-4.179 4.178Z" fill="#1fce6d" fill-rule="evenodd"/></svg>                                
                                </template>
                                <Icon v-if="config.public.IS_NEW_ICON || [1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit cursor-pointer"></Icon>
                                <svg v-else class="cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path data-name="Path 94386" d="M.591 13A.591.591 0 0 1 0 12.409v-2.364a.591.591 0 0 1 .173-.418L9.21.591a2.017 2.017 0 0 1 2.853 0l.346.346a2.017 2.017 0 0 1 0 2.853l-9.037 9.037a.591.591 0 0 1-.417.173Zm9.541-7.768-7.177 7.177H.591v-2.364l7.177-7.177Zm.418-.418L8.186 2.45l1.441-1.441a1.427 1.427 0 0 1 2.017 0l.346.346a1.427 1.427 0 0 1 0 2.017Zm-4.936 7.6a.3.3 0 1 0 0 .591H12.7a.3.3 0 0 0 0-.591Z" fill="#fff" fill-rule="evenodd"/></svg>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('verify_profile_now') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><Icon iconClass="icon-next"></Icon></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </NuxtLink>

                <!--update pwd-->
                <NuxtLink :to="localePath('/profile/password')" class="flex gap-5 items-center p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-security-password profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3 profile-action-text">
                                <span class="text-text-base text-sm profile-action-list-text">{{ $t([1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 'change_pin' : 'change_password') }}</span>
                                <Icon v-if="config.public.IS_NEW_ICON || [1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit cursor-pointer"></Icon>
                                <svg v-else class="cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path data-name="Path 94386" d="M.591 13A.591.591 0 0 1 0 12.409v-2.364a.591.591 0 0 1 .173-.418L9.21.591a2.017 2.017 0 0 1 2.853 0l.346.346a2.017 2.017 0 0 1 0 2.853l-9.037 9.037a.591.591 0 0 1-.417.173Zm9.541-7.768-7.177 7.177H.591v-2.364l7.177-7.177Zm.418-.418L8.186 2.45l1.441-1.441a1.427 1.427 0 0 1 2.017 0l.346.346a1.427 1.427 0 0 1 0 2.017Zm-4.936 7.6a.3.3 0 1 0 0 .591H12.7a.3.3 0 0 0 0-.591Z" fill="#fff" fill-rule="evenodd"/></svg>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('update_pwd_hints') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </NuxtLink>

                <!--update pin-->
                <NuxtLink v-if="userStore.needPin" :to="localePath('/profile/pin')" class="flex gap-5 items-center p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-withdrawal profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3">
                                <span v-if="[1].includes(config.public?.TMPL_TYPE)" class="text-text-base text-sm profile-action-list-text">{{ $t("withdrawal_pin").replace('Pin', 'PIN') }}</span>
                                <span v-else class="text-text-base text-sm profile-action-list-text">{{ $t("withdrawal_pin") }}</span>
                                <svg v-if="!verified?.pin_verified" data-name="red sign" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><circle data-name="Ellipse 1140" cx="6.5" cy="6.5" r="6.5" fill="#ff1f1f"/><g data-name="Group 40778" transform="translate(5.372 1.527)" fill="#fff"><path data-name="Path 94399" d="M.261 6.562.001.943C-.058-.318 2.312-.31 2.25.944l-.256 5.618v.456a.867.867 0 0 1-1.733 0Z" fill-rule="evenodd"/><circle data-name="Ellipse 1141" cx=".865" cy=".865" r=".865" transform="translate(.263 8.228)"/></g></svg>
                                <Icon v-if="config.public.IS_NEW_ICON || [1].includes(config.public?.TMPL_TYPE)" iconClass="icon-edit cursor-pointer"></Icon>
                                <svg v-else class="cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path data-name="Path 94386" d="M.591 13A.591.591 0 0 1 0 12.409v-2.364a.591.591 0 0 1 .173-.418L9.21.591a2.017 2.017 0 0 1 2.853 0l.346.346a2.017 2.017 0 0 1 0 2.853l-9.037 9.037a.591.591 0 0 1-.417.173Zm9.541-7.768-7.177 7.177H.591v-2.364l7.177-7.177Zm.418-.418L8.186 2.45l1.441-1.441a1.427 1.427 0 0 1 2.017 0l.346.346a1.427 1.427 0 0 1 0 2.017Zm-4.936 7.6a.3.3 0 1 0 0 .591H12.7a.3.3 0 0 0 0-.591Z" fill="#9B9B9B" fill-rule="evenodd"/></svg>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('update_pin_hints') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </NuxtLink>

                <!--mobile verification-->
                <button @click="!verified?.mobile_verified && verify('mobile')" :class="{'cursor-default': verified?.mobile_verified}" class="flex gap-5 items-center p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-security-mobile profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3">
                                <span class="text-sm">{{ $t('mobile_verification') }}</span>
                                <template v-if="dashboardStore.ready">
                                    <svg v-if="!verified?.mobile_verified" data-name="red sign" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><circle data-name="Ellipse 1140" cx="6.5" cy="6.5" r="6.5" fill="#ff1f1f"/><g data-name="Group 40778" transform="translate(5.372 1.527)" fill="#fff"><path data-name="Path 94399" d="M.261 6.562.001.943C-.058-.318 2.312-.31 2.25.944l-.256 5.618v.456a.867.867 0 0 1-1.733 0Z" fill-rule="evenodd"/><circle data-name="Ellipse 1141" cx=".865" cy=".865" r=".865" transform="translate(.263 8.228)"/></g></svg>
                                    <svg v-else data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path d="M6.5 13A6.5 6.5 0 1 0 0 6.5 6.5 6.5 0 0 0 6.5 13ZM2.955 6.247l.836-.836L5.879 7.5l3.343-3.343.836.836-4.179 4.178Z" fill="#1fce6d" fill-rule="evenodd"/></svg>                                
                                </template>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('mobile_verification') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </button>

                <!--email verification-->
                <button @click="!verified?.email_verified && verify('email')" :class="{'cursor-default': verified?.email_verified}" class="flex gap-5 items-center p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-security-email profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3">
                                <span class="text-sm">{{ $t('email_verification') }}</span>
                                <template v-if="dashboardStore.ready">
                                    <svg v-if="!verified?.email_verified" data-name="red sign" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><circle data-name="Ellipse 1140" cx="6.5" cy="6.5" r="6.5" fill="#ff1f1f"/><g data-name="Group 40778" transform="translate(5.372 1.527)" fill="#fff"><path data-name="Path 94399" d="M.261 6.562.001.943C-.058-.318 2.312-.31 2.25.944l-.256 5.618v.456a.867.867 0 0 1-1.733 0Z" fill-rule="evenodd"/><circle data-name="Ellipse 1141" cx=".865" cy=".865" r=".865" transform="translate(.263 8.228)"/></g></svg>
                                    <svg v-else data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path d="M6.5 13A6.5 6.5 0 1 0 0 6.5 6.5 6.5 0 0 0 6.5 13ZM2.955 6.247l.836-.836L5.879 7.5l3.343-3.343.836.836-4.179 4.178Z" fill="#1fce6d" fill-rule="evenodd"/></svg>                                
                                </template>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('email_verification') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </button>

                <!-- Bank Account -->
                <NuxtLink v-if="Champ191Prod" :to="localePath('/profile/bank')" class="flex gap-5 items-center p-4 border-b border-[var(--line)] w-full">
                    <Icon iconClass="icon-bank-detail profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3">
                                <span class="text-text-base text-sm profile-action-list-text">{{ $t('bank_account') }}</span>
                                <template v-if="dashboardStore.ready">
                                    <div v-if="!verified?.bankacc_verified">
                                        <Tooltip bankAccountTooltip direction="topright" :width="200">
                                            <p class="text-[11px] leading-4">{{ $t('bank_account_tooltip_desc') }}</p>
                                        </Tooltip>
                                    </div>
                                    <svg v-else data-name="green tick" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13"><path d="M6.5 13A6.5 6.5 0 1 0 0 6.5 6.5 6.5 0 0 0 6.5 13ZM2.955 6.247l.836-.836L5.879 7.5l3.343-3.343.836.836-4.179 4.178Z" fill="#1fce6d" fill-rule="evenodd"/></svg>                          
                                </template>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('bank_account') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </NuxtLink>

                <!--logout-->
                <button @click="logout()" class="flex gap-5 items-center p-4 w-full">
                    <Icon iconClass="icon-logout profile-security-icon text-[32px]"></Icon>
                    <div class="flex justify-between grow items-center">
                        <div class="text-left">
                            <div class="flex items-center gap-3">
                                <span class="text-sm">{{ $t('logout') }}</span>
                            </div>
                            <div class="text-xs text-text-light"> {{ $t('logout_safely') }}</div>
                        </div>
                        <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="icon-arrow btn-size-32"><i class="icon-next"></i></div>
                        <div v-else class="icon-arrow btn-size-32"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="14.276" viewBox="0 0 8 14.276"><path d="M0 .862.862 0 8 7.138.862 14.276 0 13.413l6.275-6.275Z" fill="#9B9B9B"/></svg></div>
                    </div>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const userStore = useUserStore()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const verify = (type) => {
    if ((!profile.value.email && type == 'email') || (!profile.value.mobileno && type == 'mobile')) {
        router.replace(localePath('/profile'))
    } else if (profile.value.email && type == 'email') {
        userStore.verifyEmailModal = true
    } else if (profile.value.mobileno && type == 'mobile') {
        userStore.verifyPhoneModal = true
    }
}

const dashboardStore = useDashboardStore()
const profile = computed(() => {
    if (dashboardStore.ready) {
        return dashboardStore.data.profile
    }
})

const verified = computed(() => {
    if (dashboardStore.ready) {    
        let v = {
            email_verified: dashboardStore.data.verified.email_verified,
            mobile_verified: dashboardStore.data.verified.mobile_verified,
            profile_verified: dashboardStore.data.verified.profile_verified,
        }

        if (userStore.needPin) {
            v.pin_verified = userStore.isActivePin
        }
        if(Champ191Prod.value) {
            v.bankacc_verified = dashboardStore.data.verified.bankacc_verified
        }
        return v
    }
})

const percentage = computed(() => {
    if (verified.value) {    
        const total = Object.keys(verified.value).length
        let count = 0
        Object.keys(verified.value).forEach(i => {
            if(verified.value[i]) count++
        })
        return count / total * 100
    }
})

const light = computed(() => {
    if (verified.value) {
        return Object.keys(verified.value)
                .map(i => verified.value[i])
                .sort((x,y) => {return y - x})
    }
})

const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const logout = () => {
    userStore.logout(localePath('/'))
}
</script>
