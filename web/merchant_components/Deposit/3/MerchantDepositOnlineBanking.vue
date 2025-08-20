<template>
    <DepositOnlineBanking v-if="config.public.ENV == 'production'"></DepositOnlineBanking>
    <DepositOnlineBankingStaging v-else></DepositOnlineBankingStaging>
</template>

<script setup>
const config = useRuntimeConfig()
</script>