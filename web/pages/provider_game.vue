<template>
    <div>
        <MerchantHome></MerchantHome>
    </div>
</template>

<script setup>
const { t } = useI18n()
const config = useRuntimeConfig()
definePageMeta({
    layout: 'provider-auto',
    middleware: 'automation'
})

useServerSeoMeta({
    robots: 'noindex, nofollow',
    googlebot: 'noindex, nofollow'
})
</script>