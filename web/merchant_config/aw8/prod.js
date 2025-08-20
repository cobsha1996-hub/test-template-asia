const runtimeConfig = {
    public: {
        TITLE: 'AW8',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d3vzompe3ptmwv.cloudfront.net/',
        MENU_LIST_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d3vzompe3ptmwv.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d3vzompe3ptmwv.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d3vzompe3ptmwv.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d3vzompe3ptmwv.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d3vzompe3ptmwv.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/aw8/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'aw8',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: {
            th: "https://www.aw8th1.com",
            kh: "https://www.aw8khr.com",
            sg: "https://www.aw8sgdplay.com",
            my: "https://www.aw8myplay.com",
            ph: "https://www.aw8ph.com",
            vn: "https://gema8.com",
            id: "https://www.aw8idv1.com"
        },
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
            ph: "https://aw8-public.s3.ap-southeast-1.amazonaws.com/App/aw8myr.apk",
            vn: "https://cdn.iranknow.team/aw8pro/"
        },
        DOWNLOAD_URL_IOS: {
            th: "",
            kh: "",
            sg: "",
            my: "",
            ph: "",
            vn: ""
        },
        NO_INDEX_DOMAIN: ['aw8khsapp.com', 'aw8sapp.com', 'aw8svip.com', 'aw8thailand1.com', 'aw8th1.net', 'aw8thais.com', 'aw8pro3.com', 'aw8pro4.com', 'aw8pro5.com', 'aw8pro6.com', 'aw8pro7.com', 'aw8pro8.com', 'aw8pro9.com', 'aw8pro10.com', 'gema8.com', 'aw8khr.com', 'aw8pro11.com', 'aw8pro12.com', 'aw8pro13.com', 'aw8pro14.com', 'aw8pro15.com', 'aw8idv2.com', 'aw8khv1.com', 'aw8khm1.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.aw8thais.com/",
            kh: "https://aff.aw8cam.com/",
            sg: "https://aff.aw8sgdplay.com/",
            my: "https://aff.aw8pro-irn1.com/",
            ph: "https://aff.aw8ph.com/",
            vn: "https://aff.gema8.com/",
            id: "https://aff.aw8idv1.com/"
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
            'vi-vn': 'vi.jpg?v=2',
            'en-vn': 'en.jpg?v=2',
            'en-my': 'my.png?v=2',
            'zh-my': 'my.png?v=2',
            'ms-my': 'my.png?v=2',
            'en-sg': 'sg.png?v=2',
            'zh-sg': 'sg.png?v=2',
            'th-th': 'th.jpg?v=2',
            'en-th': 'th.jpg?v=2',
            'km-kh': 'kh.jpg?v=2',
            'en-kh': 'kh.jpg?v=2',
            'zh-kh': 'kh.jpg?v=2'
        },
        LOCALES_DOMAIN: {
            th: ['aw8th1.com', 'aw8thais.com', 'aw8thailand1.com', 'aw8th1.net', 'aw8svip.com', 'aw8th2.com'],
            my: ['aw8myplay.com', 'aw8myplay1.com', 'aw8playmy.com', 'aw8game.online', 'aw8promyr.com', 'aw8pro-irn1.com', 'aw8max.com', 'aw8pro.org'],
            sg: ['aw8sgdplay.com', 'aw8sgdplay1.com', 'aw8playsg.com', 'aw8prosgd.com', 'aw8prosg.com'],
            kh: ['aw8khr.com', 'aw8khr1.com', 'aw8cambodia1.com', 'aw8khsapp.com', 'aw8cam.com', 'aw8khr2.com', 'aw8khr3.com', 'aw8khv1.com', 'aw8khm1.com'],
            ph: ['aw8ph.com', 'aw8ph1.com', 'aw8ph2.com'],
            vn: ['gema8.com', 'aw8pro1.com', 'aw8pro2.com', 'aw8pro3.com', 'aw8pro4.com', 'aw8pro5.com', 'aw8pro6.com', 'aw8pro7.com', 'aw8pro8.com', 'aw8pro9.com', 'aw8pro10.com', 'aw8pro11.com', 'aw8pro12.com', 'aw8pro13.com', 'aw8pro14.com', 'aw8pro15.com'],
            id: ['aw8idv1.com', 'aw8indov1.com', 'aw8idrv1.com', 'aw8idv2.com']
        },
        FORCE_LOCALES_DOMAIN: {
            "en-my": ['aw8myplay.com', 'aw8myplay1.com', 'aw8game.online', 'aw8playmy.com', 'aw8promyr.com', 'aw8pro-irn1.com', 'aw8max.com', 'aw8pro.org'],
            "en-sg": ['aw8sgdplay.com', 'aw8sgdplay1.com', 'aw8pro.online', 'aw8playsg.com', 'aw8prosgd.com', 'aw8prosg.com'],
            "km-kh": ['aw8khr.com', 'aw8khr1.com', 'aw8cambodia1.com', 'aw8khsapp.com', 'aw8cam.com', 'aw8khr2.com', 'aw8khr3.com', 'aw8khv1.com', 'aw8khm1.com'],
            "tl-ph": ['aw8ph.com', 'aw8ph1.com', 'aw8ph2.com'],
            "en-vn": ['gema8.com'],
            "th-th": ['aw8thailand1.com', 'aw8th2.com'],
            "vi-vn": ['aw8pro1.com', 'aw8pro2.com', 'aw8pro3.com', 'aw8pro4.com', 'aw8pro5.com', 'aw8pro6.com', 'aw8pro7.com', 'aw8pro8.com', 'aw8pro9.com', 'aw8pro10.com', 'aw8pro11.com', 'aw8pro12.com', 'aw8pro13.com', 'aw8pro14.com', 'aw8pro15.com'],
            "id-id": ['aw8idv2.com']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        ALW: 1,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,isoftgame.site,aw8myplay.com,aw8myplay1.com,aw8sgdplay.com,aw8sgdplay1.com,aw8thailand1.com,aw8cam.com,aw8khr.com,aw8khr1.com,aw8cambodia1.com,aw8th1.com,aw8th1.net,aw8pro.online,aw8game.online,aw8playsg.com,aw8playmy.com,aw8khsapp.com,aw8sapp.com,aw8ph.com,aw8ph1.com,aw8ph2.com,aw8prosgd.com,aw8promyr.com,aw8max.com,gema8.com,aw8thais.com,aw8svip.com,aw8pro1.com,aw8pro2.com,aw8pro3.com,aw8pro4.com,aw8pro5.com,aw8prosg.com,aw8pro-irn1.com,aw8pro6.com,aw8pro7.com,aw8pro8.com,aw8pro9.com,aw8pro10.com,aw8pro.org,aw8idv1.com,aw8indov1.com,aw8idrv1.com,aw8th2.com,aw8khr2.com,aw8khr3.com,aw8pro11.com,aw8pro12.com,aw8pro13.com,aw8pro14.com,aw8pro15.com,aw8idv2.com,aw8khv1.com,aw8khm1.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,aw8',
    IFRAME_ALLOWED_DOMAIN: {
        'aw8pro.net': ['https://www.aw8pro-irn1.com'],
        'www.aw8pro-irn1.com': ['https://aw8pro.net'],
        'https://www.aw8pro-irn1.com': ['https://aw8pro.net'],
        // 'http://localhost:3000': ['http://localhost:3000'],
    },
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-358L3QFZHS'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'aw8th1.com',
                trackers: {
                    google_site_verification: 'W1MKFZ01fg8UAaZ3nFxcu-cLLvh7rVH8YcdK9u1NGv8',
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.aw8thbonline.store/',
    API_DOMAIN_V3: "https://v3-api.aw8thbonline.store/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'YXc4OkFXOERPVFpJUA==',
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
            symbol: '₱',
            isCountryDefault: true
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
            isCountryDefault: true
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
    authReg: 8,
    login: 15,
    register: 27,
    forgotPasswordModal: '2_staging',
    home: 12,
    homeGameContainer: 3,
    homeGameContainerMobile: 4,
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
        "name": "AW8",
        "short_name": "aw8",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#173998",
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
            "url": "",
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