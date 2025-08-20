<template>
	<section ref="topbar" class="section_header sticky top-0 z-50">
		<div class="header-top hidden md:block">
			<div class="container">
				<div class="flex py-4 items-center justify-between" ref="wrapper">
					<div>
						<NuxtLink :to="localePath('/')"><img :src="$pub(`/img/logo.png`)" alt="Logo" class="w-[140px]"></NuxtLink>
					</div>
					<div class="overflow-hidden flex items-center">
						<div ref="menuRef" class="inline-flex items-center" :class="loaded ? '' : 'opacity-0'">
							<ul class="menu-link flex justify-end">
								<li ref="menuItemRef" v-for="m in menuList" :key="m.type">
									<button v-if="m.type === 'leaderboard'" @click="mainStore.leaderboardModal = true" type="button" class="menu-a color-grey text-[16px] font-[600]">{{ m.message }}</button>
									<NuxtLink v-else class="menu-a color-grey text-[16px] font-[600]" :to="localePath(m.url)">{{ m.message }}</NuxtLink>
								</li>
							</ul>
						</div>
						<div class="flex items-center relative">
							<NuxtLink ref="promoBtnRef"></NuxtLink>
							<div :class="menuDropdownList.length < 1 ? 'absolute top-[50px] right-0' : 'block'">
								<Dropdown :width="190" :class="menuDropdownList.length > 0 ? '' : 'opacity-0'" ref="dropdown">
									<template v-slot:head>
										<button ref="moreRef" type="button" class="topbar_bottom_btn ms-[20px]">{{$t("more")}}</button>
									</template>
									<template v-slot:body>
										<div class="topbar_bottom_dropdown_box_bg">
											<div v-for="m in menuDropdownList" :key="m.id"  @click="closeDropdown">
												<button v-if="m.type === 'leaderboard'" @click="mainStore.leaderboardModal = true" type="button" class="topbar_menu_dropdown_item gap-2">{{ m.message }}</button>
												<NuxtLink v-else :to="localePath(m.url)" class="topbar_menu_dropdown_item gap-2" :class="(m.type != 'home' && route.path.indexOf(m.url) > -1) ? 'router-link-active' : ''">                       
													{{ m.message }}
												</NuxtLink>
											</div>
										</div>
									</template>
								</Dropdown>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<MerchantTopBarBottom />
	</section>
</template>
<script setup>
const route = useRoute()
const config = useRuntimeConfig();
const { t, locale } = useI18n()
const {$categoryName } = useNuxtApp()
const localePath = useLocalePath()
const loaded = ref(false);
const menuStore = useMenuStore();
const menuList = ref([]);
const menuDropdownList = ref([]);
const wrapper = ref();
const menuRef = ref();
const menuItemRef = ref();
const moreRef = ref();
const promoBtnRef = ref();
const mainStore = useMainStore();
const dashboardStore = useDashboardStore();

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

	const menuListWidth = wrapperWidth - moreButtonWidth - promoButtonWidth - 50; // 20px promoBtn padding right
	let loopWidth = 0;
	let overlapIndex = -1;
	for (let j = 0; j < menuDropdownList.value.length; j++) {
		menuList.value.push(menuDropdownList.value[j]);
	}
	
	menuDropdownList.value = []
	for (let i = 0; i < menuList.value.length; i++) {
		loopWidth += (menuList.value[i].width + 30) // 0.5rem gap;
		if (loopWidth > menuListWidth) {
			overlapIndex = i;
			break
		}
	}
	if (overlapIndex >= 0) {
		menuDropdownList.value = menuList.value.splice(overlapIndex);
	}
}

const dropdown = ref();
const closeDropdown = (e) => {
	dropdown.value.close();
}

const pageSlugMapping = {
	'lucky_wheel': 'lucky_spin',
	'tournament': 'leaderboard'
}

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

    if (menuStore.data.reward[dashboardStore.data.currency] && menuStore.data.reward[dashboardStore.data.currency].top) {
        for (let i = 0; i < menuStore.data.reward[dashboardStore.data.currency].top.length; i++) {
            var shortcut = menuStore.data.reward[dashboardStore.data.currency].top[i];
            let translateSlug = pageSlugMapping[shortcut]
            let displayName = translateSlug ? t(translateSlug) : t(shortcut)
            menuList.value.push({
                cat_id: "",
                message: displayName,
                type: translateSlug ? translateSlug : shortcut,
                width: 0,
                url: `/${translateSlug ? translateSlug.replace('_', '-') : shortcut}`
            });
        }
    }
    if (dashboardStore.data?.angpow?.top_icon == 1) {
		menuList.value.push({
			cat_id: "",
			message: t("angpow"),
			type: "angpow",
			width: 0,
			url: `/angpow`
		});
	}

	menuList.value.push(
        {
            cat_id: "",
            message: t("promotions"),
            type: "promotion",
            width: 0,
            url: "/promotions"
        },
    );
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
    if (menuStore.ready && dashboardStore.ready && dashboardStore.data.currency) {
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

const topbar = ref();
const getTopBar = computed(() => {
    if (topbar.value) {
        return true;
    }
    return false;
})

watch(() => getTopBar.value, (isTrue) => {
    if (isTrue) {
        mainStore.topBarHeight = topbar.value.clientHeight;
    }
})
</script>
