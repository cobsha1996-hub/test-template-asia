<template>
    <Modal :show="show" @close="closeHandler(false)">
        <button class="absolute top-4 right-4" @click="closeHandler(false)">
            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
            <svg v-else-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                <path
                    d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                    transform="translate(-4 -4)" />
            </svg>
            <img v-else src="~/assets/img/icons/close.svg" class="w-4 h-4" alt="close">
            <!-- <img src="~/assets/img/icons/close.svg" class="w-4 h-4" alt="close"> -->
        </button>

        <template v-if="lottie == 'default'">
            <img v-if="success" src="~/assets/img/stickers/success.svg" class="mx-auto mt-4 md:mt-8 mb-5 md:mb-6 w-[80px] sm:w-[100px]" :class="{fadeIn: show}">
            <img v-else src="~/assets/img/stickers/fail.svg" class="mx-auto mt-4 md:mt-8 mb-5 md:mb-6 w-[80px] sm:w-[100px]" :class="{fadeIn: show}">
        </template>

        <template v-else>
            <Lottie v-if="show" class="mb-5" :file="lottie" :width="100" />
        </template>
       
        <div class="text-center"><slot /></div>
        <div class="mb-4 md:mb-6 mt-8 text-center">
            <button class="btn bg-main merchant_text_color mx-auto uppercase !py-3 w-full font-bold !rounded-[22px]" style="max-width:240px" @click="closeHandler(true)">{{ cta }}</button>
        </div>
    </Modal>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    show: Boolean,
    success: {
        type: Boolean,
        default: true
    },
    cta: {
        type: String,
        default: 'OK'
    },
    lottie: {
        type: String,
        default: 'default'
    }
})

const emit = defineEmits(['close'])
const closeHandler = (isCTA) => {
    emit('close', isCTA)
}
</script>

<style scoped>
.fadeIn {
    animation-delay: 0.3s;
    animation: fadeIn 0.6s ease-in-out;
}

@keyframes fadeIn {
    0% {
        transform: scale(0.3);
        opacity: 0;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
}
</style>