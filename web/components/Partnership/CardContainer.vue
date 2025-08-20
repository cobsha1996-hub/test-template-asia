<template>
    <div class="partnership_card_container">
        <template v-if="partnershipStore.ready">
            <div class="w-full" @click="(e) => data.url && handleSelect(data.url)">
                <div v-if="data.upload_url" class="partnership_banner_img_box relative cursor-pointer">
                    <img v-if="data.upload_url" class="partner_card_banner cursor-pointer" :src="data.upload_url">
                </div>
                <div class="partnership-label-title label font-medium">{{ title }}</div>
            </div>
        </template>
    </div>
</template>

<script setup>
const partnershipStore = usePartnershipStore()
const { locale } = useI18n()
const props = defineProps({
    data: Object,
})

const title = computed(() => {
    if (partnershipStore.ready && props?.data?.title) {
        return useNuxtApp().$safeJsonParse(props.data.title)?.[locale.value];
    } else {
        return '-'
    }
})

const handleSelect = (url) => {
    window.open(url, '_blank');
};
</script>

<style scoped>
.partnership_card_container {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

.partner_card_banner {
    border-radius: 10px;
}

</style>