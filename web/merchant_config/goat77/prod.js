const runtimeConfig = {
    public: {
        TITLE: 'Goat77',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://ddvcx0sdttx5h.cloudfront.net/',
        MENU_LIST_URL: 'https://ddvcx0sdttx5h.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://ddvcx0sdttx5h.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://ddvcx0sdttx5h.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://ddvcx0sdttx5h.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://ddvcx0sdttx5h.cloudfront.net/',
        SEO_JSON: 'https://ddvcx0sdttx5h.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://ddvcx0sdttx5h.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://ddvcx0sdttx5h.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/goat77/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'goat77',
        DEFAULT_LOCALE: 'en-my',
        IS_INHOUSE: false,
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight'],
        DOWNLOAD_URL_ANDROID: {
            my: "https://goat77-public.s3.ap-southeast-1.amazonaws.com/App/goat77.apk",
            sg: "https://goat77-public.s3.ap-southeast-1.amazonaws.com/App/goat77.apk",
            ph: "https://goat77-public.s3.ap-southeast-1.amazonaws.com/App/goat77.apk",
        },
        DOWNLOAD_URL_IOS: {
            my: "",
            sg: "",
            ph: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 2,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            my: "https://aff.goat77.com/",
            sg: "https://aff.goat77.com/",
            ph: "https://aff.goat77.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: false,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "3",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "3",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        REGISTER_PAGE: false,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,ibstest.site,goat77.com,goat77.co,goat77.net,goat77.live',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,www,member-test-goat77',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-J9SFKL4RPR'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api.goat77.com/',
    API_DOMAIN_V3: 'https://v3-api.goat77.com/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'R29hVDc3X1NJV1VodUM6I0AqN2R0ZzN6ZWUzaDgzaA==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'GOAT77Hyay',
    MERCHANT_OP_LINK: 'goat77',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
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
            symbol: 'RM',
        }, {
            code: 'bn-my',
            name: 'Bengali',
            file: 'bn.json',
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
        }/* , {
            code: 'en-sg',
            name: 'English',
            file: 'en.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$',
            isCountryDefault: true
        }, {
            code: 'zh-sg',
            name: '中文',
            file: 'zh.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$'
        }, {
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
            symbol: '₱',
            isCountryDefault: true
        } */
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
    extendPublicFolder: 'goat77',
    deposit: 2,
    authReg: 11,
    login: 19,
    register: 29,
    forgotPasswordModal: '2_staging',
    home: 2,
    homeGameContainer: 2,
    homeGameContainerMobile: 1,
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
        "name": "Goat77",
        "short_name": "Goat77",
        "description": "Online Casino",
        "theme_color": "#000000",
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
            "url": "https://demo-goat77.ibstest.site/manifest.webmanifest",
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