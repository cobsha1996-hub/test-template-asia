const runtimeConfig = {
    public: {
        TITLE: 'Dbo88',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2038gz5s8xm98.cloudfront.net/',
        MENU_LIST_URL: 'https://d2038gz5s8xm98.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2038gz5s8xm98.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2038gz5s8xm98.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2038gz5s8xm98.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2038gz5s8xm98.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d2038gz5s8xm98.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2038gz5s8xm98.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2038gz5s8xm98.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/dbo88/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'dbo88',
        DEFAULT_LOCALE: 'tc-hk',
        IS_INHOUSE: false,
        MAIN_DOMAIN: 'https://www.dbo88.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            hk: "https://dbo88-public.s3.ap-southeast-1.amazonaws.com/App/dbo88.apk",
        },
        DOWNLOAD_URL_IOS: {
            hk: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            hk: "https://aff.dbo88.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "2",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'dbo88.com,localhost:3000',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-7RPZD31E74'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api.dbo88.com/',
    API_DOMAIN_V3: "https://v3-api.dbo88.com/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'ZGJvODg6ZGJvODhkb2I4ODEyMw==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'dbo88Clubb',
    MERCHANT_OP_LINK: 'dbo88',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-hk',
            name: 'English',
            file: 'en.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '฿'
        }, {
            code: 'zh-hk',
            name: '中文',
            file: 'zh.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '฿'
        }, {
            code: 'tc-hk',
            name: '繁體中文',
            file: 'tc.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '$',
            isCountryDefault: true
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
    extendPublicFolder: 'dbo88',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 3,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 3,
    footerMobile: 3,
    announcement: 1,
    withdrawal : 1,
    luckySpin : 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "dbo88",
        "short_name": "dbo88",
        "description": "Online Casino",
        "theme_color": "#fb5e16",
        "display": "standalone",
        "icons": [
            {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/staging/member_site/192x192_favicon.png`,
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/staging/member_site/512x512_favicon.png`,
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://www.dbo88.com/manifest.webmanifest",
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