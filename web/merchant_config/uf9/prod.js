const runtimeConfig = {
    public: {
        TITLE: 'UF9',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://dsrbpe6u06okh.cloudfront.net/',
        MENU_LIST_URL: 'https://dsrbpe6u06okh.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://dsrbpe6u06okh.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://dsrbpe6u06okh.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://dsrbpe6u06okh.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://dsrbpe6u06okh.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://dsrbpe6u06okh.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://dsrbpe6u06okh.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://dsrbpe6u06okh.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'uf9',
        DEFAULT_LOCALE: 'en-my',
        IS_INHOUSE: false,
        MAIN_DOMAIN: {
            my: "https://www.uf-9.com/"
        }, // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'egames', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            my: "https://uf9-public.s3.ap-southeast-1.amazonaws.com/App/Uf9.apk",
            th: "https://uf9-public.s3.ap-southeast-1.amazonaws.com/App/Uf9.apk",
            id: "https://uf9-public.s3.ap-southeast-1.amazonaws.com/App/Uf9.apk",
            kh: "https://uf9-public.s3.ap-southeast-1.amazonaws.com/App/Uf9.apk",
        },
        DOWNLOAD_URL_IOS: {
            my: "",
            th: "",
            id: "",
            kh: "",

        },
        NO_INDEX_DOMAIN: ['uf9idr.com','uf9khr.com','uf9thb.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            my: "https://aff.uf-9.com/",
            th: "https://aff.uf9thb.com/",
            id: "https://aff.uf9idr.com/",
            kh: "https://aff.uf9khr.com/"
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
        LOCALES_DOMAIN: {
            id: ['uf9idr.com'],
            kh: ['uf9khr.com'],
            th: ['uf9thb.com'],
            vn: ['uf9vnd.com']
        },
        FORCE_LOCALES_DOMAIN: {
            "id-id": ['uf9idr.com'],
            "km-kh": ['uf9khr.com'],
            "th-th": ['uf9thb.com'],
            "vi-vn": ['uf9vnd.com']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,uf-9.com,uf9idr.com,uf9khr.com,uf9thb.com,uf9vnd.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-GD7G48J3WD'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api.uf9api.com/',
    API_DOMAIN_V3: 'https://v3-api.uf9api.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'dWY5OnVmOUFFSU9VRjlAQHY=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'AEIOUf9876',
    MERCHANT_OP_LINK: 'uf9',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'uf9',
    CRM_AUTH_KEY: 'ceGI)$g9sQp7hKNzpu7kxpqI8&5gk)7R%nCO((G%',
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
        {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
        }, 
        {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
        },
        {
            code: 'en-id',
            name: 'English',
            file: 'en.json',
            countryCode: 'id',
            currency: 'IDR',
            symbol: 'Rp'
        },
        {
            code: 'id-id',
            name: 'Bahasa Indonesia',
            file: 'id.json',
            countryCode: 'id',
            currency: 'IDR',
            symbol: 'Rp',
        },
        {
            code: 'en-kh',
            name: 'English',
            file: 'en.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, 
        {
            code: 'km-kh',
            name: 'Khmer',
            file: 'km.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$',
        },
        {
            code: 'en-vn',
            name: 'English',
            file: 'en.json',
            countryCode: 'vn',
            currency: 'VND',
            symbol: '₫',
        }, {
            code: 'vi-vn',
            name: 'Vietnamese',
            file: 'vn.json',
            countryCode: 'vn',
            currency: 'VND',
            symbol: '₫',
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
    extendPublicFolder: 'uf9',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 3,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 7,
    menunav: 2,
    mobilesidebar: 2,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 1,
    agentBonus: 1,
    footer: 1,
    footerMobile: 2,
    announcement: 2,
    withdrawal : 1,
    luckySpin : 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "UF9",
        "short_name": "uf9",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#ED2A00",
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
            "url": "https://www.uf9.com/manifest.webmanifest",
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