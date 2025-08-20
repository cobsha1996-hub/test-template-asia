<template>
	<LiteContactUs v-if="config.public?.IS_LITE_MODE" />
	<div v-else>
		<div v-if="!isMobile">
			<div class="font-bold text-base info-title-text">{{ $t("contact_us") }}</div>
			<div v-if="contactList || basicContactList">
				<div>
					<div v-if="contactList || basicContactList" class="mt-5 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
						<div v-if="contactList?.live_chat" class="m-[10px] flex items-center contact-us-item py-[10px] px-[20px] rounded-[10px]">
							<img class="w-[60px]" src="~/assets/img/contact/contact_live_chat.png">
							<div class="contact-container">
								<div class="font-bold text-lg text-text-base">{{ $t("live_chat") }}</div>
								<div class="mt-1">
									<a :href="$liveChatUrl(contactList.live_chat)" target="_blank" class="text-sm contact-us-button uppercase">{{ $t("start") }}</a>
								</div>
							</div>
						</div>
						<div v-if="filteredContactList" v-for="item in filteredContactList" :key="item.title" class="m-[10px] flex items-center contact-us-item py-[10px] px-[20px] rounded-[10px]">
							<div v-if="!isValidURL(item.url)" class="flex items-center w-full">
								<img v-if="getContactImage(item)" class="w-[60px] h-[60px]" :src="getContactImage(item)"/>
								<div class="contact-container">
									<div class="font-bold text-lg text-text-base">{{ item.title }}</div>
									<div class="mt-1 text-sm">{{ item.content }}</div>
								</div>
							</div>
							<a :href="`${item.url}`" target="_blank" v-else class="flex items-center w-full">
								<img v-if="getContactImage(item)" class="w-[60px] h-[60px]" :src="getContactImage(item)"/>
								<div class="contact-container">
									<div class="font-bold text-lg text-text-base">{{ item.title }}</div>
									<div class="mt-1 text-sm contact-us-button">{{ item.content }}</div>
								</div>
							</a>
						</div>
					</div>
				</div>
			</div>
			<div v-else class="mt-5 grid grid-cols-3 2xl:grid-cols-4">
				<div v-for="i in 6" :key="i"
					class="m-[10px] flex items-center contact-us-item py-[10px] px-[20px] rounded-[10px] h-[80px] skeleton">
				</div>
			</div>
		</div>
		<div v-if="isMobile">
			<div class="relative">
				<div v-if="contactList || basicContactList">
					<div>
						<div v-if="contactList" class="mt-[20px] grid grid-cols-1">
							<div v-if="contactList?.live_chat"
								class="m-[10px] flex items-center contact-us-item py-[10px] px-[20px] rounded-[10px]">
								<img class="w-[60px]" src="~/assets/img/contact/contact_live_chat.png">
								<div class="contact-container">
									<div class="font-bold text-lg text-text-base">{{ $t("live_chat") }}</div>
									<div class="mt-1">
										<a :href="$liveChatUrl(contactList.live_chat)" target="_blank" class="text-sm contact-us-button uppercase">{{ $t("start") }}</a>
									</div>
								</div>
							</div>
							<div v-if="filteredContactList" v-for="item in filteredContactList" :key="item.title"
								class="m-[10px] flex items-center contact-us-item py-[10px] px-[20px] rounded-[10px]">
								<div v-if="!isValidURL(item.url)" class="flex items-center w-full">
									<img v-if="getContactImage(item)" class="w-[60px] h-[60px]" :src="getContactImage(item)"/>
									<div class="contact-container">
										<div class="font-bold text-lg text-text-base">{{ item.title }}</div>
										<div class="mt-1 text-sm text-ellipsis">{{ item.content }}</div>
									</div>
								</div>
								<a :href="`${item.url}`" target="_blank" v-else class="flex items-center w-full">
									<img v-if="getContactImage(item)" class="w-[60px] h-[60px]" :src="getContactImage(item)"/>
									<div class="contact-container">
										<div class="font-bold text-lg text-text-base">{{ item.title }}</div>
										<div class="mt-1 text-sm text-ellipsis contact-us-button">{{ item.content }}</div>
									</div>
								</a>
							</div>
						</div>
					</div>
				</div>
				<div v-else class="mt-[20px] grid grid-cols-1">
					<div v-for="i in 6" :key="i"
						class="m-[10px] flex items-center contact-us-item py-[10px] px-[20px] rounded-[10px] h-[80px] skeleton">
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
const config = useRuntimeConfig();
const contactStore = useContactStore()

definePageMeta({
	layout: "info",
});

const contactList = computed(() => {
	if (!contactStore.ready) {
		return ""
	}
	if (contactStore.data[locale.value]) {
		return contactStore.data[locale.value]
	}
	return "";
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

const filteredContactList = computed(() => {
	if(basicContactList.value){
		return (basicContactList.value || []).filter(item => item?.contact_page_display == 1)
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
.contact-container{
	min-width: calc(100% - 60px);
	padding-left: 20px;
}

</style>