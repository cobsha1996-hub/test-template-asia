const runtimeConfig = {
    public: {
        TITLE: 'GOJUDIASIA',
        ENV: 'production',
        TMPL_TYPE: 1,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2c5406eam10ot.cloudfront.net/',
        MENU_LIST_URL: 'https://d2c5406eam10ot.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2c5406eam10ot.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2c5406eam10ot.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2c5406eam10ot.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2c5406eam10ot.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d2c5406eam10ot.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2c5406eam10ot.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2c5406eam10ot.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'gojudiasia',
        DEFAULT_LOCALE: 'en-my',
        IS_INHOUSE: true,
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'lottery', 'instantwin', 'slot', 'cockfight', 'esport'],
        DOWNLOAD_URL_ANDROID: {
            my: "https://gojudi-public.s3.ap-southeast-1.amazonaws.com/App/Gojudi.apk",
        },
        DOWNLOAD_URL_IOS: {
            my: "",
        },
        NO_INDEX_DOMAIN: ['vp.casino', 'jom33.money', 'jom44.money', 'jom55.money', 'jom66.money', 'jom77.money', 'jom88.money', '918.casino', 'inak.casino', 'i1.casino', 'jom.money', 'malaysia4d.com', 'malaysia4d.money', 'ong.casino', '4d.money', '918.money', 'jom.casino', 'gojudi1.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            my: "https://aff.gojudi1.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 2,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "3",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        LOCALES_DOMAIN: {
            my: ['gojudiasia.com', 'vp.casino', 'jom33.money', 'jom44.money', 'jom55.money', 'jom66.money', 'jom77.money', 'jom88.money', 'gojudi1.com', '918.casino', 'inak.casino', 'i1.casino', 'jom.money', 'malaysia4d.com', 'malaysia4d.money', 'ong.casino', '4d.money', '918.money', 'jom.casino']
        },
        FORCE_LOCALES_DOMAIN: {},
        OTP_LENGTH: 4,
        REGISTER_PAGE: false,
        LOGIN_PAGE: false,
        IS_NORMAL_SPORT_PAGE: true,
        IS_NORMAL_LOTTERY_PAGE: true,
        SIGNAL_TYPE: 1,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'gojudiasia.com,vp.casino,jom33.money,jom44.money,jom55.money,jom66.money,jom77.money,jom88.money,gojudi1.com,918.casino,inak.casino,i1.casino,jom.money,malaysia4d.com,malaysia4d.money,ong.casino,4d.money,918.money,jom.casino,localhost:3000',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-4GN6QTDBE5'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api.gojudi1.com/',
    API_DOMAIN_V3: 'https://v3-api.gojudi.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'Z29qdWRpOmdvanVkaTEyMzQ1',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'g0g0Judi',
    MERCHANT_OP_LINK: 'gojudi',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM',
            isCountryDefault: true
        }, {
            code: 'ms-my',
            name: 'Bahasa Melayu',
            file: 'ms.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        }, {
            code: 'zh-my',
            name: '中文',
            file: 'zh.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        },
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
    extendPublicFolder: 'gojudiasia',
    deposit: 11,
    authReg: 13,
    login: 21,
    register: 33,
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
        "name": "GoJudiAsia",
        "short_name": "gojudiasia",
        "description": "Online Casino",
        "theme_color": "#FB5E16",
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
            "url": "https://www.gojudiasia.com/manifest.webmanifest",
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