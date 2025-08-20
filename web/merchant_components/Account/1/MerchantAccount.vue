<template>
    <LiteAccount v-if="config.public?.IS_LITE_MODE" />
    <div v-else>
        <div v-if="userStore.loggedIn" class="bg-account overflow-auto pb-5" style="height: calc(var(--window-height) - 49px)">
            <div v-if="userStore.data" class="account_header_bg rounded-b-3xl text-white py-8 px-6">
                <div class="flex justify-between items-center">
                    <div class="flex">
                        <span class="text-sm mr-3 merchant_text_color" v-if="userStore.data.username">{{$t('hi_user', {username: userStore.data.username})}}
                            <div class="text-sm id-text flex items-start">{{ $t('id') }}:&nbsp;{{ userStore.data.member_id }}&nbsp;
                                <div class="text-sm text-primary">
                                    <LiteCopyButton :copyText="userStore.data.member_id" slotClass="merchant_text_color font-semibold"></LiteCopyButton>
                                </div>
                            </div>
                        </span>
                        <AccountStatus status="pending" />
                    </div>
                    <button class="btn text-sm !p-0 merchant_text_color" @click="logout">{{ $t('logout') }}</button>
                </div>
                <div class="mt-4"><AccountVip /></div>
                <div class="mt-4">
                    <div class="text-xs md:text-sm merchant_text_color">{{ $t('credit') }}</div>
                    <div class="text-lg font-bold flex items-center merchant_text_color">
                        <span class="pr-2">{{ userStore.data.currency }}&ensp;{{ $fn(processedBal, 2) }}</span>
                        <button @click="refreshBal" type="button" class="btn refresh_topBar_btn !p-0">
                            <svg class="w-[11px] h-[11px]" xmlns="http://www.w3.org/2000/svg" width="10.72" height="10.723" viewBox="0 0 10.72 10.723">
                                <path data-name="Path 33796" d="M10.422 4.164H7.444a.3.3 0 0 1-.3-.3v-.173a.292.292 0 0 1 .089-.214l1.06-1.06a4.128 4.128 0 0 0-2.937-1.233 4.17 4.17 0 1 0 4.17 4.45.3.3 0 0 1 .3-.28h.6a.31.31 0 0 1 .214.1.3.3 0 0 1 .077.22 5.361 5.361 0 1 1-1.561-4.1l.888-.888a.292.292 0 0 1 .208-.089h.173a.3.3 0 0 1 .3.3v2.978a.3.3 0 0 1-.303.289Z" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div v-if="!Champ191Prod" class="mt-4 px-4">
                <Verifications containerClass="justify-center verifications-container"></Verifications>
            </div>
            <div class="px-4 pb-5">
                <div class="py-6 grid grid-cols-4 text-xs gap-3">
                    <NuxtLink class="text-center" :to="localePath('/deposit')" v-track="'deposit_btn_17'">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-deposit.svg`)" alt="icon-deposit">
                            <i v-else class="text-[25px] text-text-base icon-deposit"></i>
                        </div>
                        <span class="account-text text-text-base">{{ $t('deposit')}}</span>
                    </NuxtLink>
                    <NuxtLink class="text-center" :to="localePath('/withdrawal')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-withdrawal.png`)" alt="icon-withdrawal">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-withdrawal.svg`)" alt="icon-withdrawal">
                            <i v-else class="text-[25px] text-text-base icon-withdrawal"></i>
                        </div>
                        <span class="account-text text-text-base">{{ $t('withdrawal')}}</span>
                    </NuxtLink>
                    <NuxtLink class="text-center" :to="localePath('/statement')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-statement.png`)" alt="icon-statement">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-statement.svg`)" alt="icon-statement">
                            <i v-else class="text-[25px] text-text-base icon-statement"></i>
                        </div>
                        <span class="account-text text-text-base">{{ config.public.MERCHANT == 'aw8' ? $t('statement_2') : $t('statement') }}</span>
                    </NuxtLink>
                    <NuxtLink class="text-center" :to="localePath('/bet-history')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-history.png`)" alt="icon-history">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-history.svg`)" alt="icon-history">
                            <i v-else class="text-[25px] text-text-base icon-history"></i>
                        </div>
                        <span class="account-text text-text-base">{{ config.public.MERCHANT == 'aw8' ? $t('bet_history_2') : $t('bet_history')}}</span>
                    </NuxtLink>
                </div>
                <div class="bg-content bg-content-account rounded-sm overflow-hidden">
                    <AccountMenuStaging v-if="Champ191Prod"/>
                    <AccountMenu v-else />
                </div>
            </div>
            <VerifyPhoneModal />
            <VerifyEmailModal />
        </div>
        <div v-else class="bg-account overflow-auto pb-5" style="height: calc(var(--window-height) - 49px)">
            <div class="px-4 pb-5">
                <div class="w-full flex items-center justify-center mt-5">
                    <button @click="triggerLogin" type="button" class="btn primary">{{$t("login_now")}}</button>
                </div>
                <div class="py-6 grid grid-cols-4 text-xs gap-3 relative">
                    <div v-if="!['mr8','fastpokies','powerlah','pokiesroad'].includes(config.public.MERCHANT)" @click="triggerLogin" class="w-full h-full absolute top-0 left-0"></div>
                    <NuxtLink class="text-center" :to="localePath('/deposit')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-deposit.png`)" alt="icon-deposit">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-deposit.svg`)" alt="icon-deposit">
                            <i v-else class="text-[25px] text-text-base icon-deposit"></i>
                        </div>
                        <span class="account-text text-text-base">{{ $t('deposit')}}</span>
                    </NuxtLink>
                    <NuxtLink class="text-center" :to="localePath('/withdrawal')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-withdrawal.png`)" alt="icon-withdrawal">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-withdrawal.svg`)" alt="icon-withdrawal">
                            <i v-else class="text-[25px] text-text-base icon-withdrawal"></i>
                        </div>
                        <span class="account-text text-text-base">{{ config.public.MERCHANT == 'aw8' && config.public.ENV != 'production' ? $t('withdraw') : $t('withdrawal')}}</span>
                    </NuxtLink>
                    <NuxtLink class="text-center" :to="localePath('/statement')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-statement.png`)" alt="icon-statement">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-statement.svg`)" alt="icon-statement">
                            <i v-else class="text-[25px] text-text-base icon-statement"></i>
                        </div>
                        <span class="account-text text-text-base">{{ config.public.MERCHANT == 'aw8' ? $t('statement_2') : $t('statement') }}</span>
                    </NuxtLink>
                    <NuxtLink class="text-center" :to="localePath('/bet-history')">
                        <div class="rounded-md mx-auto p-[9px] flex items-center w-[45px] h-[45px] bg-account-btn mb-2">
                            <img v-if="config.public.MENU_ACC_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-history.png`)" alt="icon-history">
					        <img v-else-if="config.public.MENU_ACC_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-history.svg`)" alt="icon-history">
                            <i v-else class="text-[25px] text-text-base icon-history"></i>
                        </div>
                        <span class="account-text text-text-base">{{ config.public.MERCHANT == 'aw8' ? $t('bet_history_2') : $t('bet_history')}}</span>
                    </NuxtLink>
                </div>
                <div class="bg-content account_page_content_bg rounded-sm overflow-hidden relative">
                    <div v-if="!inHouseMerchant" @click="triggerLogin" class="w-full h-full absolute top-0 left-0"></div>
                    <AccountMenuStaging v-if="Champ191Prod"/>
                    <AccountMenu v-else />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const triggerLogin = inject('triggerLogin')
const dashboardStore = useDashboardStore()
const route = useRoute()
const config = useRuntimeConfig()

const userStore = useUserStore()
//get balance
const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

const {canStart, startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRefresh'})
const refreshing = ref(false)
const spining = ref(false);
const spiningKey = ref(1);
const refreshBal = async () => {
    const started = startTimer()
    if (!spining.value) {
        spining.value = true;
    }
    refreshing.value = true
    if (started) {
        const res = await userStore.getBal()
        if(!res.status) {
            $toast(res.status, res.msg)
        }
    }
    refreshing.value = false
    if (spining.value) {
        setTimeout(() => {
            spiningKey.value++;
            spining.value = false;
        }, 1000);
    }
}

const logout = () => {
    userStore.logout(localePath('/'))
}

const copying = ref(false)
const copyReferralLink = async () => {
    if (copying.value) return
    try {
        await window.navigator.clipboard.writeText(userStore.data.member_id)
        copying.value = true
        setTimeout(() => {
            copying.value = false
        }, 1000)
    }
    catch(err) {
        console.log(err)
    }
}

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const inHouseMerchant = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true
    } else if (['mr8','fastpokies','powerlah','pokiesroad'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})

</script>