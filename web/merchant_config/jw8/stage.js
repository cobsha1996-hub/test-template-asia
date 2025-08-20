const runtimeConfig = {
    public: {
        TITLE: 'jw8',
        ENV: 'staging',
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
        IS_INHOUSE: true,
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
            ph: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/jw8.apk",
            in: "https://jw8-public.s3.ap-southeast-1.amazonaws.com/App/Jw8inr.apk"
        },
        DOWNLOAD_URL_IOS: {
            th: "https://jw8official.w2.app/download",
            id: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            sg: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            my: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            kh: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            au: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            hk: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            ph: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca",
            in: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca"
        },
        NO_INDEX_DOMAIN: ['demo-jw8.ibstest.site'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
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
            hk: "https://affnew-jw8.ibstest.site/tc-hk",
            ph: "https://affnew-jw8.ibstest.site/"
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
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'ibstest.site,localhost:3000,localhost:3001,localhost:3002',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'demo-jw8,member-jw8,v3-member-jw8',
    PVT_TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api-jw8.ibstest.site/',
    API_DOMAIN_V3: "https://v3-api-jw8.ibstest.site/v2/",
    API_DOMAIN_V1: 'https://api-jw8.ibstest.site/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'JW8ITY0UL0S3',
    MERCHANT_OP_LINK: 'jw8',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
        },  {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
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
            code: 'ms-my',
            name: 'Bahasa Melayu',
            file: 'ms.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        }, {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        },  {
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
            symbol: '$'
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
            symbol: '৳'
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
        },
        {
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
        },
        {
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
    deposit: 4,
    authReg: 11,
    login: 19,
    register: 29,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 10,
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
    announcement: 4,
    withdrawal: 5,
    luckySpin: 2,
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