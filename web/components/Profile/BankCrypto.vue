<template>
    <div>
        <DForm @submit="submitHandler" novalidate>
            <div class="bg-info rounded-md py-4 px-5 text-sm">
                <div class="text-xs md:text-sm pb-1 font-semibold bank-detail-info-label">{{ $t('please_take_note') }}</div>
                <div class="text-[11px] md:text-xs">{{ $t('bank_crypto_hints') }}</div>
            </div>
            <div class="text-xs md:text-sm pt-5 pb-5 bank-detail-group-label">{{ $t('bank_info') }}</div>
            <div v-if="page == 'add'" class="mt-5 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                <div class="text-xs crypto-channel-label"><span class="crypto-channel-span">*</span>&ensp;{{ $t('crypto_channel') }}</div>
                <Select class="mt-2" :options="processedBankList" v-model="form.value" selectClass="!rounded-none" :disabled="disabled"></Select>
            </div>
            <div v-else class="mb-5 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                <div class="text-xs crypto-channel-label"><span class="crypto-channel-span">*</span>&ensp;{{ $t('crypto_channel') }}</div>
                <input v-model="form.channel" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('crypto_channel')" :disabled="disabled">
            </div>
            <div class="mt-5 py-3 px-5 rounded-md border bg-inp-border" :class="disabled ? 'bg-inp-disabled' : 'bg-inp'">
                <div class="text-xs wallet-address-label"><span class="wallet-address-span">*</span>&ensp;{{ $t('wallet_address') }}</div>
                <input v-model="form.address" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('wallet_address')" :disabled="disabled">
            </div>
            
            <div v-if="!isMobile">
                <div v-if="!submitting" class="flex mt-20 mb-20 gap-3">
                    <button @click="pageHandler('main')" type="button" class="btn cancel !py-3 text-sm w-full uppercase">{{ $t('cancel') }}</button>
                    <button v-if="page == 'add'" type="submit" class="btn !py-3 text-sm bg-main w-full mx-auto merchant_text_color shining uppercase">{{ $t('submit') }}</button>
                </div>
                <Spinner v-else />
            </div>
            <MobileSubmitFooter v-if="isMobile && page == 'add'" :loading="submitting"></MobileSubmitFooter>
        </DForm>
    </div>
</template>

<script setup>
    const { isMobile } = useDevice()
    const {t} = useI18n()
    const props = defineProps({
        page: String,
        account: {
            type: Object
        }
    })
    const emit = defineEmits(['pageHandler'])
    const submitting = inject('submitting')
    const addCryptoHandler = inject('addCryptoHandler')
    const form = ref({
        value: '',
        address: '',
        channel: ''
    })

    watch(() => form.value.address, (newValue) => {
        if (/\s/g.test(newValue)) {
            form.value.address = form.value.address.replace(/\s/g, '')
        }
    })

    watch(() => form.value.value, (newValue) => {
        if (newValue) {
            let channel = processedBankList.value.filter(i => i.value == newValue)?.[0]
            if (channel) {
                form.value.channel = channel.text
            }
        }
    })

    const bankList = inject('bankList')
    const processedBankList = computed(() => {
        let tmp = [{text: t('please_select'), value: ''}, ...bankList.value.crypto.map(i => ({
                text: i.bank_name,
                value: `${i.id}_${i.bank_name}`,
                type: i.crypto_type
            }))]
        return tmp
    })

    //submit
    const submitHandler = (e) => {
        if(!e.isValid) return
        addCryptoHandler(form)
    }

    const pageHandler = (pg) => {
        emit('pageHandler', pg)
    }

    //disabled field
    const disabled = computed(() => {
        return props.page == 'details' || submitting.value
    })

    onMounted(() => {
        if(props.page == 'details') {
            form.value.value = props.account.value
            form.value.address = props.account.address
            form.value.channel = props.account.coin
        } else {
            form.value.value = ''
            form.value.address = ''
            form.value.channel = ''
        }
    })
</script>

<style scoped>
    :deep(.o-input) {
        border: none;
        padding: 0px;
    }
</style>