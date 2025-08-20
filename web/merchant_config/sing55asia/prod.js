const runtimeConfig = {
    public: {
        TITLE: 'SING5555',
        ENV: 'production',
        TMPL_TYPE: 1,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://dwaz03d5ck1w8.cloudfront.net/',
        MENU_LIST_URL: 'https://dwaz03d5ck1w8.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://dwaz03d5ck1w8.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://dwaz03d5ck1w8.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://dwaz03d5ck1w8.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://dwaz03d5ck1w8.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://dwaz03d5ck1w8.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://dwaz03d5ck1w8.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://dwaz03d5ck1w8.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'sing55asia',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.sing55th1.com',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'lottery', 'instantwin', 'slot', 'cockfight', 'esport'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://sing55-public.s3.ap-southeast-1.amazonaws.com/app/sing55.apk"
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: ['sing55now.com', 'sing55.partners', 'sing55play.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.sing55.partners/"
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
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        PRELOAD: false,
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: [
                {
                    domain: 'sing55th1.com',
                    trackers: {
                        one_signal: { appId: "d15ec396-17b0-4bf0-8211-c35ead55d379" }
                    }
                },
                {
                    domain: 'sing55play.com',
                    trackers: {
                        one_signal: { appId: "68620f96-db08-4cf8-9f41-6fe6ee3a4ab2" }
                    }
                },
                {
                    domain: 'sing55now.com',
                    trackers: {
                        one_signal: { appId: "77de0498-ad45-41e0-9c60-8dce05610633" }
                    }
                }
            ]
        },
        REGISTER_PAGE: false,
        LOGIN_PAGE: false,
        IS_NORMAL_SPORT_PAGE: true,
        IS_NORMAL_LOTTERY_PAGE: true,

    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,sing55.com,sing55now.com,sing55th.com,sing55.partners,sing55play.com,55line.com,sing5555.com,55baht.com,newlink55.com,sing55th1.com,sing55th2.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-563R0H4HMT'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'sing55th1.com',
                trackers: {
                    google_site_verification: 'Ngk98-it8jqGidvEr0t9dA9ik04whyA5SL1iy1PhdeQ',
                    // one_signal: `appId: "d15ec396-17b0-4bf0-8211-c35ead55d379",`
                }
            },
            {
                domain: 'sing55play.com',
                trackers: {
                    // one_signal: `appId: "68620f96-db08-4cf8-9f41-6fe6ee3a4ab2",`
                }
            },
            {
                domain: 'sing55now.com',
                trackers: {
                    // one_signal: `appId: "77de0498-ad45-41e0-9c60-8dce05610633",`
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.sing55.partners/',
    API_DOMAIN_V3: 'https://v3-api.sing55.partners/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'c2luZzU1OnNpbmc1NTU1Z25pcw==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'W41E9F777',
    MERCHANT_OP_LINK: 'sing55',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'sing55',
    CRM_AUTH_KEY: '48#71!LjTtB!XXLFCB9Xk9^lQgXx5DJrsRhUwcB0',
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
            symbol: '฿'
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
    extendPublicFolder: 'sing55asia',
    deposit: 9,
    authReg: 9,
    login: 18,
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
        "name": "sing55asia",
        "short_name": "sing55asia",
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
            "url": "https://www.sing55.com/manifest.webmanifest",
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