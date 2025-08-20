const runtimeConfig = {
    public: {
        TITLE: '855Won',
        ENV: 'development',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://du90j32qg0a2n.cloudfront.net/',
        MENU_LIST_URL: 'https://du90j32qg0a2n.cloudfront.net/backend/staging/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://du90j32qg0a2n.cloudfront.net/backend/staging/livechat/livechat.json',
        BANNER_URL: 'https://du90j32qg0a2n.cloudfront.net/backend/staging/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://du90j32qg0a2n.cloudfront.net/backend/staging/cms/partnerships.json',
        INFO_URL: 'https://du90j32qg0a2n.cloudfront.net/', // html for about-us, faq, etc
        SEO_JSON: 'https://du90j32qg0a2n.cloudfront.net/backend/staging/seo/seo.json',
        FOOTER_URL: 'https://du90j32qg0a2n.cloudfront.net/backend/staging/seo/seo_footer.json',
        LOGO_JSON: '/855won/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: '855won',
        DEFAULT_LOCALE: 'km-kh',
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            kh: "https://855won-public.s3.ap-southeast-1.amazonaws.com/App/855won.apk",
        },
        DOWNLOAD_URL_IOS: {
            kh: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_black",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            kh: "https://aff-855won.ibstest.site/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 2,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "3",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: '',
    PVT_TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api-855won.ibstest.site/',
    API_DOMAIN_V3: "https://v3-api-855won.ibstest.site/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: '8N5W0nLaNDtR5Nd',
    MERCHANT_OP_LINK: '855won',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-kh',
            name: 'English',
            file: 'en.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'zh-kh',
            name: '中文',
            file: 'zh.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'km-kh',
            name: 'Khmer',
            file: 'km.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$',
            isCountryDefault: true
        },
        {
            code: 'id-kh',
            name: 'Bahasa Indonesia',
            file: 'id.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$',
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
    extendPublicFolder: '855won',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 2,
    forgotPasswordModal: '2_staging',
    home: 3,
    homeGameContainer: 2,
    homeGameContainerMobile: 2,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 2,
    gameContainerMobile: 2,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 2,
    footerMobile: 1,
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
        "name": "855Won",
        "short_name": "855Won",
        "description": "Online Casino",
        "theme_color": "#9F00FB",
        "display": "standalone",
        "icons": [
            {
                "src": "/855won/pwa-192x192.png",
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": "/855won/pwa-512x512.png",
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://member-855won.ibstest.site/manifest.webmanifest",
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