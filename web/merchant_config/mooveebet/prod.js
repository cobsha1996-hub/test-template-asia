const runtimeConfig = {
    public: {
        TITLE: 'Moovebet',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d3vkqdeazwep2v.cloudfront.net/',
        MENU_LIST_URL: 'https://d3vkqdeazwep2v.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d3vkqdeazwep2v.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d3vkqdeazwep2v.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d3vkqdeazwep2v.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d3vkqdeazwep2v.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d3vkqdeazwep2v.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d3vkqdeazwep2v.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d3vkqdeazwep2v.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'mooveebet',
        DEFAULT_LOCALE: 'tc-hk',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.moove.games', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            hk: "https://d3vkqdeazwep2v.cloudfront.net/App/MooveBet.apk",
        },
        DOWNLOAD_URL_IOS: {
            hk: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_PAGE: true,
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_black",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            hk: "https://aff.moove.games/",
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
        FORCE_LOCALES_DOMAIN: {
            "en-hk": [],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: []
        },
        IS_NORMAL_LOTTERY_PAGE: true

    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,moove.games',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-J8MPL8PXLT'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    // API_DOMAIN: 'http://api.erggfde.cc/',
    // API_DOMAIN_V3: 'https://v3-api.erggfde.cc/v2/',
    API_DOMAIN: 'http://api-mooveebet.api.internal/',
    API_DOMAIN_V3: 'http://v3-api-mooveebet.api.internal/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'bW9vdmViZXQ6TTAwWjNOOFY4UkIzVEdJ',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'M00Z3N8V8RB3TGI',
    MERCHANT_OP_LINK: 'moovebet',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'moovebet',
    CRM_AUTH_KEY: 'Mj&@T)geM^.YLdZR!8Yjj4~s8eRRmBc-e5BraZR5',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'tc-hk',
            name: '繁體中文',
            file: 'tc.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '฿',
            isCountryDefault: true
        },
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
    extendPublicFolder: 'mooveebet',
    deposit: 4,
    authReg: 2,
    login: 10,
    register: 13,
    forgotPasswordModal: 6,
    home: 3,
    homeGameContainer: 2,
    homeGameContainerMobile: 2,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 2,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 2,
    footerMobile: 1,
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
        "name": "moovebet",
        "short_name": "moovebet",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#F9BB1F",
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
            "url": "https://moove.games/manifest.webmanifest",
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