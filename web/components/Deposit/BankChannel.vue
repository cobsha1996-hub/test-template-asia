<template>
    <div class="rounded-md overflow-hidden border-line border md:border-none">
        <button class="md:bg-primary-light px-4 py-3 w-full border-line relative" @click="clickHandler">
            <div class="flex items-center gap-2 md:gap-4 col-span-3">
                <div>
                    <img :src="`${config.public.COMMON_BUCKET}bank_image/${data.bank_image}`" class="w-[26px] md:w-[32px]">
                </div>
                <div class="text-sm md:text-base text-left">{{ data.bank_name }}</div>
            </div>
            <div v-if="data.is_online == '0'" class="bg-[#F40B0B] rounded-[4rem] px-2 py-[2px] flex items-center absolute top-4 right-[60px] md:right-auto max-w-[80px] md:left-[270px]">
                <svg width="9" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9.273 9.273">
                    <path d="M13.273,5.686,11.586,4,8.636,6.95,5.686,4,4,5.686l2.95,2.95L4,11.586l1.686,1.686,2.95-2.95,2.95,2.95,1.686-1.686-2.95-2.95Z" transform="translate(-4 -4)" fill="#fff"/>
                </svg>
                <span class="ml-2 text-[10px] md:text-xs text-white">{{ $t('offline') }}</span>
            </div>
            <div v-if="data.is_online == '1'" class="bg-[#3ECA00] rounded-[4rem] px-2 py-[2px] flex items-center absolute top-4 right-[60px] md:right-auto max-w-[80px] md:left-[270px]">
                <svg width="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g> <path fill-rule="evenodd" clip-rule="evenodd" d="M21.2287 6.60355C21.6193 6.99407 21.6193 7.62723 21.2287 8.01776L10.2559 18.9906C9.86788 19.3786 9.23962 19.3814 8.84811 18.9969L2.66257 12.9218C2.26855 12.5349 2.26284 11.9017 2.64983 11.5077L3.35054 10.7942C3.73753 10.4002 4.37067 10.3945 4.7647 10.7815L9.53613 15.4677L19.1074 5.89644C19.4979 5.50592 20.1311 5.50591 20.5216 5.89644L21.2287 6.60355Z" fill="#ffffff"></path> </g></svg>
                <span class="ml-2 text-[10px] md:text-xs text-white">{{ $t('online') }}</span>
            </div>
            <img src="~/assets/img/stickers/success.svg" width="32" class="absolute top-3 right-4 max-w-none"  :class="{'opacity-0' : !isSelected}">
        </button>
        <div class="overflow-hidden max-h-0 border-line md:border rounded-b-md" :class="{'max-h-[500px]': isSelected}" style="transition: max-height 0.3s;">
           <div class="p-4">
               <div class="pt-6 pb-8" v-if="data.qr_img">
                   <img :src="`${config.public.PUBLIC_FE_BUCKET}data.qr_img`" class="mx-auto" style="width: 160px;" />
               </div>
               <div>
                   <div class="bg-inp-2 rounded-md flex items-center justify-between px-4 py-3">
                        <div class="uppercase text-sm md:text-base">{{ data.account_holder_name }}</div>
                        <CopyButton :copyText="data.account_holder_name" />
                   </div>
                   <div class="bg-inp-2 rounded-md flex items-center justify-between px-4 py-3 mt-4">
                        <div class="uppercase text-sm md:text-base">{{ data.account_number }}</div>
                        <CopyButton :copyText="data.account_number" />
                   </div>
               </div>
           </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    data: Object,
    isSelected: Boolean
})

const emit = defineEmits(['select'])
const clickHandler = () => {
    emit('select', props.data)
}
</script>