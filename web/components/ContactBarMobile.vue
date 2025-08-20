<template>
    <div v-if="contactList && contactDisplay">
        <div class="contactBox" ref="contactBox" :class="`${openContact ? 'active' : ''} ${contactStore.liveChatDisplay ? '!bottom-[135px]' : ''}`">
            <div v-if="showContactBox" class="contactBox_left" @click="openContact = !openContact">
            <div class="contactbox_text">{{$t("contact_us")}}</div>
            <div class="contact_us_arrow">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-double-right-arrow scale-x-[-1]"></Icon>
                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
                </svg>
            </div>
        </div>
        <div v-if="showContactBox" class="contactBox_right">
            <a v-if="contactList['live_chat'] && !contactList.live_chat_script" :href="$liveChatUrl(contactList['live_chat'])" target="_blank" class="contact_btn_mobile mb-2">
                <i v-if="config.public?.CONTACT_ICON_TYPE == '1'" class="icon-social-cs mr-3 mobile-contact-icon"></i>
                <img v-else class="w-[30px] mr-3" src="~/assets/img/icons/contact_quick_live_chat.png" />
                <div class="contact-tab">
                    <div class="contact-tab-text-1 text-xs">{{$t("online_customer_service")}}</div>
                    <div class="contact-tab-text-2 text-xs mt-1">{{$t("24_7_service")}}</div>
                </div>
            </a>
            <div v-if="filteredContactList" v-for="(item, index) in filteredContactList" :key="item.title" class="mb-2">
                <div v-if="item?.homepage_display == 1">
                    <a v-if="isValidURL(item.url)" :href="`${item.url}`" target="_blank" class="contact_btn_mobile">
                        <img v-if="getContactImage(item)" class="w-[30px] mr-3" :src="getContactImage(item)" />
                        <div class="contact-tab">
                            <div class="contact-tab-text-1 font-bold text-xs">{{ item.title }}</div>
                            <div class="contact-tab-text-2 text-xs mt-1">{{ item.content }}</div>
                        </div>
                    </a>
                    <div v-else class="contact_btn_mobile">
                        <img v-if="getContactImage(item)" class="w-[30px] mr-3" :src="getContactImage(item)" />
                        <div class="contact-tab">
                            <div class="contact-tab-text-1 text-xs">{{ item.title }}</div>
                            <div class="contact-tab-text-2 text-xs mt-1">{{ item.content }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </div>
</template>

<script setup>
const { $liveChatUrl } = useNuxtApp()
const { isMobile } = useDevice();
const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const config = useRuntimeConfig()
const contactDisplay = ref(false);
const openContact = ref(false);

const contactStore = useContactStore()
const contactList = computed(() => {
    if (!contactStore.ready) {
        return null
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return null
})


const basicContactList = computed(() => {
	if (!contactStore.readyBasicContact) {
		return ""
	}
	if (contactStore.basicContact) {
		return contactStore.basicContact
	}
	return "";
})


const getRouteBaseName = useRouteBaseName()
const baseRouteName = computed(() => {
    return getRouteBaseName(route)
})

watch(baseRouteName, (n) => {
    contactStore.setLiveChatDisplay() // cannot watch with immediate because the code cannot run on server side
})

watch(baseRouteName, () => {
    if (baseRouteName.value == 'index' || baseRouteName.value == 'sport' || baseRouteName.value == 'live' || baseRouteName.value == 'slot' || baseRouteName.value == 'card' || baseRouteName.value == 'fish' || baseRouteName.value == 'esport' || baseRouteName.value == 'lottery' || baseRouteName.value == 'egames' || baseRouteName.value == 'cricket' || baseRouteName.value == 'instantwin' || baseRouteName.value == 'cockfight') {
        contactDisplay.value = true;
    } else {
        contactDisplay.value = false;
    }
}, {
    immediate: true
})

watch(locale, (n) => {
    contactStore.appendLiveChatScript(true, route.path)
})


const showContactBox = computed(() =>{
    return (contactList['live_chat'] && !contactList.live_chat_script) || filteredContactList?.value?.length > 0
})
68
const filteredContactList = computed(() => {
    if(basicContactList.value){
        return (basicContactList.value || []).filter(item => item?.homepage_display == 1)
    }
});

const isValidURL = (url) => {
	const urlPattern = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)([\w.,@?^=%&:/~+#-]*[\w@?^=%&/~+#-])?$/;
	return urlPattern.test(url);
};

const getContactImage = (item) => {
  if (item.icon && !['', null, undefined].includes(item.icon)) {
    return item.icon;
  }
  const def = `${config.public.COMMON_BUCKET}contact_icon/default.png`
  return def
};
</script>


<style scoped>
.contactBox {
    width: 270px;
    position: fixed;
    right: -240px;
    bottom: 50px;
    display: flex;
    align-items: center;
    transition: all 0.3s;
    z-index: 3;
}
.contactBox.active {
    right: 0px;
}

.contactBox_left {
    width: 30px;
    white-space: nowrap;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-weight: 400;
    font-size: 12px;
    padding: 20px 0px;
    border-bottom-left-radius: 10px;
    border-top-left-radius: 10px;
    z-index: 2;
}

.contactbox_text {
    writing-mode: vertical-lr;
    transform: rotate(0deg);
}

.active .contact_us_arrow {
    transform: rotate(180deg);
}
.contact_us_arrow svg {
    width: 9px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(90deg);
}

.contactBox_right {
    width: calc(100% - 30px);
    padding: 10px;
    border-bottom-left-radius: 0px;
    border-top-left-radius: 0px;
    transition: all 0.15s;
    align-self: stretch;
}

.contactBox.active .contactBox_right {
    margin-left: 0px;
    padding: 10px 0 0 20px;
    width: calc(100% - 30px);
}

.contact_btn_mobile {
    display: flex;
    align-items: center;
    margin-top: 15px;
}
.contact_btn_mobile:first-child {
    margin-top: 0px;
}
</style>