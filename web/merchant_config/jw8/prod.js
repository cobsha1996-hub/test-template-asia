const runtimeConfig = {
    public: {
        TITLE: 'jw8',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d31grhy8q0fwt9.cloudfront.net/',
        MENU_LIST_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d31grhy8q0fwt9.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d31grhy8q0fwt9.cloudfront.net/',
        SEO_JSON: 'https://d31grhy8q0fwt9.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d31grhy8q0fwt9.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d31grhy8q0fwt9.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/jw8/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'jw8',
        DEFAULT_LOCALE: 'en-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: {
            th: 'https://www.jw8thai7.com',
            id: 'https://www.jw8idr.com',
            sg: 'https://www.jw8sgd.com',
            my: 'https://www.jw8myr.com',
            hk: 'https://www.jw8hk.com',
            ph: 'https://www.jw8ph.com',
            in: 'https://www.jw8inr.com'
        },
        ALTERNATE_URL_DOMAIN: 'https://www.freekreditmyr1.com',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'esport', 'lottery', 'cockfight', 'egames', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://gogo.azeoiuurgad.com/s6z5ozx3t9ghx9",
            id: "https://d3tu52on4y81nt.cloudfront.net/app/Jw8Ind.apk",
            sg: "https://dzc547wn1l5ch.cloudfront.net/app/Jw8sgd.apk",
            my: "https://d4hoxxvmyb8tx.cloudfront.net/app/Jw8Myr.apk",
            au: "https://d31grhy8q0fwt9.cloudfront.net/App/jw8aud.apk",
            hk: "https://d31grhy8q0fwt9.cloudfront.net/App/jw8hkd.apk",
            ph: "https://d31grhy8q0fwt9.cloudfront.net/App/jw8.apk",
            in: "https://d31grhy8q0fwt9.cloudfront.net/App/Jw8inr.apk",
            np: "https://gogo.azeoiuurgad.com/s6z5ozx3t9ghx9",
            bd: "https://d31grhy8q0fwt9.cloudfront.net/App/Jw8bdt.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "https://gogo.azeoiuurgad.com/s6z5ozx3t9ghx9",
            id: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            sg: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            my: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            au: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            hk: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            ph: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            in: "https://gogo.ctqwrdbac.com/rxq3rf7tezs1ca?v=250603",
            np: "https://gogo.azeoiuurgad.com/s6z5ozx3t9ghx9"
        },
        NO_INDEX_DOMAIN: ['jw8kamer.com', 'jwttai.com', 'jw8thailand.com', 'jw8thai.asia', 'jw8thai2.com', 'jw8thgig.com', 'jw8khvip.com', 'jw8thai3.com', 'jw8fb.life', 'jw8khgig.com', 'casualtalkielive.com', 'jw8.info', 'jw8.website', 'jw8games.com', 'jw8thb2.com', 'jw8vip.net', 'jw8thb3.com', 'jw8thbvip.com', 'jut8.com', 'jw8thai6.com', 'playjw8.fun', 'jew88.com', 'jot88.com', 'juut8.com', 'jorr8.com', 'jiiw8.com', 'jw8thb4.com', 'jwtthai.com', 'jew78.com', 'jw8thb4.com', 'j8th.com', 'jth8.com', 'jtt8.com', 'jaf8.com', 'jtp8.com', 'jw8np.online', 'jw8np.net', 'jw8np.site', 'jttb8.com', 'jpa8.com', 'jw8bd.online', 'jw8bd.org', 'jw8bd.net'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "http://aff.jw8thb4.com/",
            id: "https://aff.jw8.com/",
            sg: "https://aff.jw8sgd1.com/",
            my: "http://aff.jw8myr.com/",
            au: "https://aff.jw8.com/",
            hk: "https://aff.jw8.com/",
            ph: "https://aff.jw8ph.com/",
            in: "https://aff.jw8wining.xyz/",
            bd: "https://aff.jw8bd.com/",
            np: "https://aff.jw8npl.com/"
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
            'en-my': 'my.jpg?v=1',
            'zh-my': 'my.jpg?v=1',
            'ms-my': 'my.jpg?v=1',
            'en-sg': 'sg.jpg',
            'zh-sg': 'sg.jpg',
            'th-th': 'th.jpg',
            'en-th': 'th.jpg',
        },
        LOCALES_DOMAIN: {
            th: ['jw8thb3.com', 'jwttai.com', 'jw8thai.com', 'jw8thailand.com', 'jw8thb.com', 'jw8thai.asia', 'jw8thai2.com', 'jw8thai3.com', 'jw8thb1.com', 'jw8thgig.com', 'jw8thai4.com', 'jw8vip.net', 'jw8thai5.com', 'jw8thbvip.com', 'jae8.com', 'jut8.com', 'jiw8.com', 'jor8.com', 'jod8.com', 'jw8thai6.com', 'jaa8.net', 'jew88.com', 'jot88.com', 'juut8.com', 'jorr8.com', 'jiiw8.com', 'jw8thai7.com', 'jw8thb4.com', 'jwwtai.com', 'jwtthai.com', 'jew78.com', 'j8th.com', 'jth8.com', 'jtt8.com', 'jaf8.com', 'jtp8.com', 'jttb8.com', 'jpa8.com'],
            id: ['amaizingwool.com', 'jw8indo.com', 'jw8idr.com', 'jw8idn.com', 'jw8id.com', 'jw8cuan.com', 'jw8bossku.com', 'jw8indo1.com', 'jw8top1.com', 'jw8indo2.com', 'jw8indo3.com', 'jw8indo4.com', 'jw8indo5.com', 'jw8indo6.com', 'jw8thai7.com'],
            sg: ['jw8sg.com', 'jw8sgd.com', 'jw8sgd.net', 'jw8sg.online', 'jw8sg1.com', 'jw8sgd1.com', 'jw8sgd1.net', 'jw8thai7.com', 'jw8sg1.online'],
            my: ['jw8my.site', 'jw8my.com', 'jw8myr.com', 'jw8mys.com', 'jw19my.com', 'jw20my.com', 'jw21my.com', 'jw22my.com', 'jw23my.com', 'jw24my.com', 'jw25my.com', 'jw26my.com', 'jw27my.com', 'jw28my.com', 'jw29my.com', 'jw8mas.com', 'jw8my1.com', 'jw8kol.com', 'jw8my2.com', 'jw8fb.life', 'jw8.info', 'jw8.website', 'casualtalkielive.com', 'jw8games.com', 'jw8game.fun', 'freekreditmyr1.com', 'jw8plays.com', 'jw8thai7.com'],
            au: ['jw8aud.com', 'jw8thai7.com'],
            hk: ['jw8hkd.com', 'jw8hk.com', 'jw8thai7.com'],
            ph: ['jw8ph.com', 'jw8ph1.com', 'jw8ph2.com', 'jw8ph3.com', 'jw8ph.co', 'jw8thai7.com'],
            in: ['jw8inr.com', 'wicjw8.com', 'keyjw8.com', 'jeetjw8.com', 'evojw8.com', 'cricjw8.com', 'playjw8.fun', 'jw8wining.xyz', 'jw8thai7.com'],
            bd: ['jw8bd.com', 'jw8thai7.com', 'jw8bd.online', 'jw8bd.org', 'jw8bd.net'],
            np: ['jw8npl.com', 'jw8thai7.com', 'jw8np.online', 'jw8np.net', 'jw8np.site']
        },
        FORCE_LOCALES_DOMAIN: {
            "th-th": ['jw8thb3.com', 'jwttai.com', 'jw8thb2.com', 'jw8vip.net', 'jw8thai4.com', 'jw8thai5.com', 'jw8thbvip.com', 'jae8.com', 'jut8.com', 'jiw8.com', 'jor8.com', 'jod8.com', 'jw8thai6.com', 'jw8thb.com', 'jaa8.net', 'jew88.com', 'jot88.com', 'juut8.com', 'jorr8.com', 'jiiw8.com', 'jw8thai7.com', 'j8th.com', 'jth8.com', 'jtt8.com', 'jaf8.com', 'jtp8.com', 'jttb8.com', 'jpa8.com'],
            "ms-my": ['jw8games.com', 'jw8thai7.com'],
            "en-my": ['jw8my.site', 'jw8my.com', 'jw8myr.com', 'jw8mys.com', 'jw19my.com', 'jw20my.com', 'jw21my.com', 'jw22my.com', 'jw23my.com', 'jw24my.com', 'jw25my.com', 'jw26my.com', 'jw27my.com', 'jw28my.com', 'jw29my.com', 'jw8mas.com', 'jw8my1.com', 'jw8kol.com', 'jw8my2.com', 'jw8fb.life', 'jw8.info', 'jw8.website', 'casualtalkielive.com', 'jw8game.fun', 'freekreditmyr1.com', 'jw8plays.com', 'jw8thai7.com'],
            "id-id": ['amaizingwool.com', 'jw8indo.com', 'jw8idr.com', 'jw8idn.com', 'jw8id.com', 'jw8cuan.com', 'jw8bossku.com', 'jw8indo1.com', 'jw8top1.com', 'jw8indo2.com', 'jw8indo3.com', 'jw8indo4.com', 'jw8indo5.com', 'jw8indo6.com', 'jw8thai7.com'],
            "tl-ph": ['jw8ph.com', 'jw8ph1.com', 'jw8ph2.com', 'jw8ph3.com', 'jw8ph.co', 'jw8thai7.com'],
            "en-sg": ['jw8sg.com', 'jw8sgd.com', 'jw8sgd.net', 'jw8sg.online', 'jw8sg1.com', 'jw8sgd1.com', 'jw8sgd1.net', 'jw8thai7.com', 'jw8sg1.online'],
            "hi-in": ['jw8inr.com', 'wicjw8.com', 'keyjw8.com', 'jeetjw8.com', 'evojw8.com', 'cricjw8.com', 'playjw8.fun', 'jw8wining.xyz', 'jw8thai7.com'],
            "bn-bd": ['jw8bd.com', 'jw8thai7.com', 'jw8bd.online', 'jw8bd.org', 'jw8bd.net'],
            "ne-np": ['jw8npl.com', 'jw8thai7.com', 'jw8np.online', 'jw8np.net', 'jw8np.site']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true,
        TRACKER: {
            pvt: [],
            pub: []
        },
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'jw8thb3.com,jw8sgd.net,jw8thb2.com,amaizingwool.com,jw8kamer.com,jwttai.com,jw8my.site,jw8kh.com,jw8hkd.com,jw8hk.com,jw8km.com,jw8aud.com,jw8.com,jw8thai.com,jw8thailand.com,jw8thb.com,jw8indo.com,jw8idr.com,jw8idn.com,jw8myr.com,jw8id.com,jw8viet.com,jw8vn.com,jw8mys.com,jw8my.com,jw8krw.com,jw8kr.com,jw8sg.com,jw8sgd.com,jw8thai.asia,jw8thai2.com,jw8thb1.com,jw8thai3.com,jw19my.com,jw20my.com,jw21my.com,jw22my.com,jw23my.com,jw24my.com,jw25my.com,jw26my.com,jw27my.com,jw28my.com,jw29my.com,jw8mas.com,jw8my1.com,jw8kol.com,jw8thgig.com,jw8my2.com,jw8khvip.com,jw8fb.life,jw8thai4.com,jw8.info,jw8.website,casualtalkielive.com,jw8khgig.com,jw8games.com,jw8game.fun,freekreditmyr1.com,jw8cuan.com,jw8bossku.com,jw8indo1.com,jw8top1.com,jw8vip.net,localhost:3000,jw8plays.com,jw8ph.com,jw8ph1.com,jw8ph2.com,jw8ph3.com,jw8ph.co,jw8sg.online,jw8thai5.com,jw8thbvip.com,jae8.com,jut8.com,jiw8.com,jor8.com,jod8.com,jw8thai6.com,jaa8.net,jew88.com,jot88.com,juut8.com,jorr8.com,jiiw8.com,jw8inr.com,wicjw8.com,keyjw8.com,jeetjw8.com,evojw8.com,cricjw8.com,jw8bd.com,jw8npl.com,playjw8.fun,jw8wining.xyz,jw8sg1.com,jw8sgd1.com,jw8sgd1.net,jw8indo2.com,jw8indo3.com,jw8indo4.com,jw8indo5.com,jw8indo6.com,jw8thai7.com,jw8thb4.com,jwwtai.com,jwtthai.com,jew78.com,jw8sg1.online,j8th.com,jth8.com,jtt8.com,jaf8.com,jtp8.com,jw8np.online,jw8np.net,jw8np.site,jttb8.com,jpa8.com,jw8bd.online,jw8bd.org,jw8bd.net',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,www,member,test',
    SEO_SCRIPTS: [
        {
            "id": 1,
            "domain": "jw8thai7.com",
            "header_script": `<script type="application/ld+json">
          {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://www.jw8thai7.com/th-th/",
                "url": "https://www.jw8thai7.com/th-th/",
                "name": "JW8 ไทย เว็บออนไลน์อันดับ 1 ของเอเชีย ล็อคอินวันนี้รับฟรี 100",
                "headline": "JW8 ไทย เว็บออนไลน์อันดับ 1 ของเอเชีย ล็อคอินวันนี้รับฟรี 100",
                "description": "JW8 ประเทศไทย เว็บคาสิโนออนไลน์ ดีที่สุดในเอเชีย! โบนัสเพียบ! สมัครสมาชิกวันนี้ รับฟรี 300  JW8Thai",
                "inLanguage": "th",
                "datePublished": "2024-06-07T10:30:00Z",
                "image": {
                  "@type": "ImageObject",
                  "url": "https://www.jw8thai7.com/public/html/logo/img_logo_150.png"
                },
                "author": { "@id": "https://www.jw8thai7.com/th-th/#identity" },
                "creator": { "@id": "https://www.jw8thai7.com/th-th/#creator" },
                "publisher": { "@id": "https://www.jw8thai7.com/th-th/#creator" },
                "copyrightHolder": { "@id": "https://www.jw8thai7.com/th-th/#identity" },
                "copyrightYear": "2024",
                "mainEntityOfPage": "https://www.jw8thai7.com/th-th/"
              },
              {
                "@id": "https://www.jw8thai7.com/th-th/#identity",
                "@type": "Organization",
                "name": "JW8"
              },
              {
                "@id": "https://www.jw8thai7.com/th-th/#creator",
                "@type": "Organization",
                "name": "JW8",
                "url": "https://www.jw8thai7.com/th-th/"
              },
              {
                "@type": "BreadcrumbList",
                "name": "Breadcrumbs",
                "description": "รายการ Breadcrumbs",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "JW8",
                    "item": "https://www.jw8thai7.com/th-th/"
                  }
                ]
              }
            ]
          }
          </script>`,
            "homepage_script": "",
            "language": "th-th"
        },
        {
            "id": 2,
            "domain": "jw8thai7.com",
            "header_script": `<script type="application/ld+json">
            {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebPage",
                  "@id": "https://www.jw8thai7.com/en-th/",
                  "url": "https://www.jw8thai7.com/en-th/",
                  "name": "JW8 Thailand | Asia's #1 Online Casino - Free 100 on Login!",
                  "headline": "JW8 Thailand | Asia's #1 Online Casino - Free 100 on Login!",
                  "description": "JW8 Thailand is Asia's top online casino with slots, live casino, sports betting, and more. Sign up now and get a free 300 bonus!",
                  "inLanguage": "en",
                  "datePublished": "2024-06-07T10:30:00Z",
                  "image": {
                    "@type": "ImageObject",
                    "url": "https://www.jw8thai7.com/public/html/logo/img_logo_150.png"
                  },
                  "author": { "@id": "https://www.jw8thai7.com/en-th/#identity" },
                  "creator": { "@id": "https://www.jw8thai7.com/en-th/#creator" },
                  "publisher": { "@id": "https://www.jw8thai7.com/en-th/#creator" },
                  "copyrightHolder": { "@id": "https://www.jw8thai7.com/en-th/#identity" },
                  "copyrightYear": "2024",
                  "mainEntityOfPage": "https://www.jw8thai7.com/en-th/"
                },
                {
                  "@id": "https://www.jw8thai7.com/en-th/#identity",
                  "@type": "Organization",
                  "name": "JW8"
                },
                {
                  "@id": "https://www.jw8thai7.com/en-th/#creator",
                  "@type": "Organization",
                  "name": "JW8",
                  "url": "https://www.jw8thai7.com/en-th/"
                },
                {
                  "@type": "BreadcrumbList",
                  "name": "Breadcrumbs",
                  "description": "Breadcrumb navigation list",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "JW8",
                      "item": "https://www.jw8thai7.com/en-th/"
                    }
                  ]
                }
              ]
            }
            </script>`,
            "homepage_script": "",
            "language": "en-th"
        }
    ],
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-5RGPVBSEYF'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'jw8kh.com',
                trackers: {
                    google_site_verification: 'FLpBfa5nSb2AltAEHIybnmzlpCxjZfMMIgPO192Fjmo'
                }
            }, {
                domain: 'amaizingwool.com',
                trackers: {
                    google_site_verification: 'YaqbNkh6fS03-SLjzmcfcPxtAkX5HwjBc8uY0FpArkc'
                }
            }, {
                domain: 'jw8sgd.net',
                trackers: {
                    gtag_manager_id: 'GTM-MDNHZ29H',
                }
            }, {
                domain: 'jw8inr.com',
                trackers: {
                    gtag_manager_id: 'GTM-K95XQ4T8',
                }
            }, {
                domain: 'jw8bd.com',
                trackers: {
                    gtag_manager_id: 'GTM-WDBQCRFF',
                }
            }, {
                domain: 'jw8npl.com',
                trackers: {
                    gtag_manager_id: 'GTM-W2GL9DP6',
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.jw8thb.com/',
    API_DOMAIN_V3: 'https://v3-api.jw8.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'U1VIQ0RJVVdfSnc4OkRJRUojQ0p1ODNodjh5Mw==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'JW8ITY0UL0S3',
    MERCHANT_OP_LINK: 'jw8',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'jw8',
    CRM_AUTH_KEY: 'enn)]=cBAFks.x=Q{rFEXQz{b]43(AVy~R6P#&WW',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'ms-my',
            name: 'Bahasa Melayu',
            file: 'ms.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM',
            isCountryDefault: true
        }, {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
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
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
            isCountryDefault: true
        }, {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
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
    extendPublicFolder: 'jw8',
    deposit: 4,
    authReg: 8,
    login: 15,
    register: 27,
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
    announcement: 4,
    withdrawal: 1,
    luckySpin: 1,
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
            "url": "https://jw8.com/manifest.webmanifest",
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