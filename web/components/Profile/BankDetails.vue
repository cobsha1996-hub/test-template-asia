<template>
    <div>
        <DForm @submit="submitHandler" novalidate>
            <div class="bg-info rounded-md py-4 px-5 text-sm">
                <div class="text-xs md:text-sm pb-1 font-semibold bank-detail-info-label">{{ $t('please_take_note') }}</div>
                <div class="text-[11px] md:text-xs">{{ $t('bank_add_account_hints') }}</div>
            </div>
            <div class="text-xs md:text-sm pt-5 pb-5 bank-detail-group-label">{{ $t('bank_info') }}</div>

        
            <div v-if="page == 'add'" class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                <div class="text-xs bank-name-label mb-2"><span class="bank-name-span">*</span>&ensp;{{ $t('bank_name') }}</div>
                <Select search :options="processedBankList" v-model="form.bank_id" selectClass="!rounded-none o-input-2" :disabled="disabled"/>
                <DError v-model="form.bank_id" required />
            </div>
            <div v-else class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                <div class="text-xs bank-name-label"><span class="bank-name-span">*</span>&ensp;{{ $t('bank_name') }}</div>
                <input v-model="form.bank_name" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('bank_name')" :disabled="disabled">
            </div>
            
      
            <div v-if="page == 'add'">
                <template v-if="checkBankname">
                    <div v-if="form.bank_id" class="mb-2 py-3 px-5 rounded-md border bg-inp-border relative" :class="backAccDisable ? 'bg-inp-disabled' : 'bg-inp'">
                        <div class="text-xs bank-account-label"><span class="bank-account-span">*</span>&ensp;{{ $t('bank_account') }}</div>
                        <input v-model="form.bank_account" :minlength="selectedBank.min_account_number" :maxlength="selectedBank.max_account_number" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('bank_account')" pattern="[0-9]*" inputmode="numeric" :disabled="backAccDisable">
                        <DError v-model="form.bank_account" required :minlength="selectedBank.min_account_number" :maxlength="selectedBank.max_account_number" />
                        <div v-if="isVerify" class="right-4 top-7 absolute">
                            <button v-if="verify == 'verifying'" class="rounded-[5px] bg-info w-[30px] p-1">
                                <svg class="w-[14px] mx-auto rotate" xmlns="http://www.w3.org/2000/svg" width="22.909" height="24" viewBox="0 0 22.909 24"><path d="M6.545 12a1.09 1.09 0 0 0-1.09-1.091H1.091a1.091 1.091 0 0 0 0 2.182h4.364A1.09 1.09 0 0 0 6.545 12m15.273-1.091h-2.182a1.091 1.091 0 1 0 0 2.182h2.182a1.091 1.091 0 0 0 0-2.182M12 6.545a1.09 1.09 0 0 0 1.091-1.091V1.091a1.091 1.091 0 0 0-2.182 0v4.364A1.09 1.09 0 0 0 12 6.545m0 10.91a1.09 1.09 0 0 0-1.091 1.091v4.364a1.091 1.091 0 1 0 2.182 0v-4.364A1.09 1.09 0 0 0 12 17.455M5.062 3.514a1.094 1.094 0 0 0-1.547 1.547l3.086 3.086a1.091 1.091 0 1 0 1.543-1.543Zm12.336 12.343a1.091 1.091 0 1 0-1.543 1.543l3.086 3.086a1.091 1.091 0 0 0 1.543-1.543Zm-10.797 0-3.086 3.086a1.091 1.091 0 0 0 1.543 1.543L8.144 17.4a1.091 1.091 0 0 0-1.543-1.543" fill="#707070"/></svg>
                            </button>
                            <button v-else-if="verify == 'verify'" type="submit" class="btn primary text-xs">{{ $t('verify') }}</button>
                            <button v-else-if="verify == 'verified'" @click="clearBankName" type="button" class="btn btn-clear text-white text-xs !bg-black">{{ $t('clear') }}</button>
                            <button v-else-if="verify == 'failed'" type="submit" class="btn primary text-xs">{{ $t('verify_again') }}</button>
                        </div>
                    </div>
                </template>
                <template v-else>
                    <div v-if="form.bank_id" class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                        <div class="text-xs bank-account-label"><span class="bank-account-span">*</span>&ensp;{{ $t('bank_account') }}</div>
                        <input v-model="form.bank_account" :minlength="selectedBank.min_account_number" :maxlength="selectedBank.max_account_number" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="config.public.MERCHANT == 'aw8' ? $t('bank_acc_number') : $t('bank_account')" pattern="[0-9]*" inputmode="numeric" :disabled="disabled">
                        <DError v-model="form.bank_account" required :minlength="selectedBank.min_account_number" :maxlength="selectedBank.max_account_number" />
                    </div>
                </template>
                <div v-if="form.bank_id" class="mb-5 flex items-center">
                    <i v-if="[1].includes(config.public?.TMPL_TYPE)" class="hint-svg-color icon-tooltip"></i>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" class="hint-svg-color"><g data-name="Group 31744"><path data-name="Path 90909" d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z" fill="currentColor"/></g></svg>
                    <span v-if="selectedBank.min_account_number != selectedBank.max_account_number" class="ml-2 text-xs hint-text-color">{{ $t('bank_account_hints', {min: selectedBank.min_account_number, max: selectedBank.max_account_number}) }}</span>
                    <span v-else class="ml-2 text-xs hint-text-color">{{ $t('bank_account_hints_2', {n: selectedBank.max_account_number}) }}</span>
                </div>
                <div v-if="showAccName" class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="`${fullnameDisabled ? 'bg-inp-disabled' : 'bg-inp' }`">
                    <div class="text-xs account-name-label"><span class="account-name-span">*</span>&ensp;{{ $t('account_name') }}</div>
                    <input v-model="form.account_name" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('account_name')" :disabled="fullnameDisabled">
                    <DError v-model="form.account_name" required maxlength="128" minlength="3" />
                </div>
                <div v-if="showAccName && showBankBranch" class="mb-2 py-3 px-5 rounded-md border bg-inp-border bg-inp">
                    <div class="text-xs bank-branch-label"><span v-if="getBranchRequired == '1'" class="bank-branch-span">*&ensp;</span>{{ bankBranchDisplay }}</div>
                    <input v-if="getBranchType == 'alphanumeric'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input mt-2 !border-none !p-0" :placeholder="bankBranchDisplay">
                    <input v-if="getBranchType == 'alphabetic'" type="text" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input mt-2 !border-none !p-0" :placeholder="bankBranchDisplay">
                    <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" class="o-input mt-2 !border-none !p-0" :placeholder="bankBranchDisplay" @keydown="$filterNumberInput">
                    <DError v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
                </div>
                <div v-if="showAccName && form.bank_id && (['au77'].indexOf(config.public.MERCHANT) > -1 || (['dis88', 'pokiesroad'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data?.currency == 'AUD'))" class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                    <div class="text-xs pay-id-label">{{ $t('pay_id') }}</div>
                    <input v-model="form.pay_id" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('please_enter_pay_id')" :disabled="disabled">
                    <DError v-model="form.pay_id" />
                </div>
            </div>
            <div v-else>
                <div class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                    <div class="text-xs bank-account-label"><span class="bank-account-span">*</span>&ensp;{{ $t('bank_account') }}</div>
                    <input v-model="account.account_number"  type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('bank_account')" @keydown="$filterAmountInput" :disabled="disabled">
                </div>
                <div v-if="['au77'].indexOf(config.public.MERCHANT) > -1 || (['dis88', 'pokiesroad'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data?.currency == 'AUD')" class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                    <div class="text-xs pay-id-label">{{ $t('pay_id') }}</div>
                    <input v-model="form.pay_id"  type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('pay_id')" :disabled="disabled">
                </div>
                <div class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                    <div class="text-xs account-name-label"><span class="account-name-span">*</span>&ensp;{{ $t('account_name') }}</div>
                    <input v-model="account.account_name"  type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('account_name')" @keydown="$filterAmountInput" :disabled="disabled">
                </div>
                <div v-if="showBankBranch" class="mb-2 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                    <div class="text-xs bank-branch-label"><span class="bank-branch-span">*</span>&ensp;{{ bankBranchDisplay }}</div>
                    <input v-model="bankBranchValue" type="text" class="o-input mt-2 !border-none !p-0" disabled>
                </div>
            </div>
            <div v-if="!isMobile">
                <div v-if="!submitting" class="flex mt-20 mb-20 gap-3">
                    <button @click="pageHandler('main')" type="button" class="btn cancel !py-3 text-sm w-full uppercase">{{ $t('cancel') }}</button>
                    <button v-if="page == 'add'" type="submit" class="btn !py-3 text-sm bg-main w-full mx-auto merchant_text_color shining uppercase" :disabled="disabledSubmit">{{ $t('submit') }}</button>
                </div>
                <Spinner v-else />
            </div>
            <MobileSubmitFooter v-if="isMobile && page == 'add'" :loading="submitting" :disabled="disabledSubmit"></MobileSubmitFooter>
        </Dform>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { t, locale, locales } = useI18n()
const { isMobile } = useDevice()
const props = defineProps({
    page: String,
    account: {
        type: Object
    }
})
const {$api, $toast} = useNuxtApp()
const emit = defineEmits(['pageHandler'])
const dashboardStore = useDashboardStore()
const submitting = inject('submitting')
const addBankHandler = inject('addBankHandler')
const userBank = inject('userBank')
const bankList = inject('bankList')
const form = ref({
    account_name: '',
    bank_id: '',
    bank_account: '',
    bank_bsb: '',
    pay_id: '',
    account_number: '',
})

watch(() => userBank.value, (ub) => { 
    if (ub) {
        form.value.account_name = ub.fullname
    }
}, {deep: true})

const bankVerifyStatus = ref("")
const verify = ref('verify')
const isVerify = computed(() => {
    return bankList.value.bank.filter(i => i.id == form.value.bank_id)[0]?.verify
})
const showAccName = computed(() => {
    return form.value.bank_id && (!isVerify.value || (isVerify.value && (verify.value == 'verified' || verify.value == 'invalid')))
})
const backAccDisable = computed(() => {
    return isVerify.value && verify.value == 'verified'
})
const checkBankname = computed(() => {
    return dashboardStore.ready && dashboardStore.data.currency == 'THB' && isVerify.value
})
const disabledSubmit = computed(() => {
    return (isVerify.value && verify.value != 'verified' && verify.value != 'invalid') || !form.value.account_name || !form.value.bank_account || !form.value.bank_id
})
watch(() => form.value.bank_id, () => {
    clearBankName()
})
const verifyBankName = async() => {
    if (verify.value == 'verifying') return
    verify.value = 'verifying'
    const res = await $api('register/check-user-bank', {
        bank_id: form.value.bank_id,
        account_number: form.value.bank_account
    })
    /* third party error, open fullname manually */
    if (res.status == 'FAILED') {
        bankVerifyStatus.value = res.status;
        verify.value = 'verified'
        return
    }
    /* invalid bank */
    if (res.status == 'ERROR') {
        verify.value = 'failed'
        $toast(false, res.msg)
        return
    }

    if (!res.status) {
        verify.value = 'failed'
        $toast(false, res.msg)
        return
    }
    verify.value = 'verified'
    form.value.account_name = res.data
}
const clearBankName = async() => {
    verify.value = 'verify'
    form.value.bank_account = "";
    form.value.bank_bsb = "";
    bankVerifyStatus.value = "";
    if (!isVerify.value) {
        form.value.account_name = userBank.value.fullname
    }
    else {
        form.value.account_name = ''
    }
}

const selectedBank = computed(() => {
    if (form.value.bank_id) {
        return bankList.value.bank.filter(i => i.id == form.value.bank_id)[0]
    }   
    return null
})

watch(() => form.value.bank_account, (newValue) => 
{
    if(selectedBank.value?.id == '40' && config.public.ENV !='production' && ['ime88','jaya11','jw8','khalti88','8mbets','mw99','npr8','won66npr'].includes(config.public.MERCHANT)){
        if (/[^A-Za-z0-9]/g.test(newValue)) {
            form.value.bank_account = form.value.bank_account.replace(/[^A-Za-z0-9]/g, '')
            return
        }
    }
    else{
        if (/\D/g.test(newValue)) {
            form.value.bank_account = form.value.bank_account.replace(/\D/g, '')
            return
        }
    }
})

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchValue = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");

watch (() => form.value.bank_id, (v) => {
    var getBankData = bankList.value.bank.find(i => i.id == v);
    if (getBankData && getBankData.branch_display) {
        if (getBankData.branch_display == '1') {
            showBankBranch.value = true;
            if (getBankData.bank_branch_required) {
                getBranchRequired.value = getBankData.bank_branch_required;
            }
            if (getBankData.bank_branch_type) {
                getBranchType.value = getBankData.bank_branch_type;
            }
            bankBranchMin.value = getBankData.min_bank_branch_number;
            bankBranchMax.value = getBankData.max_bank_branch_number;
            var getLang = locale.value.split("-")[0]
            if (getBankData.bank_column_display && getBankData.bank_column_display[getLang]) {
                bankBranchDisplay.value = getBankData.bank_column_display[getLang]
            }
        } else {
            showBankBranch.value = false;
            bankBranchDisplay.value = "";
            bankBranchMin.value = "1";
            bankBranchMax.value = "11";
        }
    }
})

const processedBankList = computed(() => {
    let tmp = [{text: t('please_select'), value: ''}, ...bankList.value.bank.map(i => ({
        text: i.bank_name,
        value: i.id,
        type: i.type
    }))]
    
    if (['au77','speedau2'].indexOf(config.public.MERCHANT) > -1 || (['dis88', 'pokiesroad'].includes(config.public.MERCHANT) && dashboardStore.ready && dashboardStore.data?.currency == 'AUD')) {
        let existBankId = userBank.value.bank_list.map(e => e.bank_id)
        let existBankName = userBank.value.bank_list.map(e => e.bank_name)
        // find if existBankName include payid
        let isExistPayId = existBankName.filter(e => e.toLowerCase().includes('payid') || e.toLowerCase().includes('pay id')).length > 0
        if (isExistPayId){
            tmp = tmp.filter(f => !(f.text.toLowerCase().includes('payid') || f.text.toLowerCase().includes('pay id')))
        }
    }
    return tmp
})

//submit
const submitHandler = (e) => {
    if (!e.isValid) return
    if (isVerify.value && ['verify', 'failed'].indexOf(verify.value) > -1) {
        verifyBankName()
    }
    else {
        delete form.value.flag
        if (isVerify.value) {
            form.value.flag = bankVerifyStatus.value == 'FAILED' ? '1' : '0'
        }
        addBankHandler(form)
    }
}

const pageHandler = (pg) => {
    emit('pageHandler', pg)
}

//disabled field
const disabled = computed(() => {
    if (props.page == 'details' || submitting.value || verify.value == "verifying" || verify.value == "verified") {
        return true
    }
    return false
})

const fullnameDisabled = computed(() => {
    if (bankVerifyStatus.value == 'FAILED') {
        return false
    }
    return true
})

const userStore = useUserStore()

onMounted(() => {
    if(props.page == 'details') {
        let acc = props.account
        form.value.account_name = userBank.value.fullname
        let processedID = processedBankList.value.filter(i => i.type == acc.default_bank_code)?.[0].value
        form.value.bank_id = processedID
        form.value.bank_account = acc.account_number
        form.value.bank_name = acc.bank_name
        form.value.pay_id = acc?.pay_id

        if (acc.branch_display == '1') {
            showBankBranch.value = true;
            bankBranchMin.value = acc.min_bank_branch_number;
            bankBranchMax.value = acc.max_bank_branch_number;
            bankBranchValue.value = acc.bank_bsb || '-';
            var getLang = locale.value.split("-")[0]
            if (acc.bank_column_display && acc.bank_column_display[getLang]) {
                bankBranchDisplay.value = acc.bank_column_display[getLang]
            }
        } else {
            showBankBranch.value = false;
            bankBranchDisplay.value = "";
            bankBranchMin.value = "1";
            bankBranchMax.value = "11";
            bankBranchValue.value = '';
        }
        
    } else {
        if (config.public.ENV == 'production' || (config.public.ENV != 'production' && ['jw8','wic11','gcwin99','nbpay9'].indexOf(config.public.MERCHANT) < 0 && dashboardStore.data.currency != 'THB')) {
            form.value.account_name = userBank.value.fullname
        }
        form.value.bank_id = ''
        form.value.bank_account = ''
        form.value.bank_bsb = ''
        form.value.pay_id = ''
    }
})

watch(() => form.value.bank_bsb, () => {
    if (getBranchType.value == 'alphanumeric') {
        let inputChecking = form.value.bank_bsb.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
        form.value.bank_bsb = inputChecking;
    }

    if (getBranchType.value == 'alphabetic') {
        let inputChecking = form.value.bank_bsb.replace(/[^a-zA-Z]/g, '');
        form.value.bank_bsb = inputChecking;
    }
});
</script>

<style scoped>
    :deep(.o-input) {
        border: none;
        padding: 0px;
    }

    .rotate {
        transition: all 0.3s;
        animation: rotating 2s linear infinite;
    }
</style>