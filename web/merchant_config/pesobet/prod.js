const runtimeConfig = {
    public: {
        TITLE: 'Pesobet',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d4ytq2nt90k7r.cloudfront.net/',
        MENU_LIST_URL: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d4ytq2nt90k7r.cloudfront.net/',
        SEO_JSON: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/seo/seo.json',
        SEO_JSON_EXTRA: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/seo/seo_extra.json',
        FOOTER_URL: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/seo/seo_footer.json',
        FOOTER_URL_EXTRA: 'https://d4ytq2nt90k7r.cloudfront.net/backend/production/seo/seo_footer_extra.json',
        ONESIGNAL_URL: 'https://d4ytq2nt90k7r.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'pesobet',
        DEFAULT_LOCALE: 'en-ph',
        IS_INHOUSE: false,
        MAIN_DOMAIN: 'https://www.pesobets2.ph',
        ALTERNATE_URL_DOMAIN: 'https://www.pesobets2.ph',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'slot', 'esport', 'instantwin', 'cockfight', 'bingo'],
        DOWNLOAD_URL_ANDROID: {
            ph: "https://pesobets-public.s3.ap-southeast-1.amazonaws.com/App/pesobets.apk",
        },
        DOWNLOAD_URL_IOS: {
            ph: "",
        },
        NO_INDEX_DOMAIN: [
            'pesobets3.ph',
            'pesobets4.ph',
            'pesobets.co',
            'pesobets.com',
            'pesobets.com.ph',
            'pesobets.net',
            'pesobets.org',
            'pesobetsph.com',
            'pesobetsph.net'
        ],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 2,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            ph: "https://aff.pesobets.net/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: false,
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
        REMOVE_TRAILING_SLASH: true,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,pesobvip.com,pesobets.com,pesobets.co,pesobets.com.ph,pesobets.net,pesobets.org,pesobets1.ph,pesobets2.ph,pesobets3.ph,pesobets4.ph,pesobetsph.com,pesobetsph.net',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,member',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-J0H8QZ8N3H'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [{
            domain: 'pesobets.com',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets.co',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets.com.ph',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets.net',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets.org',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets1.ph',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PQPNH5QF', 'GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets2.ph',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets3.ph',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobets4.ph',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobetsph.com',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }, {
            domain: 'pesobetsph.net',
            trackers: {
                gtag_id: ['G-4GLPP2K9W4', 'G-TJNSCCRKVN'],
                gtag_manager_id: ['GTM-PG8X33PW'],
                fb_pixel: [
                    "626598259509406"
                ]
            }
          }]
    },
    API_DOMAIN: 'https://api.pesobets.com/',
    API_DOMAIN_V3: 'https://v3-api.pesobets.com/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'UGVTT0JldFBvc2U4OF9IYUxPSGE6SVhKV0VVbjgyMjgzVSgjQCk=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'PESOHyay',
    MERCHANT_OP_LINK: 'pesobet',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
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
    extendPublicFolder: 'pesobet',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 1,
    forgotPasswordModal: '2_staging',
    home: 2,
    homeGameContainer: 2,
    homeGameContainerMobile: 1,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 2,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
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
        "name": "Pesobet",
        "short_name": "Pesobet",
        "description": "Online Casino",
        "theme_color": "#0B6ADA",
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
            "url": "https://demo-pesobet.ibstest.site/manifest.webmanifest",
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