const runtimeConfig = {
    public: {
        TITLE: 'umg8',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2of0yq3r1w1op.cloudfront.net/',
        MENU_LIST_URL: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2of0yq3r1w1op.cloudfront.net/',
        SEO_JSON: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2of0yq3r1w1op.cloudfront.net/oneSignalAppIdNew.json.gz',
        SEO_JSON_EXTRA: 'https://d2of0yq3r1w1op.cloudfront.net/backend/production/seo/seo_extra.json',
        STATIC_ROOT: '/',
        MERCHANT: 'uea8',
        DEFAULT_LOCALE: 'en-my',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.umg8.com',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight', 'egames', 'cricket', 'bingo'],
        DOWNLOAD_URL_ANDROID: {
            my: "https://d2of0yq3r1w1op.cloudfront.net/App/Umg8.apk",
            ph: "https://d2of0yq3r1w1op.cloudfront.net/App/Umg8.apk"
            
        },
        DOWNLOAD_URL_IOS: {
            my: ""
        },
        NO_INDEX_DOMAIN: ['uea8mega.net','uea8mega.fun','umg8win.com','umg8fun.com','umg8.com','uea8mega.com','u8mega.com'], 
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        REFERRAL_THEME: "dark",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            my: "http://aff.umg8.com/",
            ph: "https://aff.uea8mega.com/"
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "2",
        MENU_NAV_ICON_TYPE: "2",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        // LOCALES_DOMAIN: {},
        // FORCE_LOCALES_DOMAIN: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        REGISTER_PAGE: false,
        TRACKER: {
            pvt: [],
            pub: []
        },
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,igamesbd.com,uea8mega.com,u8mega.com,uea8mega.net,uea8mega.fun,umg8.com,umg8now.com,umg8win.com,umg8fun.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,uea8',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-R1W5XC70KF'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'uea8mega.com',
                trackers: {
                    gtag_manager_id: ['GTM-NM3HQ5Z9'],
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.f3d9a6b1.asia/',
    API_DOMAIN_V3: 'https://v3-api.f3d9a6b1.asia/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'dWVhODp1ZWE4YWVpb3U=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'uea8iou',
    MERCHANT_OP_LINK: 'uea8',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'uea8',
    CRM_AUTH_KEY: 'iYL2X%PauC?lVqybe_R&kKBArk6vDGeDVHg0OQ8t',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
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
        {
            code: 'en-ph',
            name: 'English',
            file: 'en.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱'
        }, {
            code: 'tl-ph',
            name: 'Tagalog',
            file: 'tl.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱'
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
    detectBrowserLanguage: false,
    lazy: true,
    langDir: 'lang',
    locales: runtimeConfig.LOCALES,
    precompile: {
        strictMessage: false, // allow html in language json
        escapeHtml: false
    }
}

const feTemplate = {
    extendPublicFolder: 'uea8',
    deposit: 2,
    authReg: 8,
    login: 15,
    register: 27,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 3,
    menunav: '7',
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
    footerMobile: 2,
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
        "name": "Umg8",
        "short_name": "umg8",
        "description": "Online Casino",
        "theme_color": "#A91A36",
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
            "url": "",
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
