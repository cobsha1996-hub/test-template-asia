<template>
    <div class="p-4 md:p-0">
        <div>{{ $t('deposit_channel') }}</div>
        <div class="mt-4">
            <div class="flex justify-between gap-4 bg-primary-light px-4 py-3 w-full rounded-t-md">
                <div class="flex items-center justify-center">
                    <img src="~/assets/img/icons/bank.png" class="w-[24px] md:w-[28px]">
                    <span class="text-sm md:text-base ml-4">{{ $t('channel_no', {no: 1}) }}</span>
                </div>
                <img src="~/assets/img/stickers/success.svg" width="32">
            </div>  
            <div class="border-line border rounded-b-md p-4">
            <div class="p-4 bg-primary-light flex rounded-md items-center justify-between mx-auto w-full" style="max-width: 280px;">
                    <img src="~/assets/img/icons/usdt.png" width="32">
                    <div class="text-sm">USDT (ERC20)</div>
                    <div class="md:w-8"></div>
                </div>
            </div>
        </div>
        <div class="mt-6">
            <div class="text-primary font-semibold">{{ $t('deposit_info') }}</div>
            <div class="mt-4 text-sm">
                <div>
                    <div>{{ $t('deposit_amount') }}&nbsp;(THB)</div>
                    <input type="number" class="o-input mobile-big mt-2" @keydown="$filterAmountInput">
                </div>
                <div class="mt-4">
                    <div>{{ $t('currency_rate') }}</div>
                    <div class="o-input mobile-big bg-inp-2 mt-2">1 BTC = MYR 100,000.00</div>
                </div>
                <div class="mt-4">
                    <div>{{ $t('crypto_amount') }}</div>
                    <div class="o-input mobile-big bg-inp-2 mt-2">0.06</div>
                </div>
            </div>
            <div class="mt-6">
                <div class="bg-[#FCCF9B] mx-auto flex items-center justify-center rounded-md" style="width:180px;height: 180px;">
                    <div class="skeleton" style="width: 160px;height: 160px;"></div>
                </div>
                <div class="mt-6 bg-[#FCCF9B] p-4 rounded-md md:max-w-[90%] mx-auto">
                    <div class="flex items-center">
                        <img class="hidden md:block" src="~/assets/img/stickers/danger.png" style="height: 64px;">
                        <div class="md:ml-4">
                            <div class="text-sm sm:text-base font-semibold">{{ $t('min_deposit') }}&nbsp;= BTC 0.001</div>
                            <div class="text-xs sm:text-sm mt-1 flex flex-wrap gap-x-2">
                                <span>{{ $t('current_exchange_rate') }}:</span>
                                <span>1 BTC = MYR 100,000.00</span>
                            </div>
                        </div>
                    </div>
                    <div class="mt-5">
                        <div class="o-input !bg-white !border-none !text-center !text-sm">{{ $t('scan_qr_code_with_wallet') }}</div>
                    </div>
                    <div class="mt-6 text-primary font-semibold text-sm">{{ $t('scan_qr_warning') }}</div>
                </div>
            </div>
            <div class="mt-6 w-full">
                <div class="mt-2 rounded-md bg-inp-2 pr-3 pl-3 md:pl-8 py-3 flex items-center justify-between ">
                    <div class="truncate" style="width:calc(100% - 30px)">
                        <div class="truncate">0xFAe05a0b2a515aCBF91Bbae9d7E8A736c046E5a8</div>
                    </div>
                    <CopyButton copyText="0xFAe05a0b2a515aCBF91Bbae9d7E8A736c046E5a8" />
                </div>
            </div>
            <div class="mt-4 text-primary text-xs font-bold">{{ $t('credit_limit_balance_text', {amount: 'THB 200'}) }}</div>
            <div  class="hidden md:block mt-8">
                <button class="btn-primary btn shining" style="width:200px;">{{ $t('submit') }}</button>
            </div>
        </div>
        <div class="block md:hidden">
            <MobileSubmitFooter />
        </div>
    </div>
</template>

<script setup>

</script>