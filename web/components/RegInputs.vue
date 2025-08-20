<template>
    <div class="grid gap-6">
        <!-- MOBILE -->
        <div v-if="inputs?.mobileno" class="grid gap-2">
            <div class="label text-sm">{{ $t('mobile_number') }}</div>
            <PhoneInput :placeholder="$t('enter_your_mobileno')" v-model="form.mobileno" :selectClass="'!py-1 !px-2'" :countryDisabled="phoneCountryDisabled" :selectedCurrency="selectedCurrency"></PhoneInput>
            <div class="_df_ErrMsg" v-if="inputs.mobileno.required && phoneError">{{ phoneError }}</div>
        </div>

        <!-- MOBILE TAC -->
        <div v-if="inputs?.mobile_tac" class="grid gap-2">
            <div class="label text-sm">{{ $t('mobile_otp') }}</div>
            <div class="flex items-center">
                <OtpInput :placeholder="$t('enter_otp_to_verify')" v-model="form.mobile_tac" storageKey="regMobile" ref="otpInputMobile" @request="requestOTP({isValid: true})" inputClass="mobile-big">
                    <div>
                        <DError v-if="inputs.mobile_tac.required" v-model="form.mobile_tac" required />
                    </div>
                </OtpInput>
            </div>
        </div>
        
        <!-- email -->
        <div v-if="inputs?.email" class="grid gap-2">
            <div class="label text-sm">{{ $t('email') }}</div>
            <input class="o-input mobile-big" v-model="form.email" :placeholder="$t('enter_your_email')" />
            <DError v-if="inputs.email.required" v-model="form.email" required validemail/>
        </div>

        <!-- dob -->
        <div v-if="inputs?.dob">
            <div class="grid gap-2">
                <div class="label text-sm">{{ $t('date_of_birth') }}</div>
                <DateInput :icon="false" selectClass="!text-sm" v-model="form.dob" />                                    
            </div>                                
            <DError v-if="inputs.dob.required" v-model="form.dob" required />
        </div>


        <!-- banks -->
        <template v-if="inputs?.bank_account_no">
            <div>
                <div class="grid gap-2">
                    <div class="label text-sm">{{ $t('bank') }}</div>
                    <Select v-model="form.bank" :options="bankList" :selectClass="'mobile-big'" />
                </div>
                <DError v-if="inputs.bank_account_no.required" v-model="form.bank" required />
            </div>

            <div>
                <div class="grid gap-2">
                    <div class="label text-sm">{{ $t('bank_account_number') }}</div>
                    <div class="relative">
                        <input v-model="form.accno" class="o-input mobile-big" :placeholder="$t('enter_your_bank_account_number_dot')" :disabled="bankAccVerified">
                        <div v-if="isVerify" class="absolute right-4 top-2">
                            <button v-if="verify == 'verifying'" type="button" class="rounded-[5px] w-[30px] flex-shrink-0 p-1">
                                <svg class="w-[14px] mx-auto rotate" xmlns="http://www.w3.org/2000/svg" width="22.909" height="24" viewBox="0 0 22.909 24"><path d="M6.545 12a1.09 1.09 0 0 0-1.09-1.091H1.091a1.091 1.091 0 0 0 0 2.182h4.364A1.09 1.09 0 0 0 6.545 12m15.273-1.091h-2.182a1.091 1.091 0 1 0 0 2.182h2.182a1.091 1.091 0 0 0 0-2.182M12 6.545a1.09 1.09 0 0 0 1.091-1.091V1.091a1.091 1.091 0 0 0-2.182 0v4.364A1.09 1.09 0 0 0 12 6.545m0 10.91a1.09 1.09 0 0 0-1.091 1.091v4.364a1.091 1.091 0 1 0 2.182 0v-4.364A1.09 1.09 0 0 0 12 17.455M5.062 3.514a1.094 1.094 0 0 0-1.547 1.547l3.086 3.086a1.091 1.091 0 1 0 1.543-1.543Zm12.336 12.343a1.091 1.091 0 1 0-1.543 1.543l3.086 3.086a1.091 1.091 0 0 0 1.543-1.543Zm-10.797 0-3.086 3.086a1.091 1.091 0 0 0 1.543 1.543L8.144 17.4a1.091 1.091 0 0 0-1.543-1.543" fill="#707070"/></svg>
                            </button>
                            <button v-else-if="verify == 'verified'" @click="clearBankName" class="mt-3" type="button"><img src="~/assets/img/icons/close_2.svg" width="10"></button>
                        </div>
                    </div>
                    <div v-if="selectedCurrency == 'BDT'" class="register_bank_notices">{{$t("register_bank_notices")}}</div>
                </div>
                <DError v-if="inputs.bank_account_no.required" v-model="form.accno" required />
            </div>

            <div v-if="showAccName" class="grid gap-2">
                <div class="label text-sm">{{ inputs?.bank_account_no ? $t('account_name') : $t('full_name') }}</div>
                <input class="o-input mobile-big" v-model="form.firstname" :placeholder="$t('enter_your_fullname')" :disabled="fullnameDisable" @input="$filterNameInput" autocapitalize="off"/>
                <DError v-model="form.firstname" required maxlength="128" minlength="3" />
            </div>

            <div v-if="showBankBranch && showAccName" class="grid gap-2">
                <div class="label text-sm">{{bankBranchDisplay}}</div>
                <input v-if="getBranchType == 'alphanumeric'" type="text" class="o-input mobile-big" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :placeholder="bankBranchDisplay" :disabled="fullnameDisable"/>
                <input v-if="getBranchType == 'alphabetic'" type="text" class="o-input mobile-big" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :placeholder="bankBranchDisplay" :disabled="fullnameDisable"/>
                <input v-if="getBranchType == 'numeric'" type="text" pattern="[0-9]*" inputmode="numeric" autocomplete="off" @keydown="$filterNumberInput" class="o-input mobile-big" v-model="form.bank_bsb" :minlength="bankBranchMin" :maxlength="bankBranchMax" :placeholder="bankBranchDisplay" :disabled="fullnameDisable"/>
                <DError v-model="form.bank_bsb" :required="getBranchRequired == '1'" :minlength="bankBranchMin" :maxlength="bankBranchMax" />
            </div>
        </template>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$api, $toast} = useNuxtApp()
const { t, locale, locales } = useI18n()
const props = defineProps({
    inputs: Object,
    selectedCurrency: String,
    phoneCountryDisabled: Boolean
})
const emit = defineEmits(['needVerifyBank', 'clearBankName'])
const form = reactive({
    email: '',
    mobileno: '',
    mobile_tac: '',
    dob: '',
    bank: '',
    accno: '',
    firstname: '',
    bank_bsb: '',
})

//get bank
const bankList = inject('bankList')
const getBanks = inject('getBanks')
const verify = inject('verify')
const isVerify = computed(() => {
    return bankList.value.filter(i => i.value == form.bank)[0]?.verify
})
watch(() => isVerify.value, (bool) => {
    emit('needVerifyBank', bool)
})

const fullnameDisable = computed(() => {
    return isVerify.value && verify.value != 'invalid'
})
const bankAccVerified = computed(() => {
    return isVerify.value && verify.value == 'verified'
})
const showAccName = computed(() => {
    return form.bank && (!isVerify.value || (isVerify.value && (verify.value == 'verified'  || verify.value == 'invalid')))
})
const updateFirstname = (firstname) => {
    form.firstname = firstname
}

watch(() => form.bank, () => {
    clearBankName()
})

const clearBankName = () => {
    form.firstname = ''
    form.accno = ''
    emit('clearBankName')
}

onMounted(() => {
    if (props.inputs?.bank_account_no && props.selectedCurrency) {
        getBanks(props.selectedCurrency)
    }
})
watch(() => form.email, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.email = form.email.replace(/\s/g, '')
    }
})

watch(() => form.accno, (newValue) => {
    if (/\s/g.test(newValue)) {
        form.accno = form.accno.replace(/\s/g, '')
    }
})

const getValue = () => {
    let params = {}
    let ipt = props.inputs
    if (ipt.email) params.email = form.email
    if (ipt.mobileno) {
        const isPhoneValid = checkPhone()
        if (!isPhoneValid) {
            phoneError.value = t('error_validphone')
            return
        }
        else {
            phoneError.value = null
        }
        params.mobileno = form.mobileno.split('-')?.[1]
    }
    if (ipt.mobile_tac) params.mobile_tac = form.mobile_tac
    if (ipt.dob) params.dob = form.dob
    if (ipt.bank_account_no) {
        params.bank_id = form.bank
        params.account_number = form.accno
        params.account_name = form.firstname
    }
    params.firstname = form.firstname
    if (isVerify.value) {
        params.flag = verify.value == 'invalid' ? '1' : '0'
    }

    if (form.bank_bsb) {
        params.bank_bsb = form.bank_bsb
    }
    return params
}

defineExpose({getValue, updateFirstname})

const phoneError = ref(null)
const countryStore = useCountryStore()
const checkPhone = () => {
    try {
        let lengthError = false
        const [code, number] = form.mobileno.split('-')
        const country = countryStore.data.find(c => c.code == code)
        if (country && number) {
            const minLength = parseInt(country.mobileno_length_min) || 5
            const maxLength = parseInt(country.mobileno_length_max) || 13
            if (number.length < minLength || number.length > maxLength) {
                lengthError = true
            }
        }
        if (code && number && !lengthError) {
            return true
        }
        return false
        
    }
    catch(err) {
        return false
    }
}

//request otp
const requesting = ref(false)
const otpInputMobile = ref()
const currency = inject('currency')
const requestOTP = async() => {
    const isPhoneValid = checkPhone()
    if (!isPhoneValid) {
        phoneError.value = t('error_validphone')
        return
    }
    else {
        phoneError.value = null
    }
    requesting.value = true
    let param = {
        uname: form.username,
        sendType: 'mobile',
        country_code: form.mobileno.split('-')?.[0],
        currency: currency.value,
        mobileno: form.mobileno.split('-')?.[1]
    }

    const res = await $api('user/request-register-tac', param)
    requesting.value = false
    $toast(res.status, res.msg)
    if (!res.status) {
        if (res.code == 140014) { // otp still active
            nextTick(() => {
                otpInputMobile.value.start()
            })
        }
        return
    }
    nextTick(() => {
        otpInputMobile.value.start()
    })
}

const showBankBranch = ref(false);
const bankBranchDisplay = ref("");
const bankBranchMin = ref("1");
const bankBranchMax = ref("11");
const getBranchRequired = ref("1");
const getBranchType = ref("alphanumeric");
watch (() => form.bank, (v) => {
    var getBankData = bankList.value.find(i => i.value == v);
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

watch(() => form.bank_bsb, () => {
    if (getBranchType.value == 'alphanumeric') {
        let inputChecking = form.bank_bsb.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
        form.bank_bsb = inputChecking;
    }

    if (getBranchType.value == 'alphabetic') {
        let inputChecking = form.bank_bsb.replace(/[^a-zA-Z]/g, '');
        form.bank_bsb = inputChecking;
    }
});
</script>

<style scoped>
.rotate {
    transition: all 0.3s;
    animation: rotating 2s linear infinite;
}
</style>