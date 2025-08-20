const runtimeConfig = {
    public: {
        TITLE: 'NEX789',
        ENV: 'production',
        TMPL_TYPE: 1,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2n9p91pwffudv.cloudfront.net/',
        MENU_LIST_URL: 'https://d2n9p91pwffudv.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2n9p91pwffudv.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2n9p91pwffudv.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2n9p91pwffudv.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2n9p91pwffudv.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d2n9p91pwffudv.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2n9p91pwffudv.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2n9p91pwffudv.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'nex789',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.nex789.co', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'lottery', 'instantwin', 'slot', 'cockfight', 'esport'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://d2n9p91pwffudv.cloudfront.net/App/nex789.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        REFERRAL_THEME: "dark",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.nex789.co/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 2,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "3",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: [
                {
                    domain: 'nex789.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789.co',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789.net',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789.vip',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789v1.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789v2.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789a.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789b.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789b.pro',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789c.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
                {
                    domain: 'nex789v3.com',
                    trackers: {
                        smart_look: "75fa64bc326b10d8daec9eb5b74db4a42cd819d8"
                    }
                },
            ]
        },
        REGISTER_PAGE: false,
        LOGIN_PAGE: false,
        IS_NORMAL_SPORT_PAGE: true,
        IS_NEW_ICON: true,
        IS_NORMAL_LOTTERY_PAGE: true,
        ALLOWED_SMART_LOOK_VIP_LEVELS: ['VIP0', 'VIP1', 'VIP2', 'VIP3', 'VIP4', 'VIP5', 'VIP6', 'VIP7', 'VIP8', 'VIP9'],
        LOAD_SMART_LOOK_AND_RECORD_AFFILIATE: true,
        SIGNAL_TYPE: 1,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,nex789.com,nex789.co,nex789.net,nex789.vip,nex789v1.com,nex789v2.com,nex789a.com,nex789b.com,nex789.pro,nex789c.com,nex789v3.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-9Z8G2EKL1N'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: []
    },
    // API_DOMAIN: 'https://api.a7p2k9ue.com/',
    // API_DOMAIN_V3: 'https://v3-api.a7p2k9ue.com/v2/',
    API_DOMAIN: 'http://api-nex789.api.internal/',
    API_DOMAIN_V3: 'http://v3-api-nex789.api.internal/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'bmV4Nzg5Ok43U1RMOE5YNzg5RDlHREc=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'N7STL8NX789D9GDG',
    MERCHANT_OP_LINK: 'nex789',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'nex789',
    CRM_AUTH_KEY: 'Mj&@T)geM^.YLdZR!8Yjj4~s8eRRmBc-e5BraZR5',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
            isCountryDefault: true
        },
        {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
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
    extendPublicFolder: 'nex789',
    deposit: 9,
    authReg: 9,
    login: 16,
    register: 30,
    forgotPasswordModal: '2_staging',
    home: 11,
    homeGameContainer: 2,
    homeGameContainerMobile: 6,
    topbar: 10,
    menunav: 1,
    mobilesidebar: 1,
    gameContainerMobile: 4,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 2,
    footerMobile: 1,
    announcement: 1,
    withdrawal: 5,
    luckySpin: 1,
    account: 2,
    referralUser: 3,
    gameMenu: 0,
    referral: 3,
}

const pwa = {
    manifest: {
        "name": "Nex789",
        "short_name": "nex789",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#222121",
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
            "url": "https://www.nex789.com/manifest.webmanifest",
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