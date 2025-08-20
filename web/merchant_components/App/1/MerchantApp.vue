<template>
    <div class="h-full">
        <div v-if="!isMobile" class="download_bg">
            <div class="container relative">
                <div class="flex items-center flex-wrap justify-center">
                    <div class="download_left">
                        <img v-if="isWon66npr" class="candy_bg_left" :src="$pub('/img/app_mobile_element.png')" alt="candy_bg_left" draggable="false">
                        <img v-else class="candy_bg_left" src="~/assets/img/candy_bg_left.png" alt="candy_bg_left" draggable="false">
                        <div class="download_left_container">
                            <div class="text_1">{{$t("download_text_1")}}</div>
                            <div class="text_2">{{$t("download_text_2")}}</div>
                            <div class="line_1"></div>
                            <div class="text_3">{{$t("download_text_3")}}</div>
                            <div class="flex items-center mt-2" :class="androidDisplaySetting && iosDisplaySetting ? 'justify-between' : 'justify-center'">
                                <div class="m-2" v-if="androidDisplaySetting">
                                    <div class="qr_box">
                                        <QRCode id="androidQR" :size="90" :content="`${seoStore.domain}/api/download/${locale}/android`" ref="qrCodeAndroid" />
                                    </div>
                                    <div v-if="config.public.MERCHANT == 'aw8' && getCurrency == 'VND'" class="text_4">{{$t("for_android_and_ios")}}</div>
                                    <div v-else class="text_4">{{$t("for_android")}}</div>
                                </div>
                                <div class="m-2" v-if="iosDisplaySetting">
                                    <div class="qr_box">
                                        <QRCode id="iosQR" :size="90" :content="`${seoStore.domain}/api/download/${locale}/ios`" ref="qrCodeIOS" />
                                    </div>
                                    <div class="text_4">{{$t("for_ios")}}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="download_right">
                        <div class="phone_container">
                            <div class="phone_container_aspect_ratio"></div>
                            <img v-if="isWon66npr" class="candy_bg_right" :src="$pub('/img/app_mobile_element.png')" alt="candy_bg_right" draggable="false">
                            <img v-else class="candy_bg_right" src="~/assets/img/candy_bg_right.png" alt="candy_bg_right" draggable="false">
                            <img v-if="isWon66npr" class="sample_phone" :src="$pub('/img/app_mobile.png')" alt="sample_phone" draggable="false">
                            <img v-else class="sample_phone" src="~/assets/img/sample_phone.png" alt="sample_phone" draggable="false">
                            <img v-if="!isWon66npr" class="download_image" :src=getImageSrc alt="download_image" draggable="false">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="isMobile" class="mobile-download-app-page min-h-screen -mb-[55px]">
            <div class="w-full sticky top-0 left-0 z-50 h-[55px] uppercase text-lg flex items-center justify-center mobile-download-header">
                <button @click="onBack" class="header_back_btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                        <path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                    </svg>
                </button>
                {{$t("download")}}
            </div>
            <div class="container">
                <div class="download_logo">
                    <div class="download_logo_img"></div>
                </div>
                <div class="text-2xl uppercase download-text text-center mb-5">{{config.public.TITLE}}</div>

                <div class="download_btn" v-if="config.public.MERCHANT == 'm3' && ['staging'].includes(config.public.ENV)">
                    <img class="download_icon" src="/img/icons/icon_ios.png" alt="icon_android" />
                    <div class="download_btn_content">
                        <div class="text-sm download-text">{{$t("download_for_iphone_version")}}</div>
                        <div class="text-xs download-text">{{$t("compatible_ios", {ver: '12.0'})}}</div>
                    </div>
                </div>

                <a v-if="iosDisplaySetting && (config.public.MERCHANT !== 'm3' && ['staging','production'].includes(config.public.ENV))" :href="`${seoStore.domain}/api/download/${locale}/ios`" target="_blank" class="download_btn">
                    <img class="download_icon" src="/img/icons/icon_ios.png" alt="icon_android" />
                    <div class="download_btn_content">
                        <div class="text-sm download-text">{{$t("download_for_iphone_version")}}</div>
                        <div class="text-xs download-text">{{$t("compatible_ios", {ver: '12.0'})}}</div>
                    </div>
                </a>

                <a v-if="androidDisplaySetting && (config.public.MERCHANT !== 'm3' && ['staging','production'].includes(config.public.ENV))" :href="`${seoStore.domain}/api/download/${locale}/android`" target="_blank" class="download_btn">
                    <img class="download_icon" src="/img/icons/icon_android.png" alt="icon_android" />
                    <div class="download_btn_content">
                        <div class="text-sm download-text">{{$t("download_for_android_version")}}</div>
                        <div class="text-xs download-text">{{$t("compatible_android", {ver: '6.0'})}}</div>
                    </div>
                </a>

                <a v-if="iosDisplaySetting && (config.public.MERCHANT == 'm3' && ['production'].includes(config.public.ENV))" :href="`${seoStore.domain}/api/download/${locale}/ios`" target="_blank" class="download_btn">
                    <img class="download_icon" src="/img/icons/icon_ios.png" alt="icon_android" />
                    <div class="download_btn_content">
                        <div class="text-sm download-text">{{$t("download_for_iphone_version")}}</div>
                        <div class="text-xs download-text">{{$t("compatible_ios", {ver: '12.0'})}}</div>
                    </div>
                </a>

                <a v-if="androidDisplaySetting && (config.public.MERCHANT == 'm3' && ['production'].includes(config.public.ENV))" :href="`${seoStore.domain}/api/download/${locale}/android`" target="_blank" class="download_btn">
                    <img class="download_icon" src="/img/icons/icon_android.png" alt="icon_android" />
                    <div class="download_btn_content">
                        <div class="text-sm download-text">{{$t("download_for_android_version")}}</div>
                        <div class="text-xs download-text">{{$t("compatible_android", {ver: '6.0'})}}</div>
                    </div>
                </a>
            </div>
        </div>
    </div>
</template>

<script setup>
const dashboardStore = useDashboardStore()
const seoStore = useSeoStore()
const { isMobile } = useDevice();
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const { locale, locales } = useI18n();
const router = useRouter();
const localePath = useLocalePath();
const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/'))
    }
    else {
        router.back()
    }
}

const androidDisplaySetting = computed(() => {
    if (seoStore.domain.includes('jaya11bd6.online')) return 'https://jaya11b-public.s3.ap-southeast-1.amazonaws.com/App/BestAviatorGame.apk'
    if (seoStore.domain.includes('jaya11bd7.online')) return 'https://jaya11b-public.s3.ap-southeast-1.amazonaws.com/App/BestAviatorGame.apk'
    if (seoStore.domain.includes('jaya11bd8.online')) return 'https://jaya11b-public.s3.ap-southeast-1.amazonaws.com/App/BestAviatorGame.apk'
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

const isWon66npr = computed(() => {
    if (config.public.MERCHANT == 'won66npr') {
        return true;
    }
    return false;
})

const getImageSrc = computed(() => {
  const merchant = config.public.MERCHANT  
  if (merchant === 'pokiesroad') {
    return $pub('/img/download_image_new.jpg')
  }
  return $pub('/img/download_image.jpg')
})


const getCurrency = computed(() => {
    if (locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency) {
            return findCurrency
        }
        
        return ''
    }
    return ''
})

</script>

<style scoped>
.download_bg {
    background-image: url("~/assets/img/download_bg.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 50px 0px;
}

.download_left {
    width: 380px;
    margin-right: 20px;
    position: relative;
}

.candy_bg_left {
    width: 150%;
    max-width: unset;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.download_left_container {
    width: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 10px;
    padding: 20px 50px;
    text-align: center;
    position: relative;
}

.text_1 {
    font-weight: 700;
    font-size: 18px;
    color: #fff;
}

.text_2 {
    font-weight: 400;
    font-size: 12px;
    color: #fff;
    margin-top: 20px;
}

.line_1 {
    width: 100%;
    height: 1px;
    background-color: #fff;
    margin: 20px 0px;
}

.text_3 {
    font-weight: 400;
    font-size: 12px;
    color: #fff;
    margin-top: 20px;
}
.qr_box {
    padding: 5px;
    background-color: #fff;
}
.text_4 {
    font-weight: 400;
    font-size: 12px;
    color: #fff;
    margin-top: 5px;
}

.download_right {
    width: 600px;
    max-width: calc(100% - 500px);
}

.phone_container {
    width: 100%;
    margin: 0 auto;
    position: relative;
}

.phone_container_aspect_ratio {
    width: 100%;
    padding-top: 100%;
}

.candy_bg_right {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
}

.sample_phone {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.download_image {
    width: 35%;
    top: 8.8%;
    left: 50%;
    transform: translateX(-50%);
    position: absolute;
    border-radius: 20px;
}

.download_logo {
    width: 150px;
    height: 150px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20px auto 0px auto;
    position: relative;
}

.download_icon {
    width: 25px;
    margin-right: 10px;
}

.download_btn_content {
    width: calc(100% - 35px);
}

@media (max-width: 1024px) {
    .download_left {
        width: 100%;
        margin-right: 0px;
    }

    .candy_bg_left {
        width: 100%;
    }

    .download_left_container {
        width: 500px;
        margin: 0 auto;
    }

    .download_right {
        max-width: 500px;
    }
}

@media (max-width: 767px) {
    .download_left_container {
        width: 280px;
        padding: 20px;
    }
}
</style>
