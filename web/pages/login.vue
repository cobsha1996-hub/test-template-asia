<template>
    <MerchantLogin class="merchant-log" />
</template>

<script setup>
    definePageMeta({
        layout: 'register',
        middleware: ['login']
    })

    const mainStore = useMainStore()
    onBeforeRouteLeave(() => {
        mainStore.loginModal = false;
    })
</script>

<style scoped>
    .merchant-log {
        height: calc(var(--window-height) - 85px)
    }
    
    @media (min-width: 768px) {
        .merchant-log {
            height: unset
        }
    }
</style>