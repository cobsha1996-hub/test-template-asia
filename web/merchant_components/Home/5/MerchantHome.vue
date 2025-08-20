<template>
    <div>
        <div v-if="!isMobile">
            <section>
                <div v-if="!bannerStore.ready" class="skeleton w-full">
                    <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                </div>
                <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                    <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                        <template #default={card}>
                            <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                            </div>
                        </template>
                    </CardSlider>
                </div>
            </section>
            <MarqueeAnnounce></MarqueeAnnounce>
            <section class="section_home-games pb-10" :class="getSportGameList.length > 0 ? 'gotSport' : ''">
                <div class="section_home-steps py-8 md:py-5 overflow-hidden">
                    <div class="container">
                        <div class="grid grid-cols-3 sm:gap-5 xl:gap-8 sm:w-11/12 xl:w-10/12 mx-auto">
                            <div class="md:flex text-center md:text-start justify-center items-center">
                                <div class="relative">
                                    <div class="step-img relative grid place-content-center z-[1] w-[50px] h-[50px] md:w-[70px] md:h-[70px] rounded-full mx-auto md:ms-auto"><img :src="$pub('/img/icons/step_account.png')" alt="Image" class="w-[25px] md:w-[35px]"></div>
                                    <h2 class="text-[180px] font-[900] leading-[9rem] absolute bottom-[-58px] left-[-65px] hidden md:block">1</h2>
                                </div>
                                <div class="md:pl-5">
                                    <h2 class="step-text inline-flex relative color-orange mt-[6px] md:mt-[0px] mb-[6px] text-[14px] xl:text-[16px]">{{ $t('step_1') }}</h2>
                                    <h3 class="text-white uppercase font-[700] md:leading-[20px] text-[12px] md:text-[14px] xl:text-[16px]" v-html="$t('create_space_your_account')"></h3>
                                </div>
                            </div>
                            <div class="md:flex text-center md:text-start justify-center items-center">
                                <div class="relative">
                                    <div class="step-img relative grid place-content-center z-[1] w-[50px] h-[50px] md:w-[70px] md:h-[70px] rounded-full mx-auto md:ms-auto"><img :src="$pub('/img/icons/step_deposit.png')" alt="Image" class="w-[25px] md:w-[35px]"></div>
                                    <h2 class="text-[180px] font-[900] leading-[9rem] absolute bottom-[-58px] left-[-65px] hidden md:block">2</h2>
                                </div>
                                <div class="md:pl-5">
                                    <h2 class="step-text inline-flex relative color-orange mt-[6px] md:mt-[0px] mb-[6px] text-[14px] xl:text-[16px]">{{ $t('step_2') }}</h2>
                                    <h3 class="text-white uppercase font-[700] md:leading-[20px] text-[12px] md:text-[14px] xl:text-[16px]" v-html="$t('make_space_a_deposit')"></h3>
                                </div>
                            </div>
                            <div class="md:flex text-center md:text-start justify-center items-center">
                                <div class="relative">
                                    <div class="step-img relative grid place-content-center z-[1] w-[50px] h-[50px] md:w-[70px] md:h-[70px] rounded-full mx-auto md:ms-auto"><img :src="$pub('/img/icons/step_award.png')" alt="Image" class="w-[25px] md:w-[35px]"></div>
                                    <h2 class="text-[180px] font-[900] leading-[9rem] absolute bottom-[-58px] left-[-65px] hidden md:block">3</h2>
                                </div>
                                <div class="md:pl-5">
                                    <h2 class="step-text inline-flex relative color-orange mt-[6px] md:mt-[0px] mb-[6px] text-[14px] xl:text-[16px]">{{ $t('step_3') }}</h2>
                                    <h3 class="text-white uppercase font-[700] md:leading-[20px] text-[12px] md:text-[14px] xl:text-[16px]" v-html="$t('start_spacing_winning')"></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="container" :class="getSportGameList.length > 0 ? '' : '!pt-10'">
                    <h2 v-if="getSportGameList.length > 0 && selectedSport" class="color-blue text-[26px] font-[900] mb-3 pt-8 sm:pt-10">{{ $t('best_sports_games') }}</h2>
                    <div v-if="getSportGameList.length > 0 && selectedSport" class="grid grid-cols-12 gap-x-5">
                        <div class="col-span-4 md:col-span-3 pb-5">
                            <div class="sports-card-tab w-[110px] md:w-[115%] lg:w-[100%] xl:w-[75%]">
                                <div v-for="(s, i) in getSportGameList" :key="s.game_id" @click="sportsTab(s, i+1)" :class="s.game_id == selectedSport.game_id ? 'active' : ''" class="group sports-card min-h-[60px] md:min-h-[70px] bottom-card cursor-pointer flex items-center justify-between ps-2 sm:ps-4 z-[1] rounded-[5px] mt-4 sm:mt-8">
                                    <img :src="getProviderLogo(s.provider_name)" :alt="`provider_${s.provider_name}`" class="w-[30px] md:w-[50px]">
                                    <img :src="$pub(`/img/sports_man${i+1}.png`)" :alt="`sports_man_${i+1}`" :class="s.game_id == selectedSport.game_id ? 'opacity-100' : ''" class="w-[80px] md:w-[125px] absolute ease-in-out duration-300 bottom-0 right-0 group-hover:opacity-100">
                                    <img :src="$pub(`/img/sports_man_grey${i+1}.png`)" :alt="`sport_man_grey_${i+1}`" :class="s.game_id == selectedSport.game_id ? 'opacity-0' : ''" class="w-[80px] md:w-[125px] absolute ease-in-out duration-300 bottom-0 right-0 group-hover:opacity-0">
                                </div>
                            </div>
                        </div>
                        <div class="col-span-8 md:col-span-9 place-self-end">
                            <div class="sports-tab-content">
                                <div class="grid grid-cols-12 items-end">
                                    <div class="col-span-2 sm:col-span-5 lg:col-span-7  md:me-[-45px] lg:me-[-75px]">
                                        <img :src="$pub(`/img/sports_player${sportIndex}.png`)" alt="Sports Player" class="main-img max-w-[300px] lg:max-w-[100%] ms-auto lg:z-[1] relative">
                                    </div>
                                    <div class="col-span-10 sm:col-span-7 lg:col-span-5 relative">
                                        <img :src="$pub('/img/sports_blue.png')" class="blue-img" alt="Sports Blue">
                                        <div class="blue-content absolute p-[10px]">
                                            <img :src="getProviderLogo(selectedSport.provider_name)" :alt="`provider_${selectedSport.provider_name}`" class="w-[60px] sm:w-[100px] lg:w-[125px] mb-3 lg:mb-5">
                                            <p class="text-white text-[10px] sm:text-[16px] mb-3 lg:mb-5">{{ $t('sports_games_desc') }}</p>
                                            <button @click="playGame(selectedSport)" class="bgc-orange text-white font-[600] text-[10px] sm:text-[16px] px-3 sm:px-8 py-2 rounded-[5px]">{{ $t('play_now') }}</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="section_custometer-service px-3 sm:px-0 pb-[20px] md:pb-0 rounded-[10px] z-[1] relative">
                        <div class="flex sm:grid md:grid-cols-12 justify-around items-center">
                            <div class="md:col-span-3 lg:col-span-2 ps-[20px] sm:ps-0">
                                <div class="custometer-service rounded-[10px] flex justify-center pt-10 md:pt-8 pb-3">
                                    <h3 class="color-orange sm:leading-6 relative font-[700] text-[12px] sm:text-[16px]"><span class="text-[20px] sm:text-[28px] font-[700]">24 </span> 
                                    {{$t("hours")}}<br> {{$t("customer_service")}}</h3>
                                </div>
                            </div>
                            <div class="md:col-span-9 pt-[20px] sm:pt-[10px] md:pt-0">
                                <div class="flex flex-col sm:flex-row gap-y-[10px] gap-x-[40px] md:gap-x-[20px] lg:gap-x-[50px] sm:px-[20px] xl:px-[50px]">
                                    <div v-if="contactList?.whatsapp" class="flex items-center">
                                        <img :src="$pub('/img/icons/whatsapp.png')" class="w-[30px] sm:w-[60px]" alt="Whatsapp">
                                        <div class="ps-2 sm:ps-4">
                                            <h3 class="color-grey font-[600] text-[14px] sm:text-[17px]">{{$t("whatsapp")}}</h3>
                                            <a :href="whatsAppLink(contactList['whatsapp'],contactList['is_whatsapp'])" target="_blank" class="text-white text-[12px] sm:text-[16px] uppercase">{{$t("click_here")}}</a>
                                        </div>
                                    </div>
                                    <div v-if="contactList?.wechat" class="flex items-center">
                                        <img :src="$pub('/img/icons/we_chat.png')" class="w-[30px] sm:w-[60px]" alt="Wechat">
                                        <div class="ps-2 sm:ps-4">
                                            <h3 class="color-grey font-[600] text-[14px] sm:text-[17px]">{{$t("wechat")}}</h3>
                                            <div class="text-white text-[12px] sm:text-[16px] uppercase">{{contactList.wechat}}</div>
                                        </div>
                                    </div>
                                    
                                    <div v-if="contactList?.live_chat" class="flex items-center">
                                        <img :src="$pub('/img/icons/live_chat.png')" class="w-[30px] sm:w-[60px]" alt="Live Chat">
                                        <div class="ps-2 sm:ps-4">
                                            <h3 class="color-grey font-[600] text-[14px] sm:text-[17px]">{{$t("live_chat")}}</h3>
                                            <a :href="$liveChatUrl(contactList.live_chat)" target="_blank" class="text-white text-[12px] sm:text-[16px] uppercase">{{$t("chat_now")}}</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <MerchantHomeGameSlider type="show" :aspectRatio="0.76" :rows="1" :title="$t('game_shows')" url="/live"></MerchantHomeGameSlider>
           
            <section class="section_home-drophot bgc-d-grey py-8 sm:py-10">
                <div class="container">
                    <h2 class="color-orange text-[24px] font-[700] mb-2 sm:mb-5">{{$t("dropping_like_its_hot")}}</h2>
                    <div class="sm:flex">
                        <div class="hidden lg:block w-[23%]">
                            <img :src="$pub('/img/book_cats-big.jpg')" alt="Book Cats" class="w-full rounded-[8px]">
                        </div>  
                        <div class="w-full lg:w-[77%] sm:ps-4">
                            <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-between game-show-tab">
                                <div class="tab-buttons flex gap-x-4">
                                    <button  @click="setDropHot(1)" type="button" :class="{ 'active': selectedDropHot === 1 }"
                                    class="buttons-content uppercase text-white text-[12px] font-[700] px-[10px] sm:px-[16px] py-[8px] sm:py-[10px]">{{$t("our_exclusive_game")}}</button>
                                    <button  @click="setDropHot(2)" type="button" :class="{ 'active': selectedDropHot === 2 }"
                                    class="buttons-content uppercase text-white text-[12px] font-[700] px-[10px] sm:px-[16px] py-[8px] sm:py-[10px]">{{$t("hot_games")}}</button>
                                </div>
                                <NuxtLink :to="localePath('/slot')" class="text-white flex items-center justify-end mb-4 lowercase">
                                    {{$t("more_games")}}
                                    <svg class="arrow_icon ml-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8.944 15.592">
                                        <path id="_17" data-name="17" d="M7.83,15.592a1.118,1.118,0,0,1-.794-.324L.325,8.557a1.118,1.118,0,0,1,0-1.577L7.036.269A1.118,1.118,0,0,1,8.613,1.846L2.7,7.763l5.917,5.917a1.118,1.118,0,0,1-.783,1.913Z" transform="translate(8.944 15.592) rotate(180)" fill="#ff4e00"/>
                                    </svg>
                                </NuxtLink>
                            </div>
                            <div v-show="selectedDropHot === 1" class="tab-content">
                                <div v-if="gamesStore.hot.ready" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-6">
                                    <div v-for="item in getExclusiveGameList" :key="item.id" class="games-card-content w-full rounded-[10px] relative mb-1 md:mb-0">
                                        <div class="game_img_box w-full relative rounded-[10px] overflow-hidden">
                                            <img :src="checkImg(item.img)" alt="Game Dragon" class="w-full max-h-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
                                        </div>
                                        <div class="games-card bottom-card color-grey text-[10px] sm:text-[12px] p-1 py-[4px] sm:p-2 absolute bottom-0 rounded-b-[10px] w-full">{{item.game_name}}</div>
                                        <div class="play-now opacity-0 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-max">
                                            <button @click="playGame(item)" type="button" class="text-white text-[12px] sm:text-[16px] px-3 sm:px-8 font-[700] py-1 sm:py-2 rounded-[10px] uppercase">{{$t("play_now")}}</button>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-6">
                                    <div v-for="item in 8" :key="item" class=" w-full rounded-[10px] relative mb-1 md:mb-0">
                                        <div class="game_img_box w-full relative rounded-[10px] overflow-hidden skeleton">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-show="selectedDropHot === 2" class="tab-content">
                                <div v-if="gamesStore.hot.ready" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-6">
                                    <div v-for="list in getHotGameList" :key="list.id" class="games-card-content w-full rounded-[10px] relative mb-1 md:mb-0">
                                        <div class="game_img_box w-full relative rounded-[10px] overflow-hidden">
                                            <img :src="checkImg(list.img)" alt="Game Dragon" class="w-full max-h-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
                                        </div>
                                        <div class="games-card bottom-card color-grey text-[10px] sm:text-[12px] p-1 py-[4px] sm:p-2 absolute bottom-0 rounded-b-[10px] w-full">{{list.game_name}}</div>
                                        <div class="play-now opacity-0 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-max">
                                            <button @click="playGame(list)" type="button" class="text-white text-[12px] sm:text-[16px] px-3 sm:px-8 font-[700] py-1 sm:py-2 rounded-[10px] uppercase">{{$t("play_now")}}</button>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-6">
                                    <div v-for="item in 8" :key="item" class=" w-full rounded-[10px] relative mb-1 md:mb-0">
                                        <div class="game_img_box w-full relative rounded-[10px] overflow-hidden skeleton">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>      
            <section class="section_home-missit py-8 sm:py-10">
                <div class="container">
                    <h2 class="color-orange text-[24px] font-[700] mb-6 sm:mb-10">{{$t("dont_miss_it")}}</h2>
                    <div class="grid sm:grid-cols-2 gap-y-[40px] sm:gap-y-[60px] lg:grid-cols-4 gap-x-5">
                        <div class="missit-card bottom-card live-casino relative text-center min-h-[250px] xl:min-h-[265px] py-[40px] px-[20px] xl:px-[30px] rounded-[10px]">
                            <div class="card-content relative z-[1]">
                                <h3 class="font-[700] mb-3 uppercase">{{$t("live_casino")}}</h3>
                                <p class="text-white uppercase text-[14px] mb-2">{{$t("home_live_desc_1")}}</p>
                                <p class="text-white uppercase text-[14px]">{{$t("home_live_desc_2")}}</p>
                            </div>
                            <div class="play-now-btn absolute opacity-0 bottom-0 bottom-card w-full left-0">
                                <NuxtLink :to="localePath('/live')" class="color-l-black mt-1 font-[900] block uppercase">{{$t("play_now")}}</NuxtLink>
                            </div>
                            <img :src="$pub('/img/live_casino_img.png')" alt="ESPORTS" class="hide-image opacity-0 absolute left-[50%] translate-x-[-50%] max-w-[225px] sm:max-w-[275px] lg:max-w-full 2xl:max-w-[300px] bottom-0">
                        </div>
                        <div class="missit-card bottom-card slots relative text-center min-h-[250px] xl:min-h-[265px] py-[40px] px-[20px] xl:px-[30px] rounded-[10px]">
                            <div class="card-content relative z-[1]">
                                <h3 class="font-[700] mb-3 uppercase">{{$t("slots")}}</h3>
                                <p class="text-white uppercase text-[14px] mb-2">{{$t("home_slot_desc_1")}}</p>
                                <p class="text-white uppercase text-[14px]">{{$t("home_slot_desc_2")}}</p>
                            </div>
                            <div class="play-now-btn absolute opacity-0 bottom-0 bottom-card w-full left-0">
                                <NuxtLink :to="localePath('/slot')" class="color-l-black mt-1 font-[900] block uppercase">{{$t("play_now")}}</NuxtLink>
                            </div>
                            <img :src="$pub('/img/slots_img.png')" alt="ESPORTS" class="hide-image opacity-0 absolute left-[50%] translate-x-[-50%] max-w-[225px] sm:max-w-[275px] lg:max-w-full 2xl:max-w-[300px] bottom-0">
                        </div> 
                        <div class="missit-card bottom-card fish-games relative text-center min-h-[250px] xl:min-h-[265px] py-[40px] px-[20px] xl:px-[30px] rounded-[10px]">
                            <div class="card-content relative z-[1]">
                                <h3 class="font-[700] mb-3 uppercase">{{$t("fish_games")}}</h3>
                                <p class="text-white uppercase text-[14px] mb-2">{{$t("home_fish_desc_1")}}</p>
                                <p class="text-white uppercase text-[14px]">{{$t("home_fish_desc_2")}}</p>
                            </div>
                            <div class="play-now-btn absolute opacity-0 bottom-0 bottom-card w-full left-0">
                                <NuxtLink :to="localePath('/fish')" class="color-l-black mt-1 font-[900] block uppercase">{{$t("play_now")}}</NuxtLink>
                            </div>
                            <img :src="$pub('/img/fish_games_img.png')" alt="ESPORTS" class="hide-image opacity-0 absolute left-[50%] translate-x-[-50%] max-w-[225px] sm:max-w-[275px] lg:max-w-full 2xl:max-w-[300px] bottom-0">
                        </div>
                        <div class="missit-card bottom-card esports relative text-center min-h-[250px] xl:min-h-[265px] py-[40px] px-[20px] xl:px-[30px] rounded-[10px]">
                            <div class="card-content relative z-[1]">
                                <h3 class="font-[700] mb-3 uppercase">{{$t("esports")}}</h3>
                                <p class="text-white uppercase text-[14px] mb-2">{{$t("home_esport_desc_1")}}</p>
                                <p class="text-white uppercase text-[14px]">{{$t("home_esport_desc_2")}}</p>
                            </div>
                            <div class="play-now-btn absolute opacity-0 bottom-0 bottom-card w-full left-0">
                                <NuxtLink :to="localePath('/esport')" class="color-l-black mt-1 font-[900] block uppercase">{{$t("play_now")}}</NuxtLink>
                            </div>
                            <img :src="$pub('/img/esports_img.png')" alt="ESPORTS" class="hide-image opacity-0 absolute left-[50%] translate-x-[-50%] max-w-[225px] sm:max-w-[275px] lg:max-w-full 2xl:max-w-[300px] bottom-0">
                        </div>
                    </div>
                </div>
            </section>
            <section v-if="downloadDisplay && (androidDisplaySetting || iosDisplaySetting)" class="section_home-devices pb-10">
                <div class="container">
                    <div class="devices-content rounded-[10px] px-4 py-5 md:p-6 lg:p-12">
                        <div class="md:grid md:grid-cols-12 gap-x-[30px] md:gap-x-[50px]">
                            <div class="col-span-5 xl:col-span-6">
                                <div class="flex items-start">
                                    <div class="bgc-orange rounded-[10px] grid p-3 place-content-center h-[75px] w-[75px]">
                                        <img :src="$pub('/img/logo-download.png')" alt="Logo">
                                    </div>
                                    <div class="ps-4 xl:ps-6">
                                    <h2 class="text-white text-[16px] lg:text-[18px] xl:text-[20px] mb-2 sm:mb-3 lg:mb-4" v-html="$t('great_games_on_all_devices')"></h2>
                                    <h3 class="text-white text-[16px] lg:text-[18px] xl:text-[20px]" v-html="$t('new_companyname_app', {companyname: 'XXX'})"></h3>
                                    </div>
                                </div>
                                <div class="flex gap-x-5 lg:gap-x-10 pt-6 md:pt-[50px]">
                                    <div v-if="iosDisplaySetting" class="flex gap-x-4 sm:gap-x-6 flex-wrap items-center">
                                        <div class="bg-white p-2 sm:p-3 rounded-[10px] my-4 2xl:my-0">
                                            <QRCode id="iosQR" :size="100" :content="iosDisplaySetting" ref="qrCodeIos" />
                                        </div>
                                        <div class="">
                                            <h2 class="text-white text-[16px] sm:text-[20px] flex items-center font-[700] mb-2 sm:mb-3"><img :src="$pub('/img/icons/ios.png')" class="me-3" alt="IOS Icon">{{$t("ios")}}</h2>
                                            <NuxtLink :to="localePath('/app')" class="color-orange flex items-center"><img :src="$pub('/img/icons/info.png')" class="me-2" alt="Instruction Icon">{{$t("instruction")}}</NuxtLink>
                                        </div>
                                    </div>
                                    <div v-if="androidDisplaySetting" class="flex gap-x-4 sm:gap-x-6 flex-wrap items-center">
                                        <div class="bg-white p-2 sm:p-3 rounded-[10px] my-4 2xl:my-0">
                                            <QRCode id="androidQR" :size="100" :content="androidDisplaySetting" ref="qrCodeAndroid" />
                                        </div>
                                        <div class="">
                                            <h2 class="text-white text-[16px] sm:text-[20px] flex items-center font-[700] mb-2 sm:mb-3"><img :src="$pub('/img/icons/andriod.png')" class="me-3" alt="Andriod Icon">{{$t("android")}}</h2>
                                            <NuxtLink :to="localePath('/app')" class="color-orange flex items-center"><img :src="$pub('/img/icons/info.png')" class="me-2" alt="Instruction Icon">{{$t("instruction")}}</NuxtLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-span-7 xl:col-span-6 pt-4 md:pt-0 device-slider relative text-center md:text-start">
                                <div v-show="deviceSlider === 1" class="lg:grid lg:grid-cols-12 gap-x-8">
                                    <div class="col-span-7">
                                        <img :src="$pub('/img/device_slider1.png')" alt="Devices" class="mx-auto">
                                    </div>
                                    <div class="col-span-5 self-center pt-5 lg:pt-0">
                                        <h2 class="text-white text-[25px] font-[800]" v-html="$t('highest_security_knots')"></h2>
                                    </div>
                                </div>
                                <div v-show="deviceSlider === 2" class="lg:grid lg:grid-cols-12 gap-x-8">
                                    <div class="col-span-7">
                                        <img :src="$pub('/img/device_slider2.png')" alt="Devices" class="mx-auto">
                                    </div>
                                    <div class="col-span-5 self-center pt-5 lg:pt-0">
                                        <h2 class="text-white text-[25px] font-[800]" v-html="$t('personalized_experience')"></h2>
                                    </div>
                                </div>
                                <div v-show="deviceSlider === 3" class="lg:grid lg:grid-cols-12 gap-x-8">
                                    <div class="col-span-7">
                                        <img :src="$pub('/img/device_slider3.png')" alt="Devices" class="mx-auto">
                                    </div>
                                    <div class="col-span-5 self-center pt-5 lg:pt-0">
                                        <h2 class="text-white text-[25px] font-[800]" v-html="$t('ease_of_access')"></h2>
                                    </div>
                                </div>
                                <div v-show="deviceSlider === 4" class="lg:grid lg:grid-cols-12 gap-x-8">
                                    <div class="col-span-7">
                                        <img :src="$pub('/img/device_slider4.png')" alt="Devices" class="mx-auto">
                                    </div>
                                    <div class="col-span-5 self-center pt-5 lg:pt-0">
                                        <h2 class="text-white text-[25px] font-[800]" v-html="$t('in_app_live_chat')"></h2>
                                    </div>
                                </div>
                                <ul class="flex justify-center md:justify-end md:absolute right-0 md:bottom-[15px] lg:bottom-[40px] pt-3 md:pt-0">
                                    <li @click="isDeviceSlider(1)"  :class="{ 'active-tab': deviceSlider === 1 }" class="first:ms-0 ms-4"></li>
                                    <li @click="isDeviceSlider(2)"  :class="{ 'active-tab': deviceSlider === 2 }" class="ms-4"></li>
                                    <li @click="isDeviceSlider(3)"  :class="{ 'active-tab': deviceSlider === 3 }" class="ms-4"></li>
                                    <li @click="isDeviceSlider(4)"  :class="{ 'active-tab': deviceSlider === 4 }" class="ms-4"></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        <MerchantHomeMobile v-if="isMobile" />
        <QuickLaunch />
    </div>
</template>

<script setup>
const props = defineProps({
    category: String
});

const { $liveChatUrl } = useNuxtApp()
const dashboardStore = useDashboardStore();
const { isMobile, isIos, isAndroid } = useDevice();
const mainStore = useMainStore();
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
const localePath = useLocalePath();
const config = useRuntimeConfig();
const providerStore = useProviderStore()
const gamesStore = useGamesStore();


const slide = ref(0);
const {locale} = useI18n()
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.home) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].home.length; i++) {
            if (bannerStore.data[locale.value].home[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].home[i]);
            }
        }
    }
    return bannerList;
})
const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
}

const readyWatcher = watchEffect(() => {
    if (providerStore.ready && (!userStore.loggedIn || (userStore.loggedIn && dashboardStore.ready))) {
        gamesStore.getGames('sport')
        readyWatcher()
    }
}, {
    flush: 'post'
})


watch(() => userStore.loggedIn, () => {
    gamesStore.getGames('sport')
})

const getSportGameList = ref([]);
const selectedSport = ref(null);
const sportIndex = ref(1);
watchEffect(() => {
	if (providerStore.ready && gamesStore.sportgame.ready) {
        if (gamesStore.sportgame.list.length > 0) {
            let gameList = [...gamesStore.sportgame.list]
            getSportGameList.value = gameList.splice(0, 3);
            nextTick(() => {
                sportsTab(getSportGameList.value[0], 1);
            })
        }
    }
}, {
	flush: 'post'
})

const sportsTab = (sportData, index) => {
    selectedSport.value = sportData;
    sportIndex.value = index;
};

const deviceSlider = ref(1)

const isDeviceSlider = (activeTab) => {
    deviceSlider.value = activeTab
}

const downloadDisplay = ref(false);

onMounted(() => {
    if (route.query.app || window.localStorage.getItem('isAPP')) {
        window.localStorage.setItem("isAPP", true);
        downloadDisplay.value = false;
    } else {
        var standalone = window.navigator.standalone;
        var userAgent = window.navigator.userAgent.toLowerCase();
        var safari = /safari/.test(userAgent);

        if (isIos) {
            if (standalone) {
                downloadDisplay.value = false;
            } else if (!standalone && safari) {
                // Safari
                downloadDisplay.value = true;
            } else if (!standalone && !safari) {
                // iOS webview
                downloadDisplay.value = true;
            }
        } else {
            if (userAgent.includes('wv')) {
                if (userAgent.includes('mozilla/5.0 (linux; android 12; v2131; wv) applewebkit/537.36 (khtml, like gecko) version/4.0 chrome/87.0.4280.141 mobile safari/537.36') || userAgent.includes('vivo')) {
                    //For stupid vivo browser
                    downloadDisplay.value = true;
                } else {
                    // Android webview
                    downloadDisplay.value = false;
                }
            } else {
                // Chrome
                downloadDisplay.value = true;
            }
        };
    }

    if (isMobile && route.params.provider) {
        router.replace(localePath('/'));
    } else if (!isMobile && route.params.category) {
        router.replace(localePath('/'));
    }
})

onMounted(() => {
    if (isMobile && route.params.provider) {
        router.replace(localePath('/'));
    } else if (!isMobile && route.params.category) {
        router.replace(localePath('/'));
    }
})

watch(() => dashboardStore.callNumber, () => {
    if (dashboardStore.data) {
        var is_popup_flag = "0";
        if (dashboardStore.data.announce) {
            if (dashboardStore.data.announce.normal) {
                for (let i = 0; i < dashboardStore.data.announce.normal.length; i++) {
                    if (dashboardStore.data.announce.normal[i].is_popup == '1') {
                        is_popup_flag = "1"
                    }
                }
            }
            if (dashboardStore.data.announce.after_login && userStore.loggedIn) {
                for (let i = 0; i < dashboardStore.data.announce.after_login.length; i++) {
                    if (dashboardStore.data.announce.after_login[i].is_popup == '1') {
                        is_popup_flag = "1"
                    }
                }
            }
        }
        if (is_popup_flag == "1" || (dashboardStore.data.advertisement && dashboardStore.data.advertisement.length > 0)) {
            var getAnnouncementShow = window.localStorage.getItem('dontShowAnnouncement');
            if (getAnnouncementShow) {
                mainStore.announcementModal = false;
            } else {
                mainStore.announcementModal = true;
            }
        } else {
            mainStore.announcementModal = false;
        }
    }
})

const getProviderLogo = (p) => {
    if (p) {
        return `${config.public.COMMON_BUCKET}game/provider${config.public.GAME_PROVIDER_LOGO}/${p.toUpperCase()}.png`;
    } else {
        return $pub('/img/logo.png');
    }
}   

const playGame = (e) => {
    var game = {
        provider_name: e.provider_name,
        currency: dashboardStore.data.currency,
        provider_id: e.provider_id,
        game_id: e.game_id,
        maintenance: dashboardStore.maintenanceData[e.provider_id]
    }
    gamesStore.playGame(game);
}

const selectedDropHot = ref(1);

const setDropHot = (tab) => {
    selectedDropHot.value = tab;
} 

const getExclusiveGameList = computed(() => {
    if (!providerStore.ready || !gamesStore.exclusivepriority.ready) {
        return []
    }
    let gameList = [...gamesStore.exclusivepriority.list];
    return gameList.splice(0, 8);
})

const getHotGameList = computed(() => {
    if (!providerStore.ready || !gamesStore.top.ready) {
        return []
    }
    let gameList = [...gamesStore.top.list]
    return gameList.splice(0, 8);
})

const checkImg = (e) => {
    if (e) {
        if (e.includes('https')) {
            return e;
        } else {
            return `${config.public.PUBLIC_FE_BUCKET}frontend/web/${e}`;
        }
    } else {
        return `/${config.public.MERCHANT}/img/logo.png`;
    }
}

const androidDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]];
    }
    return "";
})

const iosDisplaySetting = computed(() => {
    if (config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]]) {
        return config.public.DOWNLOAD_URL_IOS[locale.value.split('-')[1]];
    }
    return "";
})

const contactStore = useContactStore()
const contactList = computed(() => {
    if (!contactStore.ready) {
        return ""
    }
    if (contactStore.data[locale.value]) {
        return contactStore.data[locale.value]
    }
    return "";
})

const whatsAppLink = (whatsappId, isWhatsapp) => {
    if (parseInt(isWhatsapp) === 1) {
        if (typeof whatsappId == "string") {
            if (whatsappId.charAt(0) == "+") {
                whatsappId = whatsappId.slice(1)
            }
            return `https://api.whatsapp.com/send?phone=${whatsappId}`;
        }
    }
    return whatsappId;
};
</script>