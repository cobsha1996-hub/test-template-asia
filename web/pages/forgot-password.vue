<template>
    <MerchantForgotPasswordModal class="merchant-forgot-password" />
</template>

<script setup>
definePageMeta({
    layout: 'register',
    middleware: ['forgot-password']
})
</script>

<style scoped>
    .merchant-forgot-password {
        height: calc(var(--window-height) - 85px)
    }
    
    @media (min-width: 768px) {
        .merchant-forgot-password {
            height: unset
        }
    }
</style>