<template>
    <div class="deposit-bonus-select relative rounded-md px-2 py-2 md:px-4 md:py-3" ref="depositBonusSelectHead">
        <div class="flex justify-between cursor-pointer" @click="depositBonusSelectOpen = !depositBonusSelectOpen">
            <div class="flex items-center w-5/12">
                <svg class="me-1 md:me-3 w-[14px] h-[14px] md:w-[30px] md:h-[30px]" xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26">
                    <path d="M16.681,14.283H8.327a1.207,1.207,0,0,0-1.2,1.2v9.033a1.207,1.207,0,0,0,1.2,1.2h8.494c.283,0,.283-.3.283-.3V14.692a.405.405,0,0,0-.424-.409Zm11.233,0H19.569c-.508,0-.432.529-.432.529V25.428a.287.287,0,0,0,.3.294h8.475a1.207,1.207,0,0,0,1.2-1.2V15.486a1.207,1.207,0,0,0-1.2-1.2ZM17.1,7.176a.4.4,0,0,0-.4-.408H6.968a1.207,1.207,0,0,0-1.2,1.2v3.757a1.207,1.207,0,0,0,1.2,1.2h9.766a.332.332,0,0,0,.37-.321Zm12.169-.408H19.509a.353.353,0,0,0-.372.354v5.5s0,.313.452.313h9.684a1.207,1.207,0,0,0,1.2-1.2V7.972a1.207,1.207,0,0,0-1.2-1.2Zm-16.262-.89a7.865,7.865,0,0,1-1.495-.13,3.537,3.537,0,0,1-2.354-1.3,2.711,2.711,0,0,1-.378-2.158A2.624,2.624,0,0,1,11.574,0a5.488,5.488,0,0,1,1.044.11,9.661,9.661,0,0,1,3.245,1.455c1.838,1.231,1.929,2,1.838,2.465-.135.689-.778,1.181-1.968,1.5a10.835,10.835,0,0,1-2.721.344ZM11.575,1.929c-.585,0-.786.163-.9.729-.09.462.024.624.061.677a1.9,1.9,0,0,0,1.147.521,6.037,6.037,0,0,0,1.125.094,8.684,8.684,0,0,0,2.281-.294c.039-.011.1-.058.035-.1A8.121,8.121,0,0,0,12.248,2a3.587,3.587,0,0,0-.674-.074ZM23.258,5.878h0a10.834,10.834,0,0,1-2.721-.344c-1.19-.324-1.833-.816-1.968-1.5-.091-.469,0-1.234,1.838-2.465A9.658,9.658,0,0,1,23.651.11,5.488,5.488,0,0,1,24.695,0a2.623,2.623,0,0,1,2.79,2.288,2.71,2.71,0,0,1-.378,2.158,3.537,3.537,0,0,1-2.354,1.3A7.877,7.877,0,0,1,23.258,5.878Zm-2.3-2.331a.055.055,0,0,0,0,.1,8.658,8.658,0,0,0,2.3.3,6.037,6.037,0,0,0,1.125-.094,1.9,1.9,0,0,0,1.147-.521c.038-.053.152-.214.061-.677-.11-.565-.311-.729-.9-.729A3.575,3.575,0,0,0,24.021,2a8.031,8.031,0,0,0-3.064,1.544Z" transform="translate(-5.765 0)" fill="#fff"/>
                </svg>
                <span class="text-xs md:text-base whitespace-nowrap truncate text-white">{{ $t('select_promotion') }}</span>
            </div>
            <div class="flex items-center justify-end w-7/12">
                <span class="text-xs md:text-base whitespace-nowrap text-right truncate text-white">
                    <!-- {{ 
                        bonusObj.reward_type == 'Fixed Amount' ? $t('extra_n', { n: $fn(bonusObj.bonus_amount) }) 
                        : bonusObj.reward_type == 'Bonus Rate' ? $t('extra_n_percent', { n: Number(bonusObj.bonus_rate)*100 })
                        : bonusObj.reward_type == 'Random Amount' ? `${$fn(bonusObj.min_bonus)} - ${$fn(bonusObj.max_bonus)}`  : ''
                    }}  -->
                    {{ bonusObj.title }}
                </span>
                <svg class="ms-0 md:ms-3 w-[20px] h-[12px] md:w-[12px] md:h-[20px] transition-transform" :class="{ 'rotate-180': depositBonusSelectOpen }" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M7,10l9.941,9.941L26.881,10Z" transform="translate(-7 -4.911)" fill="#fff"/>
                </svg>
            </div>
        </div>
        <!-- <Teleport to="body" :disabled="screenWidth > 768"> -->
        <ClientOnly>
            <OptionsWrapper :open="depositBonusSelectOpen" :el="depositBonusSelectHead" @close="depositBonusSelectOpen=false" :dropdownSpacing="4" wrapperClass="!rounded-md" selectDropdownClass="!rounded-md" :dropdownOnly="['joybaji9','22fun'].includes(config.public.MERCHANT) ? true : false">
                <!-- <div v-if="depositBonusSelectOpen && screenWidth <= 768" class="absolute top-0 left-0 z-8 w-full h-full backdrop-blur-sm"></div> -->
                <!-- <div class="fixed md:absolute md:bottom-0 -translate-y-full md:translate-y-full flex flex-col w-full ms-0 md:-ms-4 rounded-md z-10 overflow-y-scroll transition-all bg-[#2B2B31]" :class="depositBonusSelectOpen ? 'max-h-[500px]' : 'max-h-[0px]'"> -->
                    <!-- <div class="deposit-bonus-select rounded-md px-4 py-3 sticky top-0 z-20" v-if="screenWidth <= 768 && depositBonusSelectHead?.outerHTML" v-html="depositBonusSelectHead.outerHTML"></div> -->
                    <Radio v-for="bo in bonusOption" class="bonus-option p-3 rounded-md" v-model="bonusSelected" :value="bo.promotion_id">
                        <span class="font-medium md:font-normal text-xs md:text-base">{{ bo.title }}</span>
                    </Radio>
                <!-- </div> -->
            </OptionsWrapper>
        </ClientOnly>

        <!-- </Teleport> -->
    </div>
</template>

<script setup>
// const mainStore = useMainStore()
const config = useRuntimeConfig()
const bonusOption = inject('bonusOption')
const bonusSelected = inject('bonusSelected');
const bonusObj = inject('bonusObj');

const depositBonusSelectOpen = ref(false)
// const { screenHeight, screenWidth } = useScreenHeight();
const depositBonusSelectHead = ref()

// watch(depositBonusSelectOpen, (isTrue) => {
//     if (isTrue) {
//         if (screenWidth.value <= 768) mainStore.noScrollCount++
//         document.addEventListener('click', closeDepositBonusSelect)
//     } else {
//         if (screenWidth.value <= 768) mainStore.noScrollCount--
//     }
// })

// const closeDepositBonusSelect = (e) => {
//     if (!depositBonusSelectHead.value.contains(e.target)) {
//         depositBonusSelectOpen.value = false
//     }
// }

// onBeforeUnmount(() => {
//     document.removeEventListener('click', closeDepositBonusSelect)
// })

watch(bonusSelected, () => {
    if (depositBonusSelectOpen.value) {
        nextTick(() => {
            depositBonusSelectOpen.value = false
        })
    }
})
</script>