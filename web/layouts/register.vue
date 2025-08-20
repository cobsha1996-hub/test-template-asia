<template>
    <div v-if="['siam345','siam369'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)">
        <slot />
        <Toast />
    </div>
    <div v-else-if="config.public?.IS_LITE_MODE" class="lite-container" :class="{ 'm' : isMobile }">
        <div class="lite-body-container">
            <div class="w-full overflow-auto none-scrollbar" :style="`height: calc(var(--window-height) - ${mainStore.menuNavHeight}px)`">
                <slot></slot>
            </div>
            <MerchantMenuNav />
        </div>
        <Toast />
    </div>
    <div v-else>
        <div v-if="!['goldbet888', 'mr8', 'fastpokies', 'powerlah', 'pokiesroad'].includes(config.public.MERCHANT)">
            <MerchantTopBar></MerchantTopBar>
            <div v-if="!isMobile" class="flex">
                <div class="flex flex-col grow overflow-x-hidden w-full">
                    <div class="grow max-w-full">
                        <slot />
                    </div>
                </div>
            </div>
            <div v-else>
                <slot></slot>
            </div>
            <Toast />
        </div>
        <div v-else>
            <div v-if="!isMobile" class="flex items-center min-h-[var(--window-height)]">
                <div class="flex flex-col grow overflow-x-hidden w-full">
                    <div class="grow max-w-full">
                        <slot />
                    </div>
                </div>
            </div>
            <div v-else class="auth-page-container">
                <slot></slot>
            </div>
            <Toast />
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const config = useRuntimeConfig()
const mainStore = useMainStore()
</script>

<style scoped>
.auth-page-container {
    min-height:var(--window-height);
    display: flex;
    flex-direction: column;
}
</style>