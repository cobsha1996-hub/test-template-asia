<template>
    <div>
        <MerchantForgotPasswordModal :key="modalKey" :show="mainStore.forgotPasswordModal" @close="mainStore.forgotPasswordModal = false" @submit="successHandler"></MerchantForgotPasswordModal>
        <StatusModal :show="showSuccess" @close="showSuccess=false" :cta="$t('login_now')">
            <div class="text-center">{{$t("password_changed_successfully")}}</div>
            <div class="text-center">{{$t("your_password_has_been_updated")}}</div>
        </StatusModal>
    </div>
</template>

<script setup>
const mainStore = useMainStore()
const { locale } = useI18n()

const showSuccess = ref(false);
const modalKey = ref(1)

watch(() => locale.value, () => {
    modalKey.value++
})

const successHandler = () => {
    showSuccess.value = true
    localStorage.removeItem('_cd_forgotPassword')
    setTimeout(() => {
        modalKey.value++
    }, 400)
}
</script>