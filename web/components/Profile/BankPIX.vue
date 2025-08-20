<template>
    <div>
        <DForm @submit="submitHandler" novalidate>
            <div class="mt-5">
                <div class="bg-info rounded-md py-4 px-5 text-sm">
                    <div class="text-primary pb-1 font-semibold">{{ $t('please_take_note') }}</div>
                    <div>{{ $t('bank_crypto_hints') }}</div>
                </div>
            </div>
            <div class="mt-5 py-3 px-5 rounded-md border bg-inp-border bg-inp">
                <div class="text-xs cpf-id-label"><span class="cpf-id-span">*</span>&ensp;{{ $t('cpf_id') }}</div>
                <Select :options="processedBankList" v-model="form.bank_id" selectClass="!rounded-none"/>
                <DError v-model="form.bank_id" required />
            </div>
            <div class="mt-5 py-3 px-5 rounded-md border bg-inp-border bg-inp">
                <div class="text-xs card-name-label "><span class="card-name-span">*</span>&ensp;{{ $t('card_name') }}</div>
                <input v-model="form.account_name" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('card_name')">
                <DError v-model="form.account_name" required maxlength="128" minlength="3" />
            </div>
            <div class="mt-5 py-3 px-5 rounded-md border bg-inp-border bg-inp">
                <div class="text-xs id-number-label"><span class="id-number-span">*</span>&ensp;{{ $t('id_number') }}</div>
                <input v-model="form.bank_account" type="text" class="o-input mt-2 !border-none !p-0" :placeholder="$t('id_number')">
                <DError v-model="form.bank_account" required />
            </div>
            
            <div v-if="!isMobile">
                <div v-if="!submitting" class="flex mt-20 mb-20 gap-3">
                    <button @click="pageHandler('main')" type="button" class="btn cancel !py-3 text-sm w-full uppercase">{{ $t('cancel') }}</button>
                    <button type="submit" class="btn !py-3 text-sm bg-main w-full mx-auto merchant_text_color shining uppercase">{{ page == 'details' ? $t('update') : $t('submit') }}</button>
                </div>
                <Spinner v-else />
            </div>
            <MobileSubmitFooter v-if="isMobile && page == 'add'" :loading="submitting"></MobileSubmitFooter>
        </DForm>
    </div>
</template>

<script setup>
    const config = useRuntimeConfig()
    const { t } = useI18n()
    const { isMobile } = useDevice()
    const props = defineProps({
        page: String,
        account: {
            type: Object
        }
    })
    const emit = defineEmits(['pageHandler'])
    const submitting = inject('submitting')
    const addBankHandler = inject('addBankHandler')
    const form = ref({
        account_name: '',
        bank_id: '',
        bank_account: '',
    })

    const bankList = inject('bankList')
    const processedBankList = computed(() => {
        let tmp = [{text: t('please_select'), value: ''}, ...bankList.value.pix.map(i => ({
                text: i.bank_name,
                value: i.id,
                type: i.type
            }))]
        return tmp
    })

    //submit
    const submitHandler = (e) => {
        if(!e.isValid) return
        addBankHandler(form)
    }

    const pageHandler = (pg) => {
        emit('pageHandler', pg)
    }

    onMounted(() => {
        if(props.page == 'details') {
            let acc = props.account
            form.value.account_name = acc.account_name
            let processedID = processedBankList.value.filter(i => i.type == acc.default_bank_code)?.[0].value
            form.value.bank_id = processedID
            form.value.bank_account = acc.account_number
        } else {
            form.value.account_name = ''
            form.value.bank_id = ''
            form.value.bank_account = ''
        }
    })
</script>

<style scoped>
    :deep(.o-input) {
        border: none;
        padding: 0px;
    }
</style>