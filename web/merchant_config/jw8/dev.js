const runtimeConfig = {
    public: {
        TITLE: 'jw8',
        ENV: 'development',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d31grhy8q0fwt9.cloudfront.net/',
        MENU_LIST_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/staging/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/staging/livechat/livechat.json',
        BANNER_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/staging/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d31grhy8q0fwt9.cloudfront.net/backend/staging/cms/partnerships.json',
        INFO_URL: 'https://d31grhy8q0fwt9.cloudfront.net/',
        SEO_JSON: 'https://d31grhy8q0fwt9.cloudfront.net/backend/staging/seo/seo.json',
        FOOTER_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/staging/seo/seo_footer.json',
        LOGO_JSON: '/jw8/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'jw8',
        DEFAULT_LOCALE: 'en-th',
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight', 'egames', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://jw8official.w2.app/download",
            id: "https://ind-public.s3.ap-southeast-1.amazonaws.com/app/Jw8Ind.apk",
            sg: "https://sgd-public.s3.ap-southeast-1.amazonaws.com/app/Jw8sgd.apk",
            my: "https://myr-public.s3.ap-southeast-1.amazonaws.com/app/Jw8Myr.apk",
            kh: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/jw8.apk",
            au: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/jw8.apk",
            hk: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/jw8.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "https://jw8official.w2.app/download",
            id: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            sg: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            my: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            kh: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            au: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            hk: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca"
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://affnew-jw8.ibstest.site/",
            id: "https://affnew-jw8.ibstest.site/",
            sg: "https://affnew-jw8.ibstest.site/",
            my: "https://affnew-jw8.ibstest.site/",
            kh: "https://affnew-jw8.ibstest.site/",
            au: "https://affnew-jw8.ibstest.site/",
            hk: "https://affnew-jw8.ibstest.site/tc-hk"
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
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true,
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
    API_DOMAIN: 'https://api-jw8.ibstest.site/',
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'JW8ITY0UL0S3',
    MERCHANT_OP_LINK: 'jw8',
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
            code: 'en-sg',
            name: 'English',
            file: 'en.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$'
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
            symbol: 'RM'
        }, {
            code: 'zh-my',
            name: '中文',
            file: 'zh.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        }, {
            code: 'km-kh',
            name: 'Khmer',
            file: 'km.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'en-kh',
            name: 'English',
            file: 'en.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'zh-kh',
            name: '中文',
            file: 'zh.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'th-kh',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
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
            symbol: 'नेरू'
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
    extendPublicFolder: 'jw8',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 20,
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
    referralUser: 3,
    gameMenu: 1,
    referral: 3,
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
                "src": "/jw8/pwa-192x192.png",
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": "/jw8/pwa-512x512.png",
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://demo-jw8.ibstest.site/manifest.webmanifest",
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