<template>
    <div class="container">
        <div class="account-lite relative">
            <div class="mt-[35px]">
                <div>
                    <div class="lite-account-profile-icon">
                        <Icon iconClass="icon-h5-menu-account" />
                    </div>
                    <div v-if="userStore.loggedIn" class="mt-5">
                        <div class="lite-account-username">{{ userStore.data?.username || '*******' }}</div>
                        <div class="lite-account-balance-container">
                            <button type="button" @click="ToggleBalanceVisibility" class="lite-balance-visibility-button">
                                <Icon v-if="balanceShow" iconClass="icon-visibility" />
                                <Icon v-else iconClass="icon-invisible" />
                            </button>
                            <div class="lite-account-balance-amount">
                                <div v-if="balanceShow">{{userStore.data.currency}}&nbsp;{{ userStore.loggedIn ? $fn(processedBal, 2) : '0.00' }}</div>
                                <div v-else>{{ '****' }}</div>
                            </div>
                            <button @click="refreshBal" type="button" class="lite-balance-refresh" :class="{rotating: refreshing}">
                                <div :key="spiningKey" class="icon_restore" :class="spining ? 'spin': ''">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                                        <g id="Group_41272" data-name="Group 41272" transform="translate(3034 14600)">
                                            <rect id="Rectangle_54447" data-name="Rectangle 54447" transform="translate(-3034 -14600)" fill="none"/>
                                            <g id="refresh_-_icon" data-name="refresh - icon" transform="translate(-3029 -14595)">
                                            <g id="Group_619" data-name="Group 619">
                                                <path id="Path_3410" data-name="Path 3410" d="M249.568,22.579l2.025-.253a1.669,1.669,0,0,0,1.445-1.854,1.643,1.643,0,0,0-1.853-1.446l-6.09.76a1.666,1.666,0,0,0-1.445,1.846l.751,6.175a1.658,1.658,0,1,0,3.29-.408l-.278-2.3a16.617,16.617,0,0,1-9.87,29.953,1.66,1.66,0,1,0,0,3.316,19.93,19.93,0,0,0,12.025-35.793Z" transform="translate(-217.446 -18.372)" fill="#403c79"/>
                                                <path id="Path_3411" data-name="Path 3411" d="M24.04,41.666a1.658,1.658,0,1,0-3.29.408l.278,2.3A16.617,16.617,0,0,1,30.9,14.416a1.66,1.66,0,1,0,0-3.316A19.934,19.934,0,0,0,18.88,46.9l-2.025.253a1.669,1.669,0,0,0-1.445,1.854,1.643,1.643,0,0,0,1.853,1.446l6.09-.76A1.666,1.666,0,0,0,24.8,47.849Z" transform="translate(-11.003 -11.1)" fill="#403c79"/>
                                            </g>
                                            </g>
                                        </g>
                                    </svg>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="w-full text-center mt-3">
                    <button type="button" @click="goPage('/deposit')" class="lite-account-menu-button">
                        <div>
                            {{ $t('make_a_deposit') }}
                        </div>
                        <div class="o-icon right rotate-90">
                            <svg class="o-select-arrow rotate-180" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                                viewBox="0 0 12.121 7.121">
                                <g transform="translate(-153.9 -3.939)">
                                    <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                    <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                </g>
                            </svg>
                        </div>
                    </button>
                    <button type="button" @click="goPage('/withdrawal')" class="lite-account-menu-button">
                        <div>
                            {{ $t('withdraw_money') }}
                        </div>
                        <div class="o-icon right rotate-90">
                            <svg class="o-select-arrow rotate-180" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                                viewBox="0 0 12.121 7.121">
                                <g transform="translate(-153.9 -3.939)">
                                    <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                    <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                </g>
                            </svg>
                        </div>
                    </button>
                    <button type="button" @click="goPage('/profile/bank')" class="lite-account-menu-button">
                        <div>
                            {{ $t('manage_bank_accounts') }}
                        </div>
                        <div class="o-icon right rotate-90">
                            <svg class="o-select-arrow rotate-180" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                                viewBox="0 0 12.121 7.121">
                                <g transform="translate(-153.9 -3.939)">
                                    <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                    <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                </g>
                            </svg>
                        </div>
                    </button>
                    <button type="button" @click="goPage('/contact-us')" class="lite-account-menu-button">
                        <div>
                            {{ $t('contact_us') }}
                        </div>
                        <div class="o-icon right rotate-90">
                            <svg class="o-select-arrow rotate-180" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                                viewBox="0 0 12.121 7.121">
                                <g transform="translate(-153.9 -3.939)">
                                    <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                    <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                </g>
                            </svg>
                        </div>
                    </button>
                    <button type="button" @click="goPage('/bet-history')" class="lite-account-menu-button">
                        <div>
                            {{ $t('bet_history') }}
                        </div>
                        <div class="o-icon right rotate-90">
                            <svg class="o-select-arrow rotate-180" xmlns="http://www.w3.org/2000/svg" width="12.121" height="7.121"
                                viewBox="0 0 12.121 7.121">
                                <g transform="translate(-153.9 -3.939)">
                                    <line x2="5" y2="5" transform="translate(154.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                    <line x1="5" y2="5" transform="translate(159.96 5)" fill="none" stroke="currentColor"
                                        stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
                                </g>
                            </svg>
                        </div>
                    </button>
                </div>
                <div v-if="!userStore.loggedIn" class="w-full mt-6 flex justify-center items-center">
                    <button type="button" @click="triggerLogin" class="btn !border !border-primary !text-primary min-w-[120px] lite-auth-btn">{{ $t('login') }}</button>
                </div>
                <div v-if="userStore.loggedIn" class="w-full mt-6 flex justify-center items-center">
                    <button v-if="!userStore.loggingOut" type="button" @click="logout" class="btn !border !border-primary !text-primary min-w-[120px] lite-auth-btn">{{ $t('logout') }}</button>
                    <Spinner v-else></Spinner>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const userStore = useUserStore()
const localePath = useLocalePath()
const router = useRouter();
const { $getCurrency, $toast, $fn, $trackEvent } = useNuxtApp()
const triggerLogin = inject('triggerLogin')

const balanceShow = ref(false)
const ToggleBalanceVisibility = () => {
    balanceShow.value = !balanceShow.value
}
const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

const {canStart, startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRefresh'})
const refreshing = ref(false)
const spining = ref(false);
const spiningKey = ref(1);
const showCommunityModal = ref(false)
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

const goPage = (e) => {
	if (e === '/contact-us' || userStore.loggedIn) {
		router.push(localePath(e))
	} else {
		router.push(localePath('/login'))
    }
}
</script>

<style scoped>
.account-lite {
    width: 100% !important;
    max-width: 420px !important;
}
</style>