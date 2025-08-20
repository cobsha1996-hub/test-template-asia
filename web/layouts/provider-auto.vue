<template>
    <div class="flex flex-col min-h-screen">
        <MerchantTopBar v-if="route.path !== localePath('/auto-game')"/>
        <slot />
        <Toast />
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const route = useRoute()
</script>
