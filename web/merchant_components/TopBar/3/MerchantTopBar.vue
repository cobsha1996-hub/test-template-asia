<template>
	<div class="w-full sticky top-0 left-0 z-50 merchant-top-bar">
        <div v-if="mainStore.displayDownloadBar" ref="downloadBarHeight" class="px-4 py-2 bg-content-light z-[100] flex justify-between items-center downloadBar">
            <div class="flex gap-2">
                <div class="bg-content w-[45px] overflow-hidden rounded-md flex items-center justify-center download-img-container">
                    <img v-if="config.public.MERCHANT == 'jw8'" class="w-full" :src="$pub('/img/jw8_thb_logo.png')" alt="download-app" />
                    <img v-else class="w-full" :src="$pub('/img/icons/download-app.png')" alt="download-app" />
                </div>
                <div v-if="['jolibet'].includes(config.public.MERCHANT)" class="jolibet-message pr-[15px]">
                    <div v-if="mainStore.country == 'ph'">
                        <span v-if="mainStore.lang == 'en'">Download Apps Get {{ $fn(getReferralBonus, 2) }} {{ getCurrency }} now!</span>
                        <span v-if="mainStore.lang == 'tl'">Mag-download ng Apps Get {{ $fn(getReferralBonus, 2) }} ngayon!</span>
                    </div>
                </div>
                <div v-else>
                    <div class="font-semibold text-sm leading-5 text-content-base">{{ $t('press_to_download') }}</div>
                    <div class="text-[10px] leading-3 text-content-soft">
                        {{ $t('receive_free_credit_everyday') }}
                    </div>
                </div>
            </div>
                 <div class="mr-4 flex justify-center items-center">
                <a v-if="isAndroid" :href="config.public.DOWNLOAD_URL_ANDROID[locale.split('-')[1]]" class="btn btn-install">{{ $t('install') }}</a>
                <a v-else-if="!isMobile && ['jolibet'].includes(config.public.MERCHANT)" :href="config.public.DOWNLOAD_URL_ANDROID[locale.split('-')[1]]" class="btn-install !text-xs">{{ $t('install') }}</a>
                <div v-if="isIos">
                    <button v-if="!([1].includes(config.public?.TMPL_TYPE) || ['siam369','jolibet'].includes(config.public.MERCHANT)) && iosDisplaySetting" @click="mainStore.iosModal = true" class="btn btn-install !text-xs">{{ $t('install') }}</button>
                    <button v-else @click="mainStore.iosModal = true" class="btn btn-install !text-xs">{{ $t('install') }}</button>
                </div>
            </div>
            <div class="close-download btn-size-32">
                <button @click="closeDownloadBarHandler" class="">
                    <svg class="w-4 h-4" height="1em" viewBox="0 0 320 512" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z" fill="currentColor"></path></svg>
                </button>
            </div>
        </div>
        <div v-if="showApkBanner && dashboardStore.ready && config.public.MERCHANT == 'nex8v2'" class="redeemBanner" ref="redeemBannerHeight">
            <span>{{ config.public.MERCHANT == 'nex8v2' ? $t('download_apk_banner_2') : $t('download_apk_banner') }}</span>
            <button @click="ClickApkBanner()">{{ $t('download') }}</button>
            <div @click="hideApkBanner()" class="closeRedeem">
                <svg height="1em" viewBox="0 0 320 512" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z" fill="currentColor"></path></svg>
            </div>
        </div>
        <div v-else-if="mainStore.showRedeemBanner && dashboardStore.ready && dashboardStore.data?.referral_bonus && dashboardStore.data.referral_bonus !== '0.00' && dashboardStore.data.referral_bonus !== null && dashboardStore.data.referral_bonus !== '' && dashboardStore.data.referral_bonus !== undefined && !([1].includes(config.public?.TMPL_TYPE) || ['jw8','wic11','jolibet','siam369','siam345'].includes(config.public.MERCHANT))" class="redeemBanner" ref="redeemBannerHeight">
            <template v-if="mainStore.country == 'th'">
                <span v-if="mainStore.lang == 'en'">Just invite 1 friend, get {{ $fn(dashboardStore.data.referral_bonus,0) }}{{ dashboardStore.data.currency }} instantly!</span>
                <span v-if="mainStore.lang == 'th'">ชวนเพื่อน 1 คน รับ {{ $fn(dashboardStore.data.referral_bonus,0) }} บาท ทันที!</span>
            </template>
            <template v-else>
                <span>{{ $t('refer_a_friend_and_earn_rewards', {amount: $fn(dashboardStore.data.referral_bonus,2) + " " + dashboardStore.data.currency}) }} 💥 </span>
            </template>
            <button @click="ClickRedeem()">{{ $t('redeem') }}</button>
            <div @click="hideRedeem()" class="closeRedeem">
                <svg height="1em" viewBox="0 0 320 512" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z" fill="currentColor"></path></svg>
            </div>
        </div>
        <div ref="topbar" class="w-full flex items-center justify-between h-[50px] lg:h-[90px] bg-[var(--header-bg)] px-3 md:px-5 header-border" :class="{ 'back-ground': ['siam66', 'dbo88','aw8'].includes(config.public.MERCHANT) || (config.public.MERCHANT === 'aw8' && dashboardStore.data?.currency === 'VND'  && !isMobile)} ">
            <img
            v-if="(['siam66', 'dbo88'].includes(config.public.MERCHANT))"
            class="video-background"
            :src="$pub(backgroundImage)"
            />

            <div class="flex items-center relative">
                <NuxtLink :to="localePath('/')" class="header_logo mr-1 relative">
                    <div class="header_logo_img"></div>
                </NuxtLink>
                <template v-if="checkMer">
                    <div v-if="contactStore.community && contactStore.community.community_tele_url && contactStore.community.community_whatsapp_url">
                        <button type="button" class="btn_dbo_communication_icon" @click="mainStore.communityModal = true">
                            <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/communication.svg`" alt="telegram" />
                        </button>
                    </div>

                    <div v-if="config.public.MERCHANT != 'uubuzz'">
                        <NuxtLink v-if="isMobile" :to="localePath('/promotions')" class="promotion_box_btn rounded-[5px] flex items-center justify-center ml-1 promo animate-promoBtn">
                            <svg class="promotion_box_btn_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </NuxtLink>
                        <NuxtLink v-else :to="localePath('/promotions')" class="promotion_box_btn rounded-[5px] flex md:hidden items-center justify-center ml-1 promo animate-promoBtn">
                            <svg class="promotion_box_btn_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </NuxtLink>
                    </div>
                </template>
                <template v-if="checkSocial">
                    <div v-if="contactStore.community && Object.keys(contactStore.community).length > 1">
                        <button type="button" class="btn_communication_icon" @click="mainStore.communityModal = true">
                            <img class="w-full img" :src="`${config.public.STATIC_ROOT}img/icons/communication.svg`" alt="telegram" />
                        </button>
                        <div class="community_box_mobile">
                            <a v-if="contactStore.community && contactStore.community.community_line_url" :href="`${contactStore.community.community_line_url}`" target="_blank" class="btn_whatsapp_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/line.svg`" alt="line" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_whatsapp_url" :href="`${contactStore.community.community_whatsapp_url}`" target="_blank" class="btn_whatsapp_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/whatsapp.svg`" alt="whatsapp" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_tele_url" :href="`${contactStore.community.community_tele_url}`" target="_blank" class="btn_telegram_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/telegram.svg`" alt="telegram" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_fb_url" :href="`${contactStore.community.community_fb_url}`" target="_blank" class="btn_whatsapp_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/fb.svg`" alt="facebook" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_messenger_url" :href="`${contactStore.community.community_messenger_url}`" target="_blank" class="btn_whatsapp_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/messenger.svg`" alt="messenger" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_instagram_url" :href="`${contactStore.community.community_instagram_url}`" target="_blank" class="btn_whatsapp_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/instagram.svg`" alt="instagram" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_wechat_url" :href="`${contactStore.community.community_wechat_url}`" target="_blank" class="btn_whatsapp_icon">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/wechat.svg`" alt="wechat" />
                            </a>
                        </div>
                    </div>
                    <div v-else class="flex gap-1">
                        <template v-if="![1].includes(config.public?.TMPL_TYPE)">
                            <a v-if="contactStore.community && contactStore.community.community_line_url" :href="`${contactStore.community.community_line_url}`" target="_blank" class="btn_whatsapp_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/line.svg`" alt="line" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_whatsapp_url" :href="`${contactStore.community.community_whatsapp_url}`" target="_blank" class="btn_whatsapp_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/whatsapp.svg`" alt="whatsapp" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_tele_url" :href="`${contactStore.community.community_tele_url}`" target="_blank" class="btn_telegram_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/telegram.svg`" alt="telegram" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_fb_url" :href="`${contactStore.community.community_fb_url}`" target="_blank" class="btn_whatsapp_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/fb.svg`" alt="facebook" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_messenger_url" :href="`${contactStore.community.community_messenger_url}`" target="_blank" class="btn_whatsapp_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/messenger.svg`" alt="messenger" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_instagram_url" :href="`${contactStore.community.community_instagram_url}`" target="_blank" class="btn_whatsapp_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/instagram.svg`" alt="instagram" />
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_wechat_url" :href="`${contactStore.community.community_wechat_url}`" target="_blank" class="btn_whatsapp_icon block md:hidden">
                                <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/wechat.svg`" alt="wechat" />
                            </a>
                        </template>
                        <template v-else>
                            <a v-if="contactStore.community && contactStore.community.community_line_url" :href="`${contactStore.community.community_line_url}`" target="_blank" class="line_box_btn rounded-[5px] flex items-center justify-center md:hidden">
                                <i class="icon-line line_box_btn_icon"></i>
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_whatsapp_url" :href="`${contactStore.community.community_whatsapp_url}`" target="_blank" class="whatsapp_box_btn rounded-[5px] flex items-center justify-center md:hidden">
                                <i class="icon-whatsapp whatsapp_box_btn_icon"></i>
                            </a>
                            <a v-if="contactStore.community && contactStore.community.community_tele_url" :href="`${contactStore.community.community_tele_url}`" target="_blank" class="telegram_box_btn rounded-[5px] flex items-center justify-center md:hidden promo animate-promoBtn">
                                <i class="icon-telegram telegram_box_btn_icon"></i>
                            </a>
                        </template>
                    </div>
                    <template v-if="['ew8'].includes(config.public.MERCHANT)">
                        <NuxtLink v-if="isMobile" :to="localePath('/promo-center')" class="promotion_box_btn rounded-[5px] flex items-center justify-center ml-1 promo animate-promoBtn">
                            <svg class="promotion_box_btn_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </NuxtLink>
                    </template>
                    <template v-else-if="[1].includes(config.public?.TMPL_TYPE)">
                        <NuxtLink v-if="isMobile" :to="localePath('/promotions')" class="promotion_box_btn rounded-[5px] flex items-center justify-center ml-1 promo animate-promoBtn">
                            <Icon class="icon-promotion promotion_box_btn_icon"></Icon>
                        </NuxtLink>
                    </template>
                    <template v-else>
                        <NuxtLink v-if="isMobile" :to="localePath('/promotions')" class="promotion_box_btn rounded-[5px] flex items-center justify-center ml-1 promo animate-promoBtn">
                            <svg class="promotion_box_btn_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                            </svg>
                        </NuxtLink>
                    </template>
                </template>
            </div>
            <div class="flex items-center gap-2 header-details relative">
                <NuxtLink v-if="route.meta.page == 'blog-id'" :to="localePath('/blog')" class="blog-back-btn flex items-center gap-2 rounded py-2 px-3 h-[28px] uppercase">
                    <svg class="blog-back-btn-icon" xmlns="http://www.w3.org/2000/svg" height="100%" viewBox="0 0 31.507 24.75">
                        <path d="M31.507,24.75h-.2a.316.316,0,0,1-.176-.054.3.3,0,0,1-.067-.062.28.28,0,0,1-.045-.081c-.039-.1-.094-.237-.171-.408s-.173-.376-.294-.613-.266-.5-.438-.8-.372-.62-.6-.97a16.333,16.333,0,0,0-1.319-1.728,18.958,18.958,0,0,0-1.618-1.645,17.085,17.085,0,0,0-1.811-1.426,12.383,12.383,0,0,0-1.9-1.072c-.485-.218-.961-.421-1.449-.606a15.464,15.464,0,0,0-1.529-.492,15.258,15.258,0,0,0-1.747-.351,20.42,20.42,0,0,0-2.1-.183.286.286,0,0,0-.114.018.28.28,0,0,0-.181.263v5.738a.278.278,0,0,1-.042.149.291.291,0,0,1-.248.135.271.271,0,0,1-.145-.045l-15.18-10a.282.282,0,0,1,0-.471l15.188-10A.283.283,0,0,1,15.462,0,.275.275,0,0,1,15.6.034a.28.28,0,0,1,.105.1.294.294,0,0,1,.041.153V6.1a.285.285,0,0,0,.021.108.279.279,0,0,0,.142.148.282.282,0,0,0,.1.025,24.245,24.245,0,0,1,3.521.43,17.342,17.342,0,0,1,3.049.9,14.436,14.436,0,0,1,2.637,1.386,14.651,14.651,0,0,1,2.283,1.889,13.262,13.262,0,0,1,2.433,3.377,14.193,14.193,0,0,1,1.172,3.31,16.553,16.553,0,0,1,.368,2.756c.039.772.021,1.371.021,1.716,0,.181,0,.383,0,.6s0,.439,0,.668,0,.461,0,.688S31.507,24.542,31.507,24.75Z" fill="currentColor"/>
                    </svg>
                    <span class="blog-back-btn-text text-xs truncate hidden md:block">{{ $t('back_to_blog_page') }}</span>
                </NuxtLink>
                <a v-if="contactStore.community && contactStore.community.community_line_url" :href="`${contactStore.community.community_line_url}`" target="_blank" class="btn_whatsapp_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/line.svg`" alt="line" />
                </a>
                <a v-if="contactStore.community && contactStore.community.community_whatsapp_url" :href="`${contactStore.community.community_whatsapp_url}`" target="_blank" class="btn_whatsapp_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/whatsapp.svg`" alt="whatsapp" />
                </a>
                <a v-if="contactStore.community && contactStore.community.community_tele_url" :href="`${contactStore.community.community_tele_url}`" target="_blank" class="btn_telegram_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/telegram.svg`" alt="telegram" />
                </a>
                <a v-if="contactStore.community && contactStore.community.community_fb_url" :href="`${contactStore.community.community_fb_url}`" target="_blank" class="btn_whatsapp_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/fb.svg`" alt="facebook" />
                </a>
                <a v-if="contactStore.community && contactStore.community.community_messenger_url" :href="`${contactStore.community.community_messenger_url}`" target="_blank" class="btn_whatsapp_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/messenger.svg`" alt="messenger" />
                </a>
                <a v-if="contactStore.community && contactStore.community.community_instagram_url" :href="`${contactStore.community.community_instagram_url}`" target="_blank" class="btn_whatsapp_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/instagram.svg`" alt="instagram" />
                </a>
                <a v-if="contactStore.community && contactStore.community.community_wechat_url" :href="`${contactStore.community.community_wechat_url}`" target="_blank" class="btn_whatsapp_icon hidden md:block">
                    <img class="w-full" :src="`${config.public.STATIC_ROOT}img/icons/wechat.svg`" alt="wechat" />
                </a>
                <div v-if="contactStore.community && Object.keys(contactStore.community).length > 1" class="telegram_line"></div>
                <div v-if="!userStore.loggedIn" class="flex relative items-center">
                    <div v-if="authButtonPosition" class="hidden lg:block">
                        <div class="flex relative items-center">
                            <div class="flex items-center gap-2 mr-2">
                                <div>
                                    <button v-if="!loggingIn" @click="mainStore.loginModal = true" :id="isAutomationPage ? 'pgt_login_btn_2' : null" type="button" class="topbar_btn_1 hidden md:block">{{$t("login")}}</button>
                                    <Spinner v-else />
                                </div> 
                                <button v-if="showSignUpBtn" @click="mainStore.regModal = true" type="button" v-track="'reg_btn_5'" class="topbar_btn_2 bt-pulse-shake">{{ config.public.MERCHANT == 'nex8v2' ? $t("sign_up_3") : $t("sign_up")}}</button>
                            </div>
                        </div>
                    </div>
                    <div v-else class="hidden lg:block">
                        <DForm @submit="login" novalidate>
                            <div class="flex relative items-center">
                                <div class="flex items-center gap-2 mr-2">
                                    <template v-if="config.public.MERCHANT !== 'dee99'">
                                        <button v-if="showSignUpBtn" @click="mainStore.regModal = true" type="button" v-track="'reg_btn_5'" class="topbar_btn_2 bt-pulse-shake">{{ config.public.MERCHANT == 'nex8v2' ? $t("sign_up_3") : $t("sign_up")}}</button>
                                    </template>
                                    <div>
                                        <button v-if="!loggingIn" @click="mainStore.loginModal = true" :id="isAutomationPage ? 'pgt_login_btn_2' : null" type="button" class="topbar_btn_1 hidden md:block">{{$t("login")}}</button>
                                        <Spinner v-else />
                                    </div> 
                                </div>
                            </div>
                        </DForm>
                    </div>
                    <div v-if="['nex8v2'].includes(config.public.MERCHANT)" class="flex lg:hidden items-center gap-2 mr-2">
                        <button v-if="showSignUpBtn" @click="mainStore.regModal = true" type="button" v-track="'reg_btn_5'" class="flex gap-1 items-center">
                            <div class="w-[25px] h-[25px] md:w-[35px] md:h-[35px]">
                                <img class="w-full rounded-full" :src="$pub('/img/icons/register_homepage.png')"/>
                            </div>
                            <span class="text-xs md:text-sm">{{$t("register")}}</span>
                        </button>
                        <button v-if="showLoginUpBtn" @click="mainStore.loginModal = true" type="button" :id="isAutomationPage ? 'pgt_login_btn_3' : null" class="flex gap-1 items-center">
                            <div class="w-[25px] h-[25px] md:w-[35px] md:h-[35px]">
                                <img class="w-full rounded-full" :src="$pub('/img/icons/login_homepage.png')"/>
                            </div>
                            <span class="text-xs md:text-sm">{{$t("login")}}</span>
                        </button>
                    </div>
                    <template v-else>
                        <div v-if="authButtonPosition" class="flex lg:hidden items-center gap-2 mr-2">
                            <button v-if="showLoginUpBtn" @click="mainStore.loginModal = true" type="button" :id="isAutomationPage ? 'pgt_login_btn_3' : null" class="topbar_btn_1">{{ [1].includes(config.public?.TMPL_TYPE) ? $t("login_2") : $t("login") }}</button>
                            <button v-if="!isMobile && showSignUpBtn" @click="mainStore.regModal = true" type="button" v-track="'reg_btn_5'" class="topbar_btn_2 bt-pulse-shake">{{ [1].includes(config.public?.TMPL_TYPE) ? $t("sign_up_2") : config.public.MERCHANT == 'nex8v2' ? $t("sign_up_3") : $t("sign_up") }}</button>
                            <button v-else-if="showSignUpBtn" type="button" @click="mainStore.regModal = true" class="relative">
                                <div class="relative overflow-hidden rounded-md">
                                    <span class="signup-button-shiny absolute opacity-90 w-[190px] pointer-events-none h-full"></span>
                                    <div class="topbar_btn_2 flex items-center button-shiny">{{ [1].includes(config.public?.TMPL_TYPE) ? $t("sign_up_2") : config.public.MERCHANT == 'nex8v2' ? $t("sign_up_3") : $t("sign_up") }}</div>
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" class="signup-button-sparkle absolute -right-1.5 -top-1.5"><path fill="#fff" fill-opacity="0.8" d="m4 8 3.66-.34L8 4l.34 3.66L12 8l-3.66.34L8 12l-.34-3.66z"></path></svg>
                            </button>
                        </div>
                        <div v-else class="flex lg:hidden items-center gap-2 mr-2">
                            <template v-if="config.public.MERCHANT !== 'dee99'">
                                <button v-if="showSignUpBtn" @click="mainStore.regModal = true; mainStore.requestCookiePermission();" type="button" v-track="'reg_btn_5'" class="topbar_btn_2 bt-pulse-shake">{{ [1].includes(config.public?.TMPL_TYPE) ? $t("sign_up_2") : config.public.MERCHANT == 'nex8v2' ? $t("sign_up_3") : $t("sign_up") }}</button>
                            </template>
                            <button v-if="showLoginUpBtn" @click="mainStore.loginModal = true; mainStore.requestCookiePermission();" type="button" :id="isAutomationPage ? 'pgt_login_btn_3' : null" class="topbar_btn_1">{{ [1].includes(config.public?.TMPL_TYPE) ? $t("login_2") : $t("login") }}</button>
                        </div>
                    </template>
                    
                    <div class="hidden md:block">
                        <LanguageDropdown v-if="!['aw8','papua','jw8','wic11','siam345','siam369'].includes(config.public.MERCHANT) && ![1].includes(config.public?.TMPL_TYPE)"></LanguageDropdown>
                    </div>
                    <NuxtLink v-if="!['aw8','papua','jw8','wic11','siam345','siam369'].includes(config.public.MERCHANT) && ![1].includes(config.public?.TMPL_TYPE)" :to="localePath('/language')" class="block md:hidden w-[25px] h-[25px] md:w-[35px] md:h-[35px]">
                        <img v-if="config.public.MERCHANT == 'goldbet888' && selectedCountryCode.countryCode == 'kh'" class="w-full rounded-full" :src="$pub('/img/icons/usdt.png')" :alt="selectedCountryCode.countryCode" />
                        <img v-else class="w-full rounded-full" :src="`${config.public.COMMON_BUCKET}flags/${selectedCountryCode.countryCode}.png`" :alt="selectedCountryCode.countryCode" />
                    </NuxtLink>
                    <button v-else @click="mainStore.languageModal = true" type="button" class="w-[25px] h-[25px] md:w-[35px] md:h-[35px]">
                        <img class="w-full rounded-full" :src="`${config.public.COMMON_BUCKET}flags/${selectedCountryCode.countryCode}.png`" :alt="selectedCountryCode.countryCode" />
                    </button>
                </div>
                <div v-else class="flex items-center">
                    <NuxtLink v-if="!isMobile && userStore.data.username" :to="localePath('/profile')" class="text-[var(--header-text-color)] mr-[10px] hidden md:block">
                        <div class="flex items-center gap-2">
                            <div v-html="$t('hi_user', {username: `<span class='header-user-name'>${userStore.data.username}</span>`})"></div> 
                            <svg class="topbar_arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11.988 6.981">
                                <path id="Path_94714" data-name="Path 94714" d="M-1400.884,751.465a1,1,0,0,1-.707-.293,1,1,0,0,1,0-1.414l4.981-4.981a1,1,0,0,1,1.412,0l5.008,4.981a1,1,0,0,1,0,1.414,1,1,0,0,1-1.414,0l-4.3-4.277-4.275,4.275A1,1,0,0,1-1400.884,751.465Z" transform="translate(-1389.896 751.465) rotate(180)" fill="currentColor"/>
                            </svg>
                        </div>
                    </NuxtLink>
                    <div v-if="!isMobile" class="text-[var(--header-text-color)] mr-[10px] hidden md:block">{{$t('credit')}}:&nbsp;{{userStore.data.currency}}&nbsp;{{$fn(processedBal, 2)}}</div>
                    <button @click="refreshBal" v-if="!isMobile" type="button" class="hidden md:block" :class="{rotating: refreshing}">
                        <div :key="spiningKey" class="icon_restore" :class="spining ? 'spin': ''">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-wallet-restore text-sm"></Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                                <g id="Group_41272" data-name="Group 41272" transform="translate(3034 14600)">
                                    <rect id="Rectangle_54447" data-name="Rectangle 54447" transform="translate(-3034 -14600)" fill="none"/>
                                    <g id="refresh_-_icon" data-name="refresh - icon" transform="translate(-3029 -14595)">
                                    <g id="Group_619" data-name="Group 619">
                                        <path id="Path_3410" data-name="Path 3410" d="M249.568,22.579l2.025-.253a1.669,1.669,0,0,0,1.445-1.854,1.643,1.643,0,0,0-1.853-1.446l-6.09.76a1.666,1.666,0,0,0-1.445,1.846l.751,6.175a1.658,1.658,0,1,0,3.29-.408l-.278-2.3a16.617,16.617,0,0,1-9.87,29.953,1.66,1.66,0,1,0,0,3.316,19.93,19.93,0,0,0,12.025-35.793Z" transform="translate(-217.446 -18.372)" fill="#403c79"/>
                                        <path id="Path_3411" data-name="Path 3411" d="M24.04,41.666a1.658,1.658,0,1,0-3.29.408l.278,2.3A16.617,16.617,0,0,1,30.9,14.416a1.66,1.66,0,1,0,0-3.316A19.934,19.934,0,0,0,18.88,46.9l-2.025.253a1.669,1.669,0,0,0-1.445,1.854,1.643,1.643,0,0,0,1.853,1.446l6.09-.76A1.666,1.666,0,0,0,24.8,47.849Z" transform="translate(-11.003 -11.1)" fill="#403c79"/>
                                    </g>
                                    </g>
                                </g>
                            </svg>
                        </div>
                    </button>
                    <div v-if="!isMobile" class="w-[1px] h-5 topbar_divider_line_color ml-[10px] mr-[10px] hidden md:block"></div>
                    <NuxtLink :to="localePath('/withdrawal')" v-if="!isMobile" class="mr-[10px] header-withdraw-link hidden md:block">{{$t("withdrawal")}}</NuxtLink>

                    <div class="deposit_topbar">
                        <button type="button" @click="goDeposit" class="topbar_btn_2 mx-2 md:mx-[10px] flex items-center justify-center deposit_display_big" v-track="'deposit_btn_12'">{{ $t('deposit') }}</button>
                        <button type="button" @click="goDeposit" class="mr-3 deposit_display_small rounded-md topbar_deposit_icon_btn" v-track="'deposit_btn_13'">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 16.171">
                                <g id="Group_41068" data-name="Group 41068" transform="translate(-3 -5.49)">
                                    <path id="Path_94624" data-name="Path 94624" d="M27.073,13.2V17.17a.73.73,0,0,1-.731.731H23.119a2.467,2.467,0,0,1-2.469-2.469v-.492a2.467,2.467,0,0,1,2.469-2.469h3.223a.73.73,0,0,1,.731.731Z" transform="translate(-4.073 -1.611)" fill="#fff"/>
                                    <path id="Path_94625" data-name="Path 94625" d="M19.046,9.705h3.015V8.252A2.766,2.766,0,0,0,19.292,5.49H5.769A2.766,2.766,0,0,0,3,8.252v6.905a4.609,4.609,0,1,1,6.505,6.5h9.787A2.766,2.766,0,0,0,22.062,18.9V17.444H19.046a3.627,3.627,0,0,1-3.623-3.623v-.492A3.627,3.627,0,0,1,19.046,9.705Z" fill="#fff"/>
                                    <path id="Path_94626" data-name="Path 94626" d="M6.462,17.512a3.462,3.462,0,1,0,3.462,3.462A3.462,3.462,0,0,0,6.462,17.512Zm1.185,4.154H7.155v.492a.692.692,0,1,1-1.385,0v-.492H5.278a.692.692,0,0,1,0-1.385H5.77v-.493a.692.692,0,0,1,1.385,0v.493h.492a.692.692,0,0,1,0,1.385Z" transform="translate(0 -2.774)" fill="#fff"/>
                                </g>
                            </svg>
                        </button>
                    </div>
                    <button class="hidden md:block topbar_btn_1 mr-2 md:mr-[10px]" @click="logout">{{ $t('logout') }}</button>

                    <button class="credit_topbar_1"  @click="refreshBal">
                        <div class="flex items-center md:hidden text-xs gap-1 mr-3">
                            <div class="processed-bal text-xs">{{$fn(processedBal, 2)}}</div>
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-wallet-restore icon_restore" :key="spiningKey2" :class="spining ? 'spin': ''"></Icon>
                            <svg v-else class="flex-shrink-0 !w-4 icon_restore !bg-transparent" :key="spiningKey" :class="spining ? 'spin': ''" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                                <g transform="translate(3034 14600)">
                                    <rect transform="translate(-3034 -14600)" fill="none"/>
                                    <g transform="translate(-3029 -14595)">
                                        <g>
                                            <path d="M249.568,22.579l2.025-.253a1.669,1.669,0,0,0,1.445-1.854,1.643,1.643,0,0,0-1.853-1.446l-6.09.76a1.666,1.666,0,0,0-1.445,1.846l.751,6.175a1.658,1.658,0,1,0,3.29-.408l-.278-2.3a16.617,16.617,0,0,1-9.87,29.953,1.66,1.66,0,1,0,0,3.316,19.93,19.93,0,0,0,12.025-35.793Z" transform="translate(-217.446 -18.372)" fill="currentColor"/>
                                            <path d="M24.04,41.666a1.658,1.658,0,1,0-3.29.408l.278,2.3A16.617,16.617,0,0,1,30.9,14.416a1.66,1.66,0,1,0,0-3.316A19.934,19.934,0,0,0,18.88,46.9l-2.025.253a1.669,1.669,0,0,0-1.445,1.854,1.643,1.643,0,0,0,1.853,1.446l6.09-.76A1.666,1.666,0,0,0,24.8,47.849Z" transform="translate(-11.003 -11.1)" fill="currentColor"/>
                                        </g>
                                    </g>
                                </g>
                            </svg>
                        </div>
                    </button>
                    <div class="credit_topbar_2">
                        <div class="flex md:hidden items-center border rounded-md px-2 py-1 mr-2">
                            <img class="w-4 mr-2" alt="icon_credit" :src="$pub('/img/icons/icon_credit.png')" />
                            <div class="text-xs">{{$fn(processedBal, 2)}}</div>                     
                        </div>
                    </div>

                    <NuxtLink :to="localePath('/notifications')" class="block md:hidden w-5 h-5 mr-1">
                        <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-inbox -mt-[2px]"></Icon>
                        <svg v-else xmlns="http://www.w3.org/2000/svg" class="icon_inbox -mt-[2px]" viewBox="0 0 29 29">
                            <g transform="translate(-335 -11)">
                                <path d="M24.5,2H4.5A2.5,2.5,0,0,0,2,4.5V27l5-5H24.5A2.5,2.5,0,0,0,27,19.5V4.5A2.5,2.5,0,0,0,24.5,2Zm0,8.9-8.323,4.161a3.772,3.772,0,0,1-3.353,0L4.5,10.9V8.1l9.441,4.721a1.262,1.262,0,0,0,1.119,0L24.5,8.1v2.8Z" transform="translate(333 13)"/>
                                <circle v-if="hasNoti" cx="4" cy="4" r="4" transform="translate(356 11)" />
                            </g>
                        </svg>
                    </NuxtLink>

                    <div class="hidden md:block">
                        <LanguageDropdown v-if="!['aw8','papua','jw8','wic11'].includes(config.public.MERCHANT) && ![1].includes(config.public?.TMPL_TYPE)"></LanguageDropdown>
                        <button v-else @click="mainStore.languageModal = true" type="button" class="w-[25px] h-[25px] md:w-[35px] md:h-[35px]">
                            <img class="w-full rounded-full" :src="`${config.public.COMMON_BUCKET}flags/${selectedCountryCode.countryCode}.png`" :alt="selectedCountryCode.countryCode" />
                        </button>
                    </div>
                </div>
            </div>
		</div>
        <MerchantTopBarBottom v-if="!isMobile && !isAutomationPage" class="flex" />
	</div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $getCurrency, $toast, $fn, $trackEvent } = useNuxtApp()
const { isMobile, isAndroid, isIos } = useDevice()
const dashboardStore = useDashboardStore()
const route = useRoute()
const router = useRouter()
const showApkBanner = ref(true);
const currency = $getCurrency()
const seoStore = useSeoStore()
const { t } = useI18n()

// FPT - 1284
const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})


const loginPH = computed(() => {
    if (config.public.AUTH_MOBILE_CHECK) {
        return t('enter_username_or_mobile')
    }
    else if (config.public.MERCHANT == 'speedau2'){
        return t('login_id')
    }
    return t('enter_username')
})

const checkMer = computed(()=>{
    if(['dbo88', 'uubuzz'].includes(config.public.MERCHANT)){
        return true
    }
    return false
})
const checkSocial = computed(()=>{
    if( (!['dbo88', 'uubuzz'].includes(config.public.MERCHANT))){
        return true
    }
    return false
})
const hasNoti = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.notification && dashboardStore.data.notification > 0) {
        return true
    }
    return false
})

const mainSwitch = computed(()=>{
    if(dashboardStore.ready && dashboardStore.data){
        return dashboardStore.data?.access_settings?.main_switches
    }
    else{
        return 0
    }
})
const remember = ref(false);
const previewPassword = ref(false);

const mainStore = useMainStore()
const userStore = useUserStore()
const localePath = useLocalePath()
const logout = () => {
    if (isAutomationPage.value) {
        userStore.logout(`${route.path}?automation=1920`)
    } else {
        userStore.logout(localePath('/'))
        mainStore.isAutomation = false
    }
}

//get user balance
const {canStart, startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRefresh'})
const refreshing = ref(false)
const spining = ref(false);
const spiningKey = ref(1);
const spiningKey2 = ref(1);
const showCommunityModal = ref(false)
const refreshBal = async () => {
    const started = startTimer()
    if (!spining.value) {
        spining.value = true;
    }
    refreshing.value = true
    if (started) {
        const res = await userStore.getBal()
        if(!res.status) {
            $toast(res.status, res.msg)
        }
    }
    refreshing.value = false
    if (spining.value) {
        setTimeout(() => {
            spiningKey.value++;
            spiningKey2.value++;
            spining.value = false;
        }, 1000);
    }
}

const username = ref('')
watch(username, (newValue) => {
    if (/\s/g.test(newValue)) {
        username.value = username.value.replace(/\s/g, '')
    }
})

const password = ref('')
const loggingIn = ref(false)
const login = async (e) => {
    if (!e.isValid || loggingIn.value) {
        if (username.value) {
            usernameError.value = false;
        } else {
            usernameError.value = true;
        }

        if (password.value) {
            passwordError.value = false;
        } else {
            passwordError.value = true;
        }
        
        return
    }
    loggingIn.value = true
    
    let param = {
        username: username.value,
        password: password.value
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        param.mobile_check = 1
    }
    else {
        param.mobile_check = 0
    }

    const res = await userStore.login(param)
    loggingIn.value = false
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }

    if (remember.value) {
        password.value = "";
        window.localStorage.setItem("username", username.value);
    } else {
        username.value = "";
        password.value = "";
        window.localStorage.removeItem("username")
    }
}
//get balance
const processedBal = computed(() => {
    if(userStore.wallet) {
        return userStore.wallet.balance
    }
})

// language
const { locale, locales } = useI18n()
const selectedCountryCode = computed(() => {
    const selectedLang = locales.value.find(l => l.code == locale.value)
    if (selectedLang) {
        return selectedLang
    }
    return locales.value[0]
})

onMounted(() => {
    var redeemFlag = window.localStorage.getItem('hideRedeem');
    if (redeemFlag == null) {
        mainStore.showRedeemBanner = true;
    }else{
        mainStore.showRedeemBanner = false
    }
    var getRememberedUsername = window.localStorage.getItem('username');
    if (getRememberedUsername) {
        username.value = getRememberedUsername;
    }
});


const ClickRedeem = () => {
    if (userStore.loggedIn) {
        navigateTo(localePath(`/referral-user`))
    } else {
        mainStore.loginModal = true
    }
}

const ClickApkBanner = () => {
    window.open('https://www.nex8.com/api/download/en-mm/android', '_blank');
}

const hideRedeem = () => {
    window.localStorage.setItem('hideRedeem', false)
    mainStore.showRedeemBanner = false;
    mainStore.redeemBannerHeight = 0;
}

const hideApkBanner = () => {
    showApkBanner.value = false;
}

const usernameError = ref(false);
watch(() => username.value, () => {
    if (username.value == "") {
        usernameError.value = true;
    } else {
        usernameError.value = false;
    }
})

const passwordError = ref(false);
watch(() => password.value, () => {
    if (password.value == "") {
        passwordError.value = true;
    } else {
        passwordError.value = false;
    }
})
const contactStore = useContactStore()

// top-bar hidden
const showSignUpBtn = computed(() => {
    if (!config.public?.REGISTER_PAGE) return true
    return !route?.path?.includes('/register');
});

const showLoginUpBtn = computed(() => {
    if (!config.public?.LOGIN_PAGE) return true
    return !route?.path?.includes('/login');
})

const redeemBannerHeight = ref();
watch(() => redeemBannerHeight.value, () => {
    if (redeemBannerHeight.value) {
        mainStore.redeemBannerHeight = redeemBannerHeight.value.clientHeight;
    } else {
        mainStore.redeemBannerHeight = 0;
    }
}, {
    immediate: false
})

const downloadBarHeight = ref();
const getDownloadBar = computed(() => {
    if (downloadBarHeight.value) {
        return true;
    }
    return false;
})

watch(() => getDownloadBar.value, (isTrue) => {
    if (isTrue) {
        observerDownloadBar();
    }
})

const divHeightDownloadBar = ref(0);
let resizeObserverDownloadBar = null;
const observerDownloadBar = (e) => {
    if (downloadBarHeight.value) {
        divHeightDownloadBar.value = divHeightDownloadBar.value.clientHeight;

        resizeObserverDownloadBar = new ResizeObserver((el) => {
            divHeightDownloadBar.value = el[0].target.clientHeight;
        });

        resizeObserverDownloadBar.observe(downloadBarHeight.value);
    }
}

onBeforeUnmount(() => {
    if (resizeObserverDownloadBar) {
        resizeObserverDownloadBar.disconnect();
    }
});

watch(divHeightDownloadBar, (newHeight) => {
    mainStore.downloadBarHeight = newHeight;
});

const topbar = ref();
const getTopBar = computed(() => {
    if (topbar.value) {
        return true;
    }
    return false;
})

watch(() => getTopBar.value, (isTrue) => {
    if (isTrue) {
        mainStore.topBarHeight = topbar.value.clientHeight;
    }
})

const goDeposit = () => {
    $trackEvent('deposit_click')
    if (dashboardStore.data && dashboardStore.data.bank_required && dashboardStore.data.bank_required == "1") {
        mainStore.addBankModal = true;
    } else {
        router.push({ path: localePath('/deposit') })
    }
}

const backgroundImage = computed(() => {
  const merchant = config.public.MERCHANT;
  
  const images = ['production'].includes(config.public.ENV) ? {
    dbo88: {
      mobile: '/img/dbo88-mobile-bg.gif',
      desktop: '/img/dbo88-desktop-bg.gif'
    },
    siam66: {
      mobile: '/img/siam66-new-banner-mobile.jpg',
      desktop: '/img/siam66-new-banner.jpg'
    },
     aw8: {
      mobile: '/img/aw8-bg-mobile.gif',
      desktop: dashboardStore.data?.currency === 'SGD' || dashboardStore.data?.currency === 'MYR' ?  '/img/aw8-desktop-bg.gif': '/img/aw8-bg-desktop.gif'
    }
  } : {
    dbo88: {
      mobile: '/img/dbo88-mobile-bg.gif',
      desktop: '/img/dbo88-desktop-bg.gif'
    },
    siam66: {
      mobile: '/img/siam66-new-banner-mobile.jpg',
      desktop: '/img/siam66-new-banner.jpg'
    },
    aw8: {
      mobile: '/img/aw8-bg-mobile.gif',
      desktop: dashboardStore.data?.currency === 'SGD' || dashboardStore.data?.currency === 'MYR' ?  '/img/aw8-desktop-bg.gif': '/img/aw8-bg-desktop.gif'
  }
  }

  return images[merchant]?.[isMobile ? 'mobile' : 'desktop'] || images.siam66[isMobile ? 'mobile' : 'desktop'];
});

function handlePromoClick() {
  if (!userStore.loggedIn) {
    mainStore.loginModal = true;
  }
}

onMounted(() => {
    const hasDownloadUrl = Object.values(config.public.DOWNLOAD_URL_ANDROID || {}).concat(Object.values(config.public.DOWNLOAD_URL_IOS || {})).some(url => url?.trim());
    if (['siam369','jw8','wic11'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)) {
        const getDownloadBarTime = localStorage.getItem('closeDownloadBarTime');
        if (isMobile && (!getDownloadBarTime || Date.now() > parseInt(getDownloadBarTime)) && hasDownloadUrl) {
            mainStore.displayDownloadBar = true;
        } else {
            mainStore.displayDownloadBar = false;
        }
    } 
    else if (['jolibet'].includes(config.public.MERCHANT)) {
        const getDownloadBarTime = localStorage.getItem('closeDownloadBarTime');
        if ((!getDownloadBarTime || Date.now() > parseInt(getDownloadBarTime)) && hasDownloadUrl) {
            mainStore.displayDownloadBar = true;
        } else {
            mainStore.displayDownloadBar = false;
        }
    }
    if(route.query.app || window.localStorage.getItem('isAPP')) {
        mainStore.displayDownloadBar = false
    }
});

const closeDownloadBarHandler = (e) => {
    const now = Date.now();
    const expiryTime = now + 24 * 60 * 60 * 1000;
    window.localStorage.setItem('closeDownloadBarTime', expiryTime.toString());
    mainStore.displayDownloadBar = false;
    mainStore.downloadBarHeight = 0;
}
const iosDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]];
    }
    return false;
})


const authButtonPosition = computed(() => {
    if ([1].includes(config.public?.TMPL_TYPE) || ['siam369','siam345'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})

const getReferralBonus = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.referral_bonus) {
        return dashboardStore.data.referral_bonus
    }
    return 0
})

const getCurrency = computed(() => {
    if (locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency) {
            return findCurrency;
        }
        return ''
    }
    return ''
})
</script>


<style scoped >
body.tl .topbar-input {
    min-width: 100px;
}

body.tl .topbar-input::placeholder {
    font-size: 10px;
}

.deposit_display_big {
    display: flex;
}

.deposit_display_small {
    display: none;
}

.header_logo {
    width: 150px;
}
.modal_btn_whatsapp_icon img{
    border-radius: 5px;
    width: 28px;
    height: 28px;
    margin-left: 10px;
    margin-right: 10px;
}

.modal_btn_telegram_icon img{
    background: #0088cc;
    padding: 5px;
    border-radius: 5px;
    width: 28px;
    margin-right: 10px;
    height: 28px;
}

.btn_whatsapp_icon{
    border-radius: 5px;
    width: 28px;
    height: 28px;
    position: relative;
}

.btn_telegram_icon {
    background: #0088cc;
    padding: 5px;
    border-radius: 5px;
    width: 28px;
    height: 28px;
    position: relative;
}

.btn_telegram_icon img {
    width: 18px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.telegram_line {
    width: 1px;
    margin: 0 10px;
    height: 30px;
    background: #616161;
}

.redeemBanner {
    word-spacing: 1px;
    align-items: center;
    display: flex;
    gap: 0.75rem;
    justify-content: center;
    width: 100%;
    z-index: 99;
    --tw-bg-opacity: 1;
    background-color: var(--primary);
    line-height: 1rem;
    padding: 0.25rem 2rem 0.25rem 0.5rem;
    text-align: center;
    --tw-text-opacity: 1;
    color: #fdffff;
}

.redeemBanner span {
    font-family: 'Montserrat', sans-serif;
    font-weight: 500;
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    cursor: pointer;
    font-size: .72rem;
}

.redeemBanner button {
    font-family: 'Montserrat', sans-serif;
    font-weight: 300;
    border-radius: 0.25rem;
    --tw-bg-opacity: 1;
    background-color: #fdffff;
    font-size: .75rem;
    font-weight: 400;
    line-height: 1rem;
    padding: 0.25rem 0.5rem;
    --tw-text-opacity: 1;
    color: var(--primary);
    text-wrap: nowrap;
}

.redeemBanner .closeRedeem {
    cursor: pointer;
    font-size: .875rem;
    line-height: 1.25rem;
    opacity: .6;
    padding: 0.5rem;
    position: absolute;
    right: 0;
}

@media (min-width: 768px) {
    .redeemBanner {
        gap: 0.5rem;
        padding: 0.375rem 0.5rem;
    }

    .redeemBanner span {
        font-size: .92rem;
    }

    .redeemBanner button {
        font-size: .875rem;
        font-weight: 500;
        line-height: 1.25rem;
    }

    .redeemBanner .closeRedeem {
        font-size: 1.125rem;
        line-height: 1.75rem;
        right: 0.5rem;
    }
}

@media (max-width: 1024px) {
    .header_logo {
        width: 100px;
    }
}

@media (max-width: 767px) {
    .btn_telegram_icon {
        width: 28px;
    }
    .telegram_line {
        display: none;
    }
}

@media (max-width: 395px){
    .redeemBanner span {
        font-size: .62rem;
        line-height: .75rem;
    }
}

@media (max-width: 375px) {
    .deposit_display_big {
        display: none;
    }

    .deposit_display_small {
        display: block;
    }

    .header_logo {
        width: 70px;
    }
    .btn_telegram_icon {
        width: 20px;
        height: 20px;
        margin-left: 0px;
    }
    .btn_telegram_icon img {
        width: 12px;
    }
    .btn_whatsapp_icon {
        width: 20px;
        height: 20px;
        margin-left: 0px;
    }
}

@media (max-width: 360px){
    .Sy54t span {
        font-size: .58rem;
    }
}

@media (max-width: 330px){
    .Sy54t span {
        font-size: .52rem;
    }
}

.topbar_arrow {
    width: 12px;
}

.btn_communication_icon {
    width: 28px;
    height: 28px;
    display: none;
}

.btn_dbo_communication_icon {
    width: 28px;
    height: 28px;
    display: none;
}

.community_box_mobile {
    display: none;
}

@media (max-width: 767px) {
    .community_box_mobile {
        display: flex;
        gap: 4px;
        align-items: center;
    }
}

@media (max-width: 767px) {
    .btn_dbo_communication_icon {
        display: block;
    }
}    

@media (max-width: 550px) {
    .btn_communication_icon {
        display: block;
    }
    .community_box_mobile {
        display: none;
    }
}

@media (max-width: 375px) {
    .btn_communication_icon {
        width: 22.5px;
        height: 22.5px;
    }
}
.close-download {
    cursor: pointer;
    font-size: .875rem;
    line-height: 1.25rem;
    opacity: .6;
    padding: 0.5rem;
    position: absolute;
    right: 0;
}
</style>