<template>
    <Modal :show="mainStore.successRegisterModal" :max-width="650">
        <div>
            <div v-if="userStore?.data?.app_type" class="grid gap-4 py-[5.75rem] md:py-4">
                <Lottie class="" file="success_signup.json" :width="250" />
                <div class="auth-login-text text-center">
                    <div class="text-xs md:text-sm font-normal">{{ $t('signup_final_text_3') }}</div>
                    <div class="text-xs md:text-sm font-normal">{{ $t('signup_final_text_4') }}</div>
                </div>
            </div>

            <div v-else class="max-w-[530px] mx-auto">
                <div class="text-sm">
                    <div class="font-bold text-center uppercase text-auth-title pb-6 text-xl">{{
                        $t('successfully_signed_up') }}</div>
                    <div class="note-box">
                        <div class="text">1. {{ $t('please_keep_in_mind_your_username') }}</div>
                        <div class="text">2. {{ $t('you_can_access_your_account_by') }}</div>
                    </div>
                    <div class="rounded-[5px] py-1 px-4 md:px-6 border border-color-line modal_reg_form_box reg_step_2">
                        <div
                            class="grid grid-cols-2 gap-3 text-sm border-b border-color-line py-4 reg-confirm-data justify-between">
                            <div class="label">{{ $t('username') }}:&ensp;</div>
                            <div class="font-bold text-right value">
                                {{ mainStore.successRegisterData && mainStore.successRegisterData.username ?
                                    mainStore.successRegisterData.username : "" }}
                                <CopyButton
                                    v-if="mainStore.successRegisterData && mainStore.successRegisterData.username"
                                    :copyText="mainStore.successRegisterData.username" />
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-3 text-sm py-4 reg-confirm-data pt-2">
                            <div class="label">{{ $t('password') }}:&ensp;</div>
                            <div class="font-bold text-right value">{{ mainStore.successRegisterData &&
                                mainStore.successRegisterData.password ? mainStore.successRegisterData.password : "" }}
                                <CopyButton
                                    v-if="mainStore.successRegisterData && mainStore.successRegisterData.password"
                                    :copyText="mainStore.successRegisterData.password" />
                            </div>
                        </div>
                    </div>
                </div>
                <div class="gap-6 mt-6">
                    <button @click="mainStore.successRegisterModal = false" type="button"
                        class="btn primary max-w-[180px] !block mx-auto uppercase !py-[10px] rounded-md w-full">{{
                        $t('confirm')}}</button>
                </div>
            </div>
        </div>
    </Modal>
</template>

<style scoped>
.note-box {
    background: var(--reg-success-box-bg);
    padding: 15px 20px;
    font-size: 13px;
    border-radius: 7px;
    margin-bottom: 15px;
}

.note-box .text {
    color: var(--reg-success-box-text);
}

.copy-btn {
    font-size: 14px !important;
    margin-left: 8px;
}
</style>


<script setup>
const mainStore = useMainStore()
const userStore = useUserStore()
watch(
    [() => mainStore.successRegisterModal, () => userStore?.data?.app_type],
    ([modalOpen, appType]) => {
        if (modalOpen && appType) {
            setTimeout(() => {
                mainStore.successRegisterModal = false
            }, 4000)
        }
    },
    { immediate: true }
)
</script>