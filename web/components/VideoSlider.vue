<template>
    <div class="video_slider_container">
        <img class="video_slider_bg_web" :src="$pub(`/img/video_slider_bg_web.png`)" alt="video_slider_bg_web">
        <div class="video_slider_box">
            <div class="video_slider_left">
                <div class="video_slider_logo">
                    <img :src="$pub('/img/logo.png')" alt="logo">
                </div>
                <div class="video_slider_label">{{ selectedVideo.title }}</div>
                <div class="video_slider_desc">{{ selectedVideo.description }}</div>
                <div class="video_slider_list none-scrollbar" ref="video_slider_list">
                    <div v-for="(v, i) in videoSlider" class="video_slider_list_img" :class="`${i == selectedVideoIndex ? 'active' : ''}`">
                        <div class="video_slider_list_img_ratio"></div>
                        <img @click="selectedVideoIndex = i" :src="`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`">
                    </div>
                </div>
            </div>
            <div class="video_slider_right">
                <div v-for="(v, i) in videoSlider" class="yt-video-wrapper" :class="{'show': i == selectedVideoIndex}">
                    <iframe
                        class="yt-iframe rounded-2xl h-full tutorial-video"
                        width="100%"
                        height="100%"
                        :src="v.link[mainStore.lang]"
                        title="YouTube video player"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen
                        :id="`ytVid-${i}`"
                    ></iframe>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const videoSlider = computed(() => {
    const items = {
        '66thb': [
                {
                    id: '-QDzk3oGj9E',
                    title: {
                        en: '66THB Big Website, True Certificate, All-in-one entertainment platform',
                        th: '66THB เว็บใหญ่ ลิขสิทธิ์แท้ แหล่งรวมความบันเทิง ครบวงจร'
                    },
                    description: {
                        en: 'Play constantly, Win constantly. Whether you are fan of casino, baccarat, roulette, card game, slot, cockfight, Thai lottery, or fishing, all you can find in our website 66THB with hot promotions.\n\nWe are here to serve you 24/7',
                        th: 'ไหลไม่ยั้ง ปั่นไม่หยุด ไม่ว่าจะเป็นสาวกคาสิโน บาคาร่า รูเล็ต เกมไพ่ สล็อต ไก่ชน หวยไทย หรือเกมยิงปลา ครบจบที่เว็บ 66THB โปรเด็ดเพียบ พร้อมให้บริการคุณแล้ววันนี้ ตลอด 24 ชั่วโมง'
                    },
                    link: {
                        en: `https://www.youtube.com/embed/-QDzk3oGj9E?enablejsapi=1`,
                        th: `https://www.youtube.com/embed/-QDzk3oGj9E?enablejsapi=1`
                    }
                },
                {
                    id: '5A2LvUEJnWE',
                    title: {
                        en: 'Music Video of 66THB (Official MV)',
                        th: 'มิวสิควิดีโอ 66THB (Official MV)'
                    },
                    description: {
                        en: '66THB: Thailand’s top online casino (since 2018) offering sports betting, live games, slots & more. Safe, Unlimited Bonuses Easy to Sign-up. \n\n Play now! 66THB - Play for the thrill!',
                        th: '66THB: คาสิโนออนไลน์ไทยชั้นนำ (ปี2561) เดิมพันกีฬา คาสิโนสด สล็อต & เกมส์สนุกอีกมากมาย ปลอดภัย โบนัสไม่จำกัด สมัครง่าย เล่นเลย! 66THB - เดิมพันมั่นใจ เล่นสนุก'
                    },
                    link: {
                        en: `https://www.youtube.com/embed/5A2LvUEJnWE?enablejsapi=1`,
                        th: `https://www.youtube.com/embed/5A2LvUEJnWE?enablejsapi=1`
                    },
                },
                {
                    id: 'mYF-9VZeRXg',
                    title: {
                        en: '66THB OFFICIAL - There are good things, you have to invite your friends to break together.',
                        th: '66THB OFFICIAL - มีของดี ต้องชวนเพื่อนไปแตกด้วยกัน'
                    },
                    description: {
                        en: '66THB: Thailand’s Safest and Largest Online Casino\n\nExperience seamless and rapid betting on a vast array of games, including Casino, Baccarat and Roulette, card games, Slots, thrilling sports matches, adrenaline-pumping cockfights, the allure of the Thai lottery, and the engaging world of fish shooting games. All in one convenient destination!\n\nEnjoy unlimited referral bonuses – the more friends you invite, the more you earn! Our dedicated team of admins is available around the clock to assist you.',
                        th: '66THB คาสิโนออนไลน์ที่ปลอดภัยและใหญ่ที่สุดในประเทศไทยที่ๆ\n\nคุณสามารถเดิมพันได้อย่างสะดวก รวดเร็ว ทั้งคาสิโน บาคาร่า รูเล็ต เกมไพ่ สล็อต กีฬา ไก่ชน หวยไทย หรือเกมยิงปลา ที่เดียวจบ พร้อมโบนัสชวนเพื่อนไม่\n\nจำกัด ยิ่งชวนเพื่อน ยิ่งได้เพิ่ม แอดมินพร้อมบริการตลอด 24 ชั่วโมง'
                    },
                    link: {
                        en: `https://www.youtube.com/embed/mYF-9VZeRXg?enablejsapi=1`,
                        th: `https://www.youtube.com/embed/mYF-9VZeRXg?enablejsapi=1`
                    }
                }
            ],
            'mr8': [
                {
                    id: 'YwWTLH_3jlU',
                    title: {
                        en: '',
                        ms: '',
                        zh: 'MR8 祝您财源滚滚，恭喜发财！'
                    },
                    description: {
                        en: '',
                        ms: '',
                        zh: 'MR8 祝您新年鸿运当头，财源广进！我们为您带来更多惊喜与财富机遇，无论是娱乐还是大奖，都能让您体验非凡的乐趣。加入 MR8，让好运伴随您每一天，财富滚滚来，幸福乐开怀！您的财神爷已上线，赶快行动吧！'
                    },
                    link: {
                        en: '',
                        ms: '',
                        zh: `https://www.youtube.com/embed/YwWTLH_3jlU?enablejsapi=1`
                    }
                },
                {
                    id: 'ZvLW5ndTXNo',
                    title: {
                        en: '',
                        ms: '',
                        zh: '不中六合彩？有 MR8，财神爷带你发大财！'
                    },
                    description: {
                        en: '',
                        ms: '',
                        zh: '不中六合彩也没关系！有了 MR8，财神爷帮你轻松开启财富之门。我们为您提供更多机会和惊喜，让您无论何时都能感受到幸运和快乐！加入 MR8，让您的生活更富足、更精彩！财富不是梦，MR8 为您实现！'
                    },
                    link: {
                        en: '',
                        ms: '',
                        zh: `https://www.youtube.com/embed/ZvLW5ndTXNo?enablejsapi=1`
                    }
                },
                {
                    id: 'zmmp7_orzA0',
                    title: {
                        en: 'Tahun Baru Cina? Jangan Risau Soalan Sensitif, Ada MR8!',
                        ms: 'Tahun Baru Cina? Jangan Risau Soalan Sensitif, Ada MR8!',
                        zh: ''
                    },
                    description: {
                        en: 'Setiap kali Tahun Baru Cina, mesti ada soalan yang buat anda pening kepala! Nasib baik ada MR8, tempat untuk lupakan kerisauan dan fokus kepada kegembiraan. Nikmati hadiah hebat, bonus luar biasa, dan pengalaman penuh rezeki bersama MR8. Tahun ini, biar MR8 jadi penyelamat anda! Selamat Tahun Baru Cina dan semoga rezeki melimpah ruah! ',
                        ms: 'Setiap kali Tahun Baru Cina, mesti ada soalan yang buat anda pening kepala! Nasib baik ada MR8, tempat untuk lupakan kerisauan dan fokus kepada kegembiraan. Nikmati hadiah hebat, bonus luar biasa, dan pengalaman penuh rezeki bersama MR8. Tahun ini, biar MR8 jadi penyelamat anda! Selamat Tahun Baru Cina dan semoga rezeki melimpah ruah! ',
                        zh: ''
                    },
                    link: {
                        en: 'https://www.youtube.com/embed/zmmp7_orzA0?enablejsapi=1',
                        ms: 'https://www.youtube.com/embed/zmmp7_orzA0?enablejsapi=1',
                        zh: ''
                    }
                },
                {
                    id: 'VTEzcv61PSY',
                    title: {
                        en: 'MR8 Power Gila! Rezeki Luar Biasa Menanti Anda!',
                        ms: 'MR8 Power Gila! Rezeki Luar Biasa Menanti Anda!',
                        zh: ''
                    },
                    description: {
                        en: 'MR8 membawa anda ke dunia penuh "Power Gila" dengan peluang rezeki luar biasa! Hadiah besar, bonus hebat, dan kejutan tanpa henti menanti anda. Sertai MR8 hari ini dan rasai pengalaman hebat yang penuh dengan kegembiraan dan kemakmuran. Jangan tunggu lagi, MR8 ada untuk merealisasikan impian anda!',
                        ms: 'MR8 membawa anda ke dunia penuh "Power Gila" dengan peluang rezeki luar biasa! Hadiah besar, bonus hebat, dan kejutan tanpa henti menanti anda. Sertai MR8 hari ini dan rasai pengalaman hebat yang penuh dengan kegembiraan dan kemakmuran. Jangan tunggu lagi, MR8 ada untuk merealisasikan impian anda!',
                        zh: ''
                    },
                    link: {
                        en: 'https://www.youtube.com/embed/VTEzcv61PSY?enablejsapi=1',
                        ms: 'https://www.youtube.com/embed/VTEzcv61PSY?enablejsapi=1',
                        zh: ''
                    }
                }
            ]
    }

    const displayItems = items[config.public.MERCHANT].filter(item => item.link?.[mainStore.lang] && item.title?.[mainStore.lang] && item.description?.[mainStore.lang])
    
    return displayItems || []
})

const selectedVideoIndex = ref(0)
watch(selectedVideoIndex, (newIndex, oldIndex) => {
    const iframes = document.querySelectorAll('.yt-iframe');
    iframes.forEach((iframe) => {
        iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}','*');
    });
    const targetIframe = document.querySelector(`#ytVid-${newIndex}`)
    targetIframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*')
})

const mainStore = useMainStore()
const selectedVideo = computed(() => {
    return {
        id: videoSlider.value?.[selectedVideoIndex.value]?.id,
        title: videoSlider.value?.[selectedVideoIndex.value]?.title?.[mainStore.lang],
        description: videoSlider.value?.[selectedVideoIndex.value]?.description?.[mainStore.lang],
    }
})

const video_slider_list = ref();
const pos = ref({ top: 0, left: 0, x: 0, y: 0 });
const mouseDownHandler = (e) => {
    video_slider_list.value.style.userSelect = 'none';
    pos.value = {
        // The current scroll
        left: video_slider_list.value.scrollLeft,
        top: video_slider_list.value.scrollTop,
        // Get the current mouse position
        x: e.clientX,
        y: e.clientY,
    };
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
}
const mouseMoveHandler = (e) => {
    // How far the mouse has been moved
    const dx = e.clientX - pos.value.x;
    const dy = e.clientY - pos.value.y;

    // Scroll the element
    video_slider_list.value.scrollTop = pos.value.top - dy;
    video_slider_list.value.scrollLeft = pos.value.left - dx;
};
const mouseUpHandler = (e) => {
    video_slider_list.value.style.removeProperty('user-select');
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
};
watch(video_slider_list, (el) => {
    if (el) {
        video_slider_list.value.addEventListener('mousedown', mouseDownHandler);
    }
})
</script>

<style scoped>
.yt-video-image {
    width: 150px;
    height: 84.375px;
    cursor: pointer;
}

.yt-video-wrapper {
    width: 100%;
    position: relative;
    padding-top: 56.25%; /* for 1280x720 aspect ratio */
    display: none;
}

.yt-video-wrapper.show {
    display: block
}

.yt-iframe {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
}
</style>