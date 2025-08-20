<template>
    <div>
        <div v-if="accounts && accounts.length">
            <div @click="pageHandler('details', n)" v-for="n in accounts" :key="n.id" class="rounded-md flex justify-between p-4 xl:p-6 xl:py-4 border bank-account-border-color cursor-pointer items-center mb-4 bank_account_box">
                <div class="flex">
                    <template v-if="selectedType == 'crypto'">
                        <img v-if="selectedType == 'crypto'" class="w-10 object-contain" src="~/assets/img/icons/icon_btc.png" />
                        <div class="flex flex-col ml-5">
                            <label class="text-xs md:text-sm">{{ n.coin }}</label>
                            <label class="text-[10px] md:text-xs truncate">{{ n.address }}</label>
                        </div>
                    </template>
                    <template v-else>
                        <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-bank-card object-contain"></Icon>
                        <img v-else class="w-[38px] md:w-10 object-contain" src="~/assets/img/icons/icon_bank.png" />
                        <div class="flex flex-col ml-5">
                            <label class="text-xs md:text-sm">{{ n.account_number }}</label>
                            <label class="text-[10px] md:text-xs">{{ n.account_name }}</label>
                            <label class="text-[10px] md:text-xs">{{ n.bank_name }}</label>
                            <label v-if="n.branch_display && n.branch_display == '1'" class="text-[10px] md:text-xs">{{ n.bank_bsb }}</label>
                        </div>
                    </template>
                </div>
                <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="13.503" height="23.616" viewBox="0 0 13.503 23.616"><path data-name="Icon ionic-ios-arrow-forward" d="M9.433 11.804.496 2.874a1.681 1.681 0 0 1 0-2.384 1.7 1.7 0 0 1 2.391 0l10.125 10.114a1.685 1.685 0 0 1 .049 2.327L2.894 23.124A1.688 1.688 0 0 1 .503 20.74Z" fill="#939698"/></svg>
            </div>
        </div>
    </div>
</template>

<script setup>
    const props = defineProps({
        selectedType: String
    })
    const config = useRuntimeConfig();  
    const emit = defineEmits(['pageHandler', 'selectAccount'])
    const userBank = inject('userBank')
    const accounts = computed(() => {
        if (!props.selectedType || !userBank.value) return []
        if (props.selectedType == 'crypto') {
            return userBank.value.crypto
        }
        else {
            return userBank.value[`${props.selectedType}_list`]
        }
    })
    const pageHandler = (pg, account) => {
        emit('selectAccount', account)
        emit('pageHandler', pg)
    }
</script>