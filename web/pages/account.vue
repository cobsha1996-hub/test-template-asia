<template>
    <MerchantAccount/>
</template>

<script setup>
definePageMeta({
    layout: "noheader",
    middleware: ['account']
})
</script>