<template>
    <Modal container-class="reg-log-modal" :show="open" @close="closeModal">
        <MerchantLogin v-if="mainStore.loginModal && !config.public?.LOGIN_PAGE" :key="refreshLogin"/>
        <MerchantReg v-else-if="mainStore.regModal && !config.public?.REGISTER_PAGE" :key="refresh"/>
    </Modal>
</template>

<script setup>
const { t } = useI18n()
const { $api } = useNuxtApp()
const userStore = useUserStore()
const mainStore = useMainStore()
const config = useRuntimeConfig()
const route = useRoute();
const dashboardStore = useDashboardStore()
const refresh = ref(1)
const refreshLogin = ref(1)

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
    let log = [];
    let sign = [];
    if(dashboardStore.data && dashboardStore.data.currency) {
         log = dashboardStore.data.currency == 'THB' ?  [
            { name: 'mobile', icon: 'security-mobile', field: 'mobileno_login' },
            { name: 'account', icon: 'user', field: 'username_login' },
            { name: 'email', icon: 'security-email', field: 'email_login' },
        ] : [
            { name: 'account', icon: 'user', field: 'username_login' },
            { name: 'mobile', icon: 'security-mobile', field: 'mobileno_login' },
            { name: 'email', icon: 'security-email', field: 'email_login' },
        ] 
    
        sign = dashboardStore.data.currency == 'THB' ? [
            { name: 'mobile', icon: 'security-mobile', field: 'mobileno_signup' },
            { name: 'username', icon: 'user', field: 'username_signup,email_signup' },
        ] : [
            { name: 'username', icon: 'user', field: 'username_signup,email_signup' },
            { name: 'mobile', icon: 'security-mobile', field: 'mobileno_signup' },
        ] 
    } else {
        log = [
            { name: 'account', icon: 'user', field: 'username_login' },
            { name: 'mobile', icon: 'security-mobile', field: 'mobileno_login' },
            { name: 'email', icon: 'security-email', field: 'email_login' },
        ];

        sign = [
            { name: 'username', icon: 'user', field: 'username_signup,email_signup' },
            { name: 'mobile', icon: 'security-mobile', field: 'mobileno_signup' },
        ];
    }


    const login_setting = dashboardStore.data?.access_settings?.settings?.login || [];
    const signup_setting = dashboardStore.data?.access_settings?.settings?.signup || [];

    const checkAllFieldsEnabled = (fields, settings) =>
        fields.split(',').every(field => settings.find(j => j.name === field)?.value === '1');

    regSettings.value = {
        login: log.filter(i => checkAllFieldsEnabled(i.field, login_setting)),
        signup: sign.filter(i => checkAllFieldsEnabled(i.field, signup_setting)),
    };
    refresh.value++;
    refreshLogin.value++;
}, {immediate: true});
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
</script>