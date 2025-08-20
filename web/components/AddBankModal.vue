<template>
    <div>
        <Modal :show="mainStore.addBankModal" :maxWidth="450" container-class="deposit-modal">
            <div class="p-5 relative">
                <button type="button" class="modal_close_btn" @click="closeModal">
                    <svg v-if="config.public.MERCHANT == 'haobet77'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
                        <path id="Path_32869" data-name="Path 32869" d="M22,7.274,18.726,4,13,9.726,7.274,4,4,7.274,9.726,13,4,18.726,7.274,22,13,16.274,18.726,22,22,18.726,16.274,13Z" transform="translate(-4 -4)" fill="#fff"/>
                    </svg>
                    <svg v-else class="icon-close" xmlns="http://www.w3.org/2000/svg" width="20.001" height="20" viewBox="0 0 20.001 20">
                        <g id="close" transform="translate(0.001 0.051)">
                            <rect width="20" height="20" transform="translate(0 -0.051)" fill="none"/>
                            <g transform="translate(-0.001 -0.051)">
                                <path d="M114.757,112.4l7.155-7.155a1.666,1.666,0,1,0-2.357-2.357l-7.155,7.155-7.155-7.155a1.666,1.666,0,1,0-2.357,2.357l7.155,7.155-7.155,7.155a1.666,1.666,0,1,0,2.357,2.357l7.155-7.155,7.155,7.155a1.666,1.666,0,0,0,2.357-2.357Z" transform="translate(-102.4 -102.4)" fill="currentColor" style="color: #959595;"/>
                            </g>
                        </g>
                    </svg>
                </button>

                <div class="text-base md:text-lg font-medium text-center mb-6">{{ $t('deposit') }}</div>
                <div class="mt-5 w-full text-center">
                    <button type="button" @click="pageRedirection" class="btn btn-primary">{{ $t('add_bank_account') }}</button>
                </div>
        
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore()
const localePath = useLocalePath()
const route = useRoute()

const closeModal = () => {
    mainStore.addBankModal = false;
    if (route.path == localePath('/deposit')) {
        navigateTo(localePath(`/`))
    }
}

const pageRedirection = () => {
    mainStore.addBankModal = false;
    navigateTo(localePath(`/profile/bank`))
}
</script>