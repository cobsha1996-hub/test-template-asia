<template>
    <Modal :show="mainStore.redeemCodeModal" @close="mainStore.redeemCodeModal = false" clickClose :maxWidth="400" containerClass="!border-0 !p-0 !bg-white">
        <div style="padding-top: 100%">
            <img class="absolute top-0 left-0" src="~/assets/img/promotions/bg-redeem.png" alt="redeem code casino background"/>
            <button class="redeem-code-modal absolute top-6 right-6" type="button" @click="mainStore.redeemCodeModal = false">
                <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4"></Icon>
			    <svg v-else class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22.616 22.616"><path d="m0 18.503 4.116 4.113 7.192-7.195 7.195 7.195 4.113-4.113-7.195-7.195 7.195-7.192L18.503.003l-7.195 7.195L4.116 0 0 4.116l7.195 7.195Z" fill="#fff"/></svg>
            </button>
            <div class="absolute top-[70px] left-0 right-0 max-w-[300px] mx-auto redeem-code">
                <div class="text-2xl font-bold pb-3 pl-6">{{ $t('redeem_code') }}</div>
                <div class="pb-4">{{ $t('redeem_memo') }}</div>
                <input class="o-input text-center" :placeholder="$t('redeem_placeholder')" v-model="code" autocapitalize="off" />
                <div v-if="inputError" class="text-right">
                    <div class="_df_ErrMsg !text-xs md:!text-sm">{{ inputError }}</div>
                </div>
                <button v-if="!applying" @click="applyHandler" class="mt-4 btn primary !block w-full" :disabled="disabled">{{ $t('receive') }}</button>
                <Spinner v-else />
            </div>
        </div>
    </Modal>
</template>

<script setup>
    const config = useRuntimeConfig();  
    const { $api, $toast } = useNuxtApp()
    const {t} = useI18n()
    const mainStore = useMainStore()
    const disabled = ref(true)
    const code = ref()
    watch(() => code.value, (newVal) => {
        if (newVal) {
            disabled.value = false
        }
        else {
            disabled.value = true
        }
        inputErrorCheck()
    })

    const inputError = ref()
    const inputErrorCheck = () => {
        if(!code.value) {
            return t('error_required')
        }
        return null
    }
    const applying = ref(false)
    const applyHandler = async () => {
        if (applying.value) return

        inputError.value = inputErrorCheck()
        if(inputError.value) return
        
        applying.value = true
        const res = await $api('promotion/apply-promotion', {
            redeem_code: code.value
        })
        applying.value = false
        if (!res.status) {
            $toast(false, res.msg)
            return
        }
        $toast(true, res.msg)
        mainStore.redeemCodeModal = false
    }

    watch(() => mainStore.redeemCodeModal, () => {
        code.value = ''
    })

</script>