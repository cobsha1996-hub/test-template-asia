<template>
    <div>
        <MerchantPromoCenter />
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'layoutpromo',
    middleware: ['promo-center']
})
</script>
