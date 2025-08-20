<template>
    <div>
        <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('deposit') }}</div>
        <div :class="{ 'md:p-0': !isMobile }">
            <div class="mt-4 md:mt-5 px-4 md:px-0">
                <div class="mt-2 flex gap-2 whitespace-nowrap overflow-x-auto none-scrollbar" ref="paymentMethodScroll">
                    <template v-if="gettingMethods">
                        <div v-for="i in 4" class="skeleton rounded-[5px] h-[74px] md:h-[86px]"></div>
                    </template>
                    <template v-else>
                        <template v-if="methods.length > 0">
                            <button v-for="(m, i) in methods" :key="m.type" class="deposit-method" :class="`${config.public.ENV != 'production' ? 'staging' : ''} ${i == selectedMethodIndex ? 'selected' : ''}`" @click="selectDepositMethod(m, i)">
                                <div class="text-xs md:text-sm uppercase">{{ m.bank_display }}</div>
                            </button>
                        </template>
                        <template v-else>
                            <div class="no_deposit_text">{{$t("no_deposit_methods_is_available_currently")}}</div>
                        </template>
                    </template>
                </div>
            </div>
            <hr class="mt-4 mt:my-6 mb-2 md:mb-4">
            <div class="mt-[20px] px-4 md:px-0" v-if="page != 'main'" :key="refreshKey">
                <MerchantDepositEWallet v-if="page == 'e_wallet'" @submit="onSubmit" />
                <MerchantDepositBankTransfer v-if="page == 'bank_transfer' || page == 'ewallet-manual' || page == 'gcash-manual' || page == 'paymaya-manual' || page == 'qr_code'" @submit="onSubmit" />
                <MerchantDepositBankExpress v-if="page == 'bank_express'" :userBankList="userBankList" />
                <MerchantDepositOnlineBanking v-if="page != 'ewallet-manual' && page != 'bank_transfer' && page != 'crypto' && page != 'fpay-crypto' && page != 'crypto_manual' && page != 'gcash-manual' && page != 'paymaya-manual' && page != 'e_wallet' && page != 'bank_express' && page != 'qr_code' && page != 'credit-card'" @submit="onSubmit" />
                <MerchantDepositCrypto v-if="config.public.ENV == 'production' && (page == 'crypto' || page == 'fpay-crypto')" @submit="onSubmit"/>
                <MerchantDepositCryptoNew v-if="config.public.ENV != 'production' && (page == 'crypto' || page == 'fpay-crypto')" @submit="onSubmit" />
                <DepositCryptoManual v-if="page == 'crypto_manual'" @submit="onSubmit" />
                <MerchantDepositCreditCard v-if="page == 'credit-card'" @submit="onSubmit"/>
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()

/* provided by /pages/deposit.vue */
const page = inject('page')
const methods = inject('methods')
const selectDepositMethod = inject('selectDepositMethod')
const gettingMethods = inject('gettingMethods')
const selectedMethodIndex = inject('selectedMethodIndex')
const isFirstCall = inject('isFirstCall')
const channels = inject('channels')
const submitHandler = inject('submitHandler')

const selectedChannelIndex = ref(-1)
const selectedChannelIndexWatcher = ref(-1)
provide('selectedChannelIndex', selectedChannelIndex)
provide('selectedChannelIndexWatcher', selectedChannelIndexWatcher)
const selectChannel = (index) => {
    selectedChannelIndex.value = index
    selectedChannelIndexWatcher.value = index
}

provide('selectChannel', selectChannel)

const refreshKey = ref(1);

watch(selectedMethodIndex, (newM) => {
    selectedChannelIndex.value = -1
    if (!isFirstCall.value) {
        selectedChannelIndexWatcher.value = -1
    }
    setTimeout(() => {
        selectedChannelIndex.value = 0
        if (!isFirstCall.value) {
            selectedChannelIndexWatcher.value = 0
        }
    }, 150) 
    // this will trigger first auto scroll ( selectedChannelIndex is being watched in MerchantDepositOnlineBanking and MerchanDeposittBankTransfer )
})

const emit = defineEmits(['back'])
const onSubmit = (response) => {
    if (response.status) {
        selectedChannelIndex.value = 0
        refreshKey.value++;
    }
    submitHandler(response)
}
const { $api, $toast, $pub } = useNuxtApp()
const userBankList = ref([])
const getUserBankDetails = async() => {
    const res = await $api('user/get-user-bank-detail-new')
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    var checkDataArray = Array.isArray(res.data.bank_list);
    if (checkDataArray) {
        userBankList.value = res.data.bank_list;
    }
}

onMounted(() => {
    getUserBankDetails();
})

const paymentMethodScroll = ref();
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    paymentMethodScroll.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: paymentMethodScroll.value.scrollLeft,
        top: paymentMethodScroll.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    paymentMethodScroll.value.scrollTop = pos.value.top - dy;
    paymentMethodScroll.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    paymentMethodScroll.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(paymentMethodScroll, (el) => {
    if (el) {
        paymentMethodScroll.value.addEventListener('mousedown', mouseDownHandler);
    }
})
</script>
