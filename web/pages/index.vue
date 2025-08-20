<template>
    <MerchantHome></MerchantHome>
</template>

<script setup>
definePageMeta({
    layout: 'home'
})
const config = useRuntimeConfig()
const mainStore = useMainStore()
const route = useRoute()

let homePageScripts = []
let noscripts = []
if (config.public.ENV == 'production' && config.public.MERCHANT == '8mbets') {
    homePageScripts.push({
        hid: '8mbets-gtm',
        async: true,
        src: 'https://www.googletagmanager.com/gtag/js?id=G-FX7RZ1WCT7'
    },{
        hid: '8mbets-gtm-2',
        innerHTML: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-FX7RZ1WCT7');`
    })
}

if (config.public.ENV == 'production' && config.public.MERCHANT == 'dee99') {
    homePageScripts.push({
        hid: '8mbets-fbpixel',
        innerHTML: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '186557324447787');
fbq('init', '1321103745256593');
fbq('track', 'PageView');`
    })

    noscripts.push({
        innerHTML: `<img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=320305713950001&ev=PageView&noscript=1"
/>`
    })
}

useHead({
    script: homePageScripts,
    noscript: noscripts
})

const dashboardStore = useDashboardStore()
onActivated(() => {
    if (mainStore.isAutomation) {
        dashboardStore.init()
    }
})
</script>