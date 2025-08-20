<template>
    <div>
        <MobileQuickNav v-if="isMobile" :title="$t('wallet')" @back="backHandler"></MobileQuickNav>
        <div class="px-4 md:px-0 mt-5 total-amount-container">
            <div class="text-center"> 
                <div>{{ $t("total_amount") }}</div>
                <div v-if="!loading" class="text-xl flex items-center justify-center mt-2 wallet-total-container">
                    <span class="mr-3">{{ $fn(processedBal, 2) }}</span>
                    <button type="button" @click="refreshBal" class="btn !p-0 relative">
                        <div class="relative h-[30px] w-[30px]">
                            <div v-if="[1].includes(config.public?.TMPL_TYPE)">
                                <Icon iconClass="icon-wallet-restore"></Icon>
                            </div>
                            <div v-else>
                                <svg :key="spiningKey" class="icon_restore_wallet" :class="spining ? 'spin': ''" xmlns="http://www.w3.org/2000/svg" width="29.58" height="29.58" viewBox="0 0 29.58 29.58"><path d="M14.5 0a14.305 14.305 0 0 1 10.126 4.217L26.27 2.54a.573.573 0 0 1 .41-.173.582.582 0 0 1 .557.429l2.32 8.282a.6.6 0 0 1 .023.163.58.58 0 0 1-.74.569l-8.12-2.366a.6.6 0 0 1-.251-.987l1.687-1.72A10.848 10.848 0 0 0 14.5 3.55a11.243 11.243 0 0 0 0 22.481A11.144 11.144 0 0 0 25.52 14.79c0-.293-.021-.582-.043-.871L29 14.954A14.658 14.658 0 0 1 14.5 29.58 14.664 14.664 0 0 1 0 14.79 14.664 14.664 0 0 1 14.5 0Z" fill="currentColor"/></svg>
                                <svg class="absolute top-[8px] left-[10px]" xmlns="http://www.w3.org/2000/svg" width="8.12" height="13.92" viewBox="0 0 8.12 13.92"><path d="M4.06 5.8a3.808 3.808 0 0 1 4.06 3.48 3.6 3.6 0 0 1-2.9 3.333v1.307H2.9v-1.307A3.6 3.6 0 0 1 0 9.28h2.32c0 .618.813 1.16 1.74 1.16S5.8 9.898 5.8 9.28s-.813-1.16-1.74-1.16A3.808 3.808 0 0 1 0 4.64a3.6 3.6 0 0 1 2.9-3.333V0h2.32v1.307a3.6 3.6 0 0 1 2.9 3.333H5.8c0-.618-.813-1.16-1.74-1.16s-1.74.542-1.74 1.16.813 1.16 1.74 1.16Z" fill="currentColor"/></svg>
                            </div>
                            
                        </div>
                    </button>
                </div>
                <Spinner v-else />
            </div>
            <div v-if="!loading" class="mt-10">
                <div class="pb-10" v-for="n in processedOverallBal" :key="n.name">
                    <div class="pb-4">{{ n.name }}</div>
                    <div class="grid grid-cols-3 gap-2 md:gap-3 text-sm">
                        <div v-for="i in n.data" :key="i.id" class="wallet-box">
                            <div class="p-2 provider">{{ i.providerName }}</div>
                            <div class="p-2 amount">{{ $fn(i.balance,2) }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else>
                <div class="mt-10 grid grid-cols-3 gap-2 md:gap-3 text-sm">
                    <div class="rounded skeleton h-24"></div>
                    <div class="rounded skeleton h-24"></div>
                    <div class="rounded skeleton h-24"></div>
                    <div class="rounded skeleton h-24"></div>
                    <div class="rounded skeleton h-24"></div>
                    <div class="rounded skeleton h-24"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $api, $toast, $fn } = useNuxtApp()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()
const userStore = useUserStore()
const config = useRuntimeConfig()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const backHandler = () => {
    router.replace(localePath('/account'))
}

const overallBal = ref([])
const processedOverallBal = computed(() => {
    return overallBal.value.overall_balance
})

const loading = ref(true)
//overall balance
const getOverallBal = async () => {
    const res = await $api('user/get-overall-balance', {})
    loading.value = false
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    overallBal.value = res.data 
}

onMounted(() => {
    getOverallBal()
})

//refresh balance
const {canStart, startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRestore'})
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
        await $api('wallet/restore-balance')
        const res = await userStore.getBal()
        if(!res.status) {
            $toast(res.status, res.msg)
        }

        await getOverallBal()
    }
    refreshing.value = false
    if (spining.value) {
        setTimeout(() => {
            spiningKey.value++;
            spining.value = false;
        }, 1000);
    }
}

const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.main
    }
})
</script>

<style scope>

.icon_restore_wallet {
    position: relative;
    transform: rotate(0deg);
    transition: all linear 1s;
}

.icon_restore_wallet.spin {
    transform: rotate(720deg);
}
</style>