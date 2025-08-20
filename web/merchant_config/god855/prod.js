const runtimeConfig = {
    public: {
        TITLE: 'GOD855',
        ENV: 'production',
        TMPL_TYPE: 1,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d1ej4i2pbqhmcd.cloudfront.net/',
        MENU_LIST_URL: 'https://d1ej4i2pbqhmcd.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d1ej4i2pbqhmcd.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d1ej4i2pbqhmcd.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d1ej4i2pbqhmcd.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d1ej4i2pbqhmcd.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d1ej4i2pbqhmcd.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d1ej4i2pbqhmcd.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d1ej4i2pbqhmcd.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/god855/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'god855',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.god855v1.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'lottery', 'instantwin', 'slot','cockfight','esport'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://d1ej4i2pbqhmcd.cloudfront.net/App/god855.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: ['god855v2.com', 'god855v3.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.god855v1.com/",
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
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: []
        },
        REGISTER_PAGE: false,
        LOGIN_PAGE: false,
        IS_NORMAL_SPORT_PAGE: true,
        IS_NEW_ICON: true,
        IS_NORMAL_LOTTERY_PAGE: true,
        ALLOWED_SMART_LOOK_VIP_LEVELS: ['VIP0','VIP1','VIP2','VIP3','VIP4','VIP5','VIP6','VIP7','VIP8','VIP9'],
        SIGNAL_TYPE: 1,
        LOCALES_DOMAIN: {
            th: ['god855v1.com' , 'god855v2.com', 'god855v3.com'],
        },
        FORCE_LOCALES_DOMAIN: {
            "th-th": ['god855v1.com' , 'god855v2.com', 'god855v3.com'],
        },
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,god855v1.com,god855v2.com,god855v3.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-GY8TZQ8ETV'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    // API_DOMAIN: 'https://api.a7p2k9ue.com/',
    // API_DOMAIN_V3: 'https://v3-api.a7p2k9ue.com/v2/',
    API_DOMAIN: 'http://api-god855.api.internal/',
    API_DOMAIN_V3: 'http://v3-api-god855.api.internal/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'Z29kODU1OlRIM0cwREQzNTVCU1M=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'TH3G0DD355BSS',
    MERCHANT_OP_LINK: 'god855',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'god855',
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
    extendPublicFolder: 'god855',
    deposit: 10,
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
    withdrawal : 5,
    luckySpin : 1,
    account: 2,
    referralUser: 2,
    gameMenu: 0,
    referral: 2,
}

const pwa = {
    manifest: {
        "name": "god855",
        "short_name": "god855",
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
            "url": "https://www.god855.com/manifest.webmanifest",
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