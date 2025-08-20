<template>
    <MerchantHome :category="type"></MerchantHome>
</template>


<script setup>
const props = defineProps({
    type: String,
});
</script>