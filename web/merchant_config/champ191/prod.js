const runtimeConfig = {
    public: {
        TITLE: 'Champ191',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2m2aggzzacsh2.cloudfront.net/',
        MENU_LIST_URL: 'https://d2m2aggzzacsh2.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2m2aggzzacsh2.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2m2aggzzacsh2.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2m2aggzzacsh2.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2m2aggzzacsh2.cloudfront.net/',
        SEO_JSON: 'https://d2m2aggzzacsh2.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2m2aggzzacsh2.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2m2aggzzacsh2.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/champ191/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'champ191',
        DEFAULT_LOCALE: 'en-th',
        IS_INHOUSE: false,
        MAIN_DOMAIN: {
            th: 'https://www.champ191.com',
            my: 'https://www.champ191.com',
            ph: 'https://www.champ191.com',
            in: 'https://www.champ191.com',
            pk: 'https://www.champ191.com',
            np: 'https://www.champ191.com',
            hk: 'https://www.champ191.com',
            au: 'https://www.champ191.com',
            kh: 'https://www.champ191.com'
        },
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight', 'egames'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            my: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            ph: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            in: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            pk: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            np: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            hk: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            au: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk",
            kh: "https://champ191-public.s3.ap-southeast-1.amazonaws.com/App/champ191.apk"
        },
        DOWNLOAD_URL_IOS: {
            th: "",
            my: "",
            ph: "",
            in: "",
            pk: "",
            np: "",
            hk: "",
            au: "",
            kh: ""
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.champ191.com/",
            my: "https://aff.champ191.com/",
            ph: "https://aff.champ191.com/",
            in: "https://aff.champ191.com/",
            pk: "https://aff.champ191.com/",
            np: "https://aff.champ191.com/",
            hk: "https://aff.champ191.com/",
            au: "https://aff.champ191.com/",
            kh: "https://aff.champ191.com/"
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "2",
        MENU_NAV_ICON_TYPE: "2",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        // LOCALES_DOMAIN: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true,
        REGISTER_PAGE: false,
        TURNSTILE_SITE_KEY: '0x4AAAAAABnLOxQZDQ6pBgyq',
        HCAPTCHA_SITE_KEY: 'dc748fd8-fc6c-4936-9b44-5b9c288c4c78',
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,champ191.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,member1,member2',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-JE1NT9ERC5'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api.champ191.com/',
    API_DOMAIN_V3: 'https://v3-api.champ191.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'Y2FtcGluZ0VhdGluZzpzbGVwcGluZ1JlcGVhdA==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'Camping191',
    MERCHANT_OP_LINK: 'champ191',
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
            symbol: '฿'
        }, {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
        }, {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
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
            symbol: '₱'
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
            symbol: 'Rp'
        }, {
            code: 'id-id',
            name: 'Bahasa Indonesia',
            file: 'id.json',
            countryCode: 'id',
            currency: 'IDR',
            symbol: 'Rp'
        }, {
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
            symbol: '₹'
        }, {
            code: 'en-pk',
            name: 'English',
            file: 'en.json',
            countryCode: 'pk',
            currency: 'PKR',
            symbol: 'Rs'
        }, {
            code: 'ur-pk',
            name: 'Urdu',
            file: 'ur.json',
            countryCode: 'pk',
            currency: 'PKR',
            symbol: 'Rs'
        }, {
            code: 'en-np',
            name: 'English',
            file: 'en.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू'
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
            symbol: '$'
        }, {
            code: 'en-au',
            name: 'English',
            file: 'en.json',
            countryCode: 'au',
            currency: 'AUD',
            symbol: '$'
        }, {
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
        }
    ],
    LOGIN_AUTH_KEY: '14khaxN99seuQOj7l8QNqxtopqryJYWQ'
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
    extendPublicFolder: 'champ191',
    deposit: 2,
    authReg: 10,
    login: 15,
    register: 31,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 3,
    menunav: 'jw8',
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
    withdrawal: 1,
    luckySpin: 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "Champ191",
        "short_name": "Champ191",
        "description": "Online Casino",
        "theme_color": "#F55500",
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
            "url": "https://champ191.com/manifest.webmanifest",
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
