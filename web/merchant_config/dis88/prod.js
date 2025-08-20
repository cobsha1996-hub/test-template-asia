const runtimeConfig = {
    public: {
        TITLE: 'DIS88',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2ic27f7270xow.cloudfront.net/',
        MENU_LIST_URL: 'https://d2ic27f7270xow.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2ic27f7270xow.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2ic27f7270xow.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2ic27f7270xow.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2ic27f7270xow.cloudfront.net/',
        SEO_JSON: 'https://d2ic27f7270xow.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2ic27f7270xow.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2ic27f7270xow.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/dis88/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'dis88',
        DEFAULT_LOCALE: 'en-my',
        IS_INHOUSE: false,
        MAIN_DOMAIN: "",
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'slot', 'card', 'fish', 'esport', 'cockfight', 'instantwin', 'egames', 'lottery'],
        DOWNLOAD_URL_ANDROID: {
            my: "https://dis88-public.s3.ap-southeast-1.amazonaws.com/app/dis88.apk",
            au: "https://dis88-public.s3.ap-southeast-1.amazonaws.com/app/dis88aud.apk",
        },
        DOWNLOAD_URL_IOS: {
            my: "",
            au: "",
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
            my: "https://aff.dis88myr.com/",
            au: "https://aff.dis88.net/",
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
        SHARE_PREVIEW_IMG: {
            'en-my':'en.jpg',
            'zh-my':'zh.jpg',
            'ms-my':'ms.jpg',
        },
        LOCALES_DOMAIN: {
            my: ['dis88.net','dis88.co','dis88.asia','dis88tonight.com','dis88ms.com','dis88myr.com'],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,dis88.net,dis88.co,dis88.asia,dis88tonight.com,dis88aud.com,dis88aus.com,dis88au.com,dis88ms.com,dis88myr.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,member,test',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-44HWF87HQP'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [{
            domain: 'dis88.net',
            trackers: {
                gtag_id: ['G-R59Z7TRXHX', 'G-F98LNECSH6'],
                fb_pixel: [
                    "688406489717700",
                    "441481304984998"
                ],
                fb_pixel_multi: [
                    { "1545933676137152" : ['register','deposit'] },
                    { "446482184843684" : ['register','deposit'] },
                    { "457304867112122" : ['register','deposit'] },
                ],
            }
        }, {
            domain: 'dis88.co',
            trackers: {
                facebook_domain_verification: ['fgihtsn1lygbl6fbkbdj9v4iwiyo4j'],
                gtag_manager_id: ['GTM-KJ5R8LNX', 'GTM-TMQ4RVJ9'],
                gtag_id: 'G-KCYFWYDC8F',
                fb_pixel: [
                    "441481304984998",
                    "727755609511761"
                ],
                track_cep: {
                    enable: true,
                    track_url: "https://track.dis88.org"
                },
                fb_pixel_multi: [
                    { "365316576372635" : ['register','deposit'] }
                ],
            }
        }, {
            domain: 'dis88.asia',
            trackers: {
                fb_pixel: [
                    "441481304984998",
                ]
            }
        },
        {
            domain: 'dis88aud.com',
            trackers: {
                gtag_manager_id: ['GTM-5CRL6P5R'],
            }
        },
        {
            domain: 'dis88aus.com',
            trackers: {
                gtag_manager_id: ['GTM-NHZ4N382'],
            }
        },
        {
            domain: 'dis88au.com',
            trackers: {
                gtag_manager_id: ['GTM-NHZ4N382'],
            }
        },
        {
            domain: 'dis88ms.com',
            trackers: {
                gtag_manager_id: ['GTM-MBCG43JV'],
            }
        },
        {
            domain: 'dis88tonight.com',
            trackers: {
                gtag_manager_id: ['GTM-PGN6WJKM'],
            }
        }
     ]
    },
    API_DOMAIN: 'https://api-dis88.ibs-168.com/',
    API_DOMAIN_V3: 'https://v3-api-dis88.ibs-168.com/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'SGl0VV9Bc3Nzc0lkODg6REVXVURIdTI4eHNAMiNA',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'DIS88HaJZ',
    MERCHANT_OP_LINK: 'dis88',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'dis88',
    CRM_AUTH_KEY: 'dECzFRDxK!OWOwh1UqonKyyFK-pbFdAZQOsYb!7p',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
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
            symbol: 'RM'
        }, {
            code: 'zh-my',
            name: '中文',
            file: 'zh.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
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
    extendPublicFolder: 'dis88',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 21,
    forgotPasswordModal: '2_staging',
    home: 3,
    homeGameContainer: 2,
    homeGameContainerMobile: 2,
    topbar: 3,
    menunav: 4,
    mobilesidebar: 1,
    gameContainerMobile: 2,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 2,
    footerMobile: 1,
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
        "name": "DIS88",
        "short_name": "DIS88",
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
            "url": "https://member.dis88.net/manifest.webmanifest",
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
