<template>
    <div v-if="config.public?.IS_LITE_MODE">
        <div>
            <MobileQuickNav :title="$t('bank_details')" @back="backHandler"></MobileQuickNav>
            <div :class="`grid-cols-${bankTypes.length}`" class="grid relative">
                <button v-for="(t, i) in bankTypes" :key="t" class="p-3 text-xs truncate tab-link" :class="{'active': selectedTypeIndex == i}" @click="typeHandler(i)">{{ $t(t) }}</button>
                <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
            </div>
            <div class="p-4">
                <div v-if="page == 'main'">

                    <!-- only crypto cant add -->
                    <div v-if="!loading" class="rounded-md px-6 py-8 border mb-5 uppercase add-bank-wrap">
                        <button @click="pageHandler('add')" class="btn_add_bank_account btn bg-main shinning !py-4 merchant_text_color text-sm uppercase w-full slow mx-auto !block">{{ $t('add_bank_account') }}</button>
                    </div>
                    <div v-if="loading">
                        <div class="rounded skeleton h-24 mb-4"></div>
                        <div class="rounded skeleton h-24 mb-4"></div>
                        <div class="rounded skeleton h-24"></div>
                    </div>
                    <ProfileBankAccount v-else @selectAccount="handleSelectAccount" :selectedType="bankTypes[selectedTypeIndex]" @pageHandler="pageHandler"></ProfileBankAccount>            
                </div>
                <div v-else>
                    <ProfileBankDetails2 v-if="bankTypes[selectedTypeIndex] == 'bank'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankDetails2>
                    <ProfileBankCrypto v-if="bankTypes[selectedTypeIndex] == 'crypto'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankCrypto>
                    <ProfileBankPIX v-if="bankTypes[selectedTypeIndex] == 'pix'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankPIX>
                </div>
            </div>
        </div>
        <FullnameCheckModal />
    </div>
    <div v-else>
        <!-- Desktop -->
        <div v-if="!isMobile">
            <div class="mt-5">
                <div v-if="page == 'main'">
                    <div class="my-5 flex gap-3">
                        <button v-for="(t, i) in bankTypes" :key="t"
                            class="profile-bank-tab transition py-2 px-3 text-sm"
                            :class="selectedTypeIndex == i ? 'active': 'my-[1px]'"
                            @click="selectedTypeIndex = i"
                            type="button"
                        >{{ $t(t) }}</button>
                    </div>
                    <div v-if="FR10418">
                        <div v-if="!loading && !showAddBtn" class="rounded-md px-4 py-6 border mb-5 uppercase add-bank-wrap flex">
                        <button v-if="bankTypes[selectedTypeIndex] == 'bank' || bankTypes[selectedTypeIndex] == 'pix'"  @click="pageHandler('add')" class="btn_add_bank_account btn shining">{{ $t('add_bank_account') }}</button>
                        <button v-if="bankTypes[selectedTypeIndex] == 'crypto'" @click="pageHandler('add')" class="btn_add_bank_account btn shining">{{ $t('add_crypto_address') }}</button>
                    </div>
                    </div>
                    <div v-else>
                        <div v-if="!loading" class="rounded-md px-4 py-6 border mb-5 uppercase add-bank-wrap flex">
                        <button v-if="bankTypes[selectedTypeIndex] == 'bank' || bankTypes[selectedTypeIndex] == 'pix'"  @click="pageHandler('add')" class="btn_add_bank_account btn shining">{{ $t('add_bank_account') }}</button>
                        <button v-if="bankTypes[selectedTypeIndex] == 'crypto'" @click="pageHandler('add')" class="btn_add_bank_account btn shining">{{ $t('add_crypto_address') }}</button>
                    </div>
                    </div>
                    <div class="mt-5">
                        <div v-if="loading">
                            <div class="rounded skeleton h-24 mb-4"></div>
                            <div class="rounded skeleton h-24 mb-4"></div>
                            <div class="rounded skeleton h-24"></div>
                        </div>
                        <ProfileBankAccount v-else @selectAccount="handleSelectAccount" :selectedType="bankTypes[selectedTypeIndex]" @pageHandler="pageHandler"></ProfileBankAccount>
                    </div>
                </div>      
                <div v-else>
                    <ProfileBankDetails2 v-if="bankTypes[selectedTypeIndex] == 'bank'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankDetails2>
                    <ProfileBankCrypto v-if="bankTypes[selectedTypeIndex] == 'crypto'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankCrypto>
                    <ProfileBankPIX v-if="bankTypes[selectedTypeIndex] == 'pix'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankPIX>
                </div>
            </div>
        </div>

        <!-- Mobile -->
        <div v-else>
            <!-- <MobileQuickNav :title="$t('bank_details')" @back="backHandler"></MobileQuickNav> -->
            <!-- <div :class="`grid-cols-${bankTypes.length}`" class="grid relative">
                <button v-for="(t, i) in bankTypes" :key="t" class="p-3 text-xs md:text-sm truncate tab-link" :class="{'active': selectedTypeIndex == i}" @click="typeHandler(i)">{{ $t(t) }}</button>
                <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
            </div> -->
            <div class="pt-6">
                <div v-if="page == 'main'">

                    <!-- only crypto cant add -->
                     <div v-if="FR10418">
                        <div v-if="!loading && !showAddBtn" class="rounded-md px-6 py-8 border mb-5 uppercase add-bank-wrap">
                            <button @click="pageHandler('add')" class="btn_add_bank_account btn bg-main shinning !py-4 merchant_text_color text-sm uppercase w-full slow mx-auto !block">{{ $t('add_bank_account') }}</button>
                        </div>
                     </div>

                     <div v-else>
                         <div v-if="!loading" class="rounded-md px-6 py-8 border mb-5 uppercase add-bank-wrap">
                            <button @click="pageHandler('add')" class="btn_add_bank_account btn bg-main shinning !py-4 merchant_text_color text-sm uppercase w-full slow mx-auto !block">{{ $t('add_bank_account') }}</button>
                        </div>
                     </div>
                    <div v-if="loading">
                        <div class="rounded skeleton h-24 mb-4"></div>
                        <div class="rounded skeleton h-24 mb-4"></div>
                        <div class="rounded skeleton h-24"></div>
                    </div>
                    <ProfileBankAccount v-else @selectAccount="handleSelectAccount" :selectedType="bankTypes[selectedTypeIndex]" @pageHandler="pageHandler"></ProfileBankAccount>            
                </div>
                <div v-else>
                    <ProfileBankDetails2 v-if="bankTypes[selectedTypeIndex] == 'bank'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankDetails2>
                    <ProfileBankCrypto v-if="bankTypes[selectedTypeIndex] == 'crypto'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankCrypto>
                    <ProfileBankPIX v-if="bankTypes[selectedTypeIndex] == 'pix'" :account="selectedAccount" :page="page" @pageHandler="pageHandler"></ProfileBankPIX>
                </div>
            </div>
        </div>
        <FullnameCheckModal />
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { isMobile } = useDevice()
const localePath = useLocalePath()
const router = useRouter()
const FR10418 = config.public.ENV != 'production'
const page = ref('main')
const pageHandler = (pg) => {
    page.value = pg
}

const backHandler = () => {
    if (page.value == 'main') {
        router.replace(localePath('/account'))
        return
    }
    page.value = 'main'
}

const loading = ref(true)
const userBank = ref()
provide('userBank', userBank)
const bankList = ref()
provide('bankList', bankList)
const bankTypes = computed(() => {
    let types = ['bank']
    if (userStore.data.currency == "BRL") {
        types.push('pix')
    }
    if (bankList.value && bankList.value.crypto.length > 0) {
        types.push('crypto')
    }
    return types 
})
const selectedTypeIndex = ref(0)
const typeIndicatorPosition = computed(() => {
    return {
        width: `${100 / bankTypes.value.length}%`, 
        left: `${selectedTypeIndex.value / bankTypes.value.length * 100}%`
    }
})

const typeHandler = (i) => {
    selectedTypeIndex.value = i
    pageHandler('main')
}

const userStore = useUserStore()
const getUserBank = async() => {
    const res = await $api('user/get-user-bank-list')
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    //get user bank list
    bankList.value = res.data
}
const dashboardStore = useDashboardStore()
watch(() => dashboardStore.data, (data) => {
    if (data) {
        getUserBankDetails()
    }
}, { deep: true})


const showAddBtn = ref(false)
const getUserBankDetails = async() => {
    const res = await $api('user/get-user-bank-detail-new')
    if(res.data.bank_list.length == res.data.settings.bank_limit) {
        showAddBtn.value = true
    }
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    userBank.value = res.data
}

//select account
const selectedAccount = ref()
const handleSelectAccount = (account) => {
    selectedAccount.value = account
}
const route = useRoute()
//add bank handler
const submitting = ref(false)
provide('submitting', submitting)
const addBankHandler = async (form) => {
    submitting.value = true

    let reqData = {
        bank_id: form.value.bank_id,
        account_number: form.value.bank_account,
        account_name: form.value.account_name
    }

    if (form.value.flag) {
        reqData.flag = form.value.flag;
    }

    if (form.value.bank_bsb) {
        reqData.bank_bsb = form.value.bank_bsb
    }

    if (form.value.pay_id) {
        reqData.pay_id = form.value.pay_id
    }
    const res = await $api('user/add-multiple-bank', reqData)
    $toast(res.status, res.msg)
    if(!res.status) {
        submitting.value = false
        return  
    }
    // pageHandler('main')
     if(route.fullPath.includes('deposit')) {
        navigateTo(localePath('/deposit'))
    } else {
        navigateTo(localePath('/withdrawal'))
    }
    await dashboardStore.init(true);
    await getUserBankDetails()
    submitting.value = false
}
provide('addBankHandler', addBankHandler)

//add crypto
const addCryptoHandler = async (form) => {
    submitting.value = true
    const res = await $api('user/add-crypto-withdraw-address',{
        value: form.value.value.split('_')[0],
        address: form.value.address,
        channel: form.value.channel
    })
    submitting.value = false
    $toast(res.status, res.msg)
    if(!res.status) {
        return
    }
    pageHandler('main')
    await getUserBankDetails()
}
provide('addCryptoHandler', addCryptoHandler)

onMounted(async () => {
    page.value = 'add'
    loading.value = true
    await getUserBank()
    if (dashboardStore.ready) {
        await getUserBankDetails()
    }
    
    loading.value = false
})

</script>