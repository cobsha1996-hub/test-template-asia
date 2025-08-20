<template>
    <div v-if="config.public?.IS_LITE_MODE"><NuxtPage /></div>
    <div v-else>
        <div v-if="!isMobile" class="grid xl:grid-cols-5 gap-6">
            <div class="xl:col-span-3">
                <div class="text-lg font-bold uppercase">{{ $t('my_account') }}</div>
                <!-- tabs -->
                <div v-if="['profile', 'profile-security' ,'profile-bank' ,'profile-wallet'].indexOf(baseRouteName) > -1" class="grid grid-cols-4 gap-3 mt-5 text-sm">
                    <NuxtLink :to="localePath('/profile')" class="rounded-full border border-solid px-4 py-3 text-center cursor-pointer tab-button">{{ $t("profile") }}</NuxtLink>
                    <NuxtLink :to="localePath('/profile/security')" class="rounded-full border border-solid px-4 py-3 text-center cursor-pointer tab-button">{{ $t("security_center") }}</NuxtLink>
                    <NuxtLink :to="localePath('/profile/bank')" class="rounded-full border border-solid px-4 py-3 text-center cursor-pointer tab-button">{{ $t("bank_account") }}</NuxtLink>
                    <NuxtLink :to="localePath('/profile/wallet')" class="rounded-full border border-solid px-4 py-3 text-center cursor-pointer tab-button">{{ $t("my_wallet") }}</NuxtLink>
                </div>
                <div v-else class="grid grid-cols-2 gap-3 mt-5 text-sm">                    
                    <NuxtLink :to="localePath('/profile/password')" class="rounded-full border border-solid px-4 py-3 text-center cursor-pointer tab-button">{{ $t("change_password") }}</NuxtLink>
                    <NuxtLink :to="localePath('/profile/pin')" class="rounded-full border border-solid px-4 py-3 text-center cursor-pointer tab-button">{{userStore.isActivePin ? $t('change_withdrawal_pin') : $t('activate_withdrawal_pin') }}</NuxtLink>
                </div>
                <NuxtPage />
            </div>
            <div class="xl:col-span-2">
                <PromotionList />
            </div>
        </div>
        <div v-else>
            <NuxtPage />
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const route = useRoute()
const { isMobile } = useDevice()
const localePath = useLocalePath()
const getRouteBaseName = useRouteBaseName()
const baseRouteName = computed(() => {
    return getRouteBaseName(route)
})
const userStore = useUserStore()
</script>