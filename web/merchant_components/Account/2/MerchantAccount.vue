<template>
    <div class="bg-account pb-10">
        <div class="account-bg pt-7">
            <div class="account-auth auth-logo-set mx-auto opacity-50 relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <div v-else class="auth-logo"></div>
            </div>
            <div class="mt-6">
                <div v-if="!userStore.loggedIn" class="text-center">
                    <button @click="triggerLogin" type="button" class="account-login font-semibold py-3 px-[18px] rounded-md uppercase text-sm">{{$t("login_now")}}</button>
                </div>
                <div v-else class="account-profile flex items-center justify-between px-3">
                    <div class="flex items-center font-semibold gap-3">
                        <div class="profile-bg text-xl font-semibold w-[60px] h-[60px] rounded-full grid place-content-center">
                            {{ username }}
                        </div>
                        <div class="text-sm mr-3" v-if="userStore.data.username">
                            <div class="pb-1">{{$t('hi_user', {username: userStore.data.username})}}</div>
                            <div class="text-xs id-text flex gap-2 items-center">
                                {{ $t('id') }}:&nbsp;{{ userStore.data.member_id }}
                                <Icon class="icon-copy text-sm" @click="copyReferralLink"></Icon>
                            </div>
                        </div>
                    </div>
                    <i @click="userStore.loggedIn ? navigateTo(localePath('/profile')) : triggerLogin" class="icon-next btn-size-32"></i>
                </div>
            </div>
        </div>
        <div class="px-3 pt-4">
            <div v-if="userStore.loggedIn" class="account-vip-bg font-semibold rounded-md pl-3 py-3 mb-4">
                <div class="flex justify-between">
                    <p class="text-sm">{{ info?.current_level ? info.current_level : $t('vip') }}</p>
                    <NuxtLink class="vip-link flex items-center py-1 gap-1 rounded-l-xl text-xs px-3" :to="localePath('/my-vip')">{{ $t('vip') }} <i class="icon-next text-[10px]"></i></NuxtLink>
                </div>
                <div class="flex justify-between items-center gap-2 pr-3 pt-1.5 pb-2">
                    <ProgressBar class="account-progress-bar w-full" isDot :value="pointNeededPercent" />
                    <p class="text-xs pt-1 min-w-max">{{ $fn(info?.current_point,0) }} <span class="lowercase">{{ $t('to') }}</span> <span>{{ $fn(info?.next_level_point,0) }}</span></p>
                </div>
            </div>
            <div class="account-deposit-withdraw grid grid-flow-row grid-cols-2 gap-2">
                <NuxtLink v-if="userStore.loggedIn" class="button text-center py-4 flex gap-1.5 justify-center items-center rounded-md text-xs" :to="localePath('/deposit')">
                    <Icon iconClass="icon-deposit text-lg"></Icon>
                    <span>{{ $t('deposit')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" type="button" class="button text-center py-4 flex gap-1.5 justify-center items-center rounded-md text-xs">
                     <Icon iconClass="icon-deposit text-lg"></Icon>
                    <span>{{ $t('deposit')}}</span>
                </button>
                <NuxtLink v-if="userStore.loggedIn" class="button text-center py-4 flex gap-1.5 justify-center items-center rounded-md text-xs" :to="localePath('/withdrawal')">
                    <Icon iconClass="icon-withdrawal text-lg"></Icon>
                    <span>{{ $t('withdrawal')}}</span>
                </NuxtLink>
                <button v-else @click="triggerLogin" type="button" class="button text-center py-4 flex gap-1.5 justify-center items-center rounded-md text-xs">
                    <Icon iconClass="icon-withdrawal text-lg"></Icon>
                    <span>{{ $t('withdrawal')}}</span>
                </button>
            </div>
            <div class="account-page-bg px-3 rounded-md overflow-hidden relative mt-4">
                <AccountMenuList />
            </div>
        </div>
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const triggerLogin = inject('triggerLogin')
const dashboardStore = useDashboardStore()
const userStore = useUserStore()
const { $api, $toast } = useNuxtApp()
const username = ref('')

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

const info = ref()
const getInfo = async () => {
    const res = await $api('vip/get-member-vip-details', {})
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    info.value = res.data
}

const pointNeededPercent = computed(() => {
    if (info.value) {
        let percentage = parseFloat(info.value.current_point) / parseFloat(info.value.next_level_point) * 100
        return percentage > 100 ? 100 : percentage
    }
    return 0
})


onMounted(()=> {
    if(userStore.loggedIn) {
        getInfo()
    }
    if (userStore.data?.username && typeof userStore.data?.username === 'string') {
        username.value = userStore.data?.username.split('')[0].toUpperCase();
    }
});
</script>