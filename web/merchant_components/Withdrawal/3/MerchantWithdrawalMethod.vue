<template>
    <div>
        <div class="grid md:grid-cols-2 gap-3 md:gap-4 flex-wrap lg:max-w-[820px]">
            <div class="withdraw-method-draw-bal rounded-xl p-3 flex items-center gap-x-1 flex-wrap justify-between md:justify-start">
                <div class="flex items-center">
                    <img :src="$pub('/img/icons/withdrawal.png')" class="w-[28px]">
                    <div class="text-xs md:text-sm ml-3">{{ $t('withdrawal_balance') }}:</div>
                </div>
                <div v-if="availAmtReady" class="text-xs md:text-sm font-bold">{{ userStore.data?.currency }} {{ $fn(availAmt, 2) }}</div>
                <div v-else class="skeleton h-5 w-16"></div>
            </div>
            <div class="withdraw-method-promo-bal rounded-xl p-3 flex items-center gap-x-1 flex-wrap justify-between md:justify-start">
                <div class="flex items-center">
                    <img :src="$pub('/img/icons/reward-center.png')" class="w-[28px]">
                    <div class="text-xs md:text-sm ml-3">{{ $t('promotion_balance') }}:</div>
                </div>
                <div v-if="availableAmountReady" class="text-xs md:text-sm font-bold">{{ userStore.data?.currency }} {{ $fn(pendingAmount, 2) }}</div>
                <div v-else class="skeleton h-5 w-16"></div>
            </div>
        </div>
        <div class="mt-6">
            <div class="text-xs md:text-base md:text-secondary md:font-bold withdrawal-title">{{ $t('withdrawal_options') }}</div>
            <div v-if="methods.length > 0" class="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                <button v-if="methods.indexOf('bank') > -1" class="py-3 px-4 rounded-xl flex items-center gap-x-3 w-full withdraw-option-button" :class="selectedOptions == 'bank' ? 'active border-2' : 'border h-full'"
                    @click="selectedOptions = 'bank'">
                    <svg id="Group_42343" data-name="Group 42343" xmlns="http://www.w3.org/2000/svg" width="24" viewBox="0 0 29.999 29.999">
                        <path id="Path_201222" data-name="Path 201222" d="M23.228,15.723h3.515V24.14H23.228Zm-6.657,0h3.516V24.14H16.571Zm-6.657,0h3.516V24.14H9.914Zm-6.657,0H6.772V24.14H3.257Zm24.658-2.637v-.879H2.085v.879a.879.879,0,0,0,.879.879H27.037A.879.879,0,0,0,27.915,13.086ZM29.12,25.9H.88A.879.879,0,0,0,0,26.777V29.12A.879.879,0,0,0,.88,30H29.12A.879.879,0,0,0,30,29.12V26.777A.879.879,0,0,0,29.12,25.9ZM.88,10.45H29.121a.879.879,0,0,0,.461-1.627L15.461.131a.879.879,0,0,0-.921,0L.419,8.823A.879.879,0,0,0,.88,10.45ZM14.4,5.17H15.6a.879.879,0,1,1,0,1.758H14.4a.879.879,0,1,1,0-1.758Zm0,0" transform="translate(-0.001 -0.001)" fill="#fff"/>
                    </svg>
                    <span class="text-xs md:text-sm md:font-medium">{{ $t('bank_withdrawal') }}</span>
                </button>
                <button v-if="methods.indexOf('pix') > -1" class="py-3 px-4 rounded-xl flex items-center gap-x-3 w-full withdraw-option-button" :class="selectedOptions == 'pix' ? 'active border-2 border-primary' : 'border-light border h-full'"
                    @click="selectedOptions = 'pix'"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" viewBox="0 0 29.498 26.82">
                        <path d="M23143.8-19778.182h-23.465a1.339,1.339,0,0,1-1.34-1.342,1.337,1.337,0,0,1,1.34-1.34h2.01v-13.41h-2.01a1.34,1.34,0,0,1-1.291-.982,1.339,1.339,0,0,1,.6-1.508l13.408-8.045a1.333,1.333,0,0,1,1.383,0l13.406,8.045a1.345,1.345,0,0,1,.6,1.508,1.345,1.345,0,0,1-1.295.982h-2.012v13.41h2.012a1.34,1.34,0,0,1,1.342,1.34,1.342,1.342,0,0,1-1.342,1.342Zm-1.34-2.682v-13.41h-4.023v13.41Zm-6.7,0v-13.41h-4.023v13.41Zm-6.707,0v-13.41h-4.023v13.41Z" transform="translate(-23119 19805.002)" fill="currentColor"/>
                    </svg>
                    <span class="text-xs md:text-sm md:font-medium">PIX</span>
                </button>
                <button v-if="methods.indexOf('crypto') > -1" class="py-3 px-4 rounded-xl flex items-center gap-x-3 w-full withdraw-option-button" :class="selectedOptions == 'crypto' ? 'active border-2 border-primary' : 'border-light border h-full'"
                    @click="selectedOptions = 'crypto'"
                >
                    <img src="~/assets/img/icons/crypto.png" width="24" :class="{'opacity-50' : selectedOptions!='crypto'}" />
                    <span class="text-xs md:text-sm md:font-bold">{{ $t('crypto') }}</span>
                </button>
                <button v-if="methods.indexOf('affiliate') > -1" class="py-3 px-4 rounded-xl flex items-center gap-x-3 w-full withdraw-option-button" :class="selectedOptions == 'affiliate' ? 'active border-2 border-primary' : 'border-light border h-full'"
                    @click="selectedOptions = 'affiliate'"
                >
                    <i class="icon-affiliate text-[25px]" :class="{'opacity-50' : selectedOptions!='affiliate'}"></i>
                    <span class="text-xs md:text-sm md:font-bold">{{ $t('transfer_to_affiliate') }}</span>
                </button>
            </div>
            <div v-else class="mt-3 grid grid-cols-2 md:grid-cols-3 gap-4">
                <div class="skeleton rounded" style="height: 49.6px;"></div>
                <div class="skeleton rounded" style="height: 49.6px;"></div>
            </div>
        </div>
        <div v-show="selectedOptions == 'bank' || selectedOptions == 'pix'" class="mt-8 md:mt-6 xl:max-w-[1110px]">
            
            <div class="my-4 md:my-6 flex justify-between">
                <div class="text-xs md:text-base text-secondary font-bold withdrawal-title">{{ $t('withdrawal_info') }}</div>
                <button class="text-primary font-medium hidden xl:block" @click="onPromptOptions('bank_list')">{{ $t('select') }}</button>
            </div>
            <div class="text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
                <div class="xl:col-span-1 flex justify-between items-center">
                    <div>{{ $t('bank_name') }}</div>
                    <button class="text-primary font-medium block xl:hidden" @click="onPromptOptions('bank_list')">{{ $t('select') }}</button>
                </div>
                <div class="xl:col-span-4">
                    <input class="o-input bg-inp-disabled2 mobile-big" type="text" v-model="selectedBank.bank_name" disabled />
                </div>
            </div>
            <div class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
                <div class="xl:col-span-1">{{ $t('bank_account_name') }}</div>
                <input class="o-input bg-inp-disabled2 mobile-big xl:col-span-4" type="text" v-model="selectedBank.account_name" disabled />
            </div>
            <div class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
                <div class="xl:col-span-1">{{ $t('bank_account_number') }}</div>
                <input class="o-input bg-inp-2 mobile-big xl:col-span-4" type="text" v-model="selectedBank.account_number" disabled />
            </div>
            <div v-if="selectedBank.branch_display && selectedBank.branch_display == '1'" class="mt-4 md:mt-6 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
                <div class="xl:col-span-1">{{ selectedBank.bank_branch_label }}</div>
                <input class="o-input bg-inp-2 mobile-big xl:col-span-4" type="text" v-model="selectedBank.bank_bsb" disabled />
            </div>
            <div class="mt-4 md:mt-6 md:mb-10 text-xs md:text-base grid gap-3 xl:grid-cols-5 items-center">
                <div class="xl:col-span-1">{{ $t('withdraw_amount') }}</div>
                <div class="o-input-wrapper xl:col-span-4">
                    <div class="relative">
                        <div class="o-icon left-3" v-if="userStore.data?.currency">{{userStore.data.currency}}</div>
                        <input type="number" v-model="withdrawAmount" class="o-input !pl-12 mobile-big" step="any" inputmode="numeric" @keydown="$filterAmountInput">
                    </div>
                </div>

                <div class="hidden xl:block xl:col-span-1"></div>
                <div class="xl:col-span-4">
                    <div class="withdrawal_notices">
                        <svg class="withdrawal_notices_icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM12 17.75C12.4142 17.75 12.75 17.4142 12.75 17V11C12.75 10.5858 12.4142 10.25 12 10.25C11.5858 10.25 11.25 10.5858 11.25 11V17C11.25 17.4142 11.5858 17.75 12 17.75ZM12 7C12.5523 7 13 7.44772 13 8C13 8.55228 12.5523 9 12 9C11.4477 9 11 8.55228 11 8C11 7.44772 11.4477 7 12 7Z" fill="#1C274C"></path>
                            </g>
                        </svg>
                        <div class="withdrawal_notices_text">{{$t("daily_limit_balance")}}: {{settings.daily_left_balance}} / {{$t("daily_count_balance")}}: {{settings.daily_left_count}}</div>
                    </div>
                </div>

                <div class="hidden xl:block xl:col-span-1"></div>
                <div class="xl:col-span-4">
                    <div v-if="amountError" class="_df_ErrMsg">{{ amountError }}</div>
                </div>
            </div>
        </div>
        <div v-show="selectedOptions == 'crypto'" class="mt-8 md:mt-6">
            <WithdrawalCryptoForm ref="cryptoForm" :amount="withdrawAmount">
                <div class="md:flex items-center gap-6">
                    <div class="md:w-[130px]">{{ $t('withdraw_amount') }}</div>
                    <div class="grow mt-2 xl:mt-0">
                        <div class="o-input-wrapper">
                            <div class="o-icon left-5" v-if="userStore.data?.currency">{{userStore.data.currency}}</div>
                            <input type="number" v-model="withdrawAmount" class="o-input !pl-16 mobile-big" step="any" inputmode="decimal" @keydown="$filterAmountInput">
                        </div>
                    </div>
                </div>
                <div class="md:flex items-center gap-6">
                    <div class="md:w-[130px]"></div>
                    <div v-if="amountError" class="mt-1 _df_ErrMsg">{{ amountError }}</div>
                </div>
            </WithdrawalCryptoForm>
        </div>
        <div v-show="selectedOptions == 'affiliate'" class="mt-8 md:mt-6">
            <WithdrawalAffiliateForm :username="aff_username">
                <div>
                    <div>{{ $t('transfer_amount') }}</div>
                    <div class="o-input-wrapper">
                        <div class="o-icon left-3" v-if="userStore.data?.currency">{{userStore.data.currency}}</div>
                        <input type="number" v-model="withdrawAmount" class="o-input !pl-16 mt-2 mobile-big o-input-2" step="any" inputmode="decimal" @keydown="$filterAmountInput">
                    </div>
                    <div class="withdrawal_notices">
                        <svg class="withdrawal_notices_icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM12 17.75C12.4142 17.75 12.75 17.4142 12.75 17V11C12.75 10.5858 12.4142 10.25 12 10.25C11.5858 10.25 11.25 10.5858 11.25 11V17C11.25 17.4142 11.5858 17.75 12 17.75ZM12 7C12.5523 7 13 7.44772 13 8C13 8.55228 12.5523 9 12 9C11.4477 9 11 8.55228 11 8C11 7.44772 11.4477 7 12 7Z" fill="#1C274C"></path>
                            </g>
                        </svg>
                        <div class="withdrawal_notices_text">{{$t("daily_limit_balance")}}: {{selectedOptions == 'affiliate' ? affSettings.daily_max : settings.daily_left_balance }} / {{$t("daily_count_balance")}}: {{ selectedOptions == 'affiliate' ? affSettings.daily_count  : settings.daily_left_count}}</div>
                    </div>
                    <div v-if="amountError" class="mt-1 _df_ErrMsg">{{ amountError }}</div>
                </div>
            </WithdrawalAffiliateForm>
        </div>
        <div class="mt-8">
            <button class="!hidden md:!block btn merchant_text_color text-sm !py-3 bg-main mx-auto uppercase shining slow" style="min-width:200px;" @click="toSummary" :disabled="disableProceed">{{ $t('next') }}</button>
            <div class="bg-info rounded-md p-4 md:p-6 mt-8">
                <div class="text-sm md:text-base font-bold withdraw-info-label">{{ selectedOptions == 'affiliate' ? $t('transfer_limit') : $t('withdrawal_limit') }}</div>
                <div class="text-[10px] md:text-base grid grid-cols-2 gap-x-3 mt-4">
                    <div>{{ $t('minimum_amount') }}</div>
                    <div class="text-right" v-if="userStore.data?.currency">{{userStore.data.currency}}&nbsp;{{$fn(selectedOptions == 'affiliate' ? affSettings.min_transfer_limit : settings.minimum_withdraw,2,true)}}</div>
                </div>
                <div class="text-[10px] md:text-base grid grid-cols-2 gap-x-3 pt-1">
                    <div>{{ $t('maximum_amount') }}</div>
                    <div class="text-right" v-if="userStore.data?.currency">{{userStore.data.currency}}&nbsp;{{$fn(selectedOptions == 'affiliate' ? affSettings.max_transfer_limit : settings.maximum_withdraw,2,true)}}</div>
                </div>
                <div class="text-[10px] md:text-base grid grid-cols-2 gap-x-3 pt-1">
                    <div>{{ $t('daily_maximum_amount') }}</div>
                    <div class="text-right" v-if="userStore.data?.currency">{{userStore.data.currency}}&nbsp;{{$fn(selectedOptions == 'affiliate' ? affSettings.daily_maximum : settings.withdraw_daily_limit,2,true)}}</div>
                </div>
                <div class="text-[10px] md:text-base grid grid-cols-2 gap-x-3 pt-1">
                    <div>{{ $t('daily_limit') }}</div>
                    <div class="text-right">{{ $t("n_times", { n: selectedOptions == 'affiliate' ? affSettings.daily_limit : settings.withdraw_daily_count }) }}</div>
                </div>
            </div>
            <div v-if="selectedOptions != 'affiliate'" class="bg-info rounded-md p-4 md:hidden mt-4 ">
                <div class="text-sm md:text-base font-bold withdraw-info-label">{{ $t('please_take_note') }}</div>
                <ol class="ol-list text-[10px] mt-4">
                    <li>{{$t("withdrawal_note_1")}}</li>
                    <li>{{$t("withdrawal_note_2")}}</li>
                    <li>{{$t("withdrawal_note_3")}}</li>
                    <li>{{$t("withdrawal_note_4")}}</li>
                    <li>{{$t("withdrawal_note_5")}}</li>
                    <li>{{$t("withdrawal_note_6")}}</li>
                </ol>
            </div>
        </div>
        <div class="block md:hidden">
            <MobileSubmitFooter cta="next" @submit="toSummary" :disabled="disableProceed"/>
        </div>
        <Modal :show="showBankOptions" :maxWidth="620">
            <button class="absolute top-4 right-4" @click="showBankOptions = false">
                <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
                <svg v-else-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                    <path
                        d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                        transform="translate(-4 -4)" />
                </svg>
                <img v-else src="~/assets/img/icons/close.svg" class="w-[18px] md:w-[20px]">
                <!-- <img src="~/assets/img/icons/close.svg" class="w-[18px] md:w-[20px]"> -->
            </button>
            <div class="text-sm md:text-lg font-bold text-center">{{ $t('select_bank') }}</div>
            <div v-if="bankOptions.length > 0">
                <div class="grid md:grid-cols-2 gap-4 md:gap-5 mt-6">
                    <button v-for="b in bankOptions" :key="b.id" @click="selectBank(b)" class="border px-4 py-3 relative rounded-md text-left bank-option" :class="{'opacity-60': temporarySelectedBank.id != b.id}">
                        <div class="text-xs md:text-md">{{formatBankAccountNumber(b.account_number)}}</div>
                        <div class="text-[10px] md:text-xs">{{b.account_name}}</div>
                        <div class="text-[10px] md:text-xs">{{b.bank_name}}</div>
                        <img src="~/assets/img/stickers/success.svg" width="32" class="absolute right-4 top-1/2 -translate-y-1/2" :class="{hidden: temporarySelectedBank.id != b.id}">
                    </button>
                </div>
                <div class="mt-8 grid md:grid-cols-2 gap-4 mx-auto mb-2 max-w-[150px] md:max-w-[350px]">
                    <button class="uppercase py-3 rounded-md text-sm md:text-base order-2 md:order-1 select-bank-cancel-btn" @click="showBankOptions = false">{{ $t('cancel') }}</button>
                    <button class="bg-main select-bank-primary-btn uppercase py-3 rounded-md text-sm md:text-base order-1 md:order-2" @click="confirmSelectBank">{{ $t('confirm') }}</button>
                </div>
            </div>
            <div v-else>
                <div class="text-center mt-6 text-xs md: md:text-sm">{{$t('dont_have_bank_text')}}</div>
                <div class="mt-8 text-center text-sm md:text-base">
                    <NuxtLink class="btn primary text-center text-white" :to="localePath('/bank')">{{ $t('add_bank_account') }}</NuxtLink>
                </div>
            </div>
        </Modal>
        <Modal :show="showCrypto" :maxWidth="620">
            <div class="text-center mt-6 text-xs md: md:text-sm">{{$t('dont_have_bank_text')}}</div>
            <div class="mt-8 text-center text-sm md:text-base">
                <NuxtLink class="btn primary text-center" :to="localePath('/bank')">{{ $t('add_bank_account') }}</NuxtLink>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { t, locale, locales } = useI18n()
const showCrypto = ref(false)
const deduction = inject('deduction')
const methods = inject('methods')
const availableAmount = inject('availableAmount')
const pendingAmount = inject('pendingAmount')
const availableAmountReady = inject('availableAmountReady')
const availAmt = inject('availAmt')
const availAmtReady = inject('availAmtReady')

const userStore = useUserStore()

const selectedOptions = ref('')

let userBankData = null
const settings = reactive({
    minimum_withdraw: '-',
    maximum_withdraw: '-',
    withdraw_daily_limit: '-',
    withdraw_daily_count: '-',
    daily_left_balance: '-',
    daily_left_count: '-',
})


const aff_username = ref('')
const isAffiliate = ref('0')
const affSettings = ref({
    daily_count: '-',
    deposit_wallet: '-',
    daily_max: '-',
    max_transfer_limit: '-',
    min_transfer_limit: '-',
    daily_maximum:'-',
    daily_limit:'-'
})
provide('settings',settings)
const {$api, $fn} = useNuxtApp()
const bankListLoaded = ref(false)
const getBankList = async () => {
    const res = await $api('user/get-user-bank-detail-new')
    if (!res.status) return
    bankListLoaded.value = true
    userBankData = res.data
    settings.minimum_withdraw = res.data.settings.minimum_withdraw
    settings.maximum_withdraw = res.data.settings.maximum_withdraw
    settings.withdraw_daily_limit = res.data.settings.withdraw_daily_limit
    settings.withdraw_daily_count = res.data.settings.withdraw_daily_count
    settings.daily_left_balance = $fn(res.data.settings.daily_left_balance, 2, true)
    settings.daily_left_count = $fn(res.data.settings.daily_left_count, 0)
    if (res.data.aff_withdraw == '1') {
        isAffiliate.value = res?.data?.aff_withdraw
        methods.value.push('affiliate')
        aff_username.value = res.data.aff_username
        affSettings.value.daily_count = res.data.aff_setting.aff_daily_left_count
        affSettings.value.deposit_wallet = res.data.aff_setting.aff_member_deposit_wallet
        affSettings.value.max_transfer_limit = res.data.aff_setting.aff_member_maximum_transfer_limit
        affSettings.value.min_transfer_limit = res.data.aff_setting.aff_member_minimum_transfer_limit
        affSettings.value.daily_max = res.data.aff_setting.aff_daily_left_balance
        affSettings.value.daily_maximum = res.data.aff_setting.aff_member_transfer_daily_maximum
        affSettings.value.daily_limit = res.data.aff_setting.aff_member_daily_transfer_count
    }
}
onMounted(() => {
    getBankList()
})

const showBankOptions = ref(false)

const bankOptions = ref([])
const onPromptOptions = (listSlug) => {
    bankOptions.value = userBankData[`${selectedOptions.value}_list`] || []
    showBankOptions.value = true
}
const formatBankAccountNumber = (str) => {
    return `****${str.substr(-4)}`
}
let temporarySelectedBank = reactive({
    id: '-1',
    account_name: '',
    account_number: '',
    bank_name: '',
    branch_display: '',
    bank_bsb: '',
    bank_branch_label: '',
})

const selectedBank = reactive({
    id: '-1',
    account_name: '',
    account_number: '',
    bank_name: '',
    branch_display: '',
    bank_bsb: '',
    bank_branch_label: '',
})

const userCryptoOptions = ref([])
provide('userCryptoOptions',userCryptoOptions)
watch(selectedOptions, () => {
    if (selectedOptions.value == 'crypto') {
        userCryptoOptions.value = userBankData.crypto
        if (userBankData.crypto.length < 1) {
            showCrypto.value = true
        }
    } 
    else {
        //default select first one
        let defaultBank = userBankData[`${selectedOptions.value}_list`]?.[0] || null
        if (defaultBank) {
            selectBank(defaultBank)
            selectedBank.id = defaultBank.id
            selectedBank.account_name = defaultBank.account_name
            selectedBank.account_number = defaultBank.account_number
            selectedBank.bank_name = defaultBank.bank_name
            selectedBank.branch_display = defaultBank.branch_display
            selectedBank.bank_bsb = defaultBank.bank_bsb
            if (defaultBank.branch_display == '1') {
                var getLang = locale.value.split("-")[0]
                if (defaultBank.bank_column_display && defaultBank.bank_column_display[getLang]) {
                    selectedBank.bank_branch_label = defaultBank.bank_column_display[getLang]
                }
            }
        } else {
            selectedBank.id = '-1'
            selectedBank.account_name = ''
            selectedBank.account_number = ''
            selectedBank.bank_name = ''
            selectedBank.branch_display = ''
            selectedBank.bank_bsb = ''
            selectedBank.bank_branch_label = ''
        }
    }
})

const selectBank = (bankDetails) => {
    temporarySelectedBank.id = bankDetails.id
    temporarySelectedBank.account_name = bankDetails.account_name
    temporarySelectedBank.account_number = bankDetails.account_number
    temporarySelectedBank.bank_name = bankDetails.bank_name
    temporarySelectedBank.branch_display = bankDetails.branch_display
    temporarySelectedBank.bank_bsb = bankDetails.bank_bsb
    if (bankDetails.branch_display == '1') {
        var getLang = locale.value.split("-")[0]
        if (bankDetails.bank_column_display && bankDetails.bank_column_display[getLang]) {
            temporarySelectedBank.bank_branch_label = bankDetails.bank_column_display[getLang]
        }
    }
}

const confirmSelectBank = () => {
    selectedBank.id = temporarySelectedBank.id
    selectedBank.account_name = temporarySelectedBank.account_name
    selectedBank.account_number = temporarySelectedBank.account_number
    selectedBank.bank_name = temporarySelectedBank.bank_name
    selectedBank.branch_display = temporarySelectedBank.branch_display
    selectedBank.bank_bsb = temporarySelectedBank.bank_bsb
    if (temporarySelectedBank.branch_display == '1') {
        var getLang = locale.value.split("-")[0]
        if (temporarySelectedBank.bank_column_display && temporarySelectedBank.bank_column_display[getLang]) {
            selectedBank.bank_branch_label = temporarySelectedBank.bank_column_display[getLang]
        }
    }
    showBankOptions.value = false
}

const withdrawAmount = ref()

const amountError = ref('')
watch(withdrawAmount, () => {
    amountError.value = amountErrorCheck()
})

const amountErrorCheck = () => {
    if (!withdrawAmount.value) {
        return t('error_required')
    }
    else if (withdrawAmount.value < parseFloat(selectedOptions.value == 'affiliate' ? affSettings.value.min_transfer_limit : userBankData.settings.minimum_withdraw)) {
        return t('error_min', {n: $fn(selectedOptions.value == 'affiliate' ? affSettings.value.min_transfer_limit : userBankData.settings.minimum_withdraw, 2)})
    }
    else if (withdrawAmount.value > parseFloat(selectedOptions.value == 'affiliate' ? affSettings.value.max_transfer_limit : userBankData.settings.maximum_withdraw)) {
        return t('error_max', {n: $fn(selectedOptions.value == 'affiliate' ? affSettings.value.max_transfer_limit : userBankData.settings.maximum_withdraw, 2)})
    }
    else if (isAffiliate.value == '0' && withdrawAmount.value > availableAmount.value) {
        return t('error_max', {n: $fn(availableAmount.value, 2)})
    }
    return null
}

watch(()=>selectedOptions.value,()=>{
    withdrawAmount.value = ''
    nextTick(()=>{
        amountError.value = null
    })
})

const emit = defineEmits(['next'])
const cryptoForm = ref()
const disableProceed = computed(() => {
    if (selectedOptions.value == 'crypto') {
        return typeof amountError.value == 'string' || typeof cryptoForm.value.selectedChannelName == 'undefined'
    }
    else if (selectedOptions.value == 'affiliate') {
        return amountError.value != null
    }
    else {
        return typeof amountError.value == 'string' || selectedBank.id == '-1'
    }
})
const toSummary = () => {
    amountError.value = amountErrorCheck()
    let emitObj = {}
    if (selectedOptions.value == 'crypto') {
        if (amountError.value) return
        let values = cryptoForm.value.getValue()
        emitObj = {
            withdrawMethod: selectedOptions.value,
            withdrawAmount: withdrawAmount.value,
            ...values
        }
    }
    else if (selectedOptions.value == 'affiliate') {
        if (amountError.value) return
        emitObj = {
            withdrawMethod: selectedOptions.value,
            withdrawAmount: withdrawAmount.value
        }
    }
    else {
        if (amountError.value || selectedBank.id == '-1') return
        emitObj = {
            withdrawMethod: selectedOptions.value,
            withdrawAmount: withdrawAmount.value,
            bankId: selectedBank.id
        }
    }
    emit('next', emitObj)
}
provide('toSummary',toSummary)


</script>

<style scoped>
.ol-list {
    list-style: auto;
    padding-left: 0.5rem;
}

.ol-list li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
}
</style>
