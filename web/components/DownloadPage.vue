<template>
    <div class="pt-4 pb-60 md:py-28" :class="isMobile ? 'download-page-mobile-bg' : 'download-page-web-bg'">
        <div class="container">
            <div :class="isMobile ? 'text-center' : ''" class="text-white">
                <div class="font-bold lg:text-[26px] xl:text-[32px]">
                <div>{{ $t('deliver_the_next_level') }}</div>
                <div class=" mb-2 online-gambling-exp-text">
                    {{ $t('online_gambling_experience') }}</div>
                </div>
                <div :class="isMobile ? 'text-center' : ''" class="sm:w-[27%] text-xs lg:text-[14px] xl:text-base">
                    {{ $t('available_on_android_and_ios_smartphones_which_taps_into_a_bigger_base_of_players') }}
                </div>
                <div :class="isMobile ? 'justify-center' : ''" class="flex gap-5 mt-6">
                    <div v-if="androidDisplaySetting" class="flex flex-col items-center gap-2">
                        <div v-if="!isMobile" class="qr_box">
                            <div class="bg-white p-1">
                                <QRCode id="androidQR" :size="90"
                                    :content="`${seoStore.domain}/api/download/${locale}/android`"
                                    ref="qrCodeAndroid" />
                            </div>
                        </div>
                        <!-- <a v-if="androidDisplaySetting" :href="`${seoStore.domain}/api/download/${locale}/android`" target="_blank" class="!flex gap-1 !items-center topbar_btn_2 bt-pulse-shake !text-sm !h-[26px] !capitalize !px-2" :class="isMobile ? '!bg-transparent !text-[#fff] !border-[#fff]' : ''">
                            <Icon class="icon-andriod"></Icon>
                            {{ $t("download") }}
                        </a> -->

                        <a v-if="androidDisplaySetting" :href="`${seoStore.domain}/api/download/${locale}/android`" target="_blank" class="download-app-button" :class="isMobile ? 'isMobile' : ''">
                            <Icon class="icon-andriod"></Icon>
                            {{ $t("download") }}
                        </a>

                    </div>
                    <div v-if="iosDisplaySetting" class="flex flex-col items-center gap-2">
                        <div v-if="!isMobile" class="qr_box">
                            <div class="bg-white p-1">
                                <QRCode id="iosQR" :size="90" :content="`${seoStore.domain}/api/download/${locale}/ios`"
                                    ref="qrCodeIOS" />
                            </div>
                        </div>
                        <a :href="`${seoStore.domain}/api/download/${locale}/ios`" target="_blank"
                            class="topbar_btn_2 bt-pulse-shake !text-sm !h-[26px] !capitalize !px-2">
                            <Icon class="icon-ios"></Icon>
                            {{ $t('download') }}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { t } = useI18n()
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const { isMobile } = useDevice();
const seoStore = useSeoStore();
const dashboardStore = useDashboardStore()
const { locale, locales } = useI18n();
const router = useRouter();
const localePath = useLocalePath();

const androidDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]];
    }
    return "";
})

const iosDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]];
    }
    return "";
})
</script>