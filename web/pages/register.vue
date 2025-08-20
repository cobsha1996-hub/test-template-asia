<template>
    <MerchantReg class="merchant-reg" />
</template>

<script setup>
    definePageMeta({
        layout: 'register',
        middleware: ['register']
    })

    const mainStore = useMainStore()
    onBeforeRouteLeave(() => {
        mainStore.regModal = false;
    })
</script>

<style scoped>
    .merchant-reg {
        height: calc(var(--window-height) - 85px)
    }
    
    @media (min-width: 768px) {
        .merchant-reg {
            height: unset
        }
    }
</style>