<template>
	<div ref="wrapper" class="flex items-center topbar_menu h-[45px] px-5 justify-between">
		<div class="overflow-hidden flex items-center">
			<div ref="menuRef" class="inline-flex items-center" :class="loaded ? '' : 'opacity-0'">
				<div ref="menuItemRef" v-for="m in menuList" :key="m.type" class="flex-shrink-0 flex items-center">
					<button v-if="m.type == 'redeem_code'" @click="mainStore.redeemCodeModal = true" class="topbar_menu_item gap-2">
						<template v-if="config.public.MERCHANT == 'god855'">
                            <div class="topbar-menu-btn">
                                <img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-redeem.png`)" :alt="`icon-redeem`">
                                <img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-redeem-selected.png`)" :alt="`icon-redeem-selected`">
                            </div>
                        </template>
                        <template v-else>
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-redeem.png`)" alt="icon-redeem">
							<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-redeem.svg`)" alt="icon-redeem">
							<Icon v-else iconClass="icon-redeemption-code text-[25px]"></Icon>
                        </template>
						{{ config.public.MERCHANT == 'aw8' ? $t('redeem_code_2') : $t('redeem_code') }}
						<div class="w-[25px] h-[25px] relative overflow-hidden">
							<img v-if="config.public.MERCHANT == 'dis88'" class="redeem_code_hot_gif" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
							<img v-else class="w-[25px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
						</div>
					</button>
					<a v-else-if="m.type == 'affiliate'" :href="m.url" class="topbar_menu_item gap-2">
						<template v-if="config.public.MERCHANT == 'god855'">
                            <div class="topbar-menu-btn">
                                <img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-affiliate.png`)" :alt="`icon-affiliate`">
                                <img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-affiliate-selected.png`)" :alt="`icon-affiliate-selected`">
                            </div>
                        </template>
                        <template v-else>
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
							<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
							<Icon v-else iconClass="icon-affiliate text-[25px]"></Icon>
                        </template>
						{{ config.public.MERCHANT == 'aw8' ? $t('affiliate_text_2') : m.message }}
					</a>
					<a v-else-if="m.external && m.external == true" :href="m.url" class="topbar_menu_item gap-2">
						<template v-if="config.public.MERCHANT == 'god855'">
                            <div class="topbar-menu-btn">
                                <img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                                <img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-${m.type}-selected.png`)" :alt="`icon-${m.type}-selected`">
                            </div>
                        </template>
                        <template v-else>
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
							<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
							<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
                        </template>
						{{ m.message }}
					</a>
					<button type="button" v-else-if="m.type == 'lite-web'" @click="m.click" class="topbar_menu_dropdown_item gap-2">
						<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
						<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
						<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
						{{ m.message }}
					</button>
					<a v-else-if="m.type == 'jackpot'" target=”_blank” :href="m.url" class="topbar_menu_item gap-2">
						<Icon iconClass="icon-jackpot text-[25px]"></Icon>
						{{ m.message }}
					</a>
					<button type="button" v-else-if="m.type == 'reward-center' && config.public.MERCHANT == 'peso2u'" @click="m.click(m.url)" class="topbar_menu_item gap-2">
						<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
						<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
						<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
						
						{{ m.message }}
					</button>
					<button type="button" v-else-if="m.type == 'leaderboard' && config.public.MERCHANT == '855won'" @click="m.click" class="topbar_menu_item gap-2">
						<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
						<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
						<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
						{{ m.message }}
					</button>
					<NuxtLink v-else :to="localePath(m.url)" class="topbar_menu_item gap-2" :class="(m.type != 'home' && route.path.indexOf(m.url) > -1) ? 'router-link-active' : ''">
						<template v-if="config.public.MERCHANT == 'god855'">
                            <div class="topbar-menu-btn">
                                <img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
                                <img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-${m.type}-selected.png`)" :alt="`icon-${m.type}-selected`">
                            </div>
                        </template>
                        <template v-else>
                            <img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
							<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
							<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
                        </template>
						{{ m.message }}
					</NuxtLink>
					<div v-if="providerDropdownList[m.type]" class="topbar_menu_item_dropdown">
						<div class="container flex justify-center items-center">
							<div v-if="mainStore.loadingGame" class="loading_bg">
								<Spinner></Spinner>
							</div>
							<button v-for="p in providerDropdownList[m.type]" :key="p.id" type="button" @click="gameHandler(p, m)" class="topbar_menu_item_dropdown_btn">
								<img class="dd_img" :src="getGameImage(p.providerName, m.type)" :alt="`${m.type}_${p.providerName}`"/> 
								<img class="topbar_menu_item_dropdown_btn_provider" :src="getProviderLogo(p.providerName)" :alt="`${p.providerName}`"/>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="flex items-center relative">
			<NuxtLink v-if="['ew8'].includes(config.public.MERCHANT)" :to="localePath('/promo-center')" class="topbar_menu_item promotions z-10" ref="promoBtnRef">
				<div class="flex items-center justify-center p-1 rounded-md mr-2 z-[1] topbar-promo-btn animate-promoBtn">
					<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
                    </svg>
				</div>
				{{config.public.MERCHANT == 'aw8' ? $t("promotion_2") : $t("promotions")}}
			</NuxtLink>
			<NuxtLink v-else :to="localePath('/promotions')" class="topbar_menu_item promotions z-10" ref="promoBtnRef">
				<div class="flex items-center justify-center p-1 rounded-md mr-2 z-[1] topbar-promo-btn animate-promoBtn">
					<template v-if="config.public.MERCHANT == 'god855'">
						<div class="topbar-menu-btn">
							<img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-promotion.png`)" :alt="`icon-promotion`">
							<img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-promotion-selected.png`)" :alt="`icon-redeem-promotion`">
						</div>
					</template>
					<template v-else>
						<img v-if="['nex789','beta289','win22new','gojudiasia','jit99','magar33'].includes(config.public.MERCHANT)" class="w-[25px]" :src="$pub(`/img/icons_png/icon-promotion.png`)" alt="icon-promotion">
						<img v-else-if="['goat77'].includes(config.public.MERCHANT)" class="w-[25px]" :src="$pub(`/img/icons/merchant_home/icon_mobile_promotion2.png`)" alt="icon-promotion">
						<Icon v-else-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-promotion text-lg"></Icon>
						<svg v-else class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
							<path class="fill-white" d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zm6 4v7.5a1.5 1.5 0 0 1-1.5 1.5H9V7h6zM2.5 16A1.5 1.5 0 0 1 1 14.5V7h6v9H2.5z"/>
						</svg>
					</template>
				</div>
				{{config.public.MERCHANT == 'aw8' ? $t("promotion_2") : $t("promotions")}}
			</NuxtLink>
			<div :class="menuDropdownList.length < 1 ? 'absolute top-0 right-0' : 'block'">
				<Dropdown :width="190" :class="menuDropdownList.length > 0 ? '' : 'opacity-0'" ref="dropdown">
					<template v-slot:head>
						<button ref="moreRef" type="button" class="topbar_bottom_btn">{{$t("more")}}</button>
					</template>
					<template v-slot:body>
						<div class="topbar_bottom_dropdown_box_bg">
							<div v-for="m in menuDropdownList" :key="m.id">
								<button v-if="m.type == 'redeem_code'" @click="mainStore.redeemCodeModal = true" class="topbar_menu_dropdown_item gap-2">
									<template v-if="config.public.MERCHANT == 'god855'">
										<div class="topbar-menu-btn">
											<img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-redeem.png`)" :alt="`icon-redeem`">
											<img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-redeem-selected.png`)" :alt="`icon-redeem-selected`">
										</div>
									</template>
									<template v-else>
										<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-redeem.png`)" alt="icon-redeem">
										<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-redeem.svg`)" alt="icon-redeem">
										<Icon v-else iconClass="icon-redeemption-code text-[25px]"></Icon>
									</template>
									{{ config.public.MERCHANT == 'aw8' ? $t('redeem_code_2') : $t('redeem_code') }}
									<div class="w-[25px] h-[25px] relative overflow-hidden">
										<img v-if="config.public.MERCHANT == 'dis88'" class="redeem_code_hot_gif" draggable="false" src="/img/icons/hot_gif.gif" alt="hot_gif" />
										<img v-else class="w-[25px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
									</div>
								</button>
								<a v-else-if="m.type == 'affiliate'" :href="m.url" class="topbar_menu_dropdown_item gap-2">
									<template v-if="config.public.MERCHANT == 'god855'">
										<div class="topbar-menu-btn">
											<img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-affiliate.png`)" :alt="`icon-affiliate`">
											<img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-affiliate-selected.png`)" :alt="`icon-affiliate-selected`">
										</div>
									</template>
									<template v-else>
										<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-affiliate.png`)" alt="icon-affiliate">
										<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-affiliate.svg`)" alt="icon-affiliate">
										<Icon v-else iconClass="icon-affiliate text-[25px]"></Icon>
									</template>
									{{ config.public.MERCHANT == 'aw8' ? $t('affiliate_text_2') : m.message }}
								</a>
								<a v-else-if="m.external && m.external == true" :href="m.url" class="topbar_menu_dropdown_item gap-2">
									<template v-if="config.public.MERCHANT == 'god855'">
										<div class="topbar-menu-btn">
											<img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
											<img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-${m.type}-selected.png`)" :alt="`icon-${m.type}-selected`">
										</div>
									</template>
									<template v-else>
										<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
										<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
										<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
									</template>
									{{ m.message }}
								</a>
								<a v-else-if="m.type == 'jackpot'" target=”_blank” :href="m.url" class="topbar_menu_dropdown_item gap-2">
									<Icon iconClass="icon-jackpot text-[25px]"></Icon>
									{{ m.message }}
								</a>
								<button type="button" v-else-if="m.type == 'lite-web'" @click="m.click" class="topbar_menu_dropdown_item gap-2">
									<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
									<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
									<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
									{{ m.message }}
								</button>
								<button type="button" v-else-if="m.type == 'lite-web'" @click="m.click" class="topbar_menu_dropdown_item gap-2">
									<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
									<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
									<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
									{{ m.message }}
								</button>
								<button type="button" v-else-if="m.type == 'reward-center' && config.public.MERCHANT == 'peso2u'" @click="m.click(m.url)" class="topbar_menu_dropdown_item cursor-pointer gap-2">
									<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
									<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
									<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
									{{ m.message }}
								</button>
								<button type="button" v-else-if="m.type == 'leaderboard' && config.public.MERCHANT == '855won'" @click="m.click" class="topbar_menu_dropdown_item cursor-pointer gap-2">
									<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
									<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
									<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
									{{ m.message }}
								</button>
								<NuxtLink v-else :to="localePath(m.url)" class="topbar_menu_dropdown_item gap-2" :class="(m.type != 'home' && route.path.indexOf(m.url) > -1) ? 'router-link-active' : ''" @click="closeDropdown">
									<template v-if="config.public.MERCHANT == 'god855'">
										<div class="topbar-menu-btn">
											<img class="topbar-menu-btn-icon-default" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
											<img class="topbar-menu-btn-icon-active" :src="$pub(`/img/icons_png/icon-${m.type}-selected.png`)" :alt="`icon-${m.type}-selected`">
										</div>
									</template>
									<template v-else>
										<img v-if="config.public.MENU_ICON_TYPE == '3'" class="w-[25px]" :src="$pub(`/img/icons_png/icon-${m.type}.png`)" :alt="`icon-${m.type}`">
										<img v-else-if="config.public.MENU_ICON_TYPE == '2'" class="w-[25px]" :src="$pub(`/img/icons_svg/icon-${m.type}.svg`)" :alt="`icon-${m.type}`">
										<Icon v-else :iconClass="`icon-${m.type} text-[25px]`"></Icon>
									</template>
									{{ m.message }}
								</NuxtLink>
							</div>
						</div>
					</template>
				</Dropdown>
			</div>
		</div>
	</div>
</template>

<script setup>
const route = useRoute()
const config = useRuntimeConfig();
const { t, locale, locales } = useI18n()
const { $pub, $getCurrency, $categoryName } = useNuxtApp()
const localePath = useLocalePath()
const userStore = useUserStore()
const gamesStore = useGamesStore();
const loaded = ref(false);
const dashboardStore = useDashboardStore();
const menuStore = useMenuStore();
const menuList = ref([]);
const menuDropdownList = ref([]);
const wrapper = ref();
const menuRef = ref();
const menuItemRef = ref();
const moreRef = ref();
const promoBtnRef = ref();

const partnershipStore = usePartnershipStore();
const partnershipBtn = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && partnershipStore.ready && partnershipStore.settings && partnershipStore.settings[dashboardStore.data.currency] && partnershipStore.settings[dashboardStore.data.currency].display_sidebarmenu !== null) {
        return partnershipStore.settings[dashboardStore.data.currency].display_sidebarmenu
    } else {
        return null;
    }
})

const pngAvailableMap = ref({})
const getGameImage = (p, type) => {
	if (p) {
		const key = `${type}_${p.toUpperCase()}`
		const basePath = `${config.public.COMMON_BUCKET}game/games/${type}/${p.toUpperCase()}`

		if (!(key in pngAvailableMap.value)) {
			pngAvailableMap.value[key] = null
			checkPngExists(`${basePath}/DD.png`, key)
		}

		if (pngAvailableMap.value[key] === true) {
			return `${basePath}/DD.png`
		} else if (pngAvailableMap.value[key] === false) {
			return `${basePath}/DD.webp`
		} else {
			return `${basePath}/DD.png`
		}
	} else {
		return $pub('/img/logo.png')
	}
}

const checkPngExists = (url, key) => {
	const img = new Image()
	img.onload = () => (pngAvailableMap.value[key] = true)
	img.onerror = () => (pngAvailableMap.value[key] = false)
	img.src = url
}

const getProviderLogo = (p) => {
	if (p) {
		if (config.public.MERCHANT == "8mbets" && dashboardStore.data.currency == "BDT"  && p == "SABA") {
			return `${config.public.COMMON_BUCKET}game/provider-dropdown/SABA_CRICKET.png`;
        } else {
            return `${config.public.COMMON_BUCKET}game/provider-dropdown/${p.toUpperCase()}.png`;
        }
		
	} else {
		return $pub('/img/logo.png');
	}
}

const compileItemWidth = () => {
	loaded.value = false;
	for (let i = 0; i < menuItemRef.value.length; i++) {
		menuList.value[i].width = menuItemRef.value[i].clientWidth;
	}
	loaded.value = true;
}

const compileList = () => {
	const wrapperWidth = wrapper.value.clientWidth;
	const moreButtonWidth = moreRef.value.clientWidth;
	const promoButtonWidth = promoBtnRef.value.$el.clientWidth;

	const menuListWidth = wrapperWidth - moreButtonWidth - promoButtonWidth - 20; // 20px promoBtn padding right
	let loopWidth = 0;
	let overlapIndex = -1;
	for (let j = 0; j < menuDropdownList.value.length; j++) {
		menuList.value.push(menuDropdownList.value[j]);
	}
	menuDropdownList.value = []
	for (let i = 0; i < menuList.value.length; i++) {
		loopWidth += (menuList.value[i].width + 8) // 0.5rem gap;
		if (loopWidth > menuListWidth) {
			overlapIndex = i;
			break
		}
	}
	if (overlapIndex >= 0) {
		menuDropdownList.value = menuList.value.splice(overlapIndex);
	}
}

const defaultCurrency = ref('');
const dropdown = ref();
const closeDropdown = (e) => {
	dropdown.value.close();
}

const BASE_URLS = {
    production: 'https://lite.w108.com',
    staging: 'https://lite-nepal.ibstest.site',
}

const userdetails = ref({
    username: '',
    password: '',
});

const getLocalUser = () => {
    const route = useRoute();
    
    const base = config.public.ENV === 'production' ? BASE_URLS.production : BASE_URLS.staging;
    const local = localStorage.getItem('user-auto-login');
    if (local) {
        const parsed = useNuxtApp().$safeJsonParse(local);
        if (userdetails.value.username === '' && userdetails.value.password === '') {
            userdetails.value = parsed;
        }
    }

    let urlParams = new URLSearchParams(route.query);
    if (userdetails.value.username && userdetails.value.password) {
        urlParams.set('usr', userdetails.value.username);
        urlParams.set('pw', userdetails.value.password);
    }

    return `${base}${route.path}${ urlParams.size > 0 ? '?'+urlParams.toString() : ''  }`;
}

const navigateToLite = () => {
    const page = getLocalUser();
    userStore.logout();
    window.location.href = page;
}

// FR-9413
const navigateToRewards = (url) => {
	window.open(`${url}`)
}

// FR-9611
const handleLeaderboardClick = () => {
	mainStore.leaderboardModal = true;
	dropdown.value.close();
};

const buildMenuList = () => {
	menuList.value = [
		{
			cat_id: "",
			message: t("home"),
			type: "home",
			width: 0,
			url: "/"
		}
	];

	if (['mw99'].includes(config.public.MERCHANT)) {
		if (menuStore.data && menuStore.data.reward && menuStore.data.reward[defaultCurrency.value] && menuStore.data.reward[defaultCurrency.value].top) {
			var shortcutPath = menuStore.data.reward[dashboardStore.data.currency].top;
			var vipPath = shortcutPath.find(obj => obj == 'vip');
			if (vipPath) {
				menuList.value.push(
					{
						cat_id: "",
						message: t("vip"),
						type: "vip",
						width: 0,
						url: "/vip"
					}
				);
			}
		}
	}

	if (menuStore.data.game_category[locale.value]) {
		Object.values(menuStore.data.game_category[locale.value]).forEach(m => {
			menuList.value.push({
				cat_id: m.cat_id,
				message: m.message,
				type: m.type,
				width: 0,
				url: `/${m.type}`
			});
		})
	}

	if (dashboardStore.ready && menuStore.data?.reward[dashboardStore.data?.currency]?.top.indexOf('predictor') > -1) {
        menuList.value.push({
			cat_id: "",
			message: t("predictor"),
			type: "predictor",
			width: 0,
			url: `/football-prediction`
        })
    }

	if (config.public.MERCHANT == 'jolibet') {
		menuList.value.push(
			{
				cat_id: "",
				message: t('millionaire_club'),
				type: "jackpot",
				width: 0,
				url: 'https://www.jolibet.io/millionaireclub/'
			}
		);
	}

	// FR-9413
	if (config.public.MERCHANT == 'peso2u') {
		menuList.value.push(
			{
				cat_id: "",
				message: t('rewards2u'),
				type: "reward-center",
				width: 0,
				url: 'https://p2reward.com/',
				click: navigateToRewards
			}
		);
	}

	if (partnershipBtn.value) {
		menuList.value.push({
			cat_id: "",
			message: t("partnership"),
			type: "partnership",
			width: 0,
			url: "/partnership"
		});
	}

	if (['gcwin99','nbpay9','goat77','jaya11','ew8','aw8'].includes(config.public.MERCHANT)) {
		if (menuStore.data && menuStore.data.reward && menuStore.data.reward[defaultCurrency.value] && menuStore.data.reward[defaultCurrency.value].top) {
			var shortcutPath = menuStore.data.reward[dashboardStore.data.currency].top;
			var vipPath = shortcutPath.find(obj => obj == 'vip');
			if (vipPath) {
				menuList.value.push(
					{
						cat_id: "",
						message: t("vip"),
						type: "vip",
						width: 0,
						url: "/vip"
					}
				);
			}
		}
	}

	if (['jw8','dis88','champ191','uea8'].includes(config.public.MERCHANT) && ['MYR','SGD'].includes(defaultCurrency.value)) {
		if (menuStore.data.reward[defaultCurrency.value].top) {
			var shortcutPath = menuStore.data.reward[dashboardStore.data.currency].top;
			var vipPath = shortcutPath.find(obj => obj == 'vip');
			if (vipPath) {
				menuList.value.push(
					{
						cat_id: "",
						message: t("vip"),
						type: "vip",
						width: 0,
						url: "/vip"
					}
				);
			}
		}
	}

	// FR-9611
	if(config.public.MERCHANT == '855won') {
		if (menuStore.data && menuStore.data.reward && menuStore.data.reward[defaultCurrency.value] && menuStore.data.reward[defaultCurrency.value].top) {
			var shortcutPath = menuStore.data.reward[dashboardStore.data.currency].side || menuStore.data.reward[dashboardStore.data.currency].top;
			var leaderboardPath = shortcutPath.find(obj => obj == 'tournament');
			if (leaderboardPath) {
				menuList.value.push(
					{
						cat_id: "",
						message: t("leaderboard"),
						type: "leaderboard",
						width: 0,
						click: handleLeaderboardClick
					}
				);
			}

			var vipPath = shortcutPath.find(obj => obj == 'vip');
			if (vipPath) {
				menuList.value.push(
					{
						cat_id: "",
						message: t("vip"),
						type: "vip",
						width: 0,
						url: "/vip"
					}
				);
			}
		}
	}


	if (config.public.MERCHANT == 'speedau2') {
		var checkAff = config.public.AFFILIATE_URL[locale.value.split('-')[1] || ''];
		if (checkAff) {
			menuList.value.push(
				{
					cat_id: "",
					message: t("affiliate"),
					type: "affiliate",
					width: 0,
					url: `${config.public.AFFILIATE_URL[locale.value.split('-')[1] || '']}${locale.value}`
				}
			);
		}

		if (
			(config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]]) ||
			(config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]])
		) {
			menuList.value.push(
				{
					cat_id: "",
					message: t("app"),
					type: "download",
					width: 0,
					url: "/app"
				}
			);
		}
	} else {
		if(config.public.MERCHANT != 'nex8v2'){
			if ( 
				(config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]]) ||
				(config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]])
			) {
				menuList.value.push(
					{
						cat_id: "",
						message: t("app"),
						type: "download",
						width: 0,
						url: "/app"
					}
				);
			}
		}

		if (config.public.MERCHANT != 'dee99') {
			var checkAff = config.public.AFFILIATE_URL[locale.value.split('-')[1] || ''];

			if (seoStore.domain.includes('66mkt.me')) {
				checkAff = "https://aff.66mkt.me/"
			}
			if (seoStore.domain.includes('66mkt.pro')) {
				checkAff = "https://aff.66mkt.pro/"
			}
			if (seoStore.domain.includes('66mkt.xyz')) {
				checkAff = "https://aff.66mkt.xyz/"
			}
			if (seoStore.domain.includes('66mkt.lol')) {
				checkAff = "https://aff.66mkt.lol/"
			}
			if (seoStore.domain.includes('66thb.net')) {
				checkAff = "https://aff.66thb.net/"
			}
			
			if (seoStore.domain.includes('5codgame.com')) {
				checkAff = "https://aff.5codgame.com/"
			}
			// AW8 merchant
			if (seoStore.domain.includes('aw8sgdplay1.com') && (locale.value.split('-')[1] == 'sg')) {
				checkAff = "https://aff.aw8sgdplay1.com/"
			}
			if (seoStore.domain.includes('aw8myplay1.com') && (locale.value.split('-')[1] == 'my')) {
				checkAff = "https://aff.aw8myplay1.com/"
			}
			if (seoStore.domain.includes('jw8sgd1.com') && (locale.value.split('-')[1] == 'sg')) {
				checkAff = "https://aff.jw8sgd1.com/"
			}
			if (checkAff) {
				menuList.value.push(
					{
						cat_id: "",
						message: config.public.MERCHANT == 'nex8v2' ? t("affiliate_2") : t("affiliate"),
						type: "affiliate",
						width: 0,
						url: `${checkAff}${locale.value}`
					}
				);
			}
		}
	}

	
	if (userStore.loggedIn && config.public.MERCHANT != 'codslot') {
		menuList.value.push({
			cat_id: "",
			message: t("redeem_code"),
			type: "redeem_code",
			width: 0,
			url: "/"
		})
	}

	if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency && menuStore.data && menuStore.data.blog && menuStore.data.blog[dashboardStore.data.currency] && menuStore.data.blog[dashboardStore.data.currency] == 1) {
		menuList.value.push({
			cat_id: "",
			message: t("blog"),
			type: "blog",
			width: 0,
			url: `/blog`
		});
	}
	if(config.public.MERCHANT == 'nex8v2'){
		if (
			(config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]]) ||
			(config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_ANDROID[locale.value.split('-')[1]])
		) {
			menuList.value.push(
				{
					cat_id: "",
					message: t("app"),
					type: "download",
					width: 0,
					url: "/app"
				}
			);
		}
	}

	if (config.public.MERCHANT == 'nepal') {
		menuList.value.push({
			cat_id: "",
			message: t("lite_web"),
			type: "lite-web",
			width: 0,
			click: navigateToLite
		});
	}

	if (config.public.MERCHANT == 'dis88') {
		menuList.value = menuList.value.filter(m => m.type != 'blog')
		menuList.value.push(
			{
				cat_id: "",
				message: t('blog'),
				type: "blog",
				width: 0,
				url: 'https://www.dis88.vip/',
				external: true
			}
		);
	}
}


const providerStore = useProviderStore()
const providerDropdownList = computed(() => {
	if (providerStore.ready && providerStore.data) {
		let buildObject = {}
		Object.keys(providerStore.data).forEach(function(e){
			buildObject[e] = []
			if (gamesStore[e] && gamesStore[e].ready) {
				Object.keys(gamesStore[e].list).forEach(function(p){
					if (buildObject[e].length > 6) {
						return;
					}
					if (p != 'ALL') {
						var findProvider = providerStore.data[e].find(obj => obj.providerName.toUpperCase() == p)
						if (findProvider) {
							buildObject[e].push(findProvider)
						}
					}
				})
			}
			
			var totalGame = [];
			if (providerStore.data[e] && gamesStore.appGameList && gamesStore.appGameList.length > 0) {
				var arrayAPP = providerStore.data[e].filter(obj => obj.mobile_status == '1');
				for (let i = 0; i < arrayAPP.length; i++) {
					totalGame.push(arrayAPP[i]);
				}
			}
			if (buildObject[e].length < 7) {
				buildObject[e] = [...buildObject[e], ...totalGame];
			}
		})
		return buildObject
	}
	return []
})


const mainStore = useMainStore()

const gameHandler = (p, m) => {
	const types = ['sport', 'live', 'esport', 'cockfight', 'cricket']
	if (types.includes(m.type)) {
		playGame(p)
	} else {
		goSelectedProviverPage(m.url, p.providerName)
	}
}

const playGame = (e) => {
    var game = {
        provider_name: e.providerName,
        currency: defaultCurrency.value,
        provider_id: e.id,
        game_id: e.game_id,
        maintenance: null
    }
    gamesStore.playGame(game);
}

const router = useRouter()
const seoStore = useSeoStore()
const goSelectedProviverPage = (url, providerName) => {
	router.push(localePath(`${url}/${providerName}`));
}


const initMenu = () => {
	if (!menuRef.value) return
	if (menuRef.value.clientWidth > 0) {
		compileItemWidth()
		menuDropdownList.value = [];
		compileList()
		window.addEventListener('resize', compileList);
	}
	else {
		setTimeout(() => {
			initMenu()
		}, 300)
	}
}

watchEffect(() => {
	if(menuStore.ready && dashboardStore.ready && dashboardStore.data?.currency) {
		defaultCurrency.value = dashboardStore.data.currency;
		buildMenuList();
		nextTick(() => {
			initMenu()
		})
	}
}, {
	flush: 'post'
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', compileList);
})

const getTopBarBottom = computed(() => {
    if (wrapper.value) {
        return true;
    }
    return false;
})

watch(() => getTopBarBottom.value, (isTrue) => {
    if (isTrue) {
        mainStore.topbarMenuHeight = wrapper.value.clientHeight;
    }
})
</script>

<style scoped>
.topbar_menu {
	position: relative;
	background: var(--topbar-menu-bg);
}

.topbar_menu_item {
	display: inline-flex;
	align-items: center;
	font-weight: 700;
	font-size: 14px;
	color: var(--topbar-text-color);
	transition: all 0.3s;
	padding-right: 20px;
	white-space: nowrap;
	flex-shrink: 0;
	text-transform: uppercase;
	position: relative;
}

.topbar_menu_item ~ .topbar_menu_item_dropdown {
	background-image: url("~/assets/img/dd_bg.png");
	background-size: cover;
	background-position: center;
	width: 100%;
	position: absolute;
	top: 100%;
	left: 0;
	/* background-color: rgba(0, 0, 0, 0.7); */
	display: flex;
	justify-content: center;
	overflow: hidden;
	max-height: 0px;
	transition: all 0.3s;
	opacity: 0;
}
.isDesktop .topbar_menu_item:hover ~ .topbar_menu_item_dropdown,
.isDesktop .topbar_menu_item_dropdown:hover {
	max-height: 300px;
	opacity: 1;
}
.isDesktop .topbar_menu_item:hover, .topbar_menu_item.active{
	color: var(--topbar-text-color-active);
}

img.header_icon {
	filter: var(--topbar-img-filter);
}
.router-link-active img.header_icon {
	filter: var(--topbar-img-filter-active);
}

.isDesktop .topbar_menu_item:hover img.header_icon {
	filter: var(--topbar-img-filter-active);
}

.topbar_menu_item.router-link-active {
	color: var(--topbar-text-color-active);
}

.topbar_menu_dropdown_item {
	display: inline-flex;
	align-items: center;
	font-weight: 700;
	font-size: 14px;
	color: #8f99a3;
	width: 100%;
	white-space: nowrap;
	text-transform: uppercase;
	padding: 10px;
	transition: all 0.3s;
}

.topbar_menu_dropdown_item.router-link-active {
	background-color: #EBE2FF;
	color: #111111;
}

.topbar_menu_dropdown_item.active {
	background-color: var(--primary) !important;
	color: #fff !important;
}
.opacity-0 {
	opacity: 0;
}

.topbar_menu_item_dropdown_btn {
	transition: all 0.3s;
	background-color: transparent;
	align-items: center;
	justify-content: center;
	position: relative;
	border-bottom: 8px solid transparent;
	width: 14%;
	height: 300px;
}

.isDesktop .topbar_menu_item_dropdown_btn:hover {
	background-color: rgba(255, 255, 255, 0.5);
	border-bottom: 8px solid var(--topbar-menu-item-hover);
}

.dd_img {
	width: 100%;
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
}

.topbar_menu_item_dropdown_btn_provider {
	width: 70%;
	position: absolute;
	left: 50%;
	transform: translateX(-50%);
	bottom: 15%;
}

@media (max-width: 1800px) {
	.topbar_menu_item_dropdown {
		max-height: 250px;
	}
	.topbar_menu_item_dropdown_btn {
		height: 250px;
	}
}

@media (max-width: 1400px) {
	.topbar_menu_item_dropdown {
		max-height: 200px;
	}
	.topbar_menu_item_dropdown_btn {
		height: 200px;
	}
}

@media (max-width: 1024px) {
	.topbar_menu_item_dropdown_btn {
		height: 170px;
	}
}
</style>
