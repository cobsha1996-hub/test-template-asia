<template>
    <div class="text-text-home p-0 lg:p-8 flex flex-col flex-grow">
        <h2 class="font-bold text-xl text-center hidden lg:block mb-7">{{ $t('login') }}</h2>
        <div class="bg-auth-modal py-10 px-6 lg:max-w-[500px] mx-auto flex-grow w-full">
            <NuxtLink v-if="isMobile" :to="localePath('/')" class="mobile_auth_back_btn">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </NuxtLink>
            <div @click="mainStore.loginModal = false" class="login-auth auth-logo-set relative">
                <div v-if="!dashboardStore.ready" class="skeleton w-full absolute top-[50%] left-0 -translate-y-1/2 auth-logo-skeleton-size"></div>
                <NuxtLink v-else :to="localePath('/')" class="auth-logo"></NuxtLink>
            </div>
            <div class="mt-7 mb-6 mx-auto grid grid-cols-2 relative max-w-[300px] auth-tab-bg rounded-full">
                <NuxtLink class="auth-tab-btn py-2 text-sm md:text-md" :to="localePath('/login')">{{ $t('login') }}</NuxtLink>
                <NuxtLink class="auth-tab-btn py-2 text-sm md:text-md" :to="localePath('/register')">{{ $t('sign_up') }}</NuxtLink>
            </div>
            <div class="mx-auto max-w-[500px]" :key="refreshKey">
                <DForm @submit="handleLogin" novalidate>
                    <div>
                        <div class="flex items-center justify-between mb-2">
                            <div class="text-sm">{{$t('phone_number')}}</div>
                            <DError v-model="mobileno" required validphone />
                        </div>
                        <PhoneInput2 ref="phoneInputRef" :selectedCurrency="selectedCurrency" :countryDisabled="true" :countryHide="true" selectClass="auth-phone-input" :placeholder="(config.public.MERCHANT != 'pokiesroad') ? '016-123-4567' : '614-1234-5678'" v-model="mobileno" :removeCode="['pokiesroad'].includes(config.public.MERCHANT)" :removeFirstDigit="['mr8', 'fastpokies', 'powerlah'].includes(config.public.MERCHANT)" inputMode="numeric" :disabled="false" />
                    </div>
                    <div class="mt-5">
                        <div class="flex items-center justify-between mb-2">
                            <div class="text-sm">{{$t('password')}}</div>
                            <DError ref="pwdTxtErrRef" v-model="password" required :minlength="6" :maxlength="16" />
                        </div>
                        <PasswordInput v-model="password" selectClass="auth-input"  :placeholder="$t('enter_password')" />
                        <div class="mt-1 text-right">
                            <NuxtLink class="text-sm" :to="localePath('/forgot-password')">{{$t('forgot_password')}}</NuxtLink>
                        </div>
                    </div>
                    <div class="mt-8">
                        <button v-if="!loggingIn" type="submit" class="btn-primary w-full rounded-full disabled:opacity-50" :disabled="disablePhoneNoConfirm">{{$t('login')}}</button>
                        <Spinner v-else />
                    </div>
                </DForm>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $api, $toast, $trackEvent } = useNuxtApp()
const { isMobile } = useDevice();
const localePath = useLocalePath()
const dashboardStore = useDashboardStore()
const selectedCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        var buildOject = {
            text: dashboardStore.data.currency
        }
        return buildOject;
    }
    return null;
})
const refreshKey = ref(1)
const mobileno = ref('')
const password = ref('')
const disablePhoneNoConfirm = computed(() => {
    return mobileno.value.replaceAll('-','').length >= 10 ? false : true
})
/* const disablePhoneNoPassword = computed(() => {
    if (showPinPwdInput.value) {
        return password.value.length >= 6 ? false : true
    } else {
        return passwordTxt.value.length >= 6 && passwordTxt.value.length <= 16 ? false : true
    }
}) */

const loggingIn = ref(false)
const userStore = useUserStore()
const mainStore = useMainStore()

const config = useRuntimeConfig()

const emit = defineEmits(['login'])
const handleLogin = async (e) => {
    if (!e.isValid || loggingIn.value) {
        return
    }
    loggingIn.value = true
    let param = {
        username: mobileno.value.replaceAll('-',''),
        password: password.value
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        param.mobile_check = 1
    }
    else {
        param.mobile_check = 0
    }

    const res = await userStore.login(param)
    loggingIn.value = false;
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    mobileno.value = ''
    mainStore.loginModal = false;
    // emit('login')
    nextTick(() => {
        navigateTo(localePath('/'))
    })
}
onActivated(() => {
    refreshKey.value++
    mobileno.value=''  
    password.value = ''
})
</script>

<style scoped>
:deep(.auth-phone-input .o-phone) {
    color: var(--text-home);
    text-align: left !important;
}
</style>