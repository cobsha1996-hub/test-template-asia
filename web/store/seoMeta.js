import { defineStore } from 'pinia'

import { getJSON } from '~/assets/js/cache'
import getDomainCountry from '@/assets/js/getDomainCountry'

export const useSeoMetaStore = defineStore('seoMeta', {
    state: () => {
        return {
            metaLoading: true,
            metaData: [],
            metaContent: {},
            metaCanonical: [],

            footerLoading: true,
            footerData: [],
            footerContent: '',
            footerContentType: '',
        }
    },
    actions: {
        async initSeoMeta(config, $getData, cacheKey, resData, resFetching) {
            if (process.server) {
                const res = await $getData(config.public.SEO_JSON, cacheKey)
                resData.value = !res ? [] : res

                if (config.public.SEO_JSON_EXTRA) {
                    const res2 = await $getData(config.public.SEO_JSON_EXTRA, `${cacheKey}_extra`)
                    if (res2) {
                        resData.value.push(...res2)
                    }
                }
                const res3 = await $getData(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/seo/blog.json`, `${cacheKey}_blog`)
                if (res3) {
                    resData.value.push(...res3)
                }
            } else {
                const res = await getJSON(config.public.SEO_JSON, cacheKey)
                resData.value = !res.status ? [] : res.data

                if (config.public.SEO_JSON_EXTRA) {
                    const res2 = await getJSON(config.public.SEO_JSON_EXTRA, `${cacheKey}_extra`)
                    if (res2.status) {
                        resData.value.push(...res2.data)
                    }
                }
                const res3 = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/seo/blog.json`, `${cacheKey}_blog`)
                    const blogArray = Array.isArray(res3?.data) ? res3.data : [];

                    const filteredData = blogArray.filter(
                        item => item && typeof item === 'object' && item.title && item.description
                    );

                    if (filteredData.length) {
                        resData.value.push(...filteredData)
                }
            }

            resFetching.value = false
            this.metaData = resData.value
        },
        async initSeoMetaCanonical(config, $getData, cacheKey, resData, resFetching) {
            if (process.server) {
                const res = await $getData(`${config.public.PUBLIC_FE_BUCKET}frontend/${config.public.ENV == 'production' ? 'production' : 'staging'}/custom_canonical.json`, cacheKey)
                resData.value = !res ? [] : res
            } else {
                const res = await getJSON(`${config.public.PUBLIC_FE_BUCKET}frontend/${config.public.ENV == 'production' ? 'production' : 'staging'}/custom_canonical.json`, cacheKey)
                resData.value = !res.status ? [] : res.data
            }

            resFetching.value = false
            this.metaCanonical = resData.value
        },
        setSeoMeta(config, isMobile, route, mainStore, $i18n, domain, language, title, titleFallback, isDesktop, isIos) {
            const { t, locale, locales } = $i18n

            let metaExtract = [];
            let metaExtract2 = {};

            metaExtract = this.metaData.filter(meta => meta.language?.toUpperCase() == language.toUpperCase() && meta.url?.toUpperCase() == title.toUpperCase() && (typeof meta.domain == 'object' && Array.isArray(meta.domain) ? (meta.domain.length != 0 ? meta.domain.some((e) => { return domain.endsWith(e) }) : true) : typeof meta.domain == 'string' ? domain.endsWith(meta.domain) : typeof meta.domain == 'undefined'));

            if (metaExtract.length !== 0) {
                let metaMatchingData = metaExtract.find((meta) => {
                    const metaDomain = meta.domain;
                    if (Array.isArray(metaDomain)) {
                        return metaDomain.length > 0 && metaDomain.some((e) => domain.endsWith(e));
                    }
                    if (typeof metaDomain === 'string') {
                        return domain.endsWith(metaDomain);
                    }
                    return false; // skip undefined or empty domains in first pass
                });
                // Fallback: no domain match, use one with undefined or empty domain
                if (!metaMatchingData) {
                    metaMatchingData = metaExtract.find((meta) => {
                        const metaDomain = meta.domain;
                        return (
                            typeof metaDomain === 'undefined' ||
                            (Array.isArray(metaDomain) && metaDomain.length === 0)
                        );
                    });
                }
                // Final fallback: only one item
                if (!metaMatchingData && metaExtract.length === 1) {
                    metaMatchingData = metaExtract[0];
                }
                this.metaContent = metaMatchingData;
            }
            else if (titleFallback != title) {
                metaExtract2 = this.metaData.filter(meta => meta.language?.toUpperCase() == language.toUpperCase() && meta.url?.toUpperCase() == titleFallback.toUpperCase())?.[0] || {};
                if (Object.keys(metaExtract2).length !== 0) {
                    this.metaContent = metaExtract2
                }
            }

            if (metaExtract.length == 0 && Object.keys(metaExtract2).length == 0) {
                this.metaContent = {}
            }

            let metaObject = {
                bodyAttrs: {
                    class: computed(() => { return `${mainStore.noScrollCount > 0 ? 'no-scroll' : ''} ${mainStore.lang} ${isMobile ? 'mobile' : 'desktop'} ${isIos ? 'ios' : ''}` })
                },
                htmlAttrs: {
                    lang: mainStore.lang,
                    class: computed(() => { return `${$i18n.localeProperties.value?.currency} ${config.public.ENV == 'production' ? 'production' : 'staging'}` })
                },
                title: null,
                link: [],
                meta: []
            }

            try {
                var linkPath = "";

                if (config.public?.REMOVE_LINKPATH) {
                    linkPath = "";
                } else if (title == 'home') {
                    linkPath = "";
                } else if (title == 'luckyspin') {
                    linkPath = '/lucky-spin';
                } else if (title == 'download') {
                    linkPath = '/app';
                } else {
                    linkPath = `/${title}`;
                }

                let metas = []
                let [lang, country] = locale.value.split('-')
                if (!lang) lang = 'en'

                let mainDomain = domain
                if (typeof config.public.MAIN_DOMAIN == 'string' && config.public.MAIN_DOMAIN != '') {
                    mainDomain = config.public.MAIN_DOMAIN
                }
                else if (typeof config.public.MAIN_DOMAIN == 'object' && config.public.MAIN_DOMAIN[country]) {
                    mainDomain = config.public.MAIN_DOMAIN[country]
                }

                // alternate 
                let alternateDomain = domain
                if (typeof config.public.ALTERNATE_URL_DOMAIN == 'string' && config.public.ALTERNATE_URL_DOMAIN != '') {
                    alternateDomain = config.public.ALTERNATE_URL_DOMAIN
                }

                let getLocale = config.public.DEFAULT_LOCALE;
                let canonicalLocale = locale.value;
                if (config.public.MERCHANT == 'jaya11') {
                    let getCountryCode = ''
                    if (config.public.LOCALES_DOMAIN && typeof config.public.LOCALES_DOMAIN == 'object') {
                        for (let cl in config.public.LOCALES_DOMAIN) {
                            for (let i = 0; i < config.public.LOCALES_DOMAIN[cl].length; i++) {
                                if (domain.endsWith(config.public.LOCALES_DOMAIN[cl][i])) {
                                    if (typeof config.public.MAIN_DOMAIN == 'object' && config.public.MAIN_DOMAIN[cl]) {
                                        mainDomain = config.public.MAIN_DOMAIN[cl]
                                    }
                                    getCountryCode = cl
                                }
                            }
                        }
                    }

                    var filterMatchedCountry = locales.value.filter(obj => obj.countryCode == getCountryCode);
                    if (filterMatchedCountry) {
                        var findSetCountryDefault = filterMatchedCountry.find(obj => obj.isCountryDefault);
                        if (findSetCountryDefault && findSetCountryDefault.code) {
                            getLocale = findSetCountryDefault.code;
                        }
                    }
                    canonicalLocale = getLocale;
                }

                let links = [{
                    rel: 'alternate',
                    href: `${alternateDomain}/${getLocale}${linkPath}`,
                    hreflang: 'x-default'
                }, {
                    rel: 'canonical',
                    href: `${mainDomain}/${canonicalLocale}${linkPath}`
                }]

                /*  Find the country that current domain belongs to
                    by default the country is set based on locale.value, e.g. en-th means country is th.
                    However, the seo meta should be based on domain, and each domain belongs to a country.
                    e.g. if current url is 22winph1.com/en-th/, then we need to set country as ph instead of th
                    because 22winph1.com is for philippines
                */

                let domainCountry = country
                let domainLang = lang
                let isLocaleValid = false
                if (config.public.LOCALES_DOMAIN) {
                    // find if current domain belong to a country
                    const matchedDomainCountry = getDomainCountry(config, domain)
                    if (matchedDomainCountry) {
                        domainCountry = matchedDomainCountry
                        /* check if {lang}-{domainCountry} is valid.
                            e.g. if lang = tl, and domainCountry = th
                            "tl-th" is not valid, revert to valid lang based on the domainCountry e.g. 'en-th'
                        */
                        let domainLocale = `${lang}-${domainCountry}`
                        let validLocales = {}
                        locales.value.forEach(l => {
                            if (!validLocales[l.countryCode]) {
                                validLocales[l.countryCode] = [l.code]
                            }
                            else {
                                validLocales[l.countryCode].push(l.code)
                            }
                            if (l.code == domainLocale) {
                                isLocaleValid = true
                            }
                        })

                        if (!isLocaleValid && validLocales[domainCountry] && validLocales[domainCountry].length > 0) { // domainLocale is not valid
                            const [validLocaleLang] = validLocales[domainCountry][0].split('-')
                            domainLang = validLocaleLang
                        }
                    }
                }

                // alternate links
                locales.value.forEach(l => {
                    if ((route.meta?.currencySensitive && l.countryCode == domainCountry) || !route.meta?.currencySensitive) {
                        if (typeof config.public.MAIN_DOMAIN == 'object' && config.public.MAIN_DOMAIN[l.countryCode]) {
                            alternateDomain = config.public.MAIN_DOMAIN[l.countryCode]
                        } else if (typeof config.public.ALTERNATE_URL_DOMAIN == 'string' && config.public.ALTERNATE_URL_DOMAIN != '') {
                            alternateDomain = config.public.ALTERNATE_URL_DOMAIN
                        }

                        if (config.public?.REMOVE_ALTERNATE_EN) {
                            var getLang = l.code.split('-')[0]
                            if (getLang != 'en') {
                                links.push({
                                    rel: 'alternate',
                                    href: `${alternateDomain}/${l.code}${linkPath}`,
                                    hreflang: l.code
                                })
                            }
                        } else {
                            links.push({
                                rel: 'alternate',
                                href: `${alternateDomain}/${l.code}${linkPath}`,
                                hreflang: l.code
                            })
                        }
                    }
                })

                //Custom Canonical & Alternate
                try {
                    if (this.metaCanonical && this.metaCanonical.length > 0) {
                        var customCanonicalData = [];
                        customCanonicalData = this.metaCanonical.filter(obj => obj.domain.some((e) => { return domain.endsWith(e) }));
                        if (customCanonicalData.length > 0) {
                            var priorityLocale = customCanonicalData.find(obj => obj.locale == locale.value);
                            if (priorityLocale) {
                                links = [
                                    {
                                        rel: priorityLocale.alternate_x_default.rel,
                                        href: `${priorityLocale.alternate_x_default.href}${linkPath}`,
                                        hreflang: priorityLocale.alternate_x_default.hreflang,
                                    }, {
                                        rel: priorityLocale.canonical.rel,
                                        href: `${priorityLocale.canonical.href}${linkPath}`,
                                    },
                                    ...priorityLocale.alternate.map(item => ({
                                        ...item,
                                        href: `${item.href}${linkPath}`
                                    }))
                                ]
                            } else {
                                links = [
                                    {
                                        rel: customCanonicalData[0].alternate_x_default.rel,
                                        href: `${customCanonicalData[0].alternate_x_default.href}${linkPath}`,
                                        hreflang: customCanonicalData[0].alternate_x_default.hreflang,
                                    }, {
                                        rel: customCanonicalData[0].canonical.rel,
                                        href: `${customCanonicalData[0].canonical.href}${linkPath}`,
                                    },
                                    ...customCanonicalData[0].alternate.map(item => ({
                                        ...item,
                                        href: `${item.href}${linkPath}`
                                    }))
                                ]
                            }
                        }
                    }
                }
                catch (err) {

                }

                // title, description, keywords
                if (this.metaContent) {
                    metaObject.title = this.metaContent.title
                    metas = [{
                        name: 'title',
                        content: this.metaContent.title
                    }, {
                        name: 'description',
                        content: this.metaContent.description
                    }, {
                        name: 'keywords',
                        content: this.metaContent.keyword
                    }, {
                        name: 'og:title',
                        content: this.metaContent.title
                    }, {
                        name: 'og:description',
                        content: this.metaContent.description
                    }, {
                        name: 'og:keywords',
                        content: this.metaContent.keyword
                    }, {
                        name: 'twitter:title',
                        content: this.metaContent.title
                    }, {
                        name: 'twitter:description',
                        content: this.metaContent.description
                    }]
                }

                if (!metaObject.title) {
                    const defaultTitle = `${config.public.TITLE} | ${titleFallback ? t(titleFallback.replace(/-/g, '_')) : ''}`
                    metaObject.title = defaultTitle
                    metas = [{
                        name: 'title',
                        content: defaultTitle
                    }, {
                        name: 'og:title',
                        content: defaultTitle
                    }, {
                        name: 'twitter:title',
                        content: defaultTitle
                    }]
                }

                // get host
                let host = mainDomain
                try {
                    let domainInfo = new URL(mainDomain)
                    if (domainInfo && domainInfo.host) {
                        host = domainInfo.host.replace('www.', '')
                    }
                }
                catch (err) { }

                metas.push({
                    name: 'og:url',
                    content: `${mainDomain}/${locale.value}${linkPath}`
                }, {
                    name: 'og:type',
                    content: 'website'
                }, {
                    name: 'twitter:card',
                    content: 'summary_large_image'
                }, {
                    name: 'twitter:domain',
                    content: host
                }, {
                    name: 'twitter:url',
                    content: `${mainDomain}/${locale.value}${linkPath}`
                }, {
                    name: 'og:image',
                    property: 'og:image',
                    content: config.public.SHARE_PREVIEW_IMG?.[locale.value] ? `${domain}/${config.public.MERCHANT}/img/share_preview/${config.public.SHARE_PREVIEW_IMG?.[locale.value]}` : ['staging', 'production'].includes(config.public.ENV) ? `${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/member_site/512x512_favicon.png` : `${domain}/${config.public.MERCHANT}/pwa-512x512.png`
                }, {
                    name: 'og:image_secure_url',
                    property: 'og:image_secure_url',
                    content: config.public.SHARE_PREVIEW_IMG?.[locale.value] ? `${domain}/${config.public.MERCHANT}/img/share_preview/${config.public.SHARE_PREVIEW_IMG?.[locale.value]}` : ['staging', 'production'].includes(config.public.ENV) ? `${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/member_site/512x512_favicon.png` : `${domain}/${config.public.MERCHANT}/pwa-512x512.png`
                }, {
                    name: 'twitter:image',
                    property: 'twitter:image',
                    content: config.public.SHARE_PREVIEW_IMG?.[locale.value] ? `${domain}/${config.public.MERCHANT}/img/share_preview/${config.public.SHARE_PREVIEW_IMG?.[locale.value]}` : ['staging', 'production'].includes(config.public.ENV) ? `${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/member_site/512x512_favicon.png` : `${domain}/${config.public.MERCHANT}/pwa-512x512.png`
                })

                let needIndex = domainCountry == country
                config.public.NO_INDEX_DOMAIN.forEach(d => {
                    if (domain.indexOf(d) > -1) {
                        needIndex = false
                    }
                })
                if (config.public.ENV != 'production') {
                    needIndex = false
                }

                metas.push({
                    name: 'robots',
                    content: needIndex ? 'index,follow' : 'noindex,nofollow'
                }, {
                    name: 'googlebot',
                    content: needIndex ? 'index,follow' : 'noindex,nofollow'
                })
                metaObject.link = links
                metaObject.meta = metas
            } catch (err) {
                console.log(err)
            }
            finally {
                this.metaLoading = false;
                return metaObject
            }
        },
        async initSeoMetaFooter(config, $getData, cacheKey, resData, resFetching) {
            if (process.server) {
                const res = await $getData(config.public.FOOTER_URL, cacheKey)
                resData.value = !res ? [] : res

                if (config.public.FOOTER_URL_EXTRA) {
                    const res2 = await $getData(config.public.FOOTER_URL_EXTRA, `${cacheKey}_extra`)
                    if (res2) {
                        resData.value.push(...res2)
                    }
                }
            } else {
                const res = await getJSON(config.public.FOOTER_URL, cacheKey)
                resData.value = !res.status ? [] : res.data

                if (config.public.FOOTER_URL_EXTRA) {
                    const res2 = await getJSON(config.public.FOOTER_URL_EXTRA, `${cacheKey}_extra`)
                    if (res2.status) {
                        resData.value.push(...res2.data)
                    }
                }
            }

            resFetching.value = false
            this.footerData = resData.value
        },
        setSeoMetaFooter(config, domain, language, title, titleFallback, useH1Fallback) {
            let footExtract = [];
            let footExtract2 = '';
            let footExtractType = '';

            footExtract = this.footerData.filter(footer => footer.language?.toUpperCase() == language?.toUpperCase() && footer.title?.toUpperCase() == title?.toUpperCase() && (typeof footer.domain == 'object' && Array.isArray(footer.domain) ? (footer.domain.length != 0 ? footer.domain.some((e) => { return domain.endsWith(e) }) : true) : typeof footer.domain == 'string' ? domain.endsWith(footer.domain) : typeof footer.domain == 'undefined'));
            footExtractType = this.footerData.filter(footer => footer.language?.toUpperCase() == language?.toUpperCase() && footer.title?.toUpperCase() == title?.toUpperCase())?.[0]?.display_type || '';

            if (footExtract.length !== 0) {
                let metaMatchingData = footExtract.find((footer) => {
                    const footerDomain = footer.domain;

                    if (Array.isArray(footerDomain)) {
                        return footerDomain.length > 0 && footerDomain.some((e) => domain.endsWith(e));
                    }

                    if (typeof footerDomain === 'string') {
                        return domain.endsWith(footerDomain);
                    }

                    return false; // skip undefined or empty domains in first pass
                });

                // Fallback: no domain match, use one with undefined or empty domain
                if (!metaMatchingData) {
                    metaMatchingData = footExtract.find((footer) => {
                        const footerDomain = footer.domain;
                        return (
                            typeof footerDomain === 'undefined' ||
                            (Array.isArray(footerDomain) && footerDomain.length === 0)
                        );
                    });
                }
                // Final fallback: only one item
                if (!metaMatchingData && footExtract.length === 1) {
                    metaMatchingData = footExtract[0];
                }

                this.footerContent = metaMatchingData?.content;
                this.footerContentType = footExtractType || '';
            }
            else if (useH1Fallback) {
                const matchedTitle = this.metaData.find(meta => meta.language == language && meta.url == title);
                if (matchedTitle && matchedTitle.title) {
                    footExtract = `<h1>${matchedTitle.title}</h1>`
                    this.footerContent = `<h1>${matchedTitle.title}</h1>`
                    this.footerContentType = footExtractType || '';
                }
            }

            if ((titleFallback != title) && (footExtract === null || footExtract === '' || (Array.isArray(footExtract) && footExtract.length === 0) || (typeof footExtract === 'object' && footExtract !== null && !Array.isArray(footExtract) && Object.keys(footExtract).length === 0))) {
                footExtract2 = this.footerData.filter(footer => footer.language == language && footer.title == titleFallback)?.[0]?.content || '';
                if (footExtract2) {
                    this.footerContent = footExtract2
                    this.footerContentType = footExtractType || '';
                }
            }

            if (footExtract.length == 0 && footExtract2 == '') {
                this.footerContent = ''
                this.footerContentType = '';
            }

            this.footerLoading = false;
        }
    }
})