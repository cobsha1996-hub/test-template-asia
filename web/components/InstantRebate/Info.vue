<template>
    <div>
        <div v-if="faq_display" class="mt-5 instant-rebate-info-faq">
            <!-- <div class="text-2xl lg:text-lg text-center lg:text-left font-bold mb-4" id="refTncAnchor">
                {{ $t("faq") }}
            </div> -->
            <div class="instant-rebate-box p-[1rem] rounded-md">
                <div class="rebate-disclaimer-text pb-1 text-xs md:text-sm">*&ensp;{{ $t('disclaimer') }}</div>
                <InfoText :cacheKey="`instant-rebate_disclaimer_${locale}`"
                    :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/instant-rebate_disclaimer.html`"
                    @textHandler="textHandler" />
            </div>
        </div>
    </div>
</template>

<script setup>
const { locale } = useI18n()
const config = useRuntimeConfig()

const faq_display = ref(true);
const textHandler = (e) => {
    faq_display.value = false;
};

provide("textHandler", textHandler);
</script>