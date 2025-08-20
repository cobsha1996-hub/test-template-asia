const runtimeConfig = {
    public: {
        TITLE: 'SIAM212',
        ENV: 'production',
        TMPL_TYPE: 1,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2cixcgc2ibek9.cloudfront.net/',
        MENU_LIST_URL: 'https://d2cixcgc2ibek9.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2cixcgc2ibek9.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2cixcgc2ibek9.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2cixcgc2ibek9.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2cixcgc2ibek9.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d2cixcgc2ibek9.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2cixcgc2ibek9.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2cixcgc2ibek9.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'siam212',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.siam212th5.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'lottery', 'instantwin', 'slot', 'esport', 'cockfight'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://d2cixcgc2ibek9.cloudfront.net/App/Siam212.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.siam212th5.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 2,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        REGISTER_PAGE: false,
        LOGIN_PAGE: false,
        IS_NORMAL_SPORT_PAGE: true,
        IS_NORMAL_LOTTERY_PAGE: true,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,siam212th11.com,siam212th5.com,siam212th7.com,siam212th8.com,siam212th9.com,siam212th10.com,siam212.casino,siam212thb1.com,siam212th3.com,siam212bet.com,siam212thai2.com,siam212thai3.com,s212vip.com,siam212.com,siam212.net,siam212.co,siam212th12.com,siam212th13.com,siam212th14.com,siam212th15.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-RTXZW1FYX4'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    // API_DOMAIN: 'https://api.h6w3e8ud.com/',
    // API_DOMAIN_V3: 'https://v3-api.h6w3e8ud.com/v2/',
    API_DOMAIN: 'http://api-siam212.api.internal/',
    API_DOMAIN_V3: 'http://v3-api-siam212.api.internal/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'c2lhbTIxMjpTMUFNQjNSSDBKMUEyMTI=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'S1AMB3RH0J1A212',
    MERCHANT_OP_LINK: 'siam212',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'siam212',
    CRM_AUTH_KEY: 'Mj&@T)geM^.YLdZR!8Yjj4~s8eRRmBc-e5BraZR5',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
            isCountryDefault: true
        },
        {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
        }
    ]
}

const i18n = {
    legacy: false,
    locale: runtimeConfig.public.DEFAULT_LOCALE,
    defaultLocale: runtimeConfig.public.DEFAULT_LOCALE,
    fallbackLocale: runtimeConfig.public.DEFAULT_LOCALE,
    // rootRedirect: '',
    strategy: 'prefix',
    detectBrowserLanguage: {
        fallbackLocale: runtimeConfig.public.DEFAULT_LOCALE
    },
    lazy: true,
    langDir: 'lang',
    locales: runtimeConfig.LOCALES,
    precompile: {
        strictMessage: false, // allow html in language json
        escapeHtml: false
    }
}

const feTemplate = {
    extendPublicFolder: 'siam212',
    deposit: 9,
    authReg: 9,
    login: 16,
    register: 30,
    forgotPasswordModal: '2_staging',
    home: 11,
    homeGameContainer: 2,
    homeGameContainerMobile: 6,
    topbar: 10,
    menunav: 1,
    mobilesidebar: 1,
    gameContainerMobile: 4,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 2,
    footerMobile: 1,
    announcement: 1,
    withdrawal: 5,
    luckySpin: 1,
    account: 2,
    referralUser: 3,
    gameMenu: 0,
    referral: 3,
}

const pwa = {
    manifest: {
        "name": "SIAM212",
        "short_name": "siam212",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#222121",
        "display": "standalone",
        "icons": [
            {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/192x192_favicon.png`,
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/512x512_favicon.png`,
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://www.siam212th5.com/manifest.webmanifest",
        }],
        "version": "0.0.0.3"
    },
    workbox: {
        navigateFallback: '',
        globPatterns: ['**/*.{js,json,css,html,txt,svg,png,ico,webp,woff,woff2,ttf,eot,otf,wasm}'],
        runtimeCaching: [
            {
                urlPattern: '/*',
                handler: 'NetworkFirst',
                method: 'GET',
                strategyOptions: {
                    cacheName: 'my-cache',
                    expiration: {
                        maxEntries: 100,
                        maxAgeSeconds: 60 * 60 * 24 * 7 // 1 week
                    }
                }
            }
        ],
    },
    selfDestroying: true // setting to true will unregister pwa
}

export { i18n, runtimeConfig, feTemplate, pwa }