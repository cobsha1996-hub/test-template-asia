const runtimeConfig = {
    public: {
        TITLE: 'DemoV3',
        ENV: 'staging',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/',
        MENU_LIST_URL: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/backend/staging/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/backend/staging/livechat/livechat.json',
        BANNER_URL: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/backend/staging/banner/banner.json.gz',
        INFO_URL: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/', // html for about-us, faq, etc
        SEO_JSON: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/backend/staging/seo/seo.json',
        FOOTER_URL: 'https://asiav3thb-public.s3-accelerate.amazonaws.com/backend/staging/seo/seo_footer.json',
        LOGO_JSON: '/demov3/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'demov3',
        DEFAULT_LOCALE: 'en-th',
        IS_INHOUSE: false,
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['sportgame', 'show', 'exclusivepriority', 'top', 'hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://siam66-public.s3.ap-southeast-1.amazonaws.com/App/siam66.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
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
            th: "https://affv3.ibsthb.com/en-th",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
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
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'ibstest.site,ibsthb.com',
    PVT_TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'demov3',
    API_DOMAIN: 'https://apiv3.ibsthb.com/',
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'asiav3thb',
    MERCHANT_OP_LINK: 'asiav3-thb',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
            isCountryDefault: true,
        }, {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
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
    extendPublicFolder: 'demov3',
    deposit: 2,
    authReg: 2,
    login: 2,
    register: 2,
    forgotPasswordModal: 2,
    home: 5,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 4,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 2,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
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
        "name": "DemoV3",
        "short_name": "DemoV3",
        "description": "Online Casino",
        "theme_color": "#fb5e16",
        "display": "standalone",
        "icons": [
            {
                "src": "/demov3/pwa-192x192.png",
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": "/demov3/pwa-512x512.png",
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://demov3.ibstest.site/manifest.webmanifest",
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