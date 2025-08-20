const runtimeConfig = {
    public: {
        TITLE: 'AW8',
        ENV: 'staging',
        checker: 1,
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d3vzompe3ptmwv.cloudfront.net/',
        MENU_LIST_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/staging/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/staging/livechat/livechat.json',
        BANNER_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/staging/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d3vzompe3ptmwv.cloudfront.net/backend/staging/cms/partnerships.json',
        INFO_URL: 'https://d3vzompe3ptmwv.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d3vzompe3ptmwv.cloudfront.net/backend/staging/seo/seo.json',
        FOOTER_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/staging/seo/seo_footer.json',
        LOGO_JSON: '/aw8/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'aw8',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: '',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot', 'show', 'exclusivepriority', 'top', 'bingo'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://aw8-public.s3.ap-southeast-1.amazonaws.com/App/aw8thb.apk",
            kh: "https://aw8-public.s3.ap-southeast-1.amazonaws.com/App/aw8khusd.apk",
            sg: "https://aw8-public.s3.ap-southeast-1.amazonaws.com/App/aw8sg.apk",
            my: "https://aw8-public.s3.ap-southeast-1.amazonaws.com/App/aw8myr.apk",
            vn: "https://cdn.iranknow.team/aw8pro/"
        },
        DOWNLOAD_URL_IOS: {
            th: "",
            kh: "",
            sg: "",
            my: "",
            vn: ""
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff-aw8.ibstest.site/",
            kh: "https://aff-aw8.ibstest.site/",
            sg: "https://aff-aw8.ibstest.site/",
            my: "https://aff-aw8.ibstest.site/",
            vn: "https://aff-aw8.ibstest.site/"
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
        SHARE_PREVIEW_IMG: {
            'vi-vn': 'vi.jpg',
            'en-vn': 'en.jpg',
            'en-my': 'my.png',
            'zh-my': 'my.png',
            'ms-my': 'my.png',
            'en-sg': 'sg.png',
            'zh-sg': 'sg.png',
            'th-th': 'th.jpg',
            'en-th': 'th.jpg',
            'km-kh': 'kh.jpg',
            'en-kh': 'kh.jpg',
            'zh-kh': 'kh.jpg'
        },
        PRELOAD: false,
        OTP_LENGTH: 4
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,ibstest.site',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'member-aw8,v3-member-aw8,demo-aw8,test-aw8',
    IFRAME_ALLOWED_DOMAIN: {
        'https://h5.aw8playmy.com': ['aw8pro.net'],
        // 'http://localhost:3000': ['https://demo-aw8.ibstest.site','http://localhost:3001'],
        // 'https://member-aw8.ibstest.site': ['https://demo-aw8.ibstest.site','http://localhost:3000'],
        // 'https://demo-aw8.ibstest.site': ['https://member-aw8.ibstest.site','http://localhost:3000'],
        // 'test-aw8.ibstest.site': ['https://demo-aw8.ibstest.site'],
        'demo-aw8.ibstest.site': ['https://member-aw8.ibstest.site', 'http://localhost:3000'],
    },
    PVT_TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    API_DOMAIN: 'https://api-aw8.ibstest.site/',
    API_DOMAIN_V3: "https://v3-api-aw8.ibstest.site/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'RG9Ob3RfVHJ5LXRvSGFDa01lOlhHS2RyWnptcXBMN1YmbQ==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'AW8DOTZIP',
    MERCHANT_OP_LINK: 'aw8',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'aw8',
    CRM_AUTH_KEY: 'FsrOUmvXCldg_aDhUgJl!t74=sbdcD&+ubxloKXl',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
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
        }, {
            code: 'zh-sg',
            name: '中文',
            file: 'zh.json',
            countryCode: 'sg',
            currency: 'SGD',
            symbol: '$',
            isCountryDefault: true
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
        },
        {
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
            symbol: '$',
            isCountryDefault: true
        },
        {
            code: 'zh-kh',
            name: '中文',
            file: 'zh.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$',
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
            symbol: 'Rp',
            isCountryDefault: true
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
    extendPublicFolder: 'aw8',
    deposit: 4,
    authReg: 11,
    login: 19,
    register: 29,
    forgotPasswordModal: '2_staging',
    home: 13,
    homeGameContainer: 3,
    homeGameContainerMobile: 8,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 5,
    footerMobile: 5,
    announcement: 1,
    withdrawal: 1,
    luckySpin: 1,
    account: 1,
    referralUser: 3,
    gameMenu: 1,
    referral: 3,
}

const pwa = {
    manifest: {
        "name": "Aw8",
        "short_name": "aw8",
        "description": "Online Casino",
        "theme_color": "#173998",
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
            "url": "https://member-aw8.ibstest.site/manifest.webmanifest",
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