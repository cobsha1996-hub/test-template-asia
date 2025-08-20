<template>
	<InfoText v-if="tnc_display" textClass="responsible-gaming" :cacheKey="`responsible_gaming_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/responsible_gaming.html`" @textHandler="textHandler" />
</template>

<script setup>
const config = useRuntimeConfig();
const {locale} = useI18n()

definePageMeta({
	layout: "info",
});

const tnc_display = ref(true)
const textHandler = (e) => {
	tnc_display.value = false;
}
</script>