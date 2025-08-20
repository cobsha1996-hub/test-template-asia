<template>
    <div v-if="config.public?.IS_LITE_MODE" class="lite-container" :class="{ 'm' : isMobile }">
        <div class="lite-body-container">
            <div class="w-full overflow-auto none-scrollbar" :style="`height: calc(var(--window-height) - ${mainStore.submitFooterHeight}px)`">
                <slot></slot>
            </div>
        </div>
        <Toast />
    </div>
	<div v-else class="flex min-h-screen">
        <div v-if="isMobile" class="w-full bg-layout-account">
            <template v-if="!Champ191Prod && config.public.MERCHANT != 'goldbet888'">
                <MerchantTopBar v-if="route.path == localePath('/referral-user') || route.path == localePath('/agent-bonus')" />
            </template>
            <template v-else>
                <MerchantTopBar v-if="route.path == localePath('/agent-bonus')" />
            </template>
            <slot />
        </div>
		<div v-else class="flex flex-col grow w-full">
			<MerchantTopBar />
			<div v-if="userStore.data" class="grow max-w-full bg-layout-account">
                <div class="flex mx-auto w-full h-full" style="max-width:1728px">
                    <div @click="open=false" :class="{open: open}" class="account-menu-wrapper bg-layout-account-sidebar border-r border-r-line py-8 pl-6 flex-shrink-0">
                        <div class="flex items-center justify-between">
                            <div class="flex-grow truncate">
                                <div class="font-bold">{{ userStore.data.username }}</div>
                                    <div class="text-sm id-text flex items-start">{{ $t('id') }}:&nbsp;{{ userStore.data.member_id }}&nbsp;
                                    <div class="text-sm text-primary ml-1">
                                        <LiteCopyButton :copyText="userStore.data.member_id" slotClass="text-primary font-semibold"></LiteCopyButton>
                                    </div>
                                </div>
                                </div>
                            <div class="flex-shrink-0 px-2">
                               <AccountStatus />
                            </div>
                        </div>
                        <div class="mt-4">
                            <AccountVip />
                        </div>
                        <div v-if="!Champ191Prod && !['goldbet888'].includes(config.public.MERCHANT)" class="mt-4 pr-4">
                            <Verifications></Verifications>
                        </div>
                        <div class="border-y-line border-y py-3 mt-4 flex items-center justify-between font-bold text-sm">
                            <div>{{ $t('credits') }}</div>
                            <div class="px-2 account_credit_text_color">{{ userStore.data.currency }}&ensp;{{ $fn(processedBal, 2) }}</div>
                        </div>
                        <div class="pt-2">
                            <AccountMenuStaging v-if="Champ191Prod"/>
                            <AccountMenu v-else />
                        </div>
                    </div>
                    <div class="p-4 md:p-8 al-content">
                        <slot />
                    </div>
                </div>
                <div class="lg:hidden bg-content relative" style="height: 76px;z-index: 52;">
                    <button @click="open = !open" class="fixed bottom-4 right-4 bg-main w-11 h-11 rounded-full text-white flex justify-center items-center shadow-md">
                        <svg v-if="!open" xmlns="http://www.w3.org/2000/svg" width="24" fill="currentColor" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"/>
                        </svg>
                        <img v-else src="~/assets/img/icons/close_2.svg" width="16" style="filter:brightness(10)">
                    </button>
                </div>
			</div>
            <div class="flex-shrink-0">
                <Footer></Footer>
            </div>
		</div>
		<Toast />
        <VerifyPhoneModal />
        <VerifyEmailModal />
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const route = useRoute()
const { isMobile } = useDevice()
const userStore = useUserStore()

//get balance
const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

const open = ref(false)

const mainStore = useMainStore()
watch(open, (isOpened) => {
    if (isOpened) {
        mainStore.noScrollCount++
    }
    else {
        mainStore.noScrollCount--
    }
})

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

const {$loadScript} = useNuxtApp()
onMounted(() => {
    const awsLoaded = $loadScript(`https://common-public.s3.ap-southeast-1.amazonaws.com/js/aws-sdk-2.1.12.min.js`, () => window.AWS)
})

const Champ191Prod = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

</script>

<style scoped>
.account-menu-wrapper {
    position: fixed;
    width: 100%;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 51;
    visibility: hidden;
    opacity: 0;
    transition: all 0.3s;
    overflow: auto;
}

.account-menu-wrapper.open {
    visibility: visible;
    opacity: 1;
}

.al-content {
    width: 100%;
}
@media screen and (min-width:1024px) {
    .account-menu-wrapper {
        position: relative;
        width: 300px;
        visibility: visible;
        opacity: 1;
        z-index: 1;
    }

    .al-content {
        width: calc(100% - 300px);
    }
}
</style>