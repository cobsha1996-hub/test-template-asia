const config = useRuntimeConfig()
const env = config.public.ENV == 'production' ? 'production' : 'staging'
let currencies = []
let gotProviders = false

config.LOCALES.forEach(l => {
    let matchedCurrency = currencies.find(c => c.currency == l.currency)
    if (!matchedCurrency) {
        currencies.push({
            currency: l.currency,
            locales: [l.code],
            url: `${config.public.PUBLIC_FE_BUCKET}backend/${env}/game/${l.currency}/getProvider.json.gz`,
            providers: {}
        })
    }
    else {
        matchedCurrency.locales.push(l.code)
    }
})

export default defineEventHandler(async (event) => { // cannot use cachedEventHandler because getRequestURL will return localhost
    const { pathname, origin, protocol } = getRequestURL(event)
    const method = getMethod(event)
    if (method == 'GET' && (pathname == '/sitemap.xml')) {
        console.log('{ pathname, origin, protocol }', { pathname, origin, protocol })

        setResponseHeaders(event, {
            'Content-Type': 'application/xml'
        })

        const domain = origin.replace(`${protocol}//`, '')
        const minimalDomains = [
            'www.aw8myplay.com',
            'www.aw8myplay1.com',
            'www.aw8game.online',
            'www.aw8promyr.com',
            'www.w108.com',
            'www.jayabaji.online',
            'www.jayabaji.me',
            'www.aw8sgdplay.com',
            'www.aw8playsg.com',
            'www.aw8pro.online',
            'www.aw8prosgd.com',
            'www.gcwin99v1.com',
            'www.gc99live.com',
            'www.gc99thai3.com',
            'www.gc99vip.com',
            'www.gcwin99.com',
            'www.gcwin999.com',
            'www.gcwin99app.com',
            'www.gcwin99b.com',
            'www.gcwin99bet.com',
            'www.gcwin99c.com',
            'www.gcwin99thai.org',
            'www.gcwin99thailand.com',
            'www.gcwin99v4.com',
            'www.gcwin99v5.com',
            'www.gcwin99v6.com',
            'www.gcwinth.com',
            'www.ime88.org',
            'www.ime88.net',
            'www.ime88.online',
            'www.khalti88.org',
            'www.khalti88.net',
            'www.khalti88.online',
            'www.nex191.net',
            'www.nex191.co',
            'www.nex191v1.com',
            'www.aw8pro-irn1.com',
            'www.nex789.co',
            'www.nex789.vip',
            'www.nex789v2.com',
            'www.nex789v3.com',
            'www.nex789c.com',
            'www.nex789a.com',
            'www.nex789b.com',
            'www.nex789.pro',
            'www.aw8pro.org',
            'www.aw8prosg.com',
            'www.nex855.com',
            'www.nex855.net',
            'www.nex855.vip',
            'www.nex855v3.com',
            'www.nex855v2.com',
            'www.nex855.org',
            'www.nex855m1.com',
            'www.nex855.club',
            'www.nex855v1.com',
            'www.nex855.casino',
            'www.nex855.mobi',
            'www.jw8np.online',
            'www.jw8np.net',
            'www.jw8np.site',
            'www.jw8bd.online',
            'www.jw8bd.org',
            'www.jw8bd.net',
            'www.yufa88v1.com',
            'www.yufa88v2.com',
            'www.yufa88v3.com',
            'www.yufa88.vip',
            'www.yufa.win'
        ]
        if (minimalDomains.includes(domain)) {
            return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n</urlset>`
        }

        try {
            if (!gotProviders) {
                const providersApi = await Promise.all(currencies.map(c => $fetch(c.url, { parseResponse: JSON.parse })))
                providersApi.forEach((providerData, i) => {
                    currencies[i].providers = providerData
                })
                gotProviders = true
            }
        }
        catch (err) {
            console.log(err)
        }
        finally {
            const pages = ['', // home page
                '/promotions',
                '/lucky-spin',
                '/vip',
                '/angpow',
                '/terms-and-conditions',
                '/privacy-policy',
                '/responsible-gaming',
                '/disconnect-policy',
                '/faq',
                '/about-us',
                '/contact-us',
            ]
            if (['www.npr108.com','www.jayabaji.net'].includes(domain)) {
                pages.push('/app', '/blog' ,'/lottery')
            }
            if (['www.gcwin99a.com','www.ime88.com','www.khalti88.com','www.nex789v1.com','www.aw8th1.com','www.aw8th2.com','www.aw8playmy.com','www.aw8sgdplay1.com','www.nex855.co','www.jw8npl.com','www.jw8bd.com','www.yufa88.com'].includes(domain)) {
                pages.push('/slot', '/live' ,'/sport','/esport','/fish','/card','/lottery','/cockfight','/instantwin','/app','/blog')
            }
            if (['www.jw8thai7.com'].includes(domain)) {
                pages.push('/blog')
            }

            const generateURLEntryXML = (locale, path) => {
                let pathBegin = Array.isArray(path.split('/')) && path.split('/')[1] ? path.split('/')[1] : '';
                let getSecondPath = Array.isArray(path.split('/')) && path.split('/')[2] ? path.split('/')[2] : '';
                let xmlEntry = "";
                if (['www.pesobets2.ph'].includes(domain)) {

                    // const today = new Date();
                    // const yyyy = today.getFullYear();
                    // let mm = today.getMonth() + 1; // Months start at 0!
                    // let dd = today.getDate();
                    // if (dd < 10) dd = '0' + dd;
                    // if (mm < 10) mm = '0' + mm;
                    // const formattedToday = yyyy + '-' + mm + '-' + dd;

                    xmlEntry = `\n  <url>\n    <loc>${origin}/${locale}${path}</loc>`
                    xmlEntry += `\n    <lastmod>2025-01-07</lastmod>`
                    xmlEntry += `\n    <changefreq>weekly</changefreq>`
                    xmlEntry += `\n    <priority>0.5</priority>\n  </url>`
                }else if (['www.jw8thai7.com'].includes(domain)) {
                    const origin = `https://${domain}`;
                    let priority = ['/', '/th-th', '', '/en-th'].includes(path) ? '1.0' : '0.8';

                    if ((locale == 'th-th' || locale == 'en-th')) {
                        xmlEntry = `\n  <url>\n    <loc>${origin}/${locale}${path}</loc>`;
                        xmlEntry += `\n    <lastmod>2025-06-30</lastmod>`;
                        xmlEntry += `\n    <changefreq>daily</changefreq>`;
                        if (locale == 'th-th' && path == '/blog') {
                            xmlEntry += `\n    <priority>1.0</priority>\n  </url>`;
                        } else {
                            xmlEntry += `\n    <priority>${priority}</priority>\n  </url>`;
                        }
                    } else if (!locale && (path === '/' || path === '')) {
                        xmlEntry = `\n  <url>\n    <loc>${origin}</loc>`;
                        xmlEntry += `\n    <lastmod>2025-06-30</lastmod>`;
                        xmlEntry += `\n    <changefreq>daily</changefreq>`;
                        xmlEntry += `\n    <priority>1.0</priority>\n  </url>`;
                    }
                } else if (['www.jw8thai5.com'].includes(domain)) {
                    if (locale == 'th-th' || locale == 'en-th') {
                        xmlEntry = `\n  <url>\n    <loc>${origin}/${locale}${path}</loc>`
                        xmlEntry += `\n    <changefreq>daily</changefreq>`
                        xmlEntry += `\n    <priority>1.0</priority>\n  </url>`
                    }
                } else if (['www.peso88ph.com'].includes(domain)) {
                        const origin = `https://${domain}`;
                        const today = new Date(config.public.VERSION);
                        const yyyy = today.getFullYear();
                        let mm = today.getMonth() + 1;
                        let dd = today.getDate();
                        if (dd < 10) dd = '0' + dd;
                        if (mm < 10) mm = '0' + mm;
                        const formattedToday = `${yyyy}-${mm}-${dd}`;
                        if (['slot', 'card', 'fish', 'instantwin', 'bingo', 'cockfight', 'sport', 'live'].includes(pathBegin) && getSecondPath) {
                            xmlEntry = `\n  <url>\n    <loc>${origin}/${locale}/${pathBegin}/${getSecondPath.toUpperCase()}</loc>`;
                            xmlEntry = `\n  <url>\n<loc>${origin}/${locale}${path}</loc>`;
                            xmlEntry += `\n    <lastmod>${formattedToday}</lastmod>`;
                            xmlEntry += `\n    <changefreq>daily</changefreq>`;
                            xmlEntry += `\n    <priority>1.0</priority>\n  </url>`;
                            
                        }else if (locale) {
                            xmlEntry = `\n  <url>\n<loc>${origin}/${locale}${path}</loc>`;
                            xmlEntry += `\n    <lastmod>${formattedToday}</lastmod>`;
                            xmlEntry += `\n    <changefreq>daily</changefreq>`;
                            xmlEntry += `\n    <priority>1.0</priority>\n  </url>`;
                        }
                } else if (['www.aw8sgdplay1.com'].includes(domain)) {
                    if (locale == 'en-sg') {
                        const pathUrl = pathBegin ? `${origin}/${locale}/${pathBegin}` : `${origin}/${locale}`;
                        xmlEntry += `\n  <url>\n    <loc>${pathUrl}</loc>`;
                        // baseLocales.forEach(hreflang => {
                            const hrefUrl = pathBegin && getSecondPath ? `${origin}/${locale}/${pathBegin}/${getSecondPath.toUpperCase()}` : `${origin}/${locale}/${pathBegin}`;
                            xmlEntry += `\n    <xhtml:link rel="alternate" hreflang="${locale}" href="${hrefUrl}"/>`;
                        // });
                        xmlEntry += `\n  </url>\n`;
                    }
                }  else if (['www.gcwin99a.com','www.nex191.com','www.nex789v1.com','www.nex855.co','www.yufa88.com'].includes(domain)) {
                    if (locale == 'en-th' || locale == 'th-th') {
                        const baseLocales = ['en-th', 'th-th'];
                            const pathUrl = pathBegin ? `${origin}/${locale}/${pathBegin}` : `${origin}/${locale}`;
                            xmlEntry += `\n  <url>\n    <loc>${pathUrl}</loc>`;
                            baseLocales.forEach(hreflang => {
                                const hrefUrl = pathBegin && getSecondPath ? `${origin}/${hreflang}/${pathBegin}/${getSecondPath.toUpperCase()}` : `${origin}/${locale}/${pathBegin}`;
                                xmlEntry += `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${hrefUrl}"/>`;
                            });
                        xmlEntry += `\n  </url>\n`;
                    }
                } else if (['www.npr108.com', 'www.jayabaji.net','www.ime88.com' ,'www.khalti88.com','www.jw8npl.com','www.jw8bd.com'].includes(domain)) {
                    if (locale == 'en-np' || locale == 'ne-np') {
                        const baseLocales = ['en-np', 'ne-np'];
                            const pathUrl = pathBegin ? `${origin}/${locale}/${pathBegin}` : `${origin}/${locale}`;
                            xmlEntry += `\n  <url>\n    <loc>${pathUrl}</loc>`;
                            baseLocales.forEach(hreflang => {
                                const hrefUrl = pathBegin && getSecondPath ? `${origin}/${hreflang}/${pathBegin}/${getSecondPath.toUpperCase()}` : `${origin}/${locale}/${pathBegin}`;
                                xmlEntry += `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${hrefUrl}"/>`;
                            });
                        xmlEntry += `\n  </url>\n`;
                    }
                } else if(['www.aw8playmy.com'].includes(domain)){
                     if (locale == 'en-my') {
                        const baseLocales = ['en-my'];
                            const pathUrl = pathBegin ? `${origin}/${locale}/${pathBegin}` : `${origin}/${locale}`;
                            xmlEntry += `\n  <url>\n    <loc>${pathUrl}</loc>`;
                            baseLocales.forEach(hreflang => {
                                const hrefUrl = pathBegin && getSecondPath ? `${origin}/${hreflang}/${pathBegin}/${getSecondPath.toUpperCase()}` : `${origin}/${locale}/${pathBegin}`;
                                xmlEntry += `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${hrefUrl}"/>`;
                            });
                            xmlEntry += `\n  </url>\n`;
                    }

                } else {
                    xmlEntry = `\n  <url>\n    <loc>${origin}/${locale}${path}</loc>`;
                    xmlEntry += `\n    <changefreq>daily</changefreq>`;
                    xmlEntry += `\n    <priority>1.0</priority>\n  </url>`;
                }
                return xmlEntry;
            }
            let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
            xml += generateURLEntryXML('', '')

            pages.forEach(p => {
                currencies.forEach(c => {
                    c.locales.forEach(l => {
                        xml += generateURLEntryXML(l, p)
                    })
                })
            })
            currencies.forEach(c => {
                c.locales.forEach(l => {
                    let providerCategories = Object.keys(c.providers)
                    providerCategories.forEach(category => {
                        if (category == 'others') return
                        xml += generateURLEntryXML(l, `/${category}`)
                        c.providers[category].forEach(p => {
                            xml += generateURLEntryXML(l, `/${category}/${p.providerName}`)
                        })
                    })
                })
            })
            xml += '\n</urlset>'
            return xml
        }
    }
})