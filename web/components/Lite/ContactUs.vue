<template>
    <div class="container">
        <div class="contact-us-lite">
            <div class="flex flex-col h-full sticky z-50 top-0">
                <MobileQuickNav @back="onBack" :title="$t('contact_us')"></MobileQuickNav>
            </div>
            <div class="px-[10px] w-full place-content-center">
                <button type="button" v-if="contactList?.basic_detail" v-for="item in contactList?.basic_detail" :key="item.contact_name" class="contact-us-item py-[15px]">
                    <span class="capitalize">{{ item.contact_name }}</span>
                    <a :href="buildUrl(item.url)" class="mt-1 text-sm contact-us-button">{{ $t('click_here') }}</a>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const { locale } = useI18n()
const contactStore = useContactStore()
const { $liveChatUrl } = useNuxtApp()

const onBack = () => {
    window.history.back()
}

const buildUrl = (url) => {
  if (url && url.startsWith('http')) {
    return url;
  }
  return `https://${url}`;
};

const contactList = computed(() => {
    if (!contactStore.ready) {
        return ""
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return "";
})
</script>

<style scoped>
.contact-us-lite {
    width: 100% !important;
    max-width: 420px !important;
}
</style>