<template>
    <div v-if="seoMetaStore.footerContent" class="w-full" ref="seoFooterContent">
        <hr class="footer-hr my-4 footer-seo-hr" />
		<div :class="containerClass">
            <div ref="info" class="footer overflow-hidden transition-all duration-300" :style="`max-height: ${maxHeight}px`">
                <div ref="cont" class="body html-content-wrapper" :class="isMobile ? 'pt-5' : ''">
                    <div v-if="!seoMetaStore.footerLoading">
                        <div v-html="seoMetaStore.footerContent"></div>
                    </div>
                    <div v-else>
                        <div class="skeleton h-6 rounded mb-4"></div>
                        <div class="skeleton h-6 rounded mb-4"></div>
                        <div class="skeleton h-6 rounded mb-4"></div>
                        <div class="skeleton h-6 rounded mb-4"></div>
                    </div>
                </div>
            </div>
            <ClientOnly>
                <div v-if="contentHeight > 240">
                    <button @click="toggle" class="text-sm text-primary underline mt-3 footer-show-more"><span>{{ !expand ? $t('show_more') : $t('show_less') }}</span></button>
                </div>
            </ClientOnly>
        </div>
        <!-- <ClientOnly>
            <Modal v-if="config.public.MERCHANT != 'jaya11' && config.public.MERCHANT != 'pesobet' && config.public.MERCHANT != 'peso88'" :show="show" @close="closeHandler" clickClose :maxWidth="1000" containerClass="!p-0 rounded-none md:!rounded-[10px] h-full modal-footer">
                <div class="flex flex-col overflow-hidden footer">
                    <div class="close hidden md:flex justify-end pb-3 flex-shrink-0">
                        <button type="button" @click="closeHandler">
                            <img class="w-4 h-4" src="~/assets/img/icons/close.svg">
                        </button>
                    </div>
                    <div class="-mt-4 -mx-4 md:hidden pt-4 px-4 flex-shrink-0">
                        <div class="head relative h-[55px] uppercase flex items-center justify-center">
                            <span>{{$t("details")}}</span>
                            <button type="button" @click="closeHandler" class="header_back_btn">
                                <svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                                    <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="body flex-grow flex flex-col md:block overflow-auto light-scrollbar px-4 relative">
                        <div class="flex-grow overflow-y-auto h-full">
                            <template v-if="config.public.ENV == 'production'">
                                <div class="html-content-wrapper pt-4" v-html="seoMetaStore.footerContent"></div>
                            </template>
                            <template v-else>
                                <div v-if="!isMobile && (seoMetaStore.footerContentType == 'web' || seoMetaStore.footerContentType == 'web and mobile')" class="html-content-wrapper pt-4" v-html="seoMetaStore.footerContent"></div>
                                <div v-if="isMobile && (seoMetaStore.footerContentType == 'mobile' || seoMetaStore.footerContentType == 'web and mobile')" class="html-content-wrapper pt-4" v-html="seoMetaStore.footerContent"></div>
                            </template>
                        </div>
                    </div>
                </div>
            </Modal>
        </ClientOnly> -->
    </div>
</template> 

<style scoped>
.modal-footer .footer{
    max-height: calc(var(--window-height) - 76px);
}

@media (max-width: 767px) {
    .modal-footer .footer {
        max-height: calc(var(--window-height) - 40px);
    }
}
</style>

<script setup>
const props = defineProps({
    containerClass: String
})

const config = useRuntimeConfig()
const { isMobile } = useDevice()
const seoMetaStore = useSeoMetaStore()

const seoFooterContent = ref();
const info = ref()
const cont = ref()
const expand = ref(false)
const contentHeight = ref(0)
const maxHeight = computed(() => {
    if (!expand.value) {
        return 240
    }
    return contentHeight.value
})
const toggle = () => {
    expand.value = !expand.value
}

const show = ref(false)
const closeHandler = () => {
    show.value = false
}

onMounted(async () => {
    window.addEventListener("resize", setContentHeight);
    setContentHeight()
})

onBeforeUnmount(() => {
    window.removeEventListener("resize", setContentHeight);
})

const setContentHeight = () => {
    nextTick(() => {
        if (cont.value?.clientHeight) {
            contentHeight.value = cont.value.clientHeight + 16
        } else {
            contentHeight.value = 0
        }

        const table = document.querySelectorAll('table');
        table.forEach((el) => {
            if (el && el.parentElement) {
                el.parentElement.style.width = '100%';
                el.parentElement.style.overflowX = 'auto';
            }
        })
    })
}

watch(() => seoMetaStore.footerContent, () => {
    setTimeout(() => {
        setContentHeight()
    },1000)
})

const getSeoFooterContent = computed(() => {
    if (seoFooterContent.value) {
        return true;
    }
    return false;
})

watch(() => getSeoFooterContent.value, (isTrue) => {
    if (isTrue) {
        observerHandler();
    }
})

const divHeight = ref(0);
let resizeObserver = null;
const observerHandler = (e) => {
    if (cont.value) {
        divHeight.value = cont.value.clientHeight;

        resizeObserver = new ResizeObserver((el) => {
            divHeight.value = el[0].target.clientHeight;
        });

        resizeObserver.observe(cont.value);
    }
}

onBeforeUnmount(() => {
    if (resizeObserver) {
        resizeObserver.disconnect();
    }
});

watch(divHeight, (newHeight) => {
    contentHeight.value = newHeight;
});
</script>