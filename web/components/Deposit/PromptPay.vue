<template>
    <div class="p-4 md:p-0">
        <div class="grid gap-4">
            <button class="w-full relative rounded-md border border-light md:border-none bg-[#FAFAFC] md:bg-primary-light px-4 py-3 flex gap-2 items-stretch md:gap-4" @click="selectedPay=1">
                <div class="flex items-center w-[70%] gap-2 md:gap-3">
                    <img src="~/assets/img/icons/promptpay.png" style="width:32px;">
                    <div class="grid md:grid-cols-2 text-left gap-[2px]">
                        <div class="text-sm md:text-base flex items-center gap-2">
                            <span class="font-bold">123 Pay</span>
                            <div class="bg-[#3ECA00] rounded-md px-2 py-1 flex md:hidden items-center">
                                <svg width="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g> <path fill-rule="evenodd" clip-rule="evenodd" d="M21.2287 6.60355C21.6193 6.99407 21.6193 7.62723 21.2287 8.01776L10.2559 18.9906C9.86788 19.3786 9.23962 19.3814 8.84811 18.9969L2.66257 12.9218C2.26855 12.5349 2.26284 11.9017 2.64983 11.5077L3.35054 10.7942C3.73753 10.4002 4.37067 10.3945 4.7647 10.7815L9.53613 15.4677L19.1074 5.89644C19.4979 5.50592 20.1311 5.50591 20.5216 5.89644L21.2287 6.60355Z" fill="#ffffff"></path> </g></svg>
                                <span class="ml-1 text-[10px] text-xs text-white leading-none">{{ $t('online') }}</span>
                            </div>
                        </div>
                        <div>
                            <div class="text-[11px] md:text-sm">
                                <div v-if="['changwin9'].includes(config.public.MERCHANT)">{{ $t('deposit_quota_changwin9') }}</div>
                                <div v-else>{{ $t('deposit_quota') }}</div>
                                <div>200.00 - 500,000.00</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-[11px] md:text-xs w-[30%] flex items-center">
                    <div class="text-right">
                        <div>{{ $t('handling_fee') }}:</div>
                        <div>{{ $t('no_processing_fee') }}</div>
                    </div>
                </div>
                <img src="~/assets/img/stickers/success.svg" width="32" class="absolute top-1/2 right-4 -translate-y-1/2 max-w-none" :class="{'opacity-0' : selectedPay != 1}">
            </button>
            <button class="w-full relative rounded-md border border-light md:border-none bg-[#FAFAFC] md:bg-primary-light px-4 py-3 flex gap-2 items-stretch md:gap-4" @click="selectedPay=2">
                <div class="flex items-center w-[70%] gap-2 md:gap-3">
                    <img src="~/assets/img/icons/promptpay.png" style="width:32px;">
                    <div class="grid md:grid-cols-2 text-left gap-[2px]">
                        <div class="text-sm md:text-base flex items-center gap-2">
                            <span class="font-bold">123 Pay</span>
                            <div class="bg-[#F40B0B] rounded-md px-2 py-1 flex md:hidden items-center">
                                <svg width="9" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9.273 9.273">
                                    <path d="M13.273,5.686,11.586,4,8.636,6.95,5.686,4,4,5.686l2.95,2.95L4,11.586l1.686,1.686,2.95-2.95,2.95,2.95,1.686-1.686-2.95-2.95Z" transform="translate(-4 -4)" fill="#fff"/>
                                </svg>
                                <span class="ml-1 text-[10px] text-xs text-white leading-none">{{ $t('offline') }}</span>
                            </div>
                        </div>
                        <div>
                            <div class="text-[11px] md:text-sm">
                                <div v-if="['changwin9'].includes(config.public.MERCHANT)">{{ $t('deposit_quota_changwin9') }}</div>
                                <div v-else>{{ $t('deposit_quota') }}</div>
                                <div>200.00 - 500,000.00</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-[11px] md:text-xs w-[30%] flex items-center">
                    <div class="text-right">
                        <div>{{ $t('handling_fee') }}:</div>
                        <div>{{ $t('no_processing_fee') }}</div>
                    </div>
                </div>
                <img src="~/assets/img/stickers/success.svg" width="32" class="absolute top-1/2 right-4 -translate-y-1/2 max-w-none" :class="{'opacity-0' : selectedPay != 2}">
            </button>
        </div>
        <div class="mt-6 bg-account md:border-line md:border md:p-6">
            <div class="text-xs mb-4">{{ $t('deposit_amount') }}</div>
            <div class="o-input mobile-big bg-inp-2 md:!bg-white">200.00 - 500,000.00</div>
            <div class="mt-2 text-xs md:mt-4 md:text-sm"><span>{{ $t('convert_amount_dot') }}</span>:&nbsp;<span>0.00</span> THB</div>
            <div class="mt-8">
                <button class="btn text-white text-sm !py-5 md:!py-3 bg-main w-full mx-auto !block uppercase shining slow" style="max-width: 280px;">{{ $t('generate_qr_code') }}</button>
            </div>
        </div>
    </div>
</template>

<script setup>
const selectedPay = ref(1)
const config = useRuntimeConfig()
</script>

