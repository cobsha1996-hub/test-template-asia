<template>
    <FullScreenOverlay :show="mainStore.announcementModal" styleClasses="z-index: 1002" @close="closeModal" clickClose :maxWidth="1000" :classes="`announcement-modal w-full px-5 lg:px-0 min-h-[var(--window-height)]`">
        <div v-if="mainStore.announcementModal" class="hidden md:block w-full relative px-4 pt-5 overflow-auto" style="max-height: var(--window-height)">
            <button type="button" class="close_btn" @click="closeModal">
                <img src="~/assets/img/icons/close.svg">
            </button>
            <div v-if="announcement.length > 0" class="px-4 md:px-4 py-[30px] md:py-4 max-w-full w-full overflow-auto announcement_wrapper">
                <div class="announcement_head">{{ $t('announcement') }}</div>
                <div class="flex relative announcement_container">
                    <div class="announcement_menu" style="max-height: calc(var(--window-height) - 172px);">
                        <button v-for="(a, index) in announcement" :key="index" type="button" class="announcement_btn" :class="selectedAnnouncement == (index + 1) ? 'active' : ''" @click="selectedAnn(a, (index + 1))">
                            <div class="unread" :class="a.unread ? 'active' : ''"></div>
                            <div class="announcement_icon">
                                <!-- <i v-if="a.announcement_type == 'advertisment'" class="icon-menu"></i> -->
                                <svg class="icon" v-if="a.announcement_type == 'advertisment'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                                    <path d="M2.845,0H8.357A2.847,2.847,0,0,1,11.2,2.845V8.372a2.847,2.847,0,0,1-2.845,2.845H2.845A2.847,2.847,0,0,1,0,8.372V2.845A2.847,2.847,0,0,1,2.845,0Z"/>
                                    <path d="M275.845,0h5.512A2.847,2.847,0,0,1,284.2,2.845V8.372a2.847,2.847,0,0,1-2.845,2.845h-5.512A2.847,2.847,0,0,1,273,8.372V2.845A2.847,2.847,0,0,1,275.845,0Z" transform="translate(-260.204)"/>
                                    <g transform="translate(0 12.782)">
                                        <path d="M2.845,272.7H8.357a2.847,2.847,0,0,1,2.845,2.845v5.526a2.847,2.847,0,0,1-2.845,2.845H2.845A2.847,2.847,0,0,1,0,281.072v-5.526A2.847,2.847,0,0,1,2.845,272.7Zm12.8,0h5.512A2.847,2.847,0,0,1,24,275.545v5.526a2.847,2.847,0,0,1-2.845,2.845H15.642a2.847,2.847,0,0,1-2.845-2.845v-5.526A2.847,2.847,0,0,1,15.642,272.7Z" transform="translate(0 -272.7)"/>
                                    </g>
                                </svg>
                                <i v-else class="icon icon-annoucement"></i>
                            </div>
                            <div class="announcement_title">
                                <div>{{a.announcement_type == 'advertisment' ? a.title ? a.title : $t("advertisment") : $t("announcement")}}</div>
                                <!-- <div>{{a.date}}</div> -->
                            </div>
                        </button>
                    </div>
                    <div class="announcement_desc" style="max-height: calc(var(--window-height) - 192px);" ref="announcement_view">
                        <div class="text-2xl" v-html="announcement_title"></div>
                        <div class="text-sm mt-2" v-html="announcement_desc"></div>
                        <img v-if="announcement_img" @click="goUrl(announcement_link)" class="w-full mb-2" :src="announcement_img" :class="announcement_link ? 'cursor-pointer' : ''">
                        <div v-html="announcement_content"></div>
                    </div>
                </div>
                <div class="flex md:hidden items-center justify-between mt-5">
                    <button type="button" @click="getAnnouncementDesc('prev')">
                        <img class="w-10" src="~/assets/img/icons/announcement_icon_left.png">
                    </button>
                    <div class="text-sm text-text-base"><span class="text-lg">{{selectedAnnouncement}}</span>/{{announcement.length}}</div>
                    <button type="button" @click="getAnnouncementDesc('next')">
                        <img class="w-10" src="~/assets/img/icons/announcement_icon_right.png">
                    </button>
                </div>
                <div class="flex justify-center items-center">
                    <Checkbox v-model="dontShow">{{$t("dont_show_again")}}</Checkbox>
                </div>
            </div>
            <div v-else class="bg-modal px-[15px] md:px-[30px] py-[30px] md:py-[25px] rounded-[5px] w-full overflow-auto text-center text-lg no-announcement-text">
                {{$t("no_announcement")}}
            </div>
        </div>
        <div class="md:hidden relative min-h-[275px] max-h-[70%] w-full">
            <button type="button" class="close_btn_mobile" @click="closeModal">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
                </svg>
            </button>
            <div class="bg-modal w-full h-full rounded-[5px] px-4">
                <div class="announcement_content_mobile relative w-full overflow-auto py-[10px]" :class="{'flex-grow': announcement.length > 0}" style="height: calc(100% - 40px);" ref="announcement_view_mobile">
                    <div v-if="announcement.length > 0">
                        <img v-if="announcement_img" @click="goUrl(announcement_link)" class="w-full mb-2" :src="announcement_img" :class="announcement_link ? 'cursor-pointer' : ''">
                        <div class="font-bold text-center" v-html="announcement_title"></div>
                        <div v-html="announcement_desc"></div>
                        <div class="announcement_content text-[14px]" v-html="announcement_content" style="white-space: break-spaces;"></div>
                    </div>
                    <div v-else class="text-center">{{$t("no_announcement")}}</div>
                </div>
                <div class="announcement_check_box">
                    <Checkbox v-model="dontShow">{{$t("dont_show_again")}}</Checkbox>
                </div>
            </div>
            <button v-if="announcement.length > 1" @click="prevSlide" type="button" class="announcement_slide_left_btn">
                <svg class="announcement_arrow_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
            </button>
            <button v-if="announcement.length > 1" @click="nextSlide" type="button" class="announcement_slide_right_btn">
                <svg class="announcement_arrow_icon" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
            </button>
            <div class="announcement_dot flex-shrink-0" v-if="announcement.length > 0">
                <div v-for="(a, index) in announcement" :key="index" class="dot" :class="selectedAnnouncement == (index + 1) ? 'active' : ''" @click="selectedAnn(a, (index + 1))"></div>
            </div>
        </div>
    </FullScreenOverlay>
</template>

<script setup>
const mainStore = useMainStore();
const emit = defineEmits(['close'])
const closeModal = (e) => {
    mainStore.announcementModal = false;
}
const dontShow = ref(false);
watch(() => dontShow.value, () => {
    if (dontShow.value) {
        window.localStorage.setItem("dontShowAnnouncement", dontShow.value);
    } else {
        window.localStorage.removeItem("dontShowAnnouncement")
    }
})



watch(() =>  mainStore.announcementModal, (isShow) => {
    if (isShow) {
        var getAnnouncementShow = window.localStorage.getItem('dontShowAnnouncement');
        if (getAnnouncementShow) {
            dontShow.value = true;
        } else {
            dontShow.value = false;
        }

        if (window.LiveChatWidget) {
            window.LiveChatWidget.call('hide')
        }
    } else {
        if (window.LiveChatWidget) {
            window.LiveChatWidget.call('minimize')
        }
    }
})

const goUrl = (url) => {
    if (url) {
        window.open(url, '_blank');
    }
}

const dashboardStore = useDashboardStore();
const announcement = ref([]);
const selectedAnnouncement = ref(1);
const announcement_title = ref("");
const announcement_desc = ref("");
const announcement_content = ref("");
const announcement_img = ref("");
const announcement_link = ref("");
const buildAnnouncementList = () => {
    announcement.value = [];
    if (dashboardStore.data.announce) {
        for (var i = 0; i < dashboardStore.data.announce.length; i++) {
            if (dashboardStore.data.announce[i].is_popup == "1") {
                dashboardStore.data.announce[i].announcement_type = 'announcement';
                announcement.value.push(dashboardStore.data.announce[i])
            }
        }
    }
    if (dashboardStore.data.advertisement) {
        for (var i = 0; i < dashboardStore.data.advertisement.length; i++) {
            dashboardStore.data.advertisement[i].announcement_type = 'advertisment';
            announcement.value.push(dashboardStore.data.advertisement[i])
        }
    }
    if (announcement.value.length > 0) {
        selectedAnn(announcement.value[0], 1);
    }
    
}

const announcement_view = ref();
const announcement_view_mobile = ref();
const selectedAnn = (e, index) => {
    announcement_img.value = "";
    selectedAnnouncement.value = index;
    announcement_title.value = e.title;
    announcement_desc.value = e.description;
    announcement_content.value = e.content;
    if (e.img_path) {
        announcement_img.value = e.img_path;
    }
    if (e.link){
        announcement_link.value = e.link;
    }
    nextTick(() => {
        scrollDescTop();
    })
};
watch(() => dashboardStore.data, (isGot) => {
    if (isGot) {
        buildAnnouncementList();
    }
}, {
    immediate: true
})

const prevSlide = (e) => {
    selectedAnnouncement.value = selectedAnnouncement.value - 1;

    if (selectedAnnouncement.value == 0) {
        selectedAnnouncement.value = announcement.value.length;
    }
    
    selectedAnnouncementSlide(announcement.value[selectedAnnouncement.value - 1]);
}

const nextSlide = (e) => {
    selectedAnnouncement.value = selectedAnnouncement.value + 1;
    if (selectedAnnouncement.value > announcement.value.length) {
        selectedAnnouncement.value = 1;
    }
    
    selectedAnnouncementSlide(announcement.value[selectedAnnouncement.value - 1]);
}

const selectedAnnouncementSlide = (e) => {
    announcement_img.value = "";
    announcement_title.value = e.title;
    announcement_desc.value = e.description;
    announcement_content.value = e.content;
    if (e.img_path) {
        announcement_img.value = e.img_path;
    }
    if (e.link){
        announcement_link.value = e.link;
    }
    nextTick(() => {
        scrollDescTop();
    })
}


const getAnnouncementDesc = (e) => {
    if (e == 'prev') {
        var getSelectAnnouncement = selectedAnnouncement.value - 1;
    } else {
        var getSelectAnnouncement = selectedAnnouncement.value + 1;
    }
    if (getSelectAnnouncement == 0) {
        selectedAnnouncement.value = announcement.value.length;
    } else if (getSelectAnnouncement > announcement.value.length) {
        selectedAnnouncement.value = 1;
    } else {
        selectedAnnouncement.value = getSelectAnnouncement;
    }
    announcement_title.value = announcement.value[selectedAnnouncement.value - 1].title;
    announcement_desc.value = announcement.value[selectedAnnouncement.value - 1].description;
    announcement_content.value = announcement.value[selectedAnnouncement.value - 1].content;

    nextTick(() => {
        scrollDescTop();
    })
}

const scrollDescTop = (e) => {
    if (announcement_view.value) {
        announcement_view.value.scrollTop = 0;
    }
    if (announcement_view_mobile.value) {
        announcement_view_mobile.value.scrollTop = 0;
    }
}
</script>

<style scoped>
.announcement_head {
    text-align: center;
    font-weight: 700;
    font-size: 1.25rem;
    margin-bottom: 1rem;
}

.no_show {
    margin-top: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.no_show :deep(.o-checkbox) {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    background-color: transparent;
    border: 1px solid #fff;
}
.no_show :deep(.o-checkbox.checked) {
    background-color: var(--primary);
}

.no_show :deep(.o-checkbox-label) {
    margin-left: 10px;
    font-weight: 400;
    font-size: 14px;
    color: #fff;
}
.close_btn {
    width: 35px;
    height: 35px;
    position: absolute;
    top: 30px;
    right: 30px;
    z-index: 1;
}

.close_btn img {
    width: 15px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.4;
}

.list_bg {
    width: 290px;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: #D6D6D6;
    border-radius: 10px;
}

.announcement_btn {
    width: 282px;
    display: flex;
    align-items: center;
    height: 65px;
    background-color: transparent;
    position: relative;
    padding-left: 10px;
    border-radius: 10px 0px 0px 10px;
}

.announcement_btn.active {
    background: var(--announcement-active);
}

.announcement_btn.active::after {
    content: "";
    position: absolute;
    display: block;
    z-index: 100;
    left: 100%;
    top: -4px;
    height: 80%;
    aspect-ratio: 1/1;
    background: var(--announcement-active-square);
    border-radius: 10px 10px 10px 10px;
    transform: rotate(45deg);
    transform-origin: top left;
}

.announcement_selected {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    transition: all 0.3s;
    opacity: 0;
}
.announcement_btn.active .announcement_selected {
    opacity: 1;
}

.unread {
    position: relative;
    width: 8px;
    height: 8px;
    border-radius: 100%;
    opacity: 0;
    transition: all 0.3s;
}

.unread.active {
    opacity: 1;
}

.announcement_icon {
    position: relative;
    width: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.announcement_title {
    width: calc(100% - 80px);
    position: relative;
    font-weight: 400;
    font-size: 14px;
    color: var(--announcement-text);
    text-align: left;
    transition: all 0.3s;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

.active .announcement_title {
    color: var(--announcement-active-text);
}
.announcement_menu {
    width: 300px;
    position: relative;
}
.announcement_desc {
    width: calc(100% - 300px);
    padding: 0px 20px 20px 20px;
    overflow: auto;
    min-height: 300px;
}


.announcement_check_box {
    width: 100%;
    height: 50px;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Responsive */
@media (max-width: 767px) {
    .list_bg {
        display: none;
    }
    .announcement_menu {
        display: none;
    }
    .announcement_desc {
        width: 100%;
        padding: 0px;
        max-height: 100%;
        border-left: unset;
    }
    

    .close_btn_mobile {
        background-color: #62707c;
        border-radius: 100%;
        height: 30px;
        position: absolute;
        right: -10px;
        top: -15px;
        width: 30px;
        z-index: 1;
    }

    .close_btn_mobile svg {
        left: 50%;
        position: absolute;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 15px;
    }

    .close_btn_mobile svg path {
        fill: #fff;
    }

    .announcement_check_box {
        height: 40px;
    }
}
</style>