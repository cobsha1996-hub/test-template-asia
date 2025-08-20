const runtimeConfig = {
    public: {
        TITLE: 'Wic11',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2z8bvlxk0wmjv.cloudfront.net/',
        MENU_LIST_URL: 'https://d2z8bvlxk0wmjv.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2z8bvlxk0wmjv.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2z8bvlxk0wmjv.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2z8bvlxk0wmjv.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2z8bvlxk0wmjv.cloudfront.net/',
        SEO_JSON: 'https://d2z8bvlxk0wmjv.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2z8bvlxk0wmjv.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2z8bvlxk0wmjv.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/wic11/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'wic11',
        DEFAULT_LOCALE: 'en-in',
        IS_INHOUSE: false,
        MAIN_DOMAIN: {
            in: 'https://www.wic11.io'
        },
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight', 'egames', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            in: "https://d2z8bvlxk0wmjv.cloudfront.net/App/Wic11.apk"
        },
        DOWNLOAD_URL_IOS: {
            in: ""
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            in: "https://aff.wic11.io/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "2",
        MENU_NAV_ICON_TYPE: "2",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "2",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        // LOCALES_DOMAIN: {
        //     in: [],
        // },
        // FORCE_LOCALES_DOMAIN: {
        //     "ta-in": [],
        //     "en-in": [],
        //     "hi-in": [],
        // },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true,
        TRACKER: {
            pvt: [],
            pub: []
        },
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,wic11.io,wic11.net,wic11.vip',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    SEO_SCRIPTS: [],
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-F8Y9PZF7EX'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'http://api-wic11.api.internal/',
    API_DOMAIN_V3: 'http://v3-api-wic11.api.internal/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'd2ljMTE6VzFDSzNEVEgzTUEyMw==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'W1CK3DTH3MA23',
    MERCHANT_OP_LINK: 'wic11',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'wic11',
    CRM_AUTH_KEY: 'enn)]=cBAFks.x=Q{rFEXQz{b]43(AVy~R6P#&WW',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'en-in',
            name: 'English',
            file: 'en.json',
            countryCode: 'in',
            currency: 'INR',
            isCountryDefault: true,
            symbol: '₹'
        }, 
        {
            code: 'ta-in',
            name: 'Tamil',
            file: 'ta.json',
            countryCode: 'in',
            currency: 'INR',
            symbol: '₹'
        },
        {
            code: 'hi-in',
            name: 'Hindi',
            file: 'hi.json',
            countryCode: 'in',
            currency: 'INR',
            symbol: '₹'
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
    extendPublicFolder: 'wic11',
    deposit: 4,
    authReg: 8,
    login: 15,
    register: 27,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 2,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
    footerMobile: 2,
    announcement: 4,
    withdrawal: 1,
    luckySpin: 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "Wic11",
        "short_name": "wic11",
        "description": "Online Casino",
        "theme_color": "#A18FFF",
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
            "url": "https://wic11.io/manifest.webmanifest",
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