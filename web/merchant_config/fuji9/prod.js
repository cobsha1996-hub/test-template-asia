const runtimeConfig = {
    public: {
        TITLE: 'FUJI9',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d20bsfe8bffnrj.cloudfront.net/',
        MENU_LIST_URL: 'https://d20bsfe8bffnrj.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d20bsfe8bffnrj.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d20bsfe8bffnrj.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d20bsfe8bffnrj.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d20bsfe8bffnrj.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d20bsfe8bffnrj.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d20bsfe8bffnrj.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d20bsfe8bffnrj.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/fuji9/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'fuji9',
        DEFAULT_LOCALE: 'bn-bd',
        IS_INHOUSE: false,
        MAIN_DOMAIN: 'https://www.fuji9.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            bd: "https://fuji9-public.s3.ap-south-1.amazonaws.com/App/fuji9.apk",
        },
        DOWNLOAD_URL_IOS: {
            bd: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_black",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            bd: "https://aff.fuji9bd.com/",
            ph: "https://aff.fuji9ph.com/"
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
        CONTACT_ICON_TYPE: "1", // 1 means it will take contact icons from icon.css
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        LOCALES_DOMAIN :{
            ph:['fuji9ph.com']
        },
        FORCE_LOCALES_DOMAIN :{
            "tl-ph" :['fuji9ph.com']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,fuji9.com,fuji9bd.com,fuji9win.com,fuji9ph.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-YYTHDZLLZ8'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'fuji9bd.com',
                trackers: {
                    gtag_id: 'G-DBNBK0E2FL'
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.m7n4p2p9.asia/',
    API_DOMAIN_V3: 'https://v3-api.m7n4p2p9.asia/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'ZnVqaTk6ZnVqaTlIZW5nT25nSHVhdA==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'fujiBest99',
    MERCHANT_OP_LINK: 'fuji9',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-bd',
            name: 'English',
            file: 'en.json',
            countryCode: 'bd',
            currency: 'BDT',
            symbol: '৳',
        }, {
            code: 'bn-bd',
            name: 'Bengali',
            file: 'bn.json',
            countryCode: 'bd',
            currency: 'BDT',
            symbol: '৳',
            isCountryDefault: true
        },
        {
            code: 'en-ph',
            name: 'English',
            file: 'en.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱',
        },
        {
            code: 'tl-ph',
            name: 'Tagalog',
            file: 'tl.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱',
            isCountryDefault: true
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
    extendPublicFolder: 'fuji9',
    deposit: 6,
    authReg: 2,
    login: '2_staging',
    register: 2,
    forgotPasswordModal: '2_staging',
    home: 3,
    homeGameContainer: 2,
    homeGameContainerMobile: 2,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 2,
    gameContainer: 1,
    promotion: 2,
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
        "name": "Fuji9",
        "short_name": "fuji9",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#FFE08D",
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
            "url": "https://www.fuji9.com/manifest.webmanifest",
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