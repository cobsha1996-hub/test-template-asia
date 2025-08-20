const runtimeConfig = {
    public: {
        TITLE: 'Ime88',
        ENV: 'staging',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d3ots7kla3lxq4.cloudfront.net/',
        MENU_LIST_URL: 'https://d3ots7kla3lxq4.cloudfront.net/backend/staging/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d3ots7kla3lxq4.cloudfront.net/backend/staging/livechat/livechat.json',
        BANNER_URL: 'https://d3ots7kla3lxq4.cloudfront.net/backend/staging/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d3ots7kla3lxq4.cloudfront.net/backend/staging/cms/partnerships.json',
        INFO_URL: 'https://d3ots7kla3lxq4.cloudfront.net/',
        SEO_JSON: 'https://d3ots7kla3lxq4.cloudfront.net/backend/staging/seo/seo.json',
        FOOTER_URL: 'https://d3ots7kla3lxq4.cloudfront.net/backend/staging/seo/seo_footer.json',
        LOGO_JSON: '/ime88/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'ime88',
        DEFAULT_LOCALE: 'en-np',
        IS_INHOUSE: true,
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'slot', 'card', 'fish', 'esport', 'cockfight', 'instantwin', 'cricket', 'lottery'],
        DOWNLOAD_URL_ANDROID: {
            np: "",
        },
        DOWNLOAD_URL_IOS: {
            np: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        REFERRAL_THEME: "light",
        FOOTER_PROVIDER_LOGO: "-black",
        MOBILE_HOME_PROVIDER_LOGO: "_black",
        AFFILIATE_URL: {
            np: "https://aff-ime88.ibstest.site/",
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
        PRELOAD: true,
        OTP_LENGTH: 4,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'ibstest.site,localhost:3000',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'member-ime88,v3-member-ime88',
    PVT_TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api-ime88.ibstest.site/',
    API_DOMAIN_V3: "https://v3-api-ime88.ibstest.site/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'HiiiIsMe88',
    MERCHANT_OP_LINK: 'ime88',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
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
            symbol: 'नेरू'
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
    extendPublicFolder: 'ime88',
    deposit: 9,
    authReg: 11,
    login: 19,
    register: 29,
    forgotPasswordModal: '2_staging',
    home: 2,
    homeGameContainer: 2,
    homeGameContainerMobile: 1,
    topbar: 10,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 4,
    footerMobile: 1,
    announcement: 1,
    withdrawal: 5,
    luckySpin: 1,
    account: 1,
    referralUser: 3,
    gameMenu: 1,
    referral: 3,
}

const pwa = {
    manifest: {
        "name": "IME88",
        "short_name": "IME88",
        "description": "Online Casino",
        "theme_color": "#006A4E",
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
            "url": "https://member-ime88.ibstest.site/manifest.webmanifest",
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