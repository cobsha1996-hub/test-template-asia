<template>
    <div>
        <div v-if="isMobile" class="flex items-center justify-center w-full sticky top-0 left-0 z-50 h-[55px] uppercase text-lg mobile-blog-header">
            <button @click="onBack" class="header_back_btn">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-back w-[14px] align-middle"></Icon>
                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                    <path fill="currentColor" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
            </button>
            {{ $t("blog_detail") }}
        </div>
        <MarqueeAnnounce v-if="!isMobile"></MarqueeAnnounce>

        <div class="blog-content-banner" :class="{ 'skeleton' : loading}">
            <img :src="checkImg(contentData.content_img)" :alt="`${contentData.content_img}`" loading="lazy" >
        </div>
        
        <div class="container">
            <div class="flex flex-col md:flex-row gap-3 md:gap-12 pt-7">
                <div class="basis-full md:basis-8/12"> 
                    <div class="flex justify-start"> 
                        <span class="blog-head-type items-center justify-center flex mt-0 md:mt-2 min-w-[70px] md:min-w-[80px] font-medium md:font-bold text-base py-[3px] md:py-[6px] px-[3px] md:px-[6px]" :class="{ 'skeleton h-6 w-20' : loading }">{{ contentData.type }}</span>
                    </div>
                   
                    <div class="blog-content-title font-bold text-xl mt-4" :class="{ 'skeleton h-7 w-1/2' : loading }">{{ contentData.title }}</div>

                    <div class="mt-4 flex gap-4">
                        <div class="blog-content-author flex gap-2 justify-center items-center">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-verify-profile"></Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 20 20">
                                <path d="M10,11.25A5.625,5.625,0,1,0,4.375,5.625,5.626,5.626,0,0,0,10,11.25Zm5,1.25H12.848a6.8,6.8,0,0,1-5.7,0H5a5,5,0,0,0-5,5v.625A1.875,1.875,0,0,0,1.875,20h16.25A1.875,1.875,0,0,0,20,18.125V17.5A5,5,0,0,0,15,12.5Z" fill="currentColor"/>
                            </svg>
                            <span class="text-base" :class="{ 'skeleton h-6 w-[50px]' : loading }">{{ contentData.author }}</span>
                        </div>
                        <div class="blog-content-publish-date flex gap-2 justify-center items-center">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-calendar"></Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="22.222" viewBox="0 0 20 22.222">
                                <path d="M11.167,13H8.944v2.222h2.222Zm4.444,0H13.389v2.222h2.222Zm4.444,0H17.833v2.222h2.222Zm2.222-7.778H21.167V3H18.944V5.222H10.056V3H7.833V5.222H6.722A2.212,2.212,0,0,0,4.511,7.444L4.5,23a2.222,2.222,0,0,0,2.222,2.222H22.278A2.229,2.229,0,0,0,24.5,23V7.444A2.229,2.229,0,0,0,22.278,5.222Zm0,17.778H6.722V10.778H22.278Z" transform="translate(-4.5 -3)" fill="currentColor"/>
                            </svg>
                            <span class="text-base" :class="{ 'skeleton h-6 w-[120px]' : loading }">{{ !loading ? formatDate(contentData.publish_date) : '' }}</span>
                        </div>
                        <button class="blog-content-share flex gap-2 justify-center items-center" @click="showSharePopUp = true">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-referral"></Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="16.663" viewBox="0 0 20 16.663">
                                <path d="M24.325,13.748,16.977,6.875a.376.376,0,0,0-.292-.125c-.229.01-.521.172-.521.417v3.447a.223.223,0,0,1-.187.214C8.672,11.947,5.594,17.414,4.506,23.09c-.042.224.26.432.4.255,2.666-3.359,5.91-5.551,11.04-5.593a.258.258,0,0,1,.219.25v3.385a.447.447,0,0,0,.755.276l7.4-6.993a.575.575,0,0,0,.182-.437A.7.7,0,0,0,24.325,13.748Z" transform="translate(-4.502 -6.749)" fill="currentColor"/>
                            </svg>
                            <span class="text-base" :class="{ 'skeleton h-6 w-[40px]' : loading }">{{ $t('share') }}</span>
                        </button>
                    </div>

                    <div class="mt-4 text-base overflow-clip">
                        <div class="hidden">{{ contentData.description }}</div>
                        <div v-if="!loading" class="reset-html" v-html="contentData.content"></div>
                        <div v-else>
                            <div v-for="i in 10" class="skeleton h-4 w-full mb-1"></div>
                        </div>
                    </div>
                </div>

                <div class="basis-full md:basis-4/12 pt-7 md:pt-0"> 
                    <div class="flex justify-start">
                        <div class="blog-head-title items-center justify-center flex mt-0 md:mt-2 min-w-[120px] md:min-w-[130px] font-medium md:font-bold text-base py-[5px] md:py-[10px] px-[10px] md:px-[20px]">
                            {{ $t("popular_blog") }}
                        </div>
                    </div>
                    <div class="blog-head-border border-b-[3px] mb-2 md:mb-4"></div>

                    <div :style="{  maxHeight: isMobile ? '100%' : blogPopularHeight+'px' }" :class="{ 'overflow-y-auto light-scrollbar' : !isMobile }">
                        <div v-if="!loading" v-for="(pData,i) in popularList" class="mb-3 blog-card-wrapper" ref="refBlogPopular">
                            <BlogCard :blogData="pData" :hideContent="isMobile ? false : true" />
                        </div>
                        <div v-else v-for="i in 1" class="mb-3 blog-card-wrapper">
                            <BlogCard :loading="true" :hideContent="isMobile ? false : true" />
                        </div>
                    </div>
                </div> 
            </div>
        </div>

        <div v-if="!isMobile && suggestList.length > 0" class="container">
            <div class="flex justify-start pt-7">
                <div class="blog-head-title items-center justify-center flex mt-0 md:mt-2 min-w-[120px] md:min-w-[130px] font-medium md:font-bold text-base py-[5px] md:py-[10px] px-[10px] md:px-[20px]">
                    {{ $t("you_may_also_like") }}
                </div>
            </div>
            <div class="blog-head-border border-b-[3px] mb-0 md:mb-4"></div>

            <div class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mt-2 md:mt-4">
                <template v-if="!loading" v-for="pData in suggestList">
                    <BlogCard :blogData="pData" />
                </template>
                <div v-else v-for="i in 1">
                    <BlogCard :loading="true" />
                </div>
            </div>
        </div>
    </div>

    <ClientOnly>
        <Modal :show="showSharePopUp" @close="showSharePopUp = false" clickClose containerClass="m-3">
            <div class="absolute right-4 top-2">
                <button class="text-4xl text-text-light leading-none" @click="showSharePopUp = false">
                    <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close"></Icon>
		            <span v-else>&times;</span>
                </button>
            </div>
            <div class="text-center md:text-left">
                <div class="text-base font-bold">{{ $t('share_the_article') }}</div>
            </div>
            <div class="flex md:justify-start mt-5 mb-3">
                <ShareButtonList :gridCard="5" :shareLink="blogLink" />
            </div>
            <div class="text-center md:text-left mt-5 text-sm font-semibold blog-content-share">{{ $t('or_copy_link') }}</div>
            <div class="relative mt-2 mb-7">
                <input type="text" v-model="blogLink" class="border p-2 rounded pr-0 md:pr-12 text-xs md:text-base w-full h-[30px] md:h-[50px] text-center font-semibold blog-share-input" />
                <CopyButton class="blog-content-copy-text hidden md:flex absolute inset-y-0 right-0 pr-3 items-center" :copyText="blogLink" />
            </div>
            <CopyButton class="blog-content-copy-btn flex md:hidden gap-2 items-center justify-center w-full rounded py-2 text-sm" :copyText="blogLink">{{ $t('copy_link') }}</CopyButton>
        </Modal>
    </ClientOnly>
  </template>
  
<script setup>
const localePath = useLocalePath()
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const route = useRoute()
const seoStore = useSeoStore()
const router = useRouter()
const { screenHeight, screenWidth } = useScreenHeight();

const props = defineProps({
    loading: {
        type: Boolean,
        default: true
    },
    contentData: {
        type: Object,
        default() {
            return {
                description: '',
                content_img: '',
                content: '',
                type: '',
                title: '',
                author: '',
                publish_date: ''
            }
        }
    },
    popularList: Array,
    suggestList: Array
})

const refBlogPopular = ref([])

const blogPopularHeight = computed(() => {
    const screenW = screenWidth.value; // Leeave it here for the reactivity
    const totalRecord = refBlogPopular.value.length > 3 ? 3 : refBlogPopular.value.length
    let totalHeight = 0
    for (let i = 0; i < totalRecord; i++) {
        totalHeight += refBlogPopular.value[i].clientHeight + 17
    }
    return totalHeight
})

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
};

const checkImg = (e) => {
    if (e) {
        if (e.includes('https')) {
            return e;
        } else {
            return `${config.public.PUBLIC_FE_BUCKET}${e}`;
        }
    } else {
        return `/${config.public.MERCHANT}/img/logo-black.png`;
    }
}

const blogLink = computed(() => {
    return `${seoStore.domain}${route.fullPath}`
})

const showSharePopUp = ref(false)

const onBack = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/'))
    } else {
        router.back()
    }
}
</script>

<style scoped>
.blog-content-banner {
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-items: center;
    justify-content: center;
    aspect-ratio: calc(1920/600);
}

.blog-content-copy-btn :deep(.before-copy-text) {
    display: block;
}
</style>


<style>
.reset-html,
.reset-html > a, 
.reset-html > abbr, 
.reset-html > address, 
.reset-html > area, 
.reset-html > article, 
.reset-html > aside, 
.reset-html > div, 
.reset-html > kbd, 
.reset-html > keygen, 
.reset-html > label, 
.reset-html > legend, 
.reset-html > li, 
.reset-html > link, 
.reset-html > map, 
.reset-html > mark, 
.reset-html > menu, 
.reset-html > meta, 
.reset-html > meter, 
.reset-html > nav, 
.reset-html > noscript, 
.reset-html > object, 
.reset-html > ol, 
.reset-html > optgroup, 
.reset-html > option, 
.reset-html > output, 
.reset-html > p, 
.reset-html > param,
.reset-html > pre, 
.reset-html > progress, 
.reset-html > q, 
.reset-html > rp, 
.reset-html > rt, 
.reset-html > ruby, 
.reset-html > s, 
.reset-html > samp, 
.reset-html > script, 
.reset-html > section, 
.reset-html > select, 
.reset-html > small, 
.reset-html > source, 
.reset-html > span, 
.reset-html > strong,
.reset-html > style, 
.reset-html > sub, 
.reset-html > summary, 
.reset-html > sup, 
.reset-html > table, 
.reset-html > tbody, 
.reset-html > td, 
.reset-html > textarea, 
.reset-html > tfoot, 
.reset-html > th, 
.reset-html > thead, 
.reset-html > time, 
.reset-html > title, 
.reset-html > tr, 
.reset-html > track, 
.reset-html > u, 
.reset-html > ul, 
.reset-html > var, 
.reset-html > video, 
.reset-html > wbr {
    animation : none;
    animation-delay : 0;
    animation-direction : normal;
    animation-duration : 0;
    animation-fill-mode : none;
    animation-iteration-count : 1;
    animation-name : none;
    animation-play-state : running;
    animation-timing-function : ease;
    backface-visibility : visible;
    background : 0;
    background-attachment : scroll;
    background-clip : border-box;
    background-color : transparent;
    background-image : none;
    background-origin : padding-box;
    background-position : 0 0;
    background-position-x : 0;
    background-position-y : 0;
    background-repeat : repeat;
    background-size : auto auto;
    border : 0;
    border-style : none;
    border-width : medium;
    border-color : inherit;
    border-bottom : 0;
    border-bottom-color : inherit;
    border-bottom-left-radius : 0;
    border-bottom-right-radius : 0;
    border-bottom-style : none;
    border-bottom-width : medium;
    border-collapse : separate;
    border-image : none;
    border-left : 0;
    border-left-color : inherit;
    border-left-style : none;
    border-left-width : medium;
    border-radius : 0;
    border-right : 0;
    border-right-color : inherit;
    border-right-style : none;
    border-right-width : medium;
    border-spacing : 0;
    border-top : 0;
    border-top-color : inherit;
    border-top-left-radius : 0;
    border-top-right-radius : 0;
    border-top-style : none;
    border-top-width : medium;
    bottom : auto;
    box-shadow : none;
    box-sizing : content-box;
    caption-side : top;
    clear : none;
    clip : auto;
    color : inherit;
    columns : auto;
    column-count : auto;
    column-fill : balance;
    column-gap : normal;
    column-rule : medium none currentColor;
    column-rule-color : currentColor;
    column-rule-style : none;
    column-rule-width : none;
    column-span : 1;
    column-width : auto;
    content : normal;
    counter-increment : none;
    counter-reset : none;
    cursor : auto;
    direction : ltr;
    display : inline;
    empty-cells : show;
    float : none;
    font : normal;
    font-family : inherit;
    font-size : medium;
    font-style : normal;
    font-variant : normal;
    font-weight : normal;
    height : auto;
    hyphens : none;
    left : auto;
    letter-spacing : normal;
    line-height : normal;
    list-style : none;
    list-style-image : none;
    list-style-position : outside;
    list-style-type : disc;
    margin : 0;
    margin-bottom : 0;
    margin-left : 0;
    margin-right : 0;
    margin-top : 0;
    max-height : none;
    max-width : none;
    min-height : 0;
    min-width : 0;
    opacity : 1;
    orphans : 0;
    outline : 0;
    outline-color : invert;
    outline-style : none;
    outline-width : medium;
    overflow : visible;
    overflow-x : visible;
    overflow-y : visible;
    padding : 0;
    padding-bottom : 0;
    padding-left : 0;
    padding-right : 0;
    padding-top : 0;
    page-break-after : auto;
    page-break-before : auto;
    page-break-inside : auto;
    perspective : none;
    perspective-origin : 50% 50%;
    position : static;
    /* May need to alter quotes for different locales (e.g fr) */
    quotes : '\201C' '\201D' '\2018' '\2019';
    right : auto;
    tab-size : 8;
    table-layout : auto;
    text-align : inherit;
    text-align-last : auto;
    text-decoration : none;
    text-decoration-color : inherit;
    text-decoration-line : none;
    text-decoration-style : solid;
    text-indent : 0;
    text-shadow : none;
    text-transform : none;
    top : auto;
    transform : none;
    transform-style : flat;
    transition : none;
    transition-delay : 0s;
    transition-duration : 0s;
    transition-property : none;
    transition-timing-function : ease;
    unicode-bidi : normal;
    vertical-align : baseline;
    visibility : visible;
    white-space : normal;
    widows : 0;
    width : auto;
    word-spacing : normal;
    z-index : auto;
}
.reset-html html {
    display: block;
}
.reset-html head,
.reset-html link,
.reset-html meta,
.reset-html script,
.reset-html style,
.reset-html title {
    display: none;
}
.reset-html body {
    display: block;
    margin: 8px;
}
.reset-html p {
    display: block;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 0;
    margin-right: 0;
    margin: 1em 0;
}
.reset-html address,
.reset-html article,
.reset-html aside,
.reset-html div,
.reset-html footer,
.reset-html header,
.reset-html hgroup,
.reset-html layer,
.reset-html main,
.reset-html nav,
.reset-html section {
    display: block;
}
.reset-html marquee {
    display: inline-block;
    overflow: -webkit-marquee;
}
.reset-html blockquote {
    display: block;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 40px;
    margin-right: 40px;
    margin: 1em 40px;
}
.reset-html figcaption {
    display: block;
}
.reset-html figure {
    display: block;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 40px;
    margin-right: 40px;
    margin: 1em 40px;
}
.reset-html q {
    display: inline;
}
.reset-html q::before {
    content: open-quote;
}
.reset-html q::after {
    content: close-quote;
}
.reset-html center {
    display: block;
    text-align: -webkit-center;
}
.reset-html hr {
    display: block;
    margin-top: 0.5em;
    margin-bottom: 0.5em;
    margin-left: auto;
    margin-right: auto;
    margin: 0.5em auto;
    border-style: inset;
    border-width: 1px;
}
.reset-html video {
    object-fit: contain;
}
.reset-html h1 {
    display: block;
    font-size: 2em;
    margin-top: 0.67em;
    margin-bottom: 0.67em;
    margin-left: 0;
    margin-right: 0;
    margin: 0.67em 0;
    font-weight: bold;
}
.reset-html :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) h1 {
    font-size: 1.5em;
    margin-top: 0.83em;
    margin-bottom: 0.83em;
    margin: 0.83em 0;
}
.reset-html :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) h1 {
    font-size: 1.17em;
    margin-top: 1em;
    margin-bottom: 1em;
    margin: 1em 0;
}
.reset-html :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) h1 {
    font-size: 1.00em;
    margin-top: 1.33em;
    margin-bottom: 1.33em;
    margin: 1.33em 0;
}
.reset-html :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) h1 {
    font-size: .83em;
    margin-top: 1.67em;
    margin-bottom: 1.67em;
    margin: 1.67em 0;
}
.reset-html :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) :matches(article,
.reset-html aside,
.reset-html nav,
.reset-html section) h1 {
    font-size: .67em;
    margin-top: 2.33em;
    margin-bottom: 2.33em;
    margin: 2.33em 0;
}
.reset-html h2 {
    display: block;
    font-size: 1.5em;
    margin-top: 0.83em;
    margin-bottom: 0.83em;
    margin-left: 0;
    margin-right: 0;
    margin: 0.83em 0;
    font-weight: bold;
}
.reset-html h3 {
    display: block;
    font-size: 1.17em;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 0;
    margin-right: 0;
    margin: 1em 0;
    font-weight: bold;
}
.reset-html h4 {
    display: block;
    margin-top: 1.33em;
    margin-bottom: 1.33em;
    margin-left: 0;
    margin-right: 0;
    margin: 1.33em 0;
    font-weight: bold;
}
.reset-html h5 {
    display: block;
    font-size: .83em;
    margin-top: 1.67em;
    margin-bottom: 1.67em;
    margin-left: 0;
    margin-right: 0;
    margin: 1.67em 0;
    font-weight: bold;
}
.reset-html h6 {
    display: block;
    font-size: .67em;
    margin-top: 2.33em;
    margin-bottom: 2.33em;
    margin-left: 0;
    margin-right: 0;
    margin: 2.33em 0;
    font-weight: bold;
}
.reset-html table {
    display: table;
    border-collapse: separate;
    border-spacing: 2px;
    border-color: gray;
}
.reset-html thead {
    display: table-header-group;
    vertical-align: middle;
    border-color: inherit;
}
.reset-html tbody {
    display: table-row-group;
    vertical-align: middle;
    border-color: inherit;
}
.reset-html tfoot {
    display: table-footer-group;
    vertical-align: middle;
    border-color: inherit;
}
.reset-html table > tr {
    vertical-align: middle;
}
.reset-html col {
    display: table-column;
}
.reset-html colgroup {
    display: table-column-group;
}
.reset-html tr {
    display: table-row;
    vertical-align: inherit;
    border-color: inherit;
}
.reset-html td,
.reset-html th {
    display: table-cell;
    vertical-align: inherit;
}
.reset-html th {
    font-weight: bold;
}
.reset-html caption {
    display: table-caption;
    text-align: -webkit-center;
}
.reset-html ul,
.reset-html menu,
.reset-html dir {
    display: block;
    list-style-type: disc;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 0;
    margin-right: 0;
    margin: 1em 0;
    padding-left: 40px;
    padding: 40px;
}
.reset-html ol {
    display: block;
    list-style-type: decimal;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 0;
    margin-right: 0;
    margin: 1em 0;
    padding-left: 40px;
    padding-left: 40px;
}
.reset-html li {
    display: list-item;
    text-align: -webkit-match-parent;
}
.reset-html ul ul,
.reset-html ol ul {
    list-style-type: circle;
}
.reset-html ol ol ul,
.reset-html ol ul ul,
.reset-html ul ol ul,
.reset-html ul ul ul {
    list-style-type: square;
}
.reset-html dd {
    display: block;
    margin-left: 40px;
    margin-left: 40px;
}
.reset-html dl {
    display: block;
    margin-top: 1em;
    margin-bottom: 1em;
    margin-left: 0;
    margin-right: 0;
}
.reset-html dt {
    display: block;
}
.reset-html ol ul,
.reset-html ul ol,
.reset-html ul ul,
.reset-html ol ol {
    margin-top: 0;
    margin-bottom: 0;
    margin-left: 0;
    margin-right: 0;
}
.reset-html form {
    display: block;
    margin-top: 0em;
}
.reset-html label {
    cursor: default;
}
.reset-html legend {
    display: block;
    padding-left: 2px;
    padding-right: 2px;
    padding-left: 2px;
    padding-right: 2px;
    border: none;
}
.reset-html fieldset {
    display: block;
    margin-left: 2px;
    margin-right: 2px;
    -webkit-padding-before: 0.35em;
    padding-left: 0.75em;
    padding-right: 0.75em;
    -webkit-padding-after: 0.625em;
    border: 2px groove ThreeDFace;
    min-width: -webkit-min-content;
}
.reset-html button {
    -webkit-appearance: button;
}
.reset-html input,
.reset-html textarea,
.reset-html keygen,
.reset-html select,
.reset-html button,
.reset-html isindex,
.reset-html meter,
.reset-html progress {
    -webkit-writing-mode: horizontal-tb !important;
}
.reset-html input,
.reset-html textarea,
.reset-html keygen,
.reset-html select,
.reset-html button,
.reset-html isindex {
    margin: 0em;
    color: initial;
    letter-spacing: normal;
    word-spacing: normal;
    line-height: normal;
    text-transform: none;
    text-indent: 0;
    text-shadow: none;
    display: inline-block;
    text-align: start;
}
.reset-html input[type="hidden"] {
    display: none;
}
.reset-html input,
.reset-html input:matches([type="password"],
.reset-html [type="search"]),
.reset-html isindex {
    -webkit-appearance: textfield;
    background-color: white;
    border: 2px inset;
    padding: 1px;
    -webkit-rtl-ordering: logical;
    -webkit-user-select: text;
    cursor: auto;
}
.reset-html input[type="search"] {
    -webkit-appearance: searchfield;
    box-sizing: border-box;
}
.reset-html input::-webkit-textfield-decoration-container {
    display: flex;
    align-items: center;
    content: none !important;
}
.reset-html input[type="search"]::-webkit-textfield-decoration-container {
    direction: ltr;
}
.reset-html input::-webkit-clear-button {
    display: inline-block;
    flex: none;
    margin-left: 2px;
}
.reset-html input[type="search"]::-webkit-search-cancel-button {
    display: block;
    flex: none;
    align-self: flex-start;
    margin: auto 0;
}
.reset-html input[type="search"]::-webkit-search-decoration {
    -webkit-appearance: searchfield-decoration;
    display: block;
    flex: none;
    align-self: flex-start;
    margin: auto 0;
}
.reset-html input[type="search"]::-webkit-search-results-decoration {
    -webkit-appearance: searchfield-results-decoration;
    display: block;
    flex: none;
    align-self: flex-start;
    margin: auto 0;
}
.reset-html input[type="search"]::-webkit-search-results-button {
    -webkit-appearance: searchfield-results-button;
    display: block;
    flex: none;
}
.reset-html input::-webkit-inner-spin-button {
    display: block;
    position: relative;
    cursor: default;
    height: 1.5em;
    vertical-align: top;
    flex: none;
    -webkit-user-select: none;
}
.reset-html input::-webkit-auto-fill-button {
    -webkit-mask-image: -webkit-image-set(url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAMCAYAAAC9QufkAAAAAXNSR0IB2cksfwAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAACXBIWXMAAAsTAAALEwEAmpwYAAADyWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS40LjAiPgogICA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIgogICAgICAgICAgICB4bWxuczpleGlmPSJodHRwOi8vbnMuYWRvYmUuY29tL2V4aWYvMS4wLyI+CiAgICAgICAgIDx4bXA6TW9kaWZ5RGF0ZT4yMDE1LTA0LTAzVDE2OjA2OjI1PC94bXA6TW9kaWZ5RGF0ZT4KICAgICAgICAgPHhtcDpDcmVhdG9yVG9vbD5BZG9iZSBQaG90b3Nob3AgQ0MgMjAxNCAoTWFjaW50b3NoKTwveG1wOkNyZWF0b3JUb29sPgogICAgICAgICA8eG1wOkNyZWF0ZURhdGU+MjAxNS0wNC0wM1QxNjowMzoxNjwveG1wOkNyZWF0ZURhdGU+CiAgICAgICAgIDx0aWZmOk9yaWVudGF0aW9uPjE8L3RpZmY6T3JpZW50YXRpb24+CiAgICAgICAgIDx0aWZmOllSZXNvbHV0aW9uPjcyPC90aWZmOllSZXNvbHV0aW9uPgogICAgICAgICA8dGlmZjpSZXNvbHV0aW9uVW5pdD4yPC90aWZmOlJlc29sdXRpb25Vbml0PgogICAgICAgICA8dGlmZjpYUmVzb2x1dGlvbj43MjwvdGlmZjpYUmVzb2x1dGlvbj4KICAgICAgICAgPGV4aWY6Q29sb3JTcGFjZT4xPC9leGlmOkNvbG9yU3BhY2U+CiAgICAgICAgIDxleGlmOlBpeGVsWERpbWVuc2lvbj4xNTwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlBpeGVsWURpbWVuc2lvbj4xMjwvZXhpZjpQaXhlbFlEaW1lbnNpb24+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgoz37ZdAAAA5ElEQVQoFY2RsQ5BQRBFd9EgEYXv8QlaEqVGpfUPao3oKXyEQiJI1ERESaGmwnPu2k2QJ2uS82Z2du7s7jyTJInBWnCABeygoXwM6kwN1GELFo7wgOo/4gmFEovzWzyMiTMUlyFYJQT4wlucGko8T90xZv0j/5EusVpCuLr8FPK6NraHPmT8Oks8gI2bKEEOZhAauEJf3PX5Eb4ImpEG2gni0NWJvwdFYRvuoIHeoOUa++56+wpSxb6myf4J6qG5VWCt1ckPvHsksf531HSiDJ1VV9n15eJfJ+YkvWcMF+jFZa+KJ554xIc+jempAAAAAElFTkSuQmCC") 1x,url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAYCAYAAADtaU2/AAAAAXNSR0IB2cksfwAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAACXBIWXMAAAsTAAALEwEAmpwYAAADyWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS40LjAiPgogICA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIgogICAgICAgICAgICB4bWxuczpleGlmPSJodHRwOi8vbnMuYWRvYmUuY29tL2V4aWYvMS4wLyI+CiAgICAgICAgIDx4bXA6TW9kaWZ5RGF0ZT4yMDE1LTA0LTAzVDE2OjA2OjIxPC94bXA6TW9kaWZ5RGF0ZT4KICAgICAgICAgPHhtcDpDcmVhdG9yVG9vbD5BZG9iZSBQaG90b3Nob3AgQ0MgMjAxNCAoTWFjaW50b3NoKTwveG1wOkNyZWF0b3JUb29sPgogICAgICAgICA8eG1wOkNyZWF0ZURhdGU+MjAxNS0wNC0wM1QxNjowMzoyNTwveG1wOkNyZWF0ZURhdGU+CiAgICAgICAgIDx0aWZmOk9yaWVudGF0aW9uPjE8L3RpZmY6T3JpZW50YXRpb24+CiAgICAgICAgIDx0aWZmOllSZXNvbHV0aW9uPjcyPC90aWZmOllSZXNvbHV0aW9uPgogICAgICAgICA8dGlmZjpSZXNvbHV0aW9uVW5pdD4yPC90aWZmOlJlc29sdXRpb25Vbml0PgogICAgICAgICA8dGlmZjpYUmVzb2x1dGlvbj43MjwvdGlmZjpYUmVzb2x1dGlvbj4KICAgICAgICAgPGV4aWY6Q29sb3JTcGFjZT4xPC9leGlmOkNvbG9yU3BhY2U+CiAgICAgICAgIDxleGlmOlBpeGVsWERpbWVuc2lvbj4zMDwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlBpeGVsWURpbWVuc2lvbj4yNDwvZXhpZjpQaXhlbFlEaW1lbnNpb24+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgpGMDB3AAAB8UlEQVRIDbVWO07DQBS0QSJUNJQcAloOQMEZ6InSUMEBkFJEQihQkQKJklQUlFBQQoH4SHAKJDokAgIz4+wLs5u15RjypOF9dvaN197dkCS/NodwC7gG3hxuXI1jUcuyLKkDa7aE4B7IHM7hCcs5Rs6Y1RHlHBpXo6JXeXX45xLOxB8QN2QsD+sKz2B2E1iRhqnEsxIvI96U/M8hv6mtyjxXehGpk+tZ3RVzdQOgcPN4KkPuvNbse2mtSsxXPYl9TkIu41L4rowQjD0Fee2UwqcTzA65/TRNB0CzSg/ygHegT34D4FGxjVXkHx0XbmQfiIzfKtto4LWEy3m58XLQs2zNzPPByAltGwXj0EfFUecbUd4O8pFxZ98CSrC4bNfvypxvxBu6cubAl3DaRSfBxNRjXtxckw5GjU+RXJweUNGOPRTqnrWRWQP1HkkTaRSK98CLioYr5vV4BqigxarlxSbsmu0XzO8qLxRmw/WCiRyLmjYEgTfhEWAPTM88VV4ozDP9HEyyBijHLdKQ4l2AR+YAGBMNhcFJVgETU8+xqIXCVXNtxm9cdJyU58VVhUKe/khwB+55XaeYqDC/zdoUtbzWFDPj7fQCLFjB+Vf4xaA2SvkK65iumLvwJNLkOFL79xJXfQhwlQTjsnu61r+2fEs/b4ZbzrEPMzEAAAAASUVORK5CYII=") 2x);
    -webkit-mask-size: 15px 12px;
    width: 15px;
    height: 12px;
    margin-left: 3px;
    margin-right: 2px;
    background-color: black;
    flex: none;
    -webkit-user-select: none;
}
.isDesktop .reset-html input::-webkit-auto-fill-button:hover {
    background-color: #007aff;
}
.reset-html input::-webkit-auto-fill-button:active {
    background-color: #003cdb;
}
.reset-html input::-webkit-caps-lock-indicator {
    -webkit-appearance: caps-lock-indicator;
    content: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17"><path fill="black" fill-opacity="0.4" d="M12.5 0.5A 4 4 0 0 1 16.5 4.5L 16.5 12.5A 4 4 0 0 1 12.5 16.5L 4.5 16.5A 4 4 0 0 1 0.5 12.5L 0.5 4.5A 4 4 0 0 1 4.5 0.5L 12.5 0.5M 8.5 2L 4 7L 6.25 7L 6.25 10.25L 10.75 10.25L 10.75 7L 13 7L 8.5 2M 10.75 12L 6.25 12L 6.25 14.25L 10.75 14.25L 10.75 12"/></svg>');
    align-self: stretch;
    flex: none;
    -webkit-user-select: none;
}
.reset-html keygen,
.reset-html select {
    border-radius: 5px;
}
.reset-html keygen::-webkit-keygen-select {
    margin: 0px;
}
.reset-html textarea {
    -webkit-appearance: textarea;
    -webkit-nbsp-mode: space;
    -webkit-line-break: after-white-space;
    flex-direction: column;
    resize: auto;
    cursor: auto;
    padding: 2px;
    white-space: pre-wrap;
    word-wrap: break-word;
}
.reset-html ::-webkit-input-placeholder {
    -webkit-text-security: none;
    color: darkGray;
    pointer-events: none !important;
}
.reset-html input::-webkit-input-placeholder,
.reset-html isindex::-webkit-input-placeholder {
    white-space: pre;
    word-wrap: normal;
    overflow: hidden;
}
.reset-html input[type="password"] {
    -webkit-text-security: disc !important;
}
.reset-html input:matches([type="hidden"],
.reset-html [type="image"],
.reset-html [type="file"]) {
    -webkit-appearance: initial;
    padding: initial;
    background-color: initial;
    border: initial;
}
.reset-html input[type="file"] {
    align-items: baseline;
    color: inherit;
    text-align: start !important;
}
.reset-html input:-webkit-autofill {
    background-color: #FAFFBD !important;
    background-image: none !important;
    color: #000000 !important;
}
.reset-html input:matches([type="radio"],
.reset-html [type="checkbox"]) {
    margin: 3px 2px;
    padding: initial;
    background-color: initial;
    border: initial;
}
.reset-html input:matches([type="button"],
.reset-html [type="submit"],
.reset-html [type="reset"]) {
    white-space: pre;
}
.reset-html input[type="file"]::-webkit-file-upload-button {
    white-space: nowrap;
    margin: 0;
    font-size: inherit;
}
.reset-html input:matches([type="button"],
.reset-html [type="submit"],
.reset-html [type="reset"]),
.reset-html input[type="file"]::-webkit-file-upload-button,
.reset-html button {
    align-items: flex-start;
    text-align: center;
    cursor: default;
    color: ButtonText;
    padding: 0 1.0em;
    border: 1px solid #4c4c4c;
    background-color: rgba(255,255,255,0.01);
    font: 11px Helvetica;
    box-sizing: border-box;
}
.reset-html input:matches([type="button"],
.reset-html [type="submit"],
.reset-html [type="reset"]):active,
.reset-html input[type="file"]::-webkit-file-upload-button:active,
.reset-html button:active {
    color: ActiveButtonText;
}
.reset-html input[type="range"] {
    padding: initial;
    border: initial;
    margin: 2px;
    color: #909090;
}
.reset-html input[type="range"]::-webkit-slider-container,
.reset-html input[type="range"]::-webkit-media-slider-container {
    flex: 1;
    box-sizing: border-box;
    display: flex;
    align-contents: center;
}
.reset-html input[type="range"]::-webkit-slider-runnable-track {
    flex: 1;
    align-self: center;
    box-sizing: border-box;
    display: block;
}
.reset-html input[type="range"]::-webkit-slider-thumb,
.reset-html input[type="range"]::-webkit-media-slider-thumb {
    box-sizing: border-box;
    display: block;
}
.reset-html input:matches([type="button"],
.reset-html [type="submit"],
.reset-html [type="reset"]):disabled,
.reset-html input[type="file"]:disabled::-webkit-file-upload-button,
.reset-html button:disabled,
.reset-html select:disabled,
.reset-html keygen:disabled,
.reset-html optgroup:disabled,
.reset-html option:disabled,
.reset-html select[disabled]>option {
    color: GrayText;
}
.reset-html area,
.reset-html param {
    display: none;
}
.reset-html input[type="checkbox"] {
    -webkit-appearance: checkbox;
    border-radius: 5px;
    width: 16px;
    height: 16px;
    padding: 0px;
    background-color: rgba(255,255,255,0.01);
}
.reset-html select {
    box-sizing: border-box;
    -webkit-appearance: menulist;
    border: 1px solid;
    color: black;
    background-color: white;
    align-items: center;
    white-space: pre;
    -webkit-rtl-ordering: logical;
    cursor: default;
}
.reset-html optgroup {
    font-weight: bolder;
}
.reset-html option {
    font-weight: normal;
}
.reset-html output {
    display: inline;
}
.reset-html ::-webkit-validation-bubble {
    display: inline-block;
    z-index: 2147483647;
    position: absolute;
    opacity: 0.95;
    line-height: 0;
    margin: 0;
    -webkit-text-security: none;
    transition: opacity 05.5s ease;
}
.reset-html ::-webkit-validation-bubble-message {
    display: flex;
    position: relative;
    top: -4px;
    font: message-box;
    color: black;
    min-width: 50px;
    max-width: 200px;
    border: solid 2px #400;
    background: -webkit-gradient(linear,left top,left bottom,from(#f8ecec),to(#e8cccc));
    padding: 8px;
    border-radius: 8px;
    -webkit-box-shadow: 4px 4px 4px rgba(100,100,100,0.6), inset -2px -2px 1px #d0c4c4, inset 2px 2px 1px white;
    line-height: normal;
    white-space: normal;
    z-index: 2147483644;
}
.reset-html ::-webkit-validation-bubble-text-block {
    flex: 1;
}
.reset-html ::-webkit-validation-bubble-heading {
    font-weight: bold;
}
.reset-html ::-webkit-validation-bubble-arrow {
    display: inline-block;
    position: relative;
    left: 32px;
    width: 16px;
    height: 16px;
    background-color: #f8ecec;
    border-width: 2px 0 0 2px;
    border-style: solid;
    border-color: #400;
    box-shadow: inset 2px 2px 1px white;
    -webkit-transform-origin: 0 0;
    transform: rotate(45deg);
    z-index: 2147483645;
}
.reset-html ::-webkit-validation-bubble-arrow-clipper {
    display: block;
    overflow: hidden;
    height: 16px;
}
.reset-html progress {
    -webkit-appearance: progress-bar;
    box-sizing: border-box;
    display: inline-block;
    height: 1em;
    width: 10em;
    vertical-align: -0.2em;
}
.reset-html progress::-webkit-progress-inner-element {
    -webkit-appearance: inherit;
    box-sizing: inherit;
    height: 100%;
    width: 100%;
}
.reset-html progress::-webkit-progress-bar {
    background-color: gray;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
}
.reset-html progress::-webkit-progress-value {
    background-color: green;
    height: 100%;
    width: 50%;
    box-sizing: border-box;
}
.reset-html u,
.reset-html ins {
    text-decoration: underline;
}
.reset-html strong,
.reset-html b {
    font-weight: bold;
}
.reset-html i,
.reset-html cite,
.reset-html em,
.reset-html var,
.reset-html address,
.reset-html dfn {
    font-style: italic;
}
.reset-html tt,
.reset-html code,
.reset-html kbd,
.reset-html samp {
    font-family: monospace;
}
.reset-html pre,
.reset-html xmp,
.reset-html plaintext,
.reset-html listing {
    display: block;
    font-family: monospace;
    white-space: pre;
    margin: 1em 0;
}
.reset-html mark {
    background-color: yellow;
    color: black;
}
.reset-html big {
    font-size: larger;
}
.reset-html small {
    font-size: smaller;
}
.reset-html s,
.reset-html strike,
.reset-html del {
    text-decoration: line-through;
}
.reset-html sub {
    vertical-align: sub;
    font-size: smaller;
}
.reset-html sup {
    vertical-align: super;
    font-size: smaller;
}
.reset-html nobr {
    white-space: nowrap;
}
.reset-html :focus {
    outline: auto;
}
.reset-html html:focus,
.reset-html body:focus,
.reset-html input[readonly]:focus,
.reset-html applet:focus,
.reset-html embed:focus,
.reset-html iframe:focus,
.reset-html object:focus {
    outline: none;
}
.reset-html input:matches([type="button"],
.reset-html [type="checkbox"],
.reset-html [type="file"],
.reset-html [type="hidden"],
.reset-html [type="image"],
.reset-html [type="radio"],
.reset-html [type="reset"],
.reset-html [type="search"],
.reset-html [type="submit"]):focus,
.reset-html input[type="file"]:focus::-webkit-file-upload-button {
    outline-offset: 0;
}
.reset-html a:any-link {
    color: -webkit-link;
    text-decoration: underline;
    cursor: auto;
}
.reset-html a:any-link:active {
    color: -webkit-activelink;
}
.reset-html ruby,
.reset-html rt {
    text-indent: 0;
}
.reset-html rt {
    line-height: normal;
    -webkit-text-emphasis: none;
}
.reset-html ruby > rt {
    display: block;
    font-size: -webkit-ruby-text;
    text-align: start;
}
.reset-html ruby > rp {
    display: none;
}
.reset-html noframes {
    display: none;
}
.reset-html frameset,
.reset-html frame {
    display: block;
}
.reset-html frameset {
    border-color: inherit;
}
.reset-html iframe {
    border: 2px inset;
}
.reset-html details {
    display: block;
}
.reset-html summary {
    display: block;
}
.reset-html summary::-webkit-details-marker {
    display: inline-block;
    width: 0.66em;
    height: 0.66em;
    margin-right: 0.4em;
}
.reset-html bdi,
.reset-html output {
    unicode-bidi: -webkit-isolate;
}
.reset-html bdo {
    unicode-bidi: bidi-override;
}
.reset-html ol li{
    list-style-type: decimal;
}
</style>