export const useSocialAuth = () => {
    const config = useRuntimeConfig()
    const { $api, $toast, $getCurrency } = useNuxtApp()
    const route = useRoute();
    const router = useRouter();
    const userStore = useUserStore()
    const mainStore = useMainStore()
    const loadingSocialSettings = ref(false)
    const socialSetting = ref([])
    const loggingIn = ref(false)
    const localePath = useLocalePath();

    const defaultAuthFeildsSetting = {
        type: '',
        token: '',
        disableFields: [],
        hiddenFields: []
    }

    const DefaultRequestUserStatus = {
        gettingUserData: false,
        requestingAuth: false
    }

    const authFeildsSetting = reactive({ ...defaultAuthFeildsSetting })
    const requestUserStatus = reactive({ ...DefaultRequestUserStatus })

    let telegramCallCount = 0
    const resetAuthSetting = () => {
        Object.assign(authFeildsSetting, defaultAuthFeildsSetting)
        Object.assign(requestUserStatus, DefaultRequestUserStatus)
        getSocialSetting()
    }
    const updateAuthSetting = (authNewSetting) => {
        Object.assign(authFeildsSetting, authNewSetting)
    }

    const getSocialSetting = async () => {
        loadingSocialSettings.value = true
        const res = await $api('register/social-setting', {
            currency: $getCurrency()
        })
        loadingSocialSettings.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            return {
                status: false
            }
        }
        if (Array.isArray(res.data)) {
            socialSetting.value = res.data.filter(e => e.show == "1").sort((a, b) => a.sequence - b.sequence)
        }
        return {
            status: true
        }
    }
    const getUserTelegramMobilenumber = async (chat_id) => {
        requestUserStatus.requestingAuth = true
        const res = await $api('index/requestTelegramNumber', { chat_id })
        if (!res.status) {
            $toast(res.status, res.msg)
            return false
        }
        return true
    }
    const loginSocialAuth = async (params) => {
        loggingIn.value = true
        const res = await userStore.login(params, { authType: params.social_app })
        loggingIn.value = false;
        if (!res.status) {
            $toast(res.status, res.msg)
            return
        } else {
            getSocialSetting()
        }
        mainStore.loginModal = false;
    }
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    const checkTelegramAuth = async (chat_id, params) => {
        let requestMobilenumberFail = false
        if (telegramCallCount == 0) {
            const val = await getUserTelegramMobilenumber(chat_id)
            requestMobilenumberFail = !val
        }
        if (!requestMobilenumberFail && telegramCallCount < 10) {
            telegramCallCount++
            const res = await $api('index/getSocialUser', params)
            if (res.status) {
                if (!res.data.mobileno) {
                    await sleep(1000);
                    return await checkTelegramAuth(params, params)
                } else {
                    authNewSetting = {
                        type: params.authType,
                        disableFields: ['mobilno'],
                        hiddenFields: ['password']
                    }
                    updateAuthSetting(authNewSetting)
                    return {
                        status: true,
                        authType: params.authType,
                        mobileno: res.data.mobileno
                    }
                }
            } else {
                $toast(false, res.msg)
                return {
                    status: false
                }
            }

        } else {
            $api('slack/social-auth-notify', { type: 'telegram_number_not_shared', userData: { currency: $getCurrency(), token: authFeildsSetting.token, callCount: telegramCallCount } })
            resetAuthSetting()
            return {
                status: false
            }
        }
    }
    const signupSocialAuth = async (params) => {
        try {
            requestUserStatus.gettingUserData = true
            const authType = params.social_app
            const token = params.token
            const res = await $api('index/getSocialUser', params)
            requestUserStatus.gettingUserData = false
            if (res.status) {
                authFeildsSetting.type = authType
                authFeildsSetting.token = token
                let authNewSetting = {}
                if (authType == "google") {
                    authNewSetting = {
                        type: authType,
                        disableFields: ['email'],
                        hiddenFields: ['password']
                    }
                    updateAuthSetting(authNewSetting)
                    return {
                        authType: authNewSetting.type,
                        email: res.data.email || '',
                        // token: res.data.token,
                        // name: res.data.name,
                        status: true
                    }
                } else if (authType == "telegram") {
                    if (!res.data.mobileno) {
                        return checkTelegramAuth(res.data.chat_id, params)
                    } else {
                        authFeildsSetting.token = token
                        authNewSetting = {
                            type: authType,
                            disableFields: ['mobileno'],
                            hiddenFields: ['password']
                        }
                        updateAuthSetting(authNewSetting)
                        return {
                            authType: authType,
                            mobileno: res.data.mobileno,
                            status: true
                        }
                    }
                } else if (authType == "line") {
                    authNewSetting = {
                        type: authType,
                        disableFields: [],
                        hiddenFields: ['password']
                    }
                    if (res.data.email) authNewSetting.disableFields = ['email']
                    updateAuthSetting(authNewSetting)
                    return {
                        authType: authType,
                        email: res.data.email || '',
                        status: true
                    }
                } else if (authType == "whatsapp") {
                    authNewSetting = {
                        type: authType,
                        disableFields: ['mobileno'],
                        hiddenFields: ['password']
                    }
                    updateAuthSetting(authNewSetting)
                    return {
                        authType: authType,
                        mobileno: res.data.mobileno,
                        status: true
                    }
                } else {
                    updateAuthSetting(authNewSetting)
                    return {
                        status: false
                    }
                }
            } else {
                $toast(false, res.msg)
                return {
                    status: false
                }
            }

        } catch (error) {
            console.error(error)
            return {
                status: false
            }
        }
    }
    const socialSettingSetup = async (login = 0) => {
        try {

            const query = useNuxtApp().$safeJsonParse(JSON.stringify(route.query))
            const authType = query.authType
            if (authType) {
                const token = query.authtoken
                let params = {
                    "social_app": authType,
                    "token": token,
                    "currency": $getCurrency(),
                    login
                }

                delete query.authtoken
                delete query.authType
                nextTick(() => router.replace({ query }))
                let res = { status: false }
                if (login) {
                    res = await loginSocialAuth(params)
                } else {
                    res = await signupSocialAuth(params)
                }
                if (!res.status) {
                    // getSocialSetting()
                    resetAuthSetting()
                }
                return res
            } else {
                return await getSocialSetting()
            }
        } catch (error) {

        }
    }
    return {
        getSocialSetting,
        loadingSocialSettings,
        socialSetting,
        authFeildsSetting,
        requestUserStatus,
        resetAuthSetting,
        loggingIn,
        loginSocialAuth,
        socialSettingSetup
    }
}