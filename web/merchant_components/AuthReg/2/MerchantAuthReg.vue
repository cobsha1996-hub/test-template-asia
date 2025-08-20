<template>
    <Modal :show="show" :max-width="['ew8','mooveebet'].includes(config.public.MERCHANT) ? 450 : 550" :containerClass="customClass" @close="closeModal">
        <div class="relative auth-skin">
            <button type="button" class="absolute top-[22px] right-[20px]" @click="closeHandler">
                <svg v-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                    <path
                        d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                        transform="translate(-4 -4)" />
                </svg>
                <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
                <!-- <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close"> -->
            </button>
        </div>
        <MerchantLogin v-if="mainStore.loginModal && !config.public?.LOGIN_PAGE" />
        <MerchantReg v-else-if="mainStore.regModal && !config.public?.REGISTER_PAGE" />
    </Modal>
</template>

<script setup>
    const config = useRuntimeConfig()
    const mainStore = useMainStore()
    const dashboardStore = useDashboardStore()
    const customClass = computed(() => {
        if (['jw8','wic11','champ191','uea8'].includes(config.public.MERCHANT)) {
            if (['MYR'].indexOf(dashboardStore.data?.currency) < 0) { 
                return '!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px] auth-skin'
            }            
        }
        return '!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px]'
    })

    const show = computed(() => {
        return (mainStore.loginModal && !config.public?.LOGIN_PAGE) || (mainStore.regModal && !config.public?.REGISTER_PAGE)
    })

    const closeHandler = () => {
        mainStore.loginModal = false
        mainStore.regModal = false
    }

    const pageHandler = (page) => {
        if (page == 'login') {
            mainStore.loginModal = true
            mainStore.regModal = false
        } else if (page == 'reg') {
            mainStore.loginModal = false
            mainStore.regModal = true
        }
    }
    provide('pageHandler', pageHandler)

    const closeModal = () => {
        mainStore.regModal = false
        mainStore.loginModal = false
    }
</script>

<style scoped>
    :deep(.loginModal .o-checkbox-wrapper) {
        justify-content: flex-start
    }
</style>