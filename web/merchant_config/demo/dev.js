const runtimeConfig = {
    public: {
        TITLE: 'Demo',
        ENV: 'development',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://demoibs-public.s3-accelerate.amazonaws.com/',
        MENU_LIST_URL: 'https://demoibs-public.s3-accelerate.amazonaws.com/backend/staging/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://demoibs-public.s3-accelerate.amazonaws.com/backend/staging/livechat/livechat.json',
        BANNER_URL: 'https://demoibs-public.s3-accelerate.amazonaws.com/backend/staging/banner/banner.json.gz',
        INFO_URL: 'https://demoibs-public.s3-accelerate.amazonaws.com/', // html for about-us, faq, etc
        SEO_JSON: 'https://demoibs-public.s3-accelerate.amazonaws.com/backend/staging/seo/seo.json',
        FOOTER_URL: 'https://demoibs-public.s3-accelerate.amazonaws.com/backend/staging/seo/seo_footer.json',
        LOGO_JSON: '/demo/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'demo',
        DEFAULT_LOCALE: 'en-th',
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            th: "",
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
            th: "",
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
    API_DOMAIN: 'https://api-ibsdemo.ibstest.site/',
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'ibsdemo',
    MERCHANT_OP_LINK: 'ibsdemo',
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
            symbol: '฿',
        }, {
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
        }, {
            code: 'en-id',
            name: 'English',
            file: 'en.json',
            countryCode: 'id',
            currency: 'IDR',
            symbol: 'Rp',
        }, {
            code: 'id-id',
            name: 'Bahasa Indonesia',
            file: 'id.json',
            countryCode: 'id',
            currency: 'IDR',
            symbol: 'Rp',
        }, {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM',
        }, {
            code: 'zh-my',
            name: '中文',
            file: 'zh.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM',
        }, {
            code: 'ms-my',
            name: 'Bahasa Melayu',
            file: 'ms.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM',
        }, {
            code: 'en-sg',
            name: 'English',
            file: 'en.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$',
        }, {
            code: 'zh-sg',
            name: '中文',
            file: 'zh.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$',
        }, {
            code: 'en-ph',
            name: 'English',
            file: 'en.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱',
        }, {
            code: 'tl-ph',
            name: 'Tagalog',
            file: 'tl.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱',
        }, {
            code: "en-bd",
            name: "English",
            file: "en.json",
            countryCode: "bd",
            currency: "BDT",
            symbol: '৳'
        }, {
            code: "bn-bd",
            name: "Bengali",
            file: "bn.json",
            countryCode: "bd",
            currency: "BDT",
            symbol: '৳',
        }, {
            code: 'en-au',
            name: 'English',
            file: 'en.json',
            countryCode: 'au',
            currency: 'AUD',
            symbol: '$'
        }, {
            code: 'en-hk',
            name: 'English',
            file: 'en.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '$'
        }, {
            code: 'tc-hk',
            name: '繁體中文',
            file: 'tc.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '$',
        }, {
            code: 'en-br',
            name: 'English',
            file: 'en.json',
            countryCode: 'br',
            currency: 'BRL',
            symbol: 'R$'
        }, {
            code: 'pt-br',
            name: 'Portuguese',
            file: 'pt.json',
            countryCode: 'br',
            currency: 'BRL',
            symbol: 'R$'
        }, 
        {
            code: 'en-kh',
            name: 'English',
            file: 'en.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'km-kh',
            name: 'Khmer',
            file: 'km.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        },
        {
            code: 'en-in',
            name: 'English',
            file: 'en.json',
            countryCode: 'in',
            currency: 'INR',
            symbol: '₹'
        }, {
            code: 'hi-in',
            name: 'Hindi',
            file: 'hi.json',
            countryCode: 'in',
            currency: 'INR',
            symbol: '₹',
        }, 
        {
            code: 'en-np',
            name: 'English',
            file: 'en.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू'
        }, {
            code: 'ne-np',
            name: 'Nepali',
            file: 'ne.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू',
        }, 
        {
            code: 'en-ru',
            name: 'English',
            file: 'en.json',
            countryCode: 'ru',
            currency: 'RUB',
        }, {
            code: 'ru-ru',
            name: 'Russian',
            file: 'ru.json',
            countryCode: 'ru',
            currency: 'RUB',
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
    extendPublicFolder: 'demo',
    deposit: 2,
    authReg: 2,
    login: 2,
    register: 2,
    forgotPasswordModal: 2,
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 2,
    menunav: 2,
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
        "name": "Demo",
        "short_name": "Demo",
        "description": "Online Casino",
        "theme_color": "#fb5e16",
        "display": "standalone",
        "icons": [
            {
                "src": "/demo/pwa-192x192.png",
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": "/demo/pwa-512x512.png",
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://www.ibsdemo.co/manifest.webmanifest",
        }],
        "version": "0.0.0.3"
    },
    workbox: {
        navigateFallback: '',
        globPatterns: ['**/*.{js,json,css,html,txt,svg,png,ico,webp,woff,woff2,ttf,eot,otf,wasm}'],
    },
    selfDestroying: true // setting to true will unregister pwa
}

export { i18n, runtimeConfig, feTemplate, pwa }