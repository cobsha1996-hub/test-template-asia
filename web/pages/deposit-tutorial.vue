<template>
	<InfoText v-if="tnc_display" textClass="deposit_tutorial" :cacheKey="`deposit_tutorial_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/deposit_tutorial.html`" @textHandler="textHandler" />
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