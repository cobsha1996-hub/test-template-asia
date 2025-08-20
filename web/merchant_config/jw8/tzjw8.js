const runtimeConfig = {
    public: {
        TEST: 'test timezone',
        DEBUGGER_STAGE: 'tzjw8',
        TITLE: 'jw8',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d3lxb48mmg58hh.cloudfront.net/',
        MENU_LIST_URL: 'https://d3lxb48mmg58hh.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d3lxb48mmg58hh.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d3lxb48mmg58hh.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d3lxb48mmg58hh.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d3lxb48mmg58hh.cloudfront.net/',
        SEO_JSON: 'https://d3lxb48mmg58hh.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d3lxb48mmg58hh.cloudfront.net/backend/production/seo/seo_footer.json',
        LOGO_JSON: '/jw8/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'jw8',
        DEFAULT_LOCALE: 'en-th',
        MAIN_DOMAIN: {
            th: 'https://member-jw8rz.ibstest.site',
            id: 'https://member-jw8rz.ibstest.site',
            sg: 'https://member-jw8rz.ibstest.site',
            my: 'https://member-jw8rz.ibstest.site',
            hk: 'https://member-jw8rz.ibstest.site',
        },
        ALTERNATE_URL_DOMAIN: 'https://member-jw8rz.ibstest.site',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight', 'egames', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://ind-public.s3.ap-southeast-1.amazonaws.com/app/InvaildTHB.apk",
            id: "https://ind-public.s3.ap-southeast-1.amazonaws.com/app/InvaildInd.apk",
            sg: "https://sgd-public.s3.ap-southeast-1.amazonaws.com/app/Invaildsgd.apk",
            my: "https://myr-public.s3.ap-southeast-1.amazonaws.com/app/InvaildMyr.apk",
            au: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/Invaildaud.apk",
            hk: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/Invaildhkd.apk"
        },
        DOWNLOAD_URL_IOS: {
            th: "",
            id: "",
            sg: "",
            my: "",
            au: "",
            hk: ""
        },
        NO_INDEX_DOMAIN: ['ibs-168.com','ibstest.site'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff-jw8rz.ibstest.site/",
            id: "https://aff-jw8rz.ibstest.site/",
            sg: "https://aff-jw8rz.ibstest.site/",
            my: "https://aff-jw8rz.ibstest.site/",
            au: "https://aff-jw8rz.ibstest.site/",
            hk: "https://aff-jw8rz.ibstest.site/"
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
        SHARE_PREVIEW_IMG: {
            'en-my': '',
            'zh-my': '',
            'ms-my': '',
            'en-sg': '',
            'zh-sg': '',
        },
        LOCALES_DOMAIN: {
            th: ['ibs-168.com','ibstest.site'],
            id: [],
            sg: [],
            my: [],
            au: [],
            hk: []
        },
        FORCE_LOCALES_DOMAIN: {
            "th-th": [],
            "ms-my": [],
            "en-my": [],
            "id-id": [],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,ibs-168.com,ibstest.site',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,member-jw8rz,member1-jw8rz,member2-jw8rz',
    PVT_TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_VERSION: 3,
    API_DOMAIN: 'https://v3-tz-api.ibs-168.com/v2/',
    API_DOMAIN_V1: 'https://api-jw8rz.ibs-168.com/',
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'JW8ITY0UL0S3',
    MERCHANT_OP_LINK: 'tzjw8',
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
            symbol: '฿',
            isCountryDefault: true
        }, {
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
            symbol: 'RM',
            isCountryDefault: true
        }, {
            code: 'zh-my',
            name: '中文',
            file: 'zh.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        }, {
            code: 'en-au',
            name: 'English',
            file: 'en.json',
            countryCode: 'au',
            currency: 'AUD',
            symbol: '$',
            isCountryDefault: true
        }, {
            code: 'en-hk',
            name: 'English',
            file: 'en.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '$',
            isCountryDefault: true
        }, {
            code: 'tc-hk',
            name: '繁體中文',
            file: 'tc.json',
            countryCode: 'hk',
            currency: 'HKD',
            symbol: '$',
            isCountryDefault: true
        }, {
            code: 'en-bd',
            name: 'English',
            file: 'en.json',
            countryCode: 'bd',
            currency: 'BDT',
            symbol: '৳'
        }, {
            code: 'bn-bd',
            name: 'Bengali',
            file: 'bn.json',
            countryCode: 'bd',
            currency: 'BDT',
            symbol: '৳',
            isCountryDefault: true
        }, {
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
            isCountryDefault: true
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
            isCountryDefault: true,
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
            isCountryDefault: true,
            symbol: 'Rs'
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
    extendPublicFolder: 'jw8',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 5,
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
    withdrawal : 1,
    luckySpin : 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "Jw8",
        "short_name": "Jw8",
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
            "url": "https://member-jw8rz.ibstest.site/manifest.webmanifest",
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
