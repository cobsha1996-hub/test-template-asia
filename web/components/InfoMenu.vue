<template>
    <div v-if="generalInfo" class="flex items-center overflow-x-auto pb-[10px] min-h-[50px]">
        <NuxtLink v-if="generalInfo?.about_us_display == 1" :to="localePath('/about-us')" class="info_btn">
            {{ $t('about_us') }}
        </NuxtLink>
        <NuxtLink v-if="generalInfo?.deposit_tutorial_display == 1" :to="localePath('/deposit-tutorial')" class="info_btn">
            {{ $t('deposit_tutorial') }}
        </NuxtLink>
        <NuxtLink v-if="generalInfo?.faq_display == 1" :to="localePath('/faq')" class="info_btn">
            {{ $t('faq') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/contact-us')" class="info_btn">
            {{ $t('contact_us') }}
        </NuxtLink>
        <NuxtLink v-if="generalInfo?.tnc_display == 1" :to="localePath('/terms-and-conditions')" class="info_btn">
            {{ $t('terms_and_conditions') }}
        </NuxtLink>
        <NuxtLink v-if="generalInfo?.privacy_policy_display == 1" :to="localePath('/privacy-policy')" class="info_btn">
            {{ $t('privacy_policy') }}
        </NuxtLink>
        <NuxtLink v-if="generalInfo?.responsible_gaming_display == 1" :to="localePath('/responsible-gaming')" class="info_btn">
            {{ config.public.MERCHANT == 'majubaji' && dashboardStore.data.currency == 'BDT' ? $t('rules_regulations') : $t('responsible_gaming') }}
        </NuxtLink>
        <NuxtLink v-if="generalInfo?.disconnect_policy_display == 1" :to="localePath('/disconnect-policy')" class="info_btn">
            {{ $t('disconnect_policy') }}
        </NuxtLink>
    </div>
</template>

<script setup>
const localePath = useLocalePath()
const mainStore = useMainStore()
const dashboardStore = useDashboardStore();
const config = useRuntimeConfig();


const generalInfo = computed(() => {
    if (!mainStore.generalData) {
        return ""
    }
    if (dashboardStore.ready && mainStore.generalData.data[dashboardStore.data.currency]) {
        return mainStore.generalData.data[dashboardStore.data.currency][0]
    }
    return "";
})

</script>