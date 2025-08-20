<template>
    <div>
        <div v-show="page == 'main'">
            <div v-if="isMobile" class="p-4 flex justify-end relative bg-[#271A64] overflow-hidden">
                <div class="z-[2] absolute left-0 top-1/2 -translate-y-1/2 bg-[#140F2D] p-2 px-3 flex items-center gap-2 rounded-r-[4rem] text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" viewBox="0 0 14.941 18.261">
                        <path d="M10.47,9.3A4.15,4.15,0,1,0,6.32,5.15,4.15,4.15,0,0,0,10.47,9.3ZM8.81,10.96A5.81,5.81,0,0,0,3,16.771a2.49,2.49,0,0,0,2.49,2.49h9.96a2.49,2.49,0,0,0,2.49-2.49,5.81,5.81,0,0,0-5.81-5.81Z" transform="translate(-3 -1)" fill="currentColor" fill-rule="evenodd"/>
                    </svg>
                    <span class="text-xs">{{ userStore.data.username }}</span>
                </div>
                <div class="text-white">
                    <div class="flex items-center gap-2 justify-end">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" viewBox="0 0 15 15">
                            <path d="M7.5,0A7.5,7.5,0,1,0,15,7.5,7.5,7.5,0,0,0,7.5,0ZM9.654,10.457a2.412,2.412,0,0,1-1.25.8.348.348,0,0,0-.3.4c.009.222,0,.441,0,.664a.275.275,0,0,1-.3.309c-.127,0-.253.006-.38.006-.111,0-.222,0-.333,0a.287.287,0,0,1-.309-.327c0-.16,0-.324,0-.485,0-.358-.015-.37-.358-.426a4.549,4.549,0,0,1-1.272-.364c-.315-.154-.349-.231-.259-.565.068-.247.136-.494.213-.738.056-.179.108-.259.2-.259a.541.541,0,0,1,.222.077,4.118,4.118,0,0,0,1.414.423,2.265,2.265,0,0,0,.25.015,1.668,1.668,0,0,0,.676-.139A.719.719,0,0,0,8.04,8.583a2.254,2.254,0,0,0-.528-.309,12.356,12.356,0,0,1-1.444-.648A2.042,2.042,0,0,1,4.914,5.673,2.152,2.152,0,0,1,6.488,3.679c.386-.139.389-.136.389-.537,0-.136,0-.272,0-.41.009-.3.059-.355.361-.364h.352c.574,0,.574.025.577.645,0,.457,0,.457.457.528a4.019,4.019,0,0,1,1,.3.29.29,0,0,1,.188.389c-.08.278-.157.559-.244.833-.056.167-.108.244-.207.244a.5.5,0,0,1-.21-.065,3.156,3.156,0,0,0-1.4-.321c-.062,0-.127,0-.188.006a1.245,1.245,0,0,0-.423.086A.6.6,0,0,0,7,6.08a2.794,2.794,0,0,0,.688.386,12.41,12.41,0,0,1,1.256.568A2.258,2.258,0,0,1,9.654,10.457Z" fill="currentColor"/>
                        </svg>
                        <span class="text-[10px]">{{ $t('credit') }}</span>
                    </div>
                    <div class="font-bold text-right">{{userStore.data.currency}}&nbsp;{{ $fn(userStore.data.balance, 2) }}</div>
                </div>
                <div class="absolute left-0 top-0 h-full w-1/2 z-[1]" style="border-top: 100px solid #20164E; border-right: 60px solid transparent;"></div>
            </div>
            <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('deposit') }}</div>
            <div v-if="!isMobile && minDeposit && maxDeposit" class="mt-5 bg-info px-5 py-4 rounded-md">
                <div class="text-primary font-bold">{{ $t('reminder') }}</div>
                <div class="text-sm mt-2">{{ $t('min_max_deposit_desc', {min: minDeposit, max: maxDeposit}) }}</div>
            </div>
            <div v-if="methods.length > 0" class="p-4 md:mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2" :class="{ 'md:p-0': !isMobile }">
                <button v-for="(m, i) in methods" @click="selectDepositMethod(m, i)" class="p-3 md:px-4 border border-line bg-white md:bg-primary-light md:hover:bg-primary md:hover:text-white transition flex items-center text-left rounded-md">
                    <img :src="`${config.public.COMMON_BUCKET}bank_image/${m.bank_image}`"  class="w-7 md:w-5 brightness-0">
                    <div class="ml-3">
                        <div class="text-sm md:text-base">{{m.bank_display}}</div>
                        <div class="text-[10px] text-text-light mt-1 md:hidden">{{ $t(m.type) }}</div>
                    </div>
                </button>
                <!--  <button @click="page='promptpay'" class="p-3 md:px-4 border border-line bg-white md:bg-primary-light md:hover:bg-primary md:hover:text-white transition flex items-center text-left rounded-md">
                    <img src="~/assets/img/icons/promptpay.png" class="w-9 md:w-8">
                    <div class="ml-3">
                        <div class="text-sm md:text-base">PROMPTPAY</div>
                        <div class="text-[10px] text-text-light mt-1 md:hidden">PROMPTPAY</div>
                    </div>
                </button>
                <button @click="page='bank_transfer'" class="p-3 md:px-4 border border-line bg-white md:bg-primary-light md:hover:bg-primary md:hover:text-white transition flex items-center text-left rounded-md">
                    <img src="~/assets/img/icons/bank.png" class="w-7 md:w-5">
                    <div class="ml-5 md:ml-4">
                        <div class="text-sm md:text-base">{{ ['8mbets','mamubaji'].includes(config.public.MERCHANT) ? $t('mobile_banking') : $t('bank_transfer') }}</div>
                        <div class="text-[10px] text-text-light mt-1 md:hidden">{{$t('offline_deposit')}}</div>
                    </div>
                </button>
                <button @click="page='online_banking'" class="p-3 md:px-4 border border-line bg-white md:bg-primary-light md:hover:bg-primary md:hover:text-white transition flex items-center text-left rounded-md">
                    <img src="~/assets/img/icons/bank.png" class="w-7 md:w-5">
                    <div class="ml-5 md:ml-4">
                        <div class="text-sm md:text-base">{{$t('online_banking')}}</div>
                        <div class="text-[10px] text-text-light mt-1 md:hidden">{{ $t('online_banking') }}</div>
                    </div>
                </button>
                <button @click="page = 'crypto'" class="p-3 md:px-4 border border-line bg-white md:bg-primary-light md:hover:bg-primary md:hover:text-white transition flex items-center text-left rounded-md">
                    <img src="~/assets/img/icons/crypto.png" class="w-7 md:w-6">
                    <div class="ml-5 md:ml-4">
                        <div class="text-sm md:text-base">{{$t('crypto')}}</div>
                        <div class="text-[10px] text-text-light mt-1 md:hidden">{{ $t('support_coins') }}</div>
                    </div>
                </button>
                <button @click="page = 'ewallet'" class="p-3 md:px-4 border border-line bg-white md:bg-primary-light md:hover:bg-primary md:hover:text-white transition flex items-center text-left rounded-md">
                    <img src="~/assets/img/icons/bank.png" class="w-7 md:w-5">
                    <div class="ml-5 md:ml-4">
                        <div class="text-sm md:text-base">{{$t('ewallet')}}</div>
                        <div class="text-[10px] text-text-light mt-1 md:hidden">{{ $t('support_e_wallets') }}</div>
                    </div>
                </button> -->
            </div>
            <div v-else class="p-4 md:mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2" :class="{ 'md:p-0': !isMobile }">
                <div class="skeleton h-16 md:h-12"></div>
            </div>
        </div>
        <div v-show="page != 'main'">
            <div v-if="!isMobile" class="flex items-center">
                <button class="flex items-center" @click="page='main'">
                    <svg class="inline" xmlns="http://www.w3.org/2000/svg" width="9" viewBox="0 0 10.428 18">
                        <path d="M280.16,129.759l7.4-7.157a1.054,1.054,0,0,0,0-1.527,1.144,1.144,0,0,0-1.58,0L277.789,129a1.054,1.054,0,0,0,0,1.527l8.193,7.92a1.144,1.144,0,0,0,1.58,0,1.054,1.054,0,0,0,0-1.527Z" transform="translate(-277.462 -120.759)" fill="#9c9a9e"/>
                    </svg>
                    <span class="ml-4 font-bold text-lg uppercase">{{ page == 'promptpay' || page == 'main' ? 'PROMPTPAY' : $t(page) }}</span>
                </button>
                <div class="ml-3">
                    <Tooltip direction="top">
                        <div class="text-xs">{{ $t('deposit_note', {amount: minDeposit}) }}</div>
                    </Tooltip>
                </div>
            </div>
            <div class="md:mt-4">
                <DepositPromptPay v-if="page == 'promptpay'" />
                <MerchantDepositBankTransfer v-if="page == 'bank_transfer'" @submit="submitHandler" />
                <MerchantDepositOnlineBanking v-if="page == 'online_payment' || page == 'qr_pay'"  @submit="submitHandler" />
                <MerchantDepositBankExpress v-if="page == 'bank_express'" :userBankList="userBankList" />
                <!-- <DepositCrypto v-if="page=='crypto'" /> -->
                <!-- <DepositEWallet v-if="page=='ewallet'" /> -->
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const userStore = useUserStore()
const config = useRuntimeConfig()

/* provided by /pages/deposit.vue */
const page = inject('page')
const minDeposit = inject('minDeposit')
const maxDeposit = inject('maxDeposit')
const methods = inject('methods')
const selectDepositMethod = inject('selectDepositMethod')
const submitHandler = inject('submitHandler')

const { $api, $toast } = useNuxtApp()
const userBankList = ref([])
const getUserBankDetails = async() => {
    const res = await $api('user/get-user-bank-detail-new')
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    userBankList.value = res.data.bank_list;
}

onMounted(() => {
    getUserBankDetails();
})
</script>