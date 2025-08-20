<template>
    <div>
        <MerchantReg :show="mainStore.regModal" @close="mainStore.regModal = false"></MerchantReg>
        <MerchantLogin :show="mainStore.loginModal" @close="mainStore.loginModal = false"></MerchantLogin>
    </div>
</template>

<script setup>
    const mainStore = useMainStore()
</script>