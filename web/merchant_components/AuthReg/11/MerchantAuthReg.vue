<template>
    <Modal container-class="reg-log-modal" :show="open" @close="closeModal">
        <MerchantLogin v-if="mainStore.loginModal && !config.public?.LOGIN_PAGE" />
        <MerchantReg v-else-if="mainStore.regModal && !config.public?.REGISTER_PAGE" :key="refresh" />
    </Modal>
</template>

<script setup>
const { t } = useI18n()
const { $api, $toast } = useNuxtApp()
const userStore = useUserStore()
const mainStore = useMainStore()
const config = useRuntimeConfig()
const route = useRoute();
const dashboardStore = useDashboardStore()
const refresh = ref(1)
const closeModal = (e) => {
    mainStore.loginModal = false
    mainStore.regModal = false
}

const open = computed(() => {
    if (config.public.REGISTER_PAGE || config.public.LOGIN_PAGE) {
        return false;
    }
    if (config.public.REGISTER_PAGE == false || config.public.LOGIN_PAGE == false) {
        return mainStore.loginModal || mainStore.regModal;
    }
    return false
})

watch(() => mainStore.regModal, async (v) => {
    if (v) {
        if (mainStore.regSettings == null) {
            //get register setting
            await mainStore.setRegSettings()
        }
    }
})

//get register settings (follow api naming)
const displayInputs = ref(null)
provide('displayInputs', displayInputs)
const loading = ref(false)
const getSettings = async () => {
    const res = await $api('register/get-regsier-setting', {})
    if (!res.status) {
        loading.value = false
        $toast(res.status, res.msg)
        return
    }
    window.regSettings = res
    //show hide inputs
    if (window.regSettings.data) {
        let data = window.regSettings.data
        let obj = {}
        for (const [key, value] of Object.entries(data)) {
            let tmp = { [key]: {} }
            for (let i = 0; i < value.length; i++) {
                tmp[key][value[i].name] = {
                    display: true,
                    required: value[i].type == 'force'
                }
            }
            Object.assign(obj, tmp)
        }

        displayInputs.value = obj
    }
    loading.value = false
}

provide('getSettings', getSettings)

const regSettings = ref({ login: [], signup: [] });

watch(() => dashboardStore.data, () => {
    let log = [
        { name: 'account', icon: 'user', field: 'username_login,email_login', sequence: 1 },
        { name: 'mobile', icon: 'security-mobile', field: 'mobileno_login', sequence: 1  },
    ]
    const login_setting = dashboardStore.data?.access_settings?.settings?.login || [];
    if (login_setting.length > 0) {
        var checkValidSetting = login_setting.filter(obj => obj.value == '1');
        if (checkValidSetting.length > 0) {
            checkValidSetting.sort((a, b) => {
                if (a.sequence < b.sequence) return -1;
            })
            for (let i = 0; i < log.length; i++) {
                let getField = log[i].field.split(',')
                for (let i2 = 0; i2 < getField.length; i2++) {
                    if (checkValidSetting.find(obj => obj.name == getField[i2])){
                        log[i].sequence = checkValidSetting.find(obj => obj.name == getField[i2]).sequence
                        break;
                    }
                }
            }
            log.sort((a, b) => {
                if (a.sequence < b.sequence) return -1;
            })
        }
    }
    let sign = [
        { name: 'username', icon: 'user', field: 'username_signup,email_signup' },
        { name: 'mobile', icon: 'security-mobile', field: 'mobileno_signup' },
    ]
    const signup_setting = dashboardStore.data?.access_settings?.settings?.signup || [];
    if (signup_setting.length > 0) {
        var checkValidSetting = signup_setting.filter(obj => obj.value == '1');
        if (checkValidSetting.length > 0) {
            checkValidSetting.sort((a, b) => {
                if (a.sequence < b.sequence) return -1;
            })
            for (let i = 0; i < sign.length; i++) {
                let getField = sign[i].field.split(',')
                for (let i2 = 0; i2 < getField.length; i2++) {
                    if (checkValidSetting.find(obj => obj.name == getField[i2])){
                        sign[i].sequence = checkValidSetting.find(obj => obj.name == getField[i2]).sequence
                        break;
                    }
                }
            }
            sign.sort((a, b) => {
                if (a.sequence < b.sequence) return -1;
            })
        }
    }
    regSettings.value = {
        login: log,
        signup: sign
    };
    refresh.value++;
}, {
    immediate: true
});
provide('regSettings', regSettings);

//get bank
const bankList = ref([])
provide('bankList', bankList)
const getBanks = async (currency) => {
    const res = await $api('user/get-bank-list', {
        currency
    })
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    let banks = [
        { text: t('please_select'), value: '' },
        ...res.data.data.map(i => ({
            text: i.bank_name,
            value: i.id,
            type: i.type,
            verify: i.verify,
            branch_display: i.branch_display,
            max_bank_branch_number: i.max_bank_branch_number,
            min_bank_branch_number: i.min_bank_branch_number,
            bank_column_display: i.bank_column_display,
            bank_branch_required: i.bank_branch_required || '1',
            bank_branch_type: i.bank_branch_type || '',
        }))]

    bankList.value = banks
}
provide('getBanks', getBanks)


watch(() => route.query, (qr) => {
    if (!userStore.loggedIn) {
        if (qr['signup']) {
            mainStore.regModal = true;
            mainStore.loginModal = false
            getSettings()
        }
        if (qr['login']) {
            mainStore.regModal = false;
            mainStore.loginModal = true
        }
    } else {
        mainStore.regModal = false;
        mainStore.loginModal = false
    }
}, { immediate: true })

const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && (mainStore.loginModal || mainStore.regModal)) {
        return true
    }
    return false
})

watch(() => getDashboardCurrency.value, (isTrue) => {
    if (isTrue) {
        mainStore.setDefaultCurrency = dashboardStore.data.currency
    }
}, { immediate: true })

onMounted(() => {
    if (mainStore.loginModal || mainStore.regModal) {
        mainStore.noScrollCount++
    }
})
</script>