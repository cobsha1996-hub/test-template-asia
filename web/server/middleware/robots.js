export default defineEventHandler((event) => {
    const config = useRuntimeConfig()
    const { pathname, origin, protocol } = getRequestURL(event)
    const method = getMethod(event)
    if (method == 'GET' && pathname == '/robots.txt') {
        setResponseHeaders(event, {
            'Content-Type': 'text/plain'
        })
        if (config.public.ENV == 'production') {
            let needIndex = true
            config.public.NO_INDEX_DOMAIN.forEach(d => {
                if (origin.indexOf(d) > -1) {
                    needIndex = false
                }
            })
            if (!needIndex) {
                return 'User-agent: *\nDisallow: /'
            }

            let domain = origin.replace(`${protocol}//`, '')
            config.SUBDOMAINS.split(',').forEach(e => {
                domain = domain.replace(`${e}.`, '')
            })

            let disallowPages = [];
            if (['jw8thai5.com'].includes(domain)) {
                disallowPages = ['deposit', 'withdrawal', 'promo-center', 'notifications', 'bet-history', 'mission-diary', 'referral-user', 'profile/', 'statement', 'account', 'language']
            } else {
                disallowPages = ['deposit', 'withdrawal', 'promo-center', 'notifications', 'bet-history', 'mission-diary', 'referral-user', 'profile/*', 'statement', 'account', 'language', 'live/HOME', 'live/Home', 'live/home']
            }
            let disallowText = ''
            disallowPages.forEach(p => {
                disallowText += `\nDisallow: /${p}`
            })
            let txtDomain = config.ROBOTS_TXT_DOMAIN || origin

            var domain1 = ['jw8thai5.com'];
            var domain2 = ['npr108.com', 'jayabaji.net', 'gcwin99a.com', 'ime88.com', 'khalti88.com', 'nex191.com', 'nex789v1.com', 'aw8playmy.com', 'aw8sgdplay1.com', 'nex855.co', 'jw8npl.com', 'jw8bd.com', 'yufa88.com'];
            var domain3 = ['aw8promyr.com', 'aw8myplay.com', 'aw8myplay1.com', 'aw8game.online', 'w108.com', 'jayabaji.online', 'jayabaji.me', 'gcwin99v1.com', 'gc99live.com', 'gc99thai3.com', 'gc99vip.com', 'gcwin99.com', 'gcwin999.com', 'gcwin99app.com', 'gcwin99b.com', 'gcwin99bet.com', 'gcwin99c.com', 'gcwin99thai.org', 'gcwin99thailand.com', 'gcwin99v4.com', 'gcwin99v5.com', 'gcwin99v6.com', 'gcwinth.com', 'aw8sgdplay.com', 'aw8pro.online', 'aw8prosgd.com', 'ime88.net', 'ime88.org', 'ime88.online', 'khalti88.org', 'khalti88.net', 'khalti88.online', 'nex191.net', 'nex191.co', 'nex191v1.com', 'aw8pro-irn1.com', 'nex789.co', 'nex789.vip', 'nex789v2.com', 'nex789v3.com', 'nex789c.com', 'nex789a.com', 'nex789b.com', 'nex789.pro', 'aw8pro.org', 'aw8prosg.com', 'aw8playsg.com', 'nex855.com', 'nex855.net', 'nex855.vip', 'nex855v3.com', 'nex855v2.com', 'nex855.org', 'nex855m1.com', 'nex855.club', 'nex855v1.com', 'nex855.casino', 'nex855.mobi', 'jw8np.online', 'jw8np.net', 'jw8np.site', 'jw8bd.online', 'jw8bd.org', 'jw8bd.net', 'yufa88v1.com', 'yufa88v2.com', 'yufa88v3.com', 'yufa88.vip', 'yufa.win'];
            
            if (domain1.some(item => item.endsWith(domain))) {
                return `Allow: /sitemap.xml\nAllow: /th-th/\nAllow: /en-th/\n${disallowText}\n\nSitemap: ${txtDomain}/sitemap.xml`
            } else if (domain2.some(item => item.endsWith(domain))) {
                return `User-agent: *\nAllow:/\nSitemap: ${txtDomain}/sitemap.xml`;
            } else if (domain3.some(item => item.endsWith(domain))) {
                return `User-agent: *\nAllow:/ `;
            } else {
                return `User-agent: *${disallowText}\n\nSitemap: ${txtDomain}/sitemap.xml`
            }
        }
        return 'User-agent: *\nDisallow: /'
    }
})