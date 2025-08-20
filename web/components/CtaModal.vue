<template>
    <Modal :show="ctaToastStore.show" @close="ctaToastStore.handleClose()" wrapperClass="cta_modal">
        <button class="absolute top-4 right-4" @click="ctaToastStore.handleClose()">
            <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
            <svg v-else-if="['won66npr'].includes(config.public.MERCHANT)" class="auth_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                <path
                    d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                    transform="translate(-4 -4)" />
            </svg>
            <img v-else src="~/assets/img/icons/close.svg" class="w-4 h-4" alt="close">
        </button>

        <div class="text-center">
            <div class="cta_image" :class="ctaToastStore.imageClass" ></div>
            <div class="my-3 cta_label">{{ ctaToastStore.label }}</div>
        </div>
        <div class="cta_container">
            <div class="cta_desc_container">
                <div class="cta_type text-base">{{ ctaToastStore.type }}</div>
                <div class="text-xs cta_value">{{ ctaToastStore.value }}</div>
                <NuxtLink v-if="ctaToastStore.redirect?.label" :to="localePath('/deposit')" @click="ctaToastStore.handleClose()" class="btn text-base uppercase primary w-full text-center mt-3 p-2">
                    {{ $t(ctaToastStore.redirect.label) }}
                </NuxtLink>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const { t, locale, locales } = useI18n();
const config = useRuntimeConfig();
const localePath = useLocalePath()
const userStore = useUserStore()
const mainStore = useMainStore();
const ctaToastStore = useCtaToastStore();


</script>


<style >
@media screen and (max-width: 767px) {
    .cta_modal.fmodal-wrapper {
        padding: 15px;
        align-items: center;
    }
}

</style>