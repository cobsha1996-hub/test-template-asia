<template>
    <div v-if="contactList && contactDisplay">
        <div class="contactBox" :class="contactStore.liveChatDisplay ? '!bottom-[100px]' : ''"> 
            <a v-if="contactList['live_chat'] && !contactList.live_chat_script" :href="$liveChatUrl(contactList['live_chat'])" target="_blank" class="contact_btn">
                <div class="contact_btn_bg"></div>
                <i v-if="config.public?.CONTACT_ICON_TYPE == '1'" class="icon-social-cs mr-3 mobile-contact-icon relative"></i>
                <img v-else class="w-[30px] mr-3 relative contact-img" src="~/assets/img/icons/contact_quick_live_chat.png" />
                <div class="contact-tab relative">
                    <div class="contact-tab-text-1 font-bold text-xs">{{$t("online_customer_service")}}</div>
                    <div class="contact-tab-text-2 text-xs mt-1">{{$t("24_7_service")}}</div>
                </div>
            </a>
            <div v-if="filteredContactList" v-for="item in filteredContactList" :key="item.title" >
                <div v-if="item?.homepage_display == 1">
                    <a v-if="isValidURL(item.url)" :href="`${item.url}`" target="_blank" class="contact_btn mt-2">
                        <img v-if="getContactImage(item)" class="w-[30px] mr-3 relative" :src="getContactImage(item)" />
                        <div class="contact-tab relative">
                            <div class="contact-tab-text-1 font-bold text-xs">{{ item.title }}</div>
                            <div class="contact-tab-text-2 text-xs mt-1">{{ item.content }}</div>
                        </div>
                    </a>
                    <div v-else class="contact_btn mt-2">
                        <img v-if="getContactImage(item)" class="w-[30px] mr-3 relative" :src="getContactImage(item)" />
                        <div class="contact-tab relative">
                            <div class="contact-tab-text-1 font-bold text-xs">{{ item.title }}</div>
                            <div class="contact-tab-text-2 text-xs mt-1">{{ item.content }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $liveChatUrl } = useNuxtApp()
const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const config = useRuntimeConfig()
const contactDisplay = ref(false);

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
    if (baseRouteName.value == 'index') {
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
    position: fixed;
    right: 0;
    bottom: 120px;
    width: 50px;
    z-index: 10;
    overflow: hidden;
    transition: all 0.3s;
}

.isDesktop .contactBox:hover {
    width: 200px;
}

.contact_btn {
    width: 200px;
    display: flex;
    align-items: center;
    position: relative;
    padding: 10px;
    left: 0px;
    transition: all 0.3s;
}

.isDesktop .contactBox:hover .contact_btn {
    left: 150px;
}

.isDesktop .contactBox:hover .contact_btn:hover {
    left: 0px;
}
.contact-tab {
    width: calc(100% - 42px);
}

</style>