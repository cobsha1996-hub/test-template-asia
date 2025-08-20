<template>
    <div :class="[shareClass, `grid-cols-${gridCard}`]" class="share-button-list grid mt-3 gap-5 lg:gap-4 xl:gap-5 mx-auto" style="max-width: 280px;">
        <a target="_blank" :href="`https://www.facebook.com/sharer.php?u=${encodeLink('facebook')}`">
            <img src="~/assets/img/icons/facebook.png" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Facebook</span>
        </a>
        
        <a target="_blank" :href="`https://telegram.me/share/url?url=${encodeLink('telegram')}`">
            <img src="~/assets/img/icons/telegram.png" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Telegram</span>
        </a>

        <a v-if="isMobile" target="_blank" :href="`fb-messenger://share/?link=${encodeLink('messenger')}`">
            <img src="~/assets/img/icons/messenger.svg" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Messenger</span>
        </a>

        <a target="_blank" :href="`https://twitter.com/intent/tweet?text=${encodeLink('twitter')}`">
            <img src="~/assets/img/icons/twitter.png" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">X</span>
        </a>
        
        <a v-if="isMobile" target="_blank" :href="`viber://forward?text=${encodeLink('viber')}`">
            <img src="~/assets/img/icons/viber.svg" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Viber</span>
        </a>

        <a target="_blank" :href="`https://api.whatsapp.com/send/?text=${encodeLink('whatsapp')}`">
            <img src="~/assets/img/icons/whatsapp.png" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Whatsapp</span>
        </a>

        <a target="_blank" :href="`https://social-plugins.line.me/lineit/share?url=${encodeLink('line')}`">
            <img src="~/assets/img/icons/line.svg" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Line</span>
        </a>

        <!--  <a v-if="config.public.ENV !== 'production'" target="_blank" :href="`weixin://dl/moments?text=${encodeLink('wechat')}`">
            <img src="~/assets/img/icons/wechat.svg" class="hover:scale-110 transition-all mx-auto w-10">
            <span v-if="shareText" class="text-[10px] md:hidden text-text-base text-center block mt-3">Wechat</span>
        </a>  -->
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const props = defineProps({
    shareLink: String,
    shareClass: String,
    gridCard: {
        type: Number,
        default: 4
    },
    shareText: {
        type: Boolean,
        default: true
    }
})

const encodeLink = (ref_source) => {
    try {
        if (!ref_source) {
            return encodeURIComponent(props.shareLink)
        }
        const url = new URL(props.shareLink)
        url.searchParams.append('ref_source', ref_source)
        return encodeURIComponent(url.href)

    }
    catch(err) {
        return ''
    }
}
</script>