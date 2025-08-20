<template>
    <div>
        <MobileQuickNav v-if="isMobile" :title="title" @back="backHandler"></MobileQuickNav>
        <div class="change-pin p-4 md:mt-10" :class="{ 'md:p-0': !isMobile }">
            <DForm @submit="preSubmitHandler" novalidate>
                <!-- <div class="mb-5">
                    <PasswordInput :placeholder="$t('login_password')" v-model="form.login_pwd" selectClass="mobile-big"></PasswordInput>
                    <DError v-model="form.login_pwd" required minlength="8" maxlength="16" />
                </div> -->

                <!-- IF ALREADY ADDED PIN -->
                <div v-if="userStore.isActivePin" class="mb-3">
                    <DigitInput :placeholder="$t('current_withdrawal_pin')" v-model="form.curr_pin" selectClass="mobile-big input-light-content"></DigitInput>
                    <DError v-model="form.curr_pin" required minlength="6" maxlength="6" />
                </div>

                <div class="mb-3">
                    <DigitInput v-if="[1].includes(config.public?.TMPL_TYPE)" :placeholder="$t('new_withdrawal_pin').replace(/pin/i, 'PIN')" v-model="form.pin" selectClass="mobile-big input-light-content"></DigitInput>
                    <DigitInput v-else :placeholder="$t('new_withdrawal_pin')" v-model="form.pin" selectClass="mobile-big input-light-content"></DigitInput>
                    <DError v-model="form.pin" required minlength="6" maxlength="6" />
                </div>

                <div class="mb-5 flex items-center">
                    <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-tooltip hint-svg-color"></Icon>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" class="hint-svg-color"><g><path d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z" fill="currentColor"/></g></svg>
                    <span class="ml-2 text-xs md:text-sm hint-text-color">{{ $t('pin_hints').replace('Pin', 'PIN')  }}</span>
                </div>

                <div class="mb-20">
                    <DigitInput v-if="[1].includes(config.public?.TMPL_TYPE)" :placeholder="$t('confirm_new_withdrawal_pin').replace(/pin/i, 'PIN')" v-model="form.confirm_pin" selectClass="mobile-big input-light-content"></DigitInput>
                    <DigitInput v-else :placeholder="$t('confirm_new_withdrawal_pin')" v-model="form.confirm_pin" selectClass="mobile-big input-light-content"></DigitInput>
                    <DError v-model="form.confirm_pin" required minlength="6" maxlength="6" :equalto=form.pin />
                </div>

                <div v-if="!isMobile">
                    <div class="flex gap-3">
                        <NuxtLink :to="localePath('/profile')" class="btn cancel !py-3 text-sm w-full text-center">{{ $t('cancel') }}</NuxtLink>
                        <button type="submit" class="btn btn-password-change !py-3 text-sm bg-main w-full mx-auto merchant_text_color">{{ $t('submit') }}</button>
                    </div>
                </div>
                <MobileSubmitFooter :loading="submitting" v-else></MobileSubmitFooter>
            </DForm>
        </div>
        <WithdrawalPinModal :step="2" :show="pinModal" @close="pinModal = false" :submitting="submitting" @submit="submitHandler" />
    </div>
</template>

<script setup>
const { $api, $toast } = useNuxtApp()
const { isMobile } = useDevice()
const router = useRouter()
const dashboardStore = useDashboardStore()
const config = useRuntimeConfig()
const mainStore = useMainStore()
const {t} = useI18n()
const title = computed(() => {
    if (userStore.isActivePin) {
        return t('change_withdrawal_pin')
    } else {
        return t('activate_withdrawal_pin')
    }
})

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const localePath = useLocalePath()
const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/profile'))
    }
    else {
        router.back()
    }
}

const submitting = ref(false)
const form = ref({
    curr_pin: '',
    pin: '',
    confirm_pin: ''
})

//pop pin modal
const pinModal = ref(false)
const preSubmitHandler = (e) => {
    if(!e.isValid) return
    pinModal.value = true
}

const userStore = useUserStore()
const submitHandler = async(e) => {
    if(!e.isValid) return
    submitting.value = true
    let param = {
        login_password: e.login_pwd,
        trading_password: form.value.pin,
        confirm_trading_password: form.value.confirm_pin
    }
    if (userStore.isActivePin) param.pre_trading_password = form.value.curr_pin
    const res = await $api('withdraw/add-trading', param)
    submitting.value = false
    if (["peso2u"].includes(config.public.MERCHANT)) {
        if (res.status) {
                mainStore.showSuccessPinUpdated = true;
                mainStore.showSuccessPinMessage = res.data;
            } 
    else {
      $toast(res.status, res.msg);
    }
  }
  else{
    $toast(res.status, res.msg)
  }
    if (!res.status) {
        return
    }
    userStore.setIsActivePin(true)
    pinModal.value = false
    router.replace(localePath('/profile/security'))
}

watch(() => dashboardStore.ready, (v) => {
    if (v && !userStore.needPin) {
        router.push(localePath('/profile/security'))
    }
})
</script>
