2
<template>
    <Modal :show="mainStore.communityModal" @close="mainStore.communityModal = false" clickClose containerClass="community_modal" wrapperClass="!items-center">
        <div class="relative">
            <button type="button" class="close_btn" @click="mainStore.communityModal = false">
                <img src="~/assets/img/icons/close.svg" alt="close">
            </button>
            <div class="text-center md:font-bold text-[14px]">{{$t("link_with_us")}}</div>
            <div class="community_box_container">
                <div class="community_box_content" v-if="!['changwin9'].includes(config.public.MERCHANT) && contactStore.community?.community_tele_url">
                    <a  :href="`${contactStore.community.community_tele_url}`" target="_blank" class="community_button">
                        <div class="icon telegram"><img :src="`${config.public.STATIC_ROOT}img/icons/telegram.svg`" alt="telegram" /></div>
                        <div class="text">{{ $t('telegram') }}</div>
                    </a>
                </div>
                <div class="community_box_content" v-if="contactStore.community?.community_line_url">
                    <a  :href="`${contactStore.community.community_line_url}`" target="_blank" class="community_button">
                        <div class="icon whatsapp"><img :src="`${config.public.STATIC_ROOT}img/icons/line.svg`" alt="line" /></div>
                        <div class="text">{{ $t('line') }}</div>
                    </a>
                </div>
                <div class="community_box_content">
                    <a v-if="contactStore.community?.community_whatsapp_url" :href="`${contactStore.community.community_whatsapp_url}`" target="_blank" class="community_button">
                        <div class="icon whatsapp"><img :src="`${config.public.STATIC_ROOT}img/icons/whatsapp.svg`" alt="whatsapp" /></div>
                        <div class="text">{{ $t('whatsapp') }}</div>
                    </a>
                </div>
                <div class="community_box_content" v-if="contactStore.community?.community_fb_url">
                    <a  :href="`${contactStore.community.community_fb_url}`" target="_blank" class="community_button">
                        <div class="icon whatsapp"><img :src="`${config.public.STATIC_ROOT}img/icons/fb.svg`" alt="whatsapp" /></div>
                        <div class="text">{{ $t('facebook') }}</div>
                    </a>
                </div>
                <div class="community_box_content" v-if="contactStore.community?.community_messenger_url">
                    <a  :href="`${contactStore.community.community_messenger_url}`" target="_blank" class="community_button">
                        <div class="icon whatsapp"><img :src="`${config.public.STATIC_ROOT}img/icons/messenger.svg`" alt="messenger" /></div>
                        <div class="text">{{ $t('messenger') }}</div>
                    </a>
                </div>
                <div class="community_box_content" v-if="contactStore.community?.community_instagram_url" >
                    <a :href="`${contactStore.community.community_instagram_url}`" target="_blank" class="community_button">
                        <div class="icon whatsapp"><img :src="`${config.public.STATIC_ROOT}img/icons/instagram.svg`" alt="instagram" /></div>
                        <div class="text">{{ $t('instagram') }}</div>
                    </a>
                </div>
                <div class="community_box_content" v-if="contactStore.community?.community_wechat_url">
                    <a :href="`${contactStore.community.community_wechat_url}`" target="_blank" class="community_button">
                        <div class="icon whatsapp"><img :src="`${config.public.STATIC_ROOT}img/icons/wechat.svg`" alt="wechat" /></div>
                        <div class="text">{{ $t('wechat') }}</div>
                    </a>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore()
const contactStore = useContactStore()
</script>

<style scoped>
.close_btn {
    width: 20px;
    height: 20px;
    position: absolute;
    top: 0px;
    right: 0px;
    z-index: 1;
}

.close_btn img {
    width: 15px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.community_box_container {
	display: grid;
    grid-template-columns: 1fr 1fr;
	margin-top: 20px;
}

.community_box_content {
    margin-top: 10px;
}

.community_button {
	display: flex;
	gap: 10px;
	align-items: center;
}

.community_button .icon {
	width: 25px;
	height: 25px;
}

.community_button .icon.telegram {
	background: #0088cc;
    position: relative;
    border-radius: 5px;
}

.community_button .icon.telegram img {
    width: 17px;
    position: absolute;
    top: 52%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.community_button .text {
    font-weight: 400;
    font-size: 12px;
    color: var(--text-base);
}
</style>