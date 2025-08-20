<template>
    <div>
        <MyVipMobile v-if="[1].includes(config.public?.TMPL_TYPE) && isMobile" />
        <MyVipNex v-else-if="[1].includes(config.public?.TMPL_TYPE) && !isMobile" class="mx-auto"/>
        <Vip v-else />
    </div>
</template>

<script setup>
definePageMeta({
    layout: "vip",
})

const config = useRuntimeConfig()
const { isMobile } = useDevice()
</script>