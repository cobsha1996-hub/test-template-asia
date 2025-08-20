<template>
    <div class="h-full">
        <div v-if="isMobile" class="w-full sticky top-0 left-0 z-50 h-[55px] uppercase text-lg flex items-center justify-center mobile-download-header">
            <button @click="onBack" class="header_back_btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                    <path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
            </button>
            {{$t("download")}}
        </div>
        <div class="section_app-download py-8 sm:py-12">
            <div class="container">
                <div class="grid lg:grid-cols-12">
                    <div class="col-span-6 relative hidden lg:block">
                        <div class="app_football_box">
                            <img :src="$pub('/img/football.png')" alt="football">
                        </div>
                        <div class="app_robot_box">
                            <div class="app_robot_box_ratio"></div>
                            <img :src="$pub('/img/robot.png')" alt="robot">
                        </div>
                    </div>
                    <div class="col-span-6">
                        <button type="button" class="bgc-orange rounded-[10px] px-[50px] py-[10px] inline-block text-white text-[14px] font-[700]">{{$t("companyname_app" , {companyname: "XXX"})}}</button>         
                        <div class="bgc-d-grey rounded-[15px] p-5 sm:p-10 mt-7">
                            <div class="sm:flex flex-wrap">
                                <div class="sm:w-2/5">
                                    <h3 class="text-white text-[20px]" v-html="$t('new_companyname_app', {companyname: 'XXX'})"></h3>
                                    <div class="bgc-orange rounded-[10px] grid p-3 place-content-center h-[80px] w-[80px] my-3">
                                        <img :src="$pub('/img/logo-download.png')" alt="Logo">
                                    </div>
                                    <p class="color-grey">{{$t("native_app_enhance_your_experience")}}</p>
                                </div>
                                <div class="sm:w-3/5 pt-8 sm:pt-0">
                                    <div class="flex sm:justify-center">
                                        <div v-if="androidDisplaySetting" class="grid">
                                            <div class="relative inline-block pb-4">
                                                <div class="bg-white p-2 sm:p-3 rounded-[10px]">
                                                    <QRCode id="androidQR" :size="100" :content="`${seoStore.domain}/api/download/${locale}/android`" ref="qrCodeAndroid" />
                                                </div>
                                                <img :src="$pub('/img/icons/android_sm.png')" alt="Andriod Icon" class="absolute w-[25px] right-[-15px] top-[-12px]">
                                            </div>
                                            <a :href="`${seoStore.domain}/api/download/${locale}/android`" target="_blank" class="bgc-orange rounded-[10px] px-[10px] sm:px-[25px] py-[8px] sm:py-[10px] inline-block text-white">{{$t("download")}}</a>
                                        </div>
                                        <div v-if="iosDisplaySetting" class="grid ps-10 sm:ps-12">
                                            <div class="relative inline-block pb-4">
                                                <div class="bg-white p-2 sm:p-3 rounded-[10px]">
                                                    <QRCode id="iosQR" :size="100" :content="`${seoStore.domain}/api/download/${locale}/ios`" ref="qrCodeIOS" />
                                                </div>
                                                <img :src="$pub('/img/icons/ios_sm.png')" alt="IOS Icon" class="absolute w-[25px] right-[-15px] top-[-12px]">
                                            </div>
                                            <a :href="`${seoStore.domain}/api/download/${locale}/ios`" target="_blank" class="bgc-orange rounded-[10px] px-[10px] sm:px-[25px] py-[8px] sm:py-[10px] inline-block text-white">{{$t("download")}}</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="border-t-[1px] border-[#88888833] mt-8 pt-8">
                                <div class="sm:flex items-start">
                                    <img :src="$pub('/img/icons/android_xl.png')" alt="Andriod Image" class="sm:mt-3 w-[75px]">
                                    <div class="sm:ps-8 pt-5 sm:pt-0 max-w-[400px]">
                                        <p class="color-grey mb-3">{{$t("guide_companyname_android", {companyname: "XXX"})}}</p>
                                        <ol class="list-decimal ps-4">
                                            <li class="color-grey" v-html="$t('android_download_desc_1')"></li>
                                            <li class="color-grey" v-html="$t('android_download_desc_2')"></li> 
                                            <li class="color-grey" v-html="$t('android_download_desc_3')"></li>
                                        </ol>
                                    </div>
                                </div>
                                <div class="sm:flex items-start pt-8 sm:pt-12">
                                    <img :src="$pub('/img/icons/ios_xl.png')" alt="IOS Image" class="sm:mt-3 w-[75px]">
                                    <div class="sm:ps-8 pt-5 sm:pt-0 max-w-[400px]">
                                        <p class="color-grey mb-3">{{$t("guide_companyname_ios", {companyname: "XXX"})}}</p>
                                        <ol class="list-decimal ps-4">
                                            <li class="color-grey" v-html="$t('ios_download_desc_1')"></li>
                                            <li class="color-grey" v-html="$t('ios_download_desc_2', {companyname: 'XXX'})"></li> 
                                            <li class="color-grey" v-html="$t('ios_download_desc_3')"></li>
                                            <li class="color-grey" v-html="$t('ios_download_desc_4')"></li>
                                            <li class="color-grey" v-html="$t('ios_download_desc_5')"></li>
                                        </ol>
                                        <p class="color-grey" v-html="$t('ios_download_desc_6', {companyname: 'XXX'})"></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const seoStore = useSeoStore()
const { isMobile } = useDevice();
const config = useRuntimeConfig();
const { locale } = useI18n();
const router = useRouter()
const onBack = () => {
  if (!window.history.state.back) {
      router.replace(localePath('/'))
  }
  else {
      router.back()
  }
}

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
<style scoped>
.app_football_box {
    width: 80px;
    height: 80px;
    position: absolute;
    animation: footballShow 2s ease forwards;
    animation-delay: 2s;
    opacity: 0;
    top: 200px;
    right: 200px;
}

@keyframes footballShow {
    0% {
        opacity: 0;
        top: 200px;
        right: 200px;
    }

    100% {
        opacity: 1;
        transform: translate(-300px, -150px);
    }
}

.app_football_box img {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    animation: footballMove 5s ease infinite;
    animation-delay: 3s;
}

@keyframes footballMove {
    0% {
        transform: translate(-50%, -50%) rotate(0deg);
    }

    50% {
        transform: translate(-60%, -40%) rotate(20deg);
    }

    100% {
        transform: translate(-50%, -50%) rotate(0deg);
    }
}

.app_robot_box {
    width: 130px;
    position: absolute;
    animation: robotShow 2s ease forwards;
    animation-delay: 2s;
    opacity: 0;
    top: 300px;
    right: 200px;
}

.app_robot_box_ratio {
    width: 100%;
    padding-top: calc(100% / 0.72);
}

@keyframes robotShow {
    0% {
        opacity: 0;
        top: 300px;
        right: 200px;
    }

    100% {
        opacity: 1;
        transform: translate(-380px, -100px);
    }
}

.app_robot_box img {
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    animation: robotMove 10s ease infinite;
    animation-delay: 3s;
}

@keyframes robotMove {
    0% {
        transform: translate(-50%, -50%) rotate(0deg);
    }

    50% {
        transform: translate(-80%, -20%) rotate(20deg);
    }

    100% {
        transform: translate(-50%, -50%) rotate(0deg);
    }
}
</style>