const runtimeConfig = {
    public: {
        TITLE: 'Goldbet888',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d6htqabx5f8mu.cloudfront.net/',
        MENU_LIST_URL: 'https://d6htqabx5f8mu.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d6htqabx5f8mu.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d6htqabx5f8mu.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d6htqabx5f8mu.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d6htqabx5f8mu.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d6htqabx5f8mu.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d6htqabx5f8mu.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d6htqabx5f8mu.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/goldbet888/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'goldbet888',
        DEFAULT_LOCALE: 'km-kh',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.gb888sg2.com', // for seo
        ALTERNATE_URL_DOMAIN: 'https://www.goldbet888.bet',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'instantwin', 'slot', 'egames', 'cockfight'],
        DOWNLOAD_URL_ANDROID: {
            kh: "https://d6htqabx5f8mu.cloudfront.net/App/goldbet888.apk",
            sg: "https://d6htqabx5f8mu.cloudfront.net/App/goldbet888.apk"
        },
        DOWNLOAD_URL_IOS: {
            kh: "",
            sg: ""
        },
        NO_INDEX_DOMAIN: ['goldbet888thailand.com', 'gc99vip.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        LOGIN_PAGE: false,
        FORGOT_PASSWORD_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            kh: "https://aff.gb888btc.com/",
            sg: "https://aff.gb888sg2.com/"
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 2,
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
            sg: ['gb888sg2.com', 'gb888s.com', 'gb888s1.com'],
            kh: ['gb888btc.com', 'gb888kh.com']
        },
        FORCE_LOCALES_DOMAIN: {
            "en-sg": ['gb888sg2.com', 'gb888s.com', 'gb888s1.com'],
            "en-kh": ['gb888btc.com'],
            "km-kh": ['gb888kh.com'],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,gb888sg2.com,gb888btc.com,gb888s.com,gb888s1.com,gb888kh.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-WTNX3MNNP1'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api.gb888api.com/',
    API_DOMAIN_V3: 'https://v3-api.gb888api.com/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'Z29sZGJldDg4ODpLMExBODNBUkcwTEQ4M1Q4',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'K0LA83ARG0LD83T8',
    MERCHANT_OP_LINK: 'goldbet888',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'goldbet888',
    CRM_AUTH_KEY: 'Mj&@T)geM^.YLdZR!8Yjj4~s8eRRmBc-e5BraZR5',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'km-kh',
            name: 'Khmer',
            file: 'km.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$',
            isCountryDefault: true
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
            code: 'zh-kh',
            name: '中文',
            file: 'zh.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, 
        {
            code: 'en-sg',
            name: 'English',
            file: 'en.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$',
        }, 
        {
            code: 'zh-sg',
            name: '中文',
            file: 'zh.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$'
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
    extendPublicFolder: 'goldbet888',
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
    gameMenu: 0,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "goldbet888",
        "short_name": "goldbet888",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#FFE600",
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
            "url": "https://new.goldbet888.com/manifest.webmanifest",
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